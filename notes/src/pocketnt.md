---
created: 2027-01-02 08:52
updated: 2027-01-02 09:00
---
# PocketNT

Windowsのプログラムを、仮想マシンもrootもなしでAndroid上で動かすアプリ。正体はユーザーモードで動くNTカーネルで、Microsoft純正のDLLと無改造のWindowsプログラムを普通のプロセスに読み込み、そこから出るシステムコールに自前で応答する。

- リポジトリ: [everettjf/PocketNT](https://github.com/everettjf/PocketNT) — GPL-3.0。名称とアイコンには追加条項があり、フォークは別の名前にする必要がある
- 最初の公開版0.1.0は2026-12-25。以下は2027-01-02時点のドキュメント(0.6.3まで)に基づく。更新が速いので細部は変わりやすい
- 着想元は、iOSをAndroid上で動かす[[idroid|iDroid]]。こちらもXNUカーネルの代役を立てる方式

## Wineとの違い

どちらも仮想マシンを使わないが、Windowsとの境界をどこに引くかが違う。

| | 自前で実装する層 | その上で動くもの |
| --- | --- | --- |
| [[wine]] | Windows API(kernel32、user32、gdi32、ntdllなどのDLL) | Windowsプログラム |
| PocketNT | NTカーネルのシステムコールとwin32k | Microsoft純正のDLL + Windowsプログラム |

PocketNTはDLLが本物なので、Windows本体が必要になる。アプリには含まれず、初回セットアップでMicrosoftのサーバーからダウンロードする。例外として、音声ライブラリやDirect3Dのディスプレイドライバ、スタートメニューとタスクバーなどは自前のものに置き換えている。

## 仕組み

```mermaid
flowchart TB
  A[Windowsプログラム] --> B["Microsoft純正のDLL (ntdll, user32, d3d11 ...)"]
  B -- "svc #0" --> C["seccompフィルタ → SIGSYS"]
  C --> D["PocketNTのカーネル (シグナルハンドラ)"]
  D --> E[AndroidのLinuxカーネル]
```

- **プロセス** — Windowsの1プロセスがLinuxの1プロセスに対応し、Windowsのコードとカーネル役が同じアドレス空間に同居する。ウィンドウやレジストリの変更など、プロセス間で共有する状態は共有メモリに置く。
- **起動** — `ntdll.dll`とプログラムをマップし、PEBやTEBを用意して`LdrInitializeThunk`に入る。DLLの読み込みから先は純正のローダーがやる。
- **システムコールの捕捉** — ARM64版Windowsは`svc #0`でカーネルに入る。[[seccomp]]フィルタで、カーネル役自身とlibc以外からの`svc`を`SIGSYS`に変え、シグナルハンドラで処理する。[[gvisor|gVisor]]のsystrapも、同じ`SECCOMP_RET_TRAP`を使う。
- **システムコール番号** — Windowsのビルドごとに変わるので決め打ちせず、起動時に`ntdll`の`Nt*`スタブから読み取って、名前で登録したハンドラに結びつける。
- **グラフィックス** — 純正のDirect3Dランタイムに自前のディスプレイドライバを読み込ませ、端末のVulkanドライバで描く。GPUが使えなければMicrosoftのソフトウェアレンダラWARPに切り替わる。Direct3D 12は今のところCPU描画。

## x64と32bitのプログラム

ARM64のプログラムはCPUで直接動く。x64(0.2.0から)と32bit x86(0.2.5から)は翻訳が必要だが、PocketNT自身は翻訳器を持たない。Windows 11 for Armに付属する翻訳器[[windows-prism|Prism]](`xtajit64.dll` / `xtajit.dll`)をそのまま動かし、本来Windowsカーネルが受け持つ補助だけを肩代わりする。

x64プロセスでも、システムDLLは[[arm64ec|Arm64EC]](x64から呼べるARM64コード)として動くので、翻訳されるのはプログラム本体のコードだけ。

## 対応環境

| | CPU | 備考 |
| --- | --- | --- |
| Android | ARM64 | Android 10以降。空き容量 約14GB |
| Linux(ベータ) | ARM64 / x64 | x64機ではx64・32bitプログラムもCPUで直接動く。空き容量 約14GB |
| macOS(ベータ) | Appleシリコン | 下に必要なLinuxを小さな仮想マシンで動かす。macOS 14以降、空き容量 約16GB |

- いずれもWindows 11のライセンスが必要。ダウンロードは6.4GB
- メモリページが4KBの環境が前提で、16KBページの端末では動かない
- 開発側のテスト端末はPixel 10 ProとPixel 6の2台。ほかの端末は利用者の報告頼みになる。初期の版ではGalaxy S25で問題なく動いた一方、Poco X7 Proでは重く時々固まるという報告があった

## 動くもの・動かないもの

動くとされているのは、Edge、Firefox、Visual Studio Code、LibreOffice、VLC、7-Zip、Notepad++、Git、Node.js、Python、PowerShell 5 / 7、.NET 10、MSIインストーラーなど。一覧は[公式サイト](https://pocketnt.com/software)にある。

未対応は、ストアアプリなどのパッケージアプリ(Windows 11標準のスタートメニュー、タスクバー、「設定」もこれにあたる)、印刷、Windowsのファイアウォールとタスクスケジューラ。ロードマップではパッケージアプリを0.7.0に置いている。

## セキュリティ上の注意

プログラムは、ホストしているAndroidアプリの権限の範囲で動く。ただしその内側では、ファイルのアクセス権・制限付きトークン・AppContainerといったWindows側の境界は記録されるだけで、強制されない。ブラウザのサンドボックスもWindows上より弱くなる。READMEは、信頼できないものを開く用途には使わないよう書いている。

## 出典

- [PocketNT README](https://github.com/everettjf/PocketNT)
- [Architecture - PocketNT](https://github.com/everettjf/PocketNT/blob/HEAD/docs/architecture.md)
- [Roadmap - PocketNT](https://github.com/everettjf/PocketNT/blob/HEAD/docs/roadmap.md)
- [Changelog - PocketNT](https://github.com/everettjf/PocketNT/blob/HEAD/CHANGELOG.md)
- [On a computer with Linux - PocketNT](https://github.com/everettjf/PocketNT/blob/HEAD/docs/linux.md)
- [On a Mac with an Apple chip - PocketNT](https://github.com/everettjf/PocketNT/blob/HEAD/docs/macos.md)
- [Open-source app runs Windows 11 Arm programs on Android phones without emulation or root - Notebookcheck](https://notebookcheck.net/Open-source-app-runs-Windows-11-Arm-programs-on-Android-phones-without-emulation-or-root.1488678.0.html) — 公開日、端末ごとの報告
- [Wineのアーキテクチャ文書(2005年版)](https://goma.googlesource.com/wine/+/refs/tags/wine-20050111/documentation/architecture.sgml) — WineがコアDLLを自前で実装している点
- [Platforms - gVisor](https://gvisor.dev/docs/architecture_guide/platforms/)

#windows #android #virtualization
