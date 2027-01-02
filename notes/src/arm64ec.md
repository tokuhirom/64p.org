---
created: 2027-01-02 09:00
updated: 2027-01-02 09:00
---
# Arm64EC

ARM64の機械語でありながら、x64のコードと同じプロセスに同居して互いに呼び出せるWindows 11のABI。ECは "Emulation Compatible" の略。

x64アプリをARM対応にするとき、依存DLLまで全部そろえて一度に移植しなくてよくなる。重い部分だけArm64ECで再コンパイルすればそこはネイティブ速度で動き、残りのx64コードは[[windows-prism|Prism]]が翻訳して動かす。

## 混ぜられる組み合わせ

| プロセス | x64のDLL | Arm64ECのDLL | 通常のArm64のDLL |
| --- | --- | --- | --- |
| x64 / Arm64EC | ○ | ○ | × |
| Arm64 | × | × | ○ |

Arm64ECは同じARM64命令でも、通常のArm64とは規約が違うので混ぜられない。プラグインがx64しかないアプリは、本体をArm64にするとプラグインを読み込めないが、Arm64ECなら読み込める。

## どうやって同居しているか

データ構造の配置やスタックの使い方をx64に合わせたうえで、境界の部分だけ変換する。

- **レジスタの対応** — ARM64のレジスタをx64の`CONTEXT`構造体に重ねる(RCX→x0、RDX→x1、RSP→sp、RIP→pcなど)。対応先のない`x13` `x14` `x23` `x24` `x28` `v16`〜`v31`は使えない。
- **コールチェッカー** — 間接呼び出しの前に、相手がArm64ECかx64かを調べる。
- **サンク** — 呼び出し規約の変換コード。x64からArm64ECに入るときはentry thunk、Arm64ECからx64を呼ぶときはexit thunkを通る。引数の並びに依存するので、関数のシグネチャごとに作られる。
- **Fast-forward sequence** — DLLのエクスポート関数に既定で付く、ごく短いx64コード。関数の先頭を書き換えてフックするx64アプリのためのもので、書き換えられていなければ実行せず本体へ直接飛ぶ。

## Arm64X

通常のArm64コードとArm64ECコードを1つに収めたPEファイル。読み込む側のプロセスに応じてOSが見せ方を変えるので、x64プロセスにはx64のDLL、Arm64プロセスにはArm64のDLLに見える。

ARM版Windows 11のSystem32のDLLがこの形式で、だからx64用のシステムフォルダを別に持つ必要がない。アプリ開発者が使うのは、両方のプロセスに読み込まれうるプラグインやミドルウェアを作る場合が中心。コードを持たず、適切なDLLへ転送するだけの小さなArm64X(pure forwarder)を置く方法もある。

## 見分け方

```powershell
link /dump /headers app.exe
```

Arm64ECを含むバイナリは `8664 machine (x64) (ARM64X)` と表示される。ヘッダ上はx64のまま。タスクマネージャーの「アーキテクチャ」列では `ARM64 (x64 compatible)` になる。

## 出典

- [Arm64EC - Microsoft Learn](https://learn.microsoft.com/en-us/windows/arm/arm64ec)
- [Understanding Arm64EC ABI and assembly code - Microsoft Learn](https://learn.microsoft.com/en-us/windows/arm/arm64ec-abi)
- [Arm64X PE files - Microsoft Learn](https://learn.microsoft.com/en-us/windows/arm/arm64x-pe)

#windows #arm
