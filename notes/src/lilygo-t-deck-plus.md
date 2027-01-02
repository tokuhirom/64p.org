---
created: 2026-12-31 21:27
updated: 2027-01-02 21:33
---
# LILYGO T-Deck Plus

ESP32-S3にキーボード、2.8インチのタッチ画面、LoRa、GPSを載せた端末。スマホなしで、LoRaのメッシュ通信Meshtasticのメッセージを送受信する用途が中心。ケースと電池のない素の版はT-Deck、画面が電子ペーパーの版は[[lilygo-t-deck-pro|T-Deck Pro]]。

## スペック

| 項目 | 内容 |
|---|---|
| マイコン | ESP32-S3 (240MHz、PSRAM 8MB、Flash 16MB) |
| 画面 | 2.8インチ 320×240、タッチ |
| 入力 | QWERTYキーボード、トラックボール |
| 無線 | LoRa (SX1262)、Wi-Fi、Bluetooth 5.0 LE、GPS |
| 電池 | 内蔵2000mAh |
| サイズ | 公式は100×68×11mm、レビューの実測は約115×72×20mm |
| 重さ | **約153g** (5.4オンス、レビューの実測) |

## バッテリーもち

レビューによって幅がある。

- 中程度の利用で約12時間。
- よく使う日は1日に1〜2回の充電が必要。
- 別の比較表では2日。

画面とGPSをどれだけ使うかで大きく変わる。残量表示は電圧などからの推定で、あまり当てにならないとのこと。

## 日本での入手と技適

- 直販は77ドル前後 (LoRaとGPS付き)。国内では千石電商が15,500円で扱っている (秋葉原本店。確認時は年末で通販停止中)。
- 日本の認証書があり、番号は211-240915 (2024-11-26)。LoRaは923MHz・3mW、付属のFPCアンテナ (1.04dBi) での認証。
- LoRaチップの最大出力は+22dBm (約158mW) で、認証の3mWよりずっと強い。送信出力と周波数を認証の範囲に合わせること。
- 868/915MHz表記の個体もある。買う前に周波数の版と、実物の技適表示を確かめること。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

[[cardputer|Cardputer-Adv]]と同じESP32-S3機で、こちらはLoRaとGPSを内蔵する。兄弟機の[[lilygo-t-lora-pager|T-LoRa Pager]]よりMeshtasticでの実績が多い。

#hardware #esp32 #lora

## 出典

- [T-Deck Plus - LILYGO Wiki](https://wiki.lilygo.cc/products/t-deck-series/t-deck-plus/)
- [Certifications - LILYGO](https://lilygo.cc/en-cn/pages/certifications)
- [Best Meshtastic Devices - TruePrepper](https://trueprepper.com/best-meshtastic-device/)
- [T-Deck Plus Review - The Secure Dad](https://www.thesecuredad.com/post/lilygo-t-deck-plus-review-standalone-meshtastic-without-your-phone)
- [T-Deck Plus Review - Open Source Society Malta](https://ossmalta.eu/lilygo-t-deck-plus-review-a-meshtastic-handheld-with-great-potential-and-quirky-flaws/)
- [LILYGOとは？ 国内価格、技適とArduino設定](https://www.issoh.co.jp/tech/details/5319/)
- [Pocket computers - Atomic Creations](https://atomiccreations.co/blogs/news/pocket-computers)
- [T-Deck Plusの認証書 (PDF)](https://cdn.shopify.com/s/files/1/0617/7190/7253/files/MIC-T-DECK-PLUS.pdf?v=1738909218)
- [T-Deck Plus - 千石電商](https://www.sengoku.co.jp/mod/sgk_cart/detail.php?code=EEHD-6S8P)
