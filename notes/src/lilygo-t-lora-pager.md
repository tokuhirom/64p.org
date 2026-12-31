---
created: 2026-12-31 21:27
updated: 2026-12-31 21:27
---
# LILYGO T-LoRa Pager

ポケベル風の横長ボディに、キーボード、LoRa、GPS、NFCを詰め込んだESP32-S3端末。

## スペック

| 項目 | 内容 |
|---|---|
| マイコン | ESP32-S3 (240MHz、PSRAM 8MB、Flash 16MB) |
| 画面 | 2.33インチ 480×222 IPS |
| 入力 | QWERTYキーボード、ロータリーエンコーダ |
| 無線 | LoRa (SX1262ほか)、Wi-Fi、Bluetooth LE、GPS、NFC |
| その他 | モーションセンサー、振動、スピーカー、イヤホン端子、microSD |
| 電池 | 内蔵1500mAh |
| サイズ | 106×89×23mm |
| 重さ | **信頼できる値を確認できず** |

重さを75gとするデータベースがあるが、同じページの寸法が公式と大きく違うので採用していない。

## バッテリーもち

- GPSオン、画面は自動消灯の放電テストで約18時間。残量計が不正確なため、おおよその値。
- 画面をつけて文字を打ち続けると5〜10時間とレビュアーは見積もっている。
- 別のレビューでは、普段使いで約1日。

## ファームウェアの対応

2026年9月のレビューでは、Meshtasticの基本版は安定しているが、搭載ハードウェアの多くはまだファームウェアが使いこなせていないとされている。MeshCoreも動くが、Bluetoothを有効にできなかったとのこと。自分で書くならArduinoかESP-IDF。

## 日本での入手と技適

- 公式ストアで92ドル。確認した時点では売り切れ。国内では千石電商が16,300円で扱っている。
- 日本の認証書があり、番号は211-250802 (2025-11-25)。LoRaは923MHz・3mW、スプリングアンテナ (-1.84dBi) での認証。送信設定をこの範囲に合わせること。
- 認証書の記載はLoRa、Wi-Fi、Bluetoothで、NFCの扱いは確認できていない。
- 周波数の版が複数ある。買う前に版と、実物の技適表示を確かめること。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

NFCやモーションセンサーまで載った多機能な1台。Meshtasticをすぐ使うだけなら、[[lilygo-t-deck-plus|T-Deck Plus]]の方が安くて対応も進んでいる。

#hardware #esp32 #lora

## 出典

- [T-LoRa Pager - LILYGO Wiki](https://wiki.lilygo.cc/products/t-lora-series/t-lora-pager/)
- [T-LoRa Pager - LILYGO](https://lilygo.cc/products/t-lora-pager)
- [Certifications - LILYGO](https://lilygo.cc/en-cn/pages/certifications)
- [T-LoRa Pager - CNX Software](https://www.cnx-software.com/2025/08/12/lilygo-t-lora-pager-is-an-esp32-s3-handheld-with-support-for-text-messaging-ai-motion-detection-and-nfc/)
- [T-LoRa Pager Review - adrelien.com](https://adrelien.com/lilygo-t-lora-pager-review-packed-with-features-you-cant-use-yet/)
- [T-LoRa Pager Review - Mesh America](https://meshamerica.com/2026/09/22/lilygo-t-lora-pager-review/)
- [LILYGOとは？ 国内価格、技適とArduino設定](https://www.issoh.co.jp/tech/details/5319/)
- [T-LoRa Pagerの認証書 (PDF)](https://cdn.shopify.com/s/files/1/0617/7190/7253/files/MIC__compressed_6b3bdeea-a74d-4008-bbcd-d407bc28074d.pdf?v=1794294870)
- [T-LoRa Pager - 千石電商](https://www.sengoku.co.jp/mod/sgk_cart/detail.php?code=EEHD-6VYZ)
- [T-LoRa Pagerが入荷 - エルミタージュ秋葉原](https://www.gdm.or.jp/crew/2025/1225/617255)
