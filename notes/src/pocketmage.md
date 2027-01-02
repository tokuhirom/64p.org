---
created: 2027-01-02 21:33
updated: 2027-01-02 21:33
---
# PocketMage

[[e-paper|電子ペーパー]]と小さな有機ELの2画面に、QWERTYキーボードを付けた手のひらサイズのPDA。ESP32-S3で動く。Talisman DesignがCrowd Supplyで2026年7月に資金を募り始めた。

## スペック

| 項目 | 内容 |
|---|---|
| マイコン | ESP32-S3 (PSRAM 2MB、Flash 16MB) |
| 主画面 | 3.1インチ 320×240 電子ペーパー (白黒2値) |
| 副画面 | 1.8インチ 256×32 有機EL |
| 入力 | QWERTYキーボード、タッチ式のスクロールバー |
| 無線 | Wi-Fi、Bluetooth |
| 電池 | 1200mAh、約7日 (公称) |
| その他 | microSD、RTC、ブザー、拡張端子 (GPIO、I2C、SPI、UART) |
| サイズ | 100×73×21.7mm |
| 重さ | **未確認** (未定と発表) |

## 2画面の役割

電子ペーパーは書き換えが遅いので、メニューのように動きのある表示は有機ELに出す。本文は電子ペーパーに残る。

## ソフトウェア

FreeRTOSベースの独自OSに、Markdownエディタ、カレンダー、日記、辞書、ターミナルが入っている。ハードもソフトもApache-2.0で公開。

## 日本での入手と技適

- 組み立てキット185ドル、完成品235ドル。米国以外への送料は12ドル。
- 発送は2027年3月末までに開始の予定 (2026年7月の記事)。今も注文できるかは確認できていない。
- 技適は確認できていない。

## 位置づけ

- [[pocket-keyboard-computers|キーボード付き携帯端末]]の中では、メモや予定を書くPDA寄り。
- [[e-paper-microcontroller-devices|電子ペーパー付きマイコン端末]]の中では、[[lilygo-t-deck-pro|T-Deck Pro]]の競合。あちらはLoRaとGPSとタッチ画面、こちらは2画面と最初から使えるアプリが強み。

#hardware #esp32

## 出典

- [PocketMage - Crowd Supply](https://www.crowdsupply.com/talisman-design/pocketmage)
- [PocketMage ESP32-S3 PDA - CNX Software](https://www.cnx-software.com/2026/07/07/pocketmage-esp32-s3-personal-digital-assistant/)
- [PocketMage PDA - Liliputing](https://liliputing.com/pocketmage-pda-with-e-ink-screen-and-qwerty-keyboard-hits-crowdfunding-for-185-and-up/)
- [The PocketMage Crowdfunding Campaign Is Finally Underway - Hackster.io](https://www.hackster.io/news/the-pocketmage-crowdfunding-campaign-is-finally-underway-120b7562c6f0)
