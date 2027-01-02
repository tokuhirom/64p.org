---
created: 2027-01-02 20:07
updated: 2027-01-02 20:07
---
# macOSの画面共有 (高パフォーマンスモード)

macOS標準の画面共有アプリ。追加インストールなしでMacから別のMacを操作できる。「標準」と「高パフォーマンス」の2種類があり、後者はApple silicon同士で使える低遅延モード。

## 2つのモード

- **標準** — ネットワーク状況に合わせて解像度とフレームレートを変える。
- **高パフォーマンス** — 4:4:4の色、30 / 60fps、ステレオ音声、HDRリファレンスモード、仮想ディスプレイ1〜2枚。

## 高パフォーマンスの条件と制約

- 両方ともApple silicon、macOS Sonoma 14以降。
- UDP 5900・5901・5902で相互に通信できること。
- 帯域は4Kディスプレイ1枚で75Mbpsが目安。有線を推奨。
- 1台のMacで同時に張れるセッションは1つ。
- 仮想ディスプレイは最大4K (3840×2160、HiDPIなら1920×1080相当)。
- ログイン中のユーザー名で認証すると、相手側の物理ディスプレイは消灯し、その間は誰も使えない。

Linux側がこのモードのサーバーを実装した例に[[wayshare|WayShare]]がある。

他のツールとの違いは[[remote-desktop-tools|リモートデスクトップツールの比較]]を参照。

#remote-desktop #macos

## 出典

- [Screen sharing type options on Mac - Apple](https://support.apple.com/en-hk/guide/mac-help/mchl1883115d)
- [Use High Performance screen sharing - Apple Remote Desktop](https://support.apple.com/guide/remote-desktop/apdf8e09f5a9/mac)
