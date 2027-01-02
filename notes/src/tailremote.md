---
created: 2027-01-02 20:07
updated: 2027-01-02 20:07
---
# TailRemote

見る側にアプリを入れず、ブラウザだけで使えるリモートデスクトップ。[[tailscale|Tailscale]]やLANの中で、画面を見せる側にだけ約0.5MBのホストを入れる。Lewis Ortonが個人で開発しており、AGPL-3.0。Tailscale社とは無関係。

## 特徴

- **ホスト** — macOS 14以降 (Apple silicon)、Windows 10 / 11、Linux (Waylandのみ)。Linuxは[[hyprland|Hyprland]]・Sway・GNOME・KDE Plasma 6を検証済みで、[[omarchy|Omarchy]]用パッケージもある。NVENCとVA-APIの両方に対応する。
- **ビューア** — `https://<マシン名>.ts.net:7443`をブラウザで開くだけ。iPad・Android・デスクトップ用のネイティブアプリもある。
- **映像** — WebRTCでハードウェアHEVC / H.264、最大120fps、HDR10。4:4:4は「予定」。
- 仮想ディスプレイ、リモートからのロック解除、ファイル転送、CLI。
- 中継サーバーもアカウントもない。VPNやLANの外にいる相手には使えない。

Tailscaleモードでは管理画面でHTTPS証明書を有効にする。ポートを絞っている場合は、`tcp:7443`に加えてWebRTC用のUDPも通す必要がある。

## 開発者によるベンチマーク

2026-12-14公開、MacBook Air M2をWi-Fi LAN経由で操作した結果。**TailRemoteの開発者自身が、各アプリ1回ずつ測ったもの**なので、参考程度に見る。

| アプリ | 平均fps | ホストのCPU使用率 |
|---|---|---|
| TailRemote | 56.15 | 15.1% |
| [[macos-screen-sharing|macOS画面共有 (高パフォーマンス)]] | 53.87 | 43.8% |
| [[parsec|Parsec]] 無料版 | 50.46 | 31.5% |
| [[rustdesk|RustDesk]] 1.5.5 | 47.99 | 44.2% |
| TeamViewer | 47.34 | 81.7% |
| Chrome Remote Desktop | 30.58 | 274.1% |
| AnyDesk | 22.23 | 168.9% |

[[echo-remote-desktop|Echo]]は測定対象に入っていない。他のツールも含めた違いは[[remote-desktop-tools|リモートデスクトップツールの比較]]を参照。

#remote-desktop #tailscale #webrtc

## 出典

- [LewisOrton/tailremote - GitHub](https://github.com/LewisOrton/tailremote)
- [Linux host - TailRemote](https://github.com/LewisOrton/tailremote/blob/main/linux/README.md)
- [Mac Benchmark - TailRemote](https://tailremote.com/blog/best-remote-desktop-for-mac-benchmark)
