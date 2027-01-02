---
created: 2027-01-02 21:33
updated: 2027-01-02 21:33
---
# LILYGO T-Deck Pro

[[lilygo-t-deck-plus|T-Deck Plus]]の画面を、3.1インチの[[e-paper|電子ペーパー]]に替えたような端末。ESP32-S3にQWERTYキーボード、LoRa、GPSが付く。

## スペック

| 項目 | 内容 |
|---|---|
| マイコン | ESP32-S3 (240MHz、PSRAM 8MB、Flash 16MB) |
| 画面 | 3.1インチ 320×240 電子ペーパー、タッチ |
| 入力 | QWERTYキーボード (バックライト付き) |
| 無線 | LoRa (SX1262)、Wi-Fi、Bluetooth 5.0 LE、GPS |
| 電池 | 商品ページでは1400mAh、公式Wikiでは1500mAh |
| サイズ | 120×66×13.5mm |
| 重さ | **未確認** |

4G (A7682E) 版と、音声 (PCM5102A) 版のどちらかを選ぶ。両方は載らない。開発はArduino、PlatformIO、ESP-IDF。

## 画面の書き換え

全面、高速、部分の3種類がある。全面は何度か点滅し、高速は1回だけ点滅、部分は点滅しない。公式Wikiは、高速と部分は続けて5回までとし、そのあと全面で残像を消すよう案内している。文字を打つたびに書き換える使い方では、ここが効いてくる。

## T-Deck Max

2026年12月に記事になった上位機。4Gと音声を両方載せ、画面のフロントライトと振動モーターが加わった。直販109.87ドル。記事の時点ではMeshtasticに未対応。

## 日本での入手と技適

- 直販は約85〜103ドル。920MHz版も選択肢にあるが、2027-01-02の確認では全種類が売り切れ。国内の取扱店は見つけられていない。
- T-Deck Proには日本の認証書がある。番号は211-250704 (2025-10-21)。LoRaは923MHz・2.5mW、FPCアンテナ (-3.27dBi) での認証。
- 認証書に載っているのは2.4GHz帯と923MHzだけで、**4G (LTE) は載っていない**。4Gモデムは欧州・中東・アフリカ向けとの記事もあり、日本で使うなら音声版が無難。
- 外部アンテナ版も売られているが、認証書のアンテナはFPC。買うなら920MHzの内蔵アンテナ版で、送信出力を認証の範囲に合わせること。
- T-Deck Maxは、公式の認証一覧に日本の認証書がない。

## 位置づけ

- [[pocket-keyboard-computers|キーボード付き携帯端末]]の中では、T-Deck Plusの電子ペーパー版。
- [[e-paper-microcontroller-devices|電子ペーパー付きマイコン端末]]の中では、比べたキーボード付きの機種で一番安い。[[pocketmage|PocketMage]]と画面の大きさと解像度が同じ。

#hardware #esp32 #lora

## 出典

- [T-Deck Pro - LILYGO Wiki](https://wiki.lilygo.cc/products/t-deck-series/t-deck-pro/)
- [T-Deck Pro - LILYGO](https://lilygo.cc/products/t-deck-pro)
- [LilyGo T-Deck Pro - mesh101](https://mesh101.com/devices/lilygo-t-deck-pro/)
- [Certifications - LILYGO](https://lilygo.cc/en-cn/pages/certifications)
- [T-Deck Proの認証書 (PDF)](https://cdn.shopify.com/s/files/1/0617/7190/7253/files/MIC__compressed_86562970-9063-4f5b-93a4-a4d884f09b99.pdf?v=1794278183)
- [LILYGO T-Deck Max - CNX Software](https://www.cnx-software.com/2026/12/23/lilygo-t-deck-max-a-blackberry-like-handheld-with-esp32-s3-lora-e-paper-touchscreen-and-4g-lte-support/?amp=1)
