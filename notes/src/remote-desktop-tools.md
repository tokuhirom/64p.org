---
created: 2027-01-02 20:07
updated: 2027-01-02 20:07
---
# リモートデスクトップツールの比較 (Echo / 画面共有 / TailRemote など)

[[echo-remote-desktop|Echo]]を起点に、自分のMacやLinux機を別の端末から操作するツールを並べた見取り図。2027-01-02時点。

## 一覧

| ツール | 見せる側 | 操作する側 | 4:4:4 (文字のにじみにくさ) | 料金・ライセンス |
|---|---|---|---|---|
| [[echo-remote-desktop|Echo]] | Mac、Omarchy (NVIDIA必須、ベータ) | Mac、Omarchy、iPhone / iPad (ベータ) | ○ 常時 | 無料、MIT |
| [[macos-screen-sharing|macOS画面共有]] | Mac | Mac | ○ 高パフォーマンス時 | OS標準 |
| [[jump-desktop|Jump Desktop]] | Mac、Windows、Linux | Mac、Windows、iOS、Android、ブラウザ | ○ (OSごとの条件は未確認) | 個人無料、Mac / iOSアプリは買い切り |
| [[tailremote|TailRemote]] | Mac、Windows、Linux (Wayland) | ブラウザ、専用アプリ | 予定 | 無料、AGPL-3.0 |
| [[sunshine-moonlight|Sunshine / Moonlight]] | Windows、Linux、Mac、FreeBSD | ほぼ全OS | NVIDIAとWindowsのIntelのみ (ほかはソフトウェアのH.264) | 無料、GPL-3.0 |
| [[rustdesk|RustDesk]] | Windows、Mac、Linux、Android | 左に加えてiOS | 設定あり (条件は未確認) | 無料、AGPL-3.0 (Pro版は商用) |
| [[parsec|Parsec]] | Windows、Mac | Windows、Mac、Ubuntu、Android、ブラウザ | 有料、Windowsホストのみ | 個人の非商用は無料、Warpは月8.33ドルから |
| [[wayshare|WayShare]] | Hyprland | Macの画面共有、RDPクライアント | 未確認 | 無料、Apache-2.0 |

4:4:4は色情報を間引かない方式。動画なら間引いても目立たないが、色付きの小さい文字は間引くとにじみやすいので、コードを読む用途では効いてくる。

## つなぎ方の違い

- **自分のVPNかLANの中だけで直結する** — Echo、TailRemote、WayShare、macOS画面共有、Sunshine。外から使うなら[[tailscale|Tailscale]]などを用意する。
- **サービス側のサーバーが接続を仲介する** — RustDesk (自前サーバーも可)、Parsec、Jump Desktop (Fluid)。VPNのない相手にもつながる。

## 選び方

- **MacからMac** — まず標準の画面共有の高パフォーマンスモード。帯域が細い、ファイルをウィンドウからドラッグしたい、iPhoneからも使いたいならEcho。
- **iPhone / iPadからMac** — 安定を取るならJump Desktop。ベータでよければEcho。
- **MacからOmarchy** — NVIDIA機ならEcho、Intel / AMD機ならWayShareかTailRemote。
- **OmarchyからMac** — Echo。ブラウザで済ませるならTailRemote。
- **Windowsも混ざる** — TailRemote、RustDesk、Jump Desktop。
- **ゲームや動画** — Sunshine / Moonlight、Parsec。
- **他人のPCを手伝う** — RustDesk。

選び方は各製品の対応表からの判断で、自分で動かして比べたものではない。Echoは最初のリリースから1か月未満なので、常用するなら別の手段も残しておくのが無難。

ブラウザから[[vnc|VNC]]サーバーにつなぐ古典的な構成は[[novnc|noVNC]]を参照。

#remote-desktop #moc

## 出典

各ツールの出典は、それぞれのノートに記載。
