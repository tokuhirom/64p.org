---
created: 2027-01-02 21:33
updated: 2027-01-02 21:33
---
# reTerminal Eシリーズ (Seeed Studio)

ESP32-S3と電池を内蔵した、据え置き型の[[e-paper|電子ペーパー]]端末。天気や予定などのダッシュボードを、電源線なしで出しておける。

## ラインナップ

| 機種 | 画面 | 全面の書き換え | 部分書き換え | 電池 (公称) | 定価 |
|---|---|---|---|---|---|
| E1001 | 7.5型 白黒4階調 800×480 | 2〜5秒 | 可 | 2000mAh、約3か月 | 69ドル |
| E1002 | 7.3型 カラー (Spectra 6) 800×480 | 15〜20秒 | 不可 | 2000mAh、約3か月 | 99ドル |
| E1003 | 10.3型 16階調 1404×1872、タッチ | 2〜3秒 | 可 | 3000mAh、約6か月 | 159.9ドル |
| E1004 | 13.3型 カラー (Spectra 6) 1200×1600 | 約20秒 | 不可 | 5000mAh、約6か月 | 279.9ドル |

共通: ESP32-S3、PSRAM 8MB、Flash 32MB、microSD、温湿度センサー、ブザー。

E1001とE1002の「3か月」は、6時間ごとに更新してあとはディープスリープ、という条件での最長値。更新を増やせば短くなる。

## ソフトウェア

- 出荷時はSenseCraft HMI。
- ESPHome、Arduino、PlatformIO、ESP-IDFで自作できる。
- TRMNLのダッシュボードも使えるが、BYODライセンスを別に買う必要がある。

## 日本での入手と技適

- スイッチサイエンスでE1002が20,383円 (在庫11台)、E1001が14,773円 (売り切れ)。2027-01-02に確認。
- 公式Wikiの認証欄では、E1001とE1002にTELECがある。E1003とE1004はFCCとCEだけ。
- 認証番号は確認できていない。スイッチサイエンスの商品ページにも技適の記載はない。

## [[e-paper-microcontroller-devices|電子ペーパー付きマイコン端末]]の中での位置づけ

置きっぱなしのダッシュボード向け。E1002は、今回調べた中で国内の在庫を確認できた唯一の機種。

#hardware #esp32

## 出典

- [reTerminal E Series ePaper Display Overview - Seeed Studio Wiki](https://wiki.seeedstudio.com/reterminal_e10xx_main_page/)
- [reTerminal E1002 - スイッチサイエンス](https://www.switch-science.com/products/10801)
- [reTerminal E1001 - スイッチサイエンス](https://www.switch-science.com/products/10802)
