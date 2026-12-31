---
created: 2026-12-31 20:35
updated: 2026-12-31 21:27
---
# Cardputer (M5Stack)

M5StackのカードサイズESP32-S3端末。56キーのキーボードと1.14インチ (240×135) の画面が付いて約30ドル。初代は2023年発売。Linuxは動かず、Arduino・PlatformIO・ESP-IDF・UiFlow2などで書いたファームウェアを1つずつ焼いて使う。

## 世代の違い

| | Cardputer | v1.1 | Adv |
|---|---|---|---|
| コア | StampS3 | Stamp-S3A | Stamp-S3A |
| 電池 | 120 + 1400mAh | 120 + 1400mAh | 1500mAh (初期は1750mAh) |
| 6軸IMU (BMI270) | なし | なし | あり |
| 3.5mmジャック | なし | なし | あり |
| 拡張 | Grove互換 | Grove互換 | Grove互換 + 14ピンEXT |

- SoCはESP32-S3FN8 (デュアルコア240MHz、Flash 8MB) (v1.1とAdvのドキュメントで確認)。
- v1.1はアンテナ、Bootボタン、消費電力の改良。
- Advの電池は2026年7月13日の変更で1750mAhから1500mAhになった。
- Advの消費電流は動作時120.2mA、Wi-Fi使用時132.3mA (4.2V時、公式値)。

## [[cardputer-zero|Cardputer Zero]]との関係

Zeroは同じ84×54mmの縦横サイズで、中身を[[raspberry-pi-compute-module-zero|Raspberry Pi CM0]]に替えたLinux機。後継というより別系統で、Cardputer用のファームウェアはそのままでは動かない。

## 日本での入手と技適

- Advはスイッチサイエンスで6,336円、在庫100個以上 (2026-12-31時点)。マルツなども扱っている。
- 技適番号は確認できていない。LoRaのCapを足す場合は、Capの認証も別に確かめること。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

Advは81gで約30ドルと、軽さと安さが強み。単機能の道具向け。

#hardware #m5stack #esp32

## 出典

- [Cardputer-Adv - M5Stack Docs](https://docs.m5stack.com/en/core/Cardputer-Adv)
- [Cardputer v1.1 - M5Stack Docs](https://docs.m5stack.com/ja/core/Cardputer_v1.1)
- [M5Stack Cardputer-Adv - CNX Software](https://www.cnx-software.com/2025/10/23/m5stack-cardputer-adv-esp32-s3-computer-gains-improved-antenna-larger-1750-mah-battery-es8311-audio-codec/)
- [Cardputer ADV vs CardputerZero - Atomic Creations](https://atomiccreations.co/blogs/news/cardputer-adv-vs-cardputerzero)
- [M5Stack Cardputer Adv - スイッチサイエンス](https://www.switch-science.com/products/10737)
