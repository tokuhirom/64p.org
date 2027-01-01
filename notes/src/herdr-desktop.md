---
created: 2027-01-01 19:34
updated: 2027-01-01 19:34
---
# herdrのデスクトップアプリとherdr-core

[[herdr]]には、元からあるターミナル版(Herdr TUI)とは別に、ネイティブのデスクトップアプリとスマホアプリがある。どちらも**herdr-core**という常駐ランタイムにつながる画面で、TUIとは別系統のプログラム。

```mermaid
flowchart LR
  D[デスクトップアプリ] --> C[herdr-core]
  M[スマホアプリ] -->|SSH| C
  C --> A1[エージェント]
  C --> A2[エージェント]
  T[Herdr TUI] --> S[TUI自身のサーバー]
  S --> A3[エージェント]
```

**TUIとデスクトップアプリはエージェントを共有しない。** 片方で起動したものはもう片方に出てこない。同じマシンに両方入れることはできる。いずれもApache 2.0。

## herdr-core

`hc`コマンドで操作する、画面を持たないランタイム。"Core draws nothing" とREADMEにある。エージェントはウィンドウではなくcoreの中で動くので、アプリを閉じても更新しても走り続ける。

```sh
hc run --bg --name web bun dev   # 起動して戻る
hc ls                            # 動いているターミナルの一覧
hc attach web                    # つなぐ。Ctrl+\ で離れる
```

マシンの再起動やcoreの停止では、中のプログラムも止まる。

エージェントの状態は、プログラム自身がOSC 7501というエスケープシーケンスで申告する。TUIは主に画面を読んで検出するので、状態の取り方も違う。

## デスクトップアプリ

[herdrdev/herdr-app](https://github.com/herdrdev/herdr-app)。macOS(Apple Silicon)、Linux(x86_64 / arm64)、Windows(x86_64)。macOSなら`brew install --cask herdr-app`で入る。

- GUIだがチャット画面ではなく、本物のターミナルをスペース・タブ・ペインに並べる
- サイドバーにエージェントの状態(Working / Blocked / Done / Idle)が並ぶ
- 差分を見てコミットするChangesパネルと、git worktreeの作成・削除が付いている
- SSH先のマシンも同じウィンドウで扱える
- レイアウトやパネルは`~/.config/herdr-app`のファイルとJavaScriptのModで変えられる。Modはサンドボックスされない
- 利用状況の送信は標準でオン。Settings → Privacyで切る

## スマホアプリ

iPhone / iPad / Android。返事待ちのエージェントを一覧し、本物のターミナルを開いて文字・写真・音声で答えられる。マシンへはSSHで直接つなぎ、herdrのアカウントも中継サーバーも要らない。外出先からはTailscaleなどのVPNを使う。

スペースが表示されるのは、そのマシンでデスクトップアプリも動いている場合だけ。TUIには対応していない。

## [[coding-agent-managers|エージェント管理ツール]]の中での位置づけ

GUIとスマホを備える点は[[t3-code|T3 Code]]や[[orca|Orca]]と同じだが、エージェント本来のTUIをそのまま見せるところが[[t3-code|T3 Code]]と違う。

#ai-agent #claude-code #terminal

## 出典

- [Herdr](https://herdr.dev/)
- [Herdr mobile](https://herdr.dev/mobile)
- [herdrdev/herdr-app - GitHub](https://github.com/herdrdev/herdr-app)
- [herdrdev/herdr-core - GitHub](https://github.com/herdrdev/herdr-core)
- [insertcodingpunのherdr解説記事 (2026年11月)](https://insertcodingpun.substack.com/p/herdr-explained-herdr-core-desktop)
