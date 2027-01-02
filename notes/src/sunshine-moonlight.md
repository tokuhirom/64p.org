---
created: 2027-01-02 20:07
updated: 2027-01-02 20:07
---
# Sunshine / Moonlight

ゲーム配信用に作られた、自前ホスト型の低遅延画面ストリーミング。画面を見せる側に**Sunshine**、見る側に**Moonlight**を入れる組み合わせで使う。リモートデスクトップとしても使われる。どちらもGPL-3.0。

## 特徴

- **ホスト (Sunshine)** — Windows・Linux・macOS・FreeBSD。NVIDIA・AMD・Intel・Appleのハードウェアエンコードに対応し、ソフトウェアエンコードもある。
- **クライアント (Moonlight)** — Windows・macOS・Linux・iOS・Android・Apple TVなど。
- H.264・HEVC・AV1、HDR、7.1ch音声、ゲームパッド。マウスはゲーム向けとリモートデスクトップ向けを切り替えられる。

## 4:4:4はエンコーダー次第

Moonlightは4:4:4に対応しているが、Sunshine側で対応フラグが立っているのはNVENC、QuickSync (Windows)、ソフトウェア (H.264のみ) だけだった (2027-01-02時点の`src/video.cpp`)。VideoToolbox・VAAPI・AMFにはない。つまり**Macをホストにしてハードウェアの4:4:4で見る用途には使えない**。

## Omarchyで使う

[[omarchy|Omarchy]] 4.6.1での検証記事によると、次の点に注意が要る。

- `omarchy install service sunshine`がそのままでは失敗し、1行の修正が必要。
- キャプチャ方式はwlrootsにする。そうしないとログインのたびに画面選択の確認で止まる。
- LAN内の映像は初期設定では暗号化されない (`lan_encryption_mode`が0)。
- Intel N100では60fps設定でも30〜40fps程度。

他のツールとの違いは[[remote-desktop-tools|リモートデスクトップツールの比較]]を参照。

#remote-desktop #game-streaming

## 出典

- [LizardByte/Sunshine - GitHub](https://github.com/LizardByte/Sunshine)
- [Sunshine src/video.cpp](https://github.com/LizardByte/Sunshine/blob/master/src/video.cpp)
- [moonlight-stream/moonlight-qt - GitHub](https://github.com/moonlight-stream/moonlight-qt)
- [How to Use Omarchy From Another Computer With Sunshine and Moonlight](https://www.starryhope.com/linux/sunshine-moonlight-omarchy/)
