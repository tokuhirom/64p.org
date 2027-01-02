---
created: 2027-01-02 20:07
updated: 2027-01-02 20:07
---
# Echo (echotail.net)

MacとOmarchyの画面を、別のMac・iPhone・iPad・[[omarchy|Omarchy]]機から見て操作するリモートデスクトップアプリ。[[tailscale|Tailscale]]かLANで端末同士を直接つなぎ、アカウントも中継サーバーもない。theiskaaが開発し、MITライセンスで無料。Mac版の最初のリリースは2026-12-08で、2027-01-02時点の最新はMac 0.6.3、Omarchy 0.2.1。かなり新しく、更新も速い。

類似製品との比較は[[remote-desktop-tools|リモートデスクトップツールの比較]]に置いた。

## 特徴

- **文字がにじまない** — Retina解像度のまま、ハードウェアのHEVC 4:4:4でエンコードする。回線が遅いときは解像度ではなくフレーム数を落とす。画面が止まると画質を上げ、次に変化するまで映像の送信を止める。
- **操作が映像に詰まらない** — 1本の[[quic|QUIC]]接続 (UDP 7678) の中で、制御・入力・映像を別ストリームに分ける。ファイル転送も別ストリーム、音声はデータグラム。大きなファイルのコピー中でもクリックが先に通る。
- **ファイルとクリップボード** — ウィンドウ越しのドラッグ&ドロップ、テキスト・画像・ファイルのコピペに対応。パスワードマネージャーが秘匿指定したものは送らない。
- **WatchとControlの切り替え** — Macからは`⌘ Esc`、Omarchyからは右Ctrlで操作権を取る・返す。

## 動作条件

| 端末 | 条件 | 画面を見せる | 他を操作する |
|---|---|---|---|
| Mac | Apple silicon、macOS 26以降 | ○ | ○ |
| Omarchy | Omarchy 4 | ベータ。NVIDIA GPU必須 | ○ (Macを開ける。NVIDIA不要) |
| iPhone / iPad | iOS / iPadOS 26以降 | × | ベータ (TestFlight) |

Intel Mac、Windows、Android、Omarchy以外のLinuxは対応表にない。

## 接続とセキュリティ

- 発見はTailscaleとBonjour。初回だけ、両方の画面に出る6桁の数字を見比べるかQRコードを読んでペアリングし、見せる側で許可する。
- 端末ごとのP-256鍵で相手を確認し、TLS 1.3で暗号化する。Tailscale経由なら[[wireguard|WireGuard]]の暗号化も重なる。
- 操作・音声・ロック解除の許可は端末ごと。音声とロック解除は初期状態でオフ。

## 制約

- 1台のMacを同時に見られるのは1端末だけ。
- Macがロック中でもつながるが、スリープ中はつながらない。
- OmarchyのファイアウォールはTailscale経由だけ通す。LANから直接つなぐなら`sudo ufw allow 7678/udp`が要る。ポートは変えられない。
- Omarchyの画面共有は、試した台数がまだ少ないと開発側が明記している。

## 導入

Macは公式サイトのdmg、またはMac・Omarchy共通で次のコマンド。sudoは不要。

```sh
curl --proto '=https' -fsSL https://echotail.net/install.sh | sh
```

#remote-desktop #macos #omarchy #tailscale

## 出典

- [Echo公式サイト](https://echotail.net/)
- [theiskaa/echo - GitHub](https://github.com/theiskaa/echo)
- [How Echo works](https://github.com/theiskaa/echo/blob/main/docs/architecture.md)
- [Echo on Omarchy](https://github.com/theiskaa/echo/blob/main/docs/omarchy.md)
- [Using Echo](https://github.com/theiskaa/echo/blob/main/docs/using-echo.md)
- [CHANGELOG](https://github.com/theiskaa/echo/blob/main/CHANGELOG.md)
