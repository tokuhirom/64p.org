---
created: 2027-01-02 09:00
updated: 2027-01-02 09:00
---
# Prism (Windows on Armのx86/x64エミュレータ)

ARM版Windows 11に組み込まれている、x86・x64向けプログラムをARM64上で動かすためのエミュレータ。Windows 11 24H2で導入された。それ以前のWindowsにもエミュレーション機能はあり、Prismはその後継にあたる。Windows 10 on Armのエミュレーションはx86のみで、x64には対応していない。

## 仕組み

x86の命令列をブロック単位でARM64命令へJITコンパイルする。[[qemu|QEMU]]のTCGと同じく、命令を1つずつ解釈するのではなく変換してから実行する方式。

- 変換結果はサービスがキャッシュし、次回以降の実行で使い回す。キャッシュはモジュール(DLLやEXE)単位なので、別のアプリの初回起動でも利用できる
- 対象はユーザーモードのコードだけ。ドライバなどカーネルモードのものはARM64でビルドされている必要がある
- アプリからは普通のx86/x64環境に見える。`GetNativeSystemInfo`もエミュレートされたCPUの情報を返すので、ARM64上にいることを知るには`IsWow64Process2`などを使う

## x86とx64でOS側の構えが違う

| | 32bit x86 | x64 |
| --- | --- | --- |
| WOW64層 | あり | なし |
| ファイル・レジストリのリダイレクト | あり | なし |
| システムDLL | 専用のもの | ARM64プロセスと共用(Arm64X) |

x64プロセスでは、OS側のコードの大半が[[arm64ec|Arm64EC]]としてビルドされていてネイティブに動く。翻訳が必要なのは主にアプリ自身のコードになる。

## 対応するCPU拡張命令

当初のPrismでは使えなかったAVX / AVX2と、BMI・FMA・F16Cなどの関連命令に、2025年12月に告知された更新で対応した。Windows 11 24H2以降が対象。x64アプリでは既定で有効、32bitアプリでは既定で無効で、互換性設定から有効にできる。

## 対応ハードウェア

Snapdragon向けに最適化されていて、一部の高速化機能はSnapdragon Xシリーズのハードウェアを必要とする。Prism自体は、24H2以降が動くWindows 11 on Armのデバイスすべてで使える。

## Windowsの外で動くPrism

[[pocketnt|PocketNT]]は、Windowsに付属するPrismのDLL(`xtajit64.dll` / `xtajit.dll`)をAndroidなどの上でそのまま動かし、x64・32bitプログラムに対応している。翻訳器がユーザーモードのDLLなので、カーネル側の補助を用意すればこういう使い方ができる。

## 出典

- [How emulation works on Arm - Microsoft Learn](https://learn.microsoft.com/en-us/windows/arm/apps-on-arm-x86-emulation)
- [Windows on Arm runs more apps and games with new Prism update - Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsosplatform/windows-on-arm-runs-more-apps-and-games-with-new-prism-update/4475631)
- [Microsoft's latest Prism emulation update - Windows Central](https://www.windowscentral.com/microsoft/windows-11/your-windows-11-on-arm-pc-can-now-run-even-more-x86-apps-and-games-thanks-to-microsofts-latest-prism-emulation-update) — 2025-12-11の記事
- [Architecture - PocketNT](https://github.com/everettjf/PocketNT/blob/HEAD/docs/architecture.md)

#windows #arm #emulation
