---
created: 2027-01-02 20:07
updated: 2027-01-02 20:07
---
# RustDesk

Rust製のオープンソースのリモートデスクトップ。TeamViewerのようにIDを入力してつなぐ方式で、中継サーバーも自分で立てられる。クライアントと無料版サーバーはAGPL-3.0、管理機能付きのServer Proは商用。

## 特徴

- Windows・macOS・Linux・Android。iOSは操作する側のみ。
- VPNがなくても、公開サーバーか自前サーバー経由でつながる。他人のPCをその場で手伝う用途に向く。
- ファイル転送、チャット、画面の録画。
- 「True Color (4:4:4)」の設定項目がある。OSやコーデックごとの対応条件は未確認。

## [[tailscale|Tailscale]]と組み合わせる

設定のセキュリティで「直接IPアクセスを有効化する」をオンにし、相手のTailscale IP (100.x) を接続先に入れると、RustDeskのサーバーを使わずにつながる。RustDesk側は「暗号化されていない」と警告を出すが、通信自体はTailscaleが暗号化している。

## Wayland

通常版はログイン後の画面をxdg-desktop-portal経由で共有し、開始時に許可の確認が出る。ログイン前からの無人アクセスは2026年8月にプレビュー版が出たが、対象はx86_64のDebian / Ubuntu系だけ。

他のツールとの違いは[[remote-desktop-tools|リモートデスクトップツールの比較]]を参照。

#remote-desktop #rust

## 出典

- [rustdesk/rustdesk - GitHub](https://github.com/rustdesk/rustdesk)
- [RustDesk for Linux](https://rustdesk.com/blog/rustdesk-for-linux)
- [Tailscale + RustDesk](https://tailscale.com/blog/tailscale-rustdesk-remote-desktop-access)
- [RustDesk brings true unattended remote access to Wayland - AlternativeTo](https://alternativeto.net/news/2026/8/rustdesk-brings-true-unattended-remote-access-to-wayland-including-multi-monitor-setups/)
