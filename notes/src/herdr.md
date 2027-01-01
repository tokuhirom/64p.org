---
created: 2026-08-10 15:18
updated: 2027-01-01 19:34
---
# herdr

複数のAIコーディングエージェント（Claude Code、Codex、OpenCodeなど）を1つのターミナルからまとめて管理するRust製のターミナルマルチプレクサ。「one terminal for the whole herd」がモットーで、「herd(群れ)」が名前の由来。

## 特徴

- tmuxに似たプレフィックス方式で、デフォルトのプレフィックスも同じ`ctrl+b`。ただし割り当ては同一ではなく、たとえば左右分割は`prefix+v`、デタッチは`prefix+q`。マウスだけでも操作できる
- 主要なターミナルベースAIエージェントを追加設定なしで自動検出
- サイドバーに各エージェントの状態(作業中・アイドル・入力待ちなど)が一覧表示され、複数エージェントの並行実行状況を一目で把握できる
- 単一バイナリで配布される軽量なツール
- 2026年3月にリリース。ライセンスは当初のAGPL-3.0-or-laterからApache 2.0に変わった
- git worktreeの作成・一覧・削除をサイドバーから行える

複数のAIコーディングエージェントを並行稼働させる際に「今どのエージェントが何をしているか分からない」という課題を、tmuxを拡張する形で解決するツール。

このノートで扱うのはターミナル版(Herdr TUI)。別系統のプログラムとして、GUIの[[herdr-desktop|デスクトップアプリとスマホアプリ]]もある。

ブラウザをペイン内に表示する[[herdr-browser]]というプラグインも存在する。ワークスペースの構成をTOMLで宣言し、git worktreeとしても開ける[[herdr-plus|herdr plus]]もある。本体はマルチプレクサとしての役割に絞り、周辺機能は[[herdr-plugins|プラグイン機構]]に出す設計になっている。

外部から操作するための口として[[herdr-socket-api|ソケットAPI]]があり、その上に「エージェント自身にherdrを操作させる」ための[[herdr-agent-skill|agent skillファイル]]が乗る。エージェントが隣のエージェントを観測したり待ち合わせたりできるので、単にペインを束ねるだけでなくオーケストレーションの土台にもなる。

2026年8月にリリースされた[[omarchy|Omarchy]] 4 "Quattro"では、ベースパッケージにherdrが同梱され、従来のtmuxと併存する形になった。エージェントをOSの一級市民として扱うというQuattroの方向性の一部にあたる。

## [[coding-agent-managers|エージェント管理ツール]]の中での位置づけ

同じく複数エージェントの並列運用を扱うデスクトップアプリとして[[orca|Orca]]や[[t3-code|T3 Code]]があり、代替として比較されることが多い。herdrがターミナル常駐によるセッション永続化を主眼に置くのに対し、Orcaはタスクごとのgit worktree自動生成による環境隔離を主眼に置く。

#claude-code #tmux

## 出典

- [herdrdev/herdr - GitHub](https://github.com/herdrdev/herdr)
- [Keyboard | herdr](https://herdr.dev/docs/keyboard/)
- [Configuration | herdr](https://herdr.dev/docs/configuration/)
- [herdr を使いこなす: 複数 AI エージェントの連携から自作プラグインまで - TECHSCORE BLOG](https://blog.techscore.com/entry/2026/08/03/080000)
- [herdr 入門：AIエージェントを束ねるマルチプレクサ - Qiita](https://qiita.com/takish/items/5ef1eeee97e6e48404e3)
- [AIエージェント時代のターミナルマルチプレクサ「herdr」にtmuxから乗り換えた - Zenn](https://zenn.dev/studypocket/articles/herdr-ai-agent-multiplexer)
- [【2026年7月版】AIエージェント多重化ターミナル「Herdr」を触ってみた - note](https://note.com/kazu_t/n/nb4958baf3290)
- [AIエージェント時代のターミナルマルチプレクサ「Herdr」を使う - Don't Repeat Yourself](https://blog-dry.com/entry/2026/06/30/234346)
