---
created: 2027-01-02 09:00
updated: 2027-01-02 09:00
---
# iDroid

無改造のiOSを、rootも端末の書き換えもなしに、普通のAndroidアプリの中で動かすソフトウェア。ホーム画面まで起動し、アプリも動く。CPUのエミュレーションもハイパーバイザも使わない。

- リポジトリ: [tiann/iDroid](https://github.com/tiann/iDroid) — GPL-3.0(以降のバージョンも可)
- 2026-12-10にMacRumorsなどが報じた。以下は2027-01-01のv0.15.2時点のドキュメントに基づく
- Appleのソフトウェアは含まず、ファームウェアは初回にAppleのサーバーから端末へ直接ダウンロードする

## 仕組み

AndroidスマホもiPhoneもCPUはarm64なので、命令はそのまま実行できる。足りないのはカーネルだけ、という発想で、AppleのXNUカーネルの代役`ikernel`を用意している。

- **システムコール** — iOSのコードが実行する`svc #0x80`を[[seccomp]]で捕まえ、`ikernel`が応答する。BSDシステムコールに加え、Mach IPCやIOKitも受け持つ
- **プロセス** — iOSの1プロセスがLinuxの1プロセスに対応し、アプリのサンドボックス内で動く。共有するカーネルの状態は共有メモリに置く
- **グラフィックス** — MetalをVulkanに変換し、端末のGPUで描く
- **ハードウェア** — 画面、タッチ、音量キー、モーションセンサーなどを、iOSから見えるデバイスとして提示する

[[pocketnt|PocketNT]]はこのiDroidに着想を得て、同じことをWindowsのNTカーネルでやっている。コードは別物。

## 動かせるOS

標準はiOS 27.2.1(iPhone 14用)。iOS 18.6.2とiPadOSにも対応し、macOS・watchOS・tvOS・visionOSなどは実験的対応。複数を並べて入れられ、基本的に同時に動くのは1つ。

## 必要なもの

| | |
| --- | --- |
| CPU | LSEアトミック命令を持つarm64 |
| Linuxカーネル | 5.13以降(ポインタ認証のないCPUなら4.19以降。Android向け5.10 GKIなど、必要な機能がバックポートされたものも可) |
| OS / GPU | Android 11以降と対応GPU |
| メモリ | 6GB以上(推奨8GB) |
| 空き容量 | iOSで50GB。ほかのOSは24〜65GB |

arm64のLinuxやAppleシリコンのMacでは、Dockerイメージで動かしてブラウザから操作することもできる。

## 制限

- App Storeのアプリは暗号化されているため動かない。入れられるのは暗号化されていない`.ipa`だけ
- Apple Accountへのサインインは失敗することがあり、サインインできてもiCloud Driveは動かない
- ほかのアプリがサーバーから送るプッシュ通知は、バックグラウンドでは届かない。タイマーやリマインダーなど端末内の通知は出る

## 出典

- [iDroid README](https://github.com/tiann/iDroid)
- [Architecture & Layout - iDroid](https://github.com/tiann/iDroid/blob/HEAD/docs/architecture.md)
- [Known issues - iDroid](https://github.com/tiann/iDroid/blob/HEAD/KNOWN-ISSUES.md)
- [iOS 27 Runs on Android - MacRumors](https://macrumors.com/2026/12/10/ios-27-runs-on-android-open-source) — 2026-12-10の記事

#android #ios #virtualization
