---
created: 2027-01-01 19:34
updated: 2027-01-01 19:34
---
# コーディングエージェントの管理ツール

Claude CodeやCodexのようなコーディングエージェントを何本も同時に走らせ、状態の把握・作業場所の隔離・結果の確認をまとめて行うためのツール群。エージェントそのものではなく、その上に被せる操作画面や実行環境にあたる。

#ai-agent #claude-code #moc

## 主なツール

- [[herdr|herdr (TUI)]] — ターミナルの中で動くマルチプレクサ。tmuxの置き換えに近い
- [[herdr-desktop|herdrのデスクトップアプリ]] — 本物のターミナルを並べるGUI。スマホアプリもある。TUI版とはエージェントを共有しない
- [[t3-code|T3 Code]] — エージェントを共通のチャット画面で操作するGUI。Webとスマホにも対応
- [[orca|Orca]] — タスクごとのworktree隔離を中心に置いたGUI。チャット画面と生のCLIを行き来できる
- [[loophub|LoopHub]] — issue / PRの単位でタスクを流すローカルのハブ。エージェントの実行には[[herdr]]を使う

## 比較

| | herdr (TUI) | herdr デスクトップ | T3 Code | Orca |
|---|---|---|---|---|
| 画面 | いつものターミナル | ネイティブアプリ | デスクトップ、Web | デスクトップ |
| エージェントの見え方 | 本来のTUI | 本来のTUI | 共通のチャット画面 | チャット画面と生のCLIを切り替え |
| スマホ | SSHクライアントから | 専用アプリ | 専用アプリ | 専用アプリ |
| worktree | 作成・管理できる | 作成・管理できる | スレッドごとに選べる | タスクごとに作る |
| アプリ内での差分確認 | 本体の機能としては確認できず | あり | あり。行コメントを返せる | あり。行コメントを返せる |
| リモート | SSH | SSH | T3 Connect、LAN / Tailscale、SSH | SSH、Orcaサーバー、クラウドVM |
| ライセンス | Apache 2.0 | Apache 2.0 | MIT | MIT |

2027年1月1日時点。

## 選び方

「GUIかターミナルか」だけでは分かれない。herdrにもGUIがあるので、**エージェント本来の画面をそのまま使うか、共通のチャット画面に載せ替えるか**で見る方が違いがはっきりする。

- **ターミナルやSSH先で完結させたい** → herdr (TUI)
- **本来のTUIのまま、GUIやスマホからも見たい** → herdrのデスクトップアプリ
- **エージェントの違いを意識せず、チャットで指示して差分からPRまで進めたい** → T3 Code
- **タスクごとにworktreeを切り、複数の結果を見比べたい** → Orca。T3 Codeでも近いことはできる

worktreeで分かれるのは作業ファイルだけ。ポートやローカルDBは共有のままなので、並列で開発サーバーを立てると衝突しうる。

## 出典

- [Herdr](https://herdr.dev/)
- [herdrdev/herdr - GitHub](https://github.com/herdrdev/herdr)
- [herdrdev/herdr-app - GitHub](https://github.com/herdrdev/herdr-app)
- [pingdotgg/t3code - GitHub](https://github.com/pingdotgg/t3code)
- [stablyai/orca - GitHub](https://github.com/stablyai/orca)
- [A deep dive into T3 Code - Flavio Copes](https://flaviocopes.com/t3-code) (worktreeで隔離されないもの)
