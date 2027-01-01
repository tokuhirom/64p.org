---
created: 2027-01-01 19:34
updated: 2027-01-01 19:34
---
# T3 Code

複数のコーディングエージェントを1つのGUIからまとめて操作するためのアプリ。開発元のT3 Tools(Theo氏らの会社)は "The open-source control plane for coding agents" と呼んでいる。T3 Code自体はAIではなく、手元のマシンに入っているClaude CodeやCodexを動かす操作画面にあたる。

- リポジトリ: [pingdotgg/t3code](https://github.com/pingdotgg/t3code) — ソースコードはMITライセンス。名称とロゴは対象外で、公開フォークには別のブランドが必要
- 本体は無料。エージェント側は手持ちのサブスクリプションやAPIキーを使う
- macOS / Windows / Linuxのデスクトップアプリ、Web、iOS / Android

```sh
npx t3@latest                  # インストールせずに試す(Node.jsが必要)
brew install --cask t3-code    # macOSのデスクトップアプリ
```

## 構成

エージェントを動かすのは手元のマシン上のサーバーで、デスクトップ・ブラウザ・スマホはそこにつながるクライアント。

```mermaid
flowchart LR
  D[デスクトップ] --> S[T3 Codeサーバー]
  W[ブラウザ] --> S
  M[スマホ] --> S
  S --> C[Claude Code]
  S --> X[Codex]
  S --> O[OpenCodeなど]
```

エージェントのTUIをそのまま映すのではなく、各エージェントと構造化されたプロトコルでやりとりし、共通のチャット画面に描き直す。[[herdr]]のように本物のターミナルを並べる方式とはここが違う。

対応はClaude Code、Codex、Grok Build、Antigravity、OpenCode、Kiro、Pi、GitHub Copilotなど。それ以外もACP Registry経由で足せる。

## スレッド

作業の単位はスレッド。同じチェックアウトのスレッド同士はファイルもブランチも共有するので、分けたいときは **New worktree** を選ぶ。複数モデルをShift+クリックすると、同じプロンプトをモデルごとに別worktreeで走らせられる。

途中でプロバイダを切り替えられるが、新しいセッションに渡るのは選ばれた履歴だけで、添付ファイルと推論の過程は引き継がれない。重要な制約は書き直す必要がある。

## 差分確認からPRまで

Diffパネルで、ターンごと・未コミット・ベースブランチとの差分を見られる。行を選んでコメントを付けると、まとめてエージェントに返せる。コミット、push、PR作成もGit actionsから行う。PRを監視させて、CIの失敗やレビューが来たらエージェントを起こすこともできる。

## 権限

Supervised / Auto-accept edits / Auto / Full access の4段階。**デフォルトはFull access**で、承認なしでコマンド実行と編集が進む。スマホから都度承認する使い方をするなら、Supervisedなどに変えておく必要がある。

## 離れた場所から使う

- **T3 Connect** — アカウントでつなぐ方式。直接つながらないときはCloudflareのトンネルを通る。無料枠はホスト3台まで
- **LAN / Tailscale** — アカウント不要。ペアリング用のリンクかQRコードでつなぐ
- **SSH** — デスクトップアプリからSSH先の環境を追加する

どの方式でもエージェントはホスト側で動くので、ホストがスリープすると止まる。

## [[coding-agent-managers|エージェント管理ツール]]の中での位置づけ

チャット画面のGUIに寄せたタイプ。worktreeで並列に走らせて差分を見る点は[[orca|Orca]]に近い。

#ai-agent #claude-code #git

## 出典

- [pingdotgg/t3code - GitHub](https://github.com/pingdotgg/t3code)
- [Install T3 Code](https://github.com/pingdotgg/t3code/blob/main/docs/user/install.md)
- [Working with threads](https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-sidebar.md)
- [Switch providers](https://github.com/pingdotgg/t3code/blob/main/docs/user/composer.md#switch-providers)
- [Git, diffs and pull requests](https://github.com/pingdotgg/t3code/blob/main/docs/user/source-control.md)
- [Permission modes](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md)
- [Remote access](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md)
- [A deep dive into T3 Code - Flavio Copes](https://flaviocopes.com/t3-code)
