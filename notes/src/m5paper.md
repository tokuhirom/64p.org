---
created: 2027-01-02 21:33
updated: 2027-01-02 21:33
---
# M5Paperシリーズ (M5PaperS3 / M5Paper Color)

M5Stackの、手に持てる大きさの[[e-paper|電子ペーパー]]端末。どちらもESP32-S3と電池を内蔵する。

## スペック

| 項目 | M5PaperS3 | M5Paper Color |
|---|---|---|
| 画面 | 4.7型 960×540、白黒16階調 | 4型 600×400、カラー (Spectra 6) |
| 全面の書き換え | 公式に記載なし | 約15〜30秒 (絵柄で変わる) |
| タッチ | あり (2点) | なし (ボタン3個) |
| メモリ | PSRAM 8MB、Flash 16MB | PSRAM 8MB、Flash 16MB |
| 電池 | 1800mAh | 1250mAh |
| センサーなど | 加速度・ジャイロ、RTC、ブザー | 温湿度、RTC、マイク、スピーカー、赤外線送信 |
| サイズ | 121.5×67.7×7.7mm | 70.8×103.9×8.5mm |
| 重さ | **約89g** | **73.3g** |

どちらもmicroSDスロットがあり、UiFlow2、Arduino IDE、ESP-IDF、PlatformIOで開発できる。

M5PaperS3の2024年12月出荷ロットは、QC2.0/QC3.0対応の充電器を避けるよう案内がある。2025年6月以降の出荷分は修正済み。中古や在庫品を買うときは注意。

## 日本での入手と技適

- スイッチサイエンスでM5PaperS3が11,055円、M5Paper Colorが15,818円。2027-01-02時点でどちらも売り切れ。M5PaperS3は「在庫限り」の表示で、再入荷しないかもしれない。
- M5PaperS3は、公式ドキュメントの認証欄に「CE/FCC/MIC」とある。番号は確認できていない。
- M5Paper Colorは、公式ドキュメントにも商品ページにも技適の記載が見つからなかった。

## [[e-paper-microcontroller-devices|電子ペーパー付きマイコン端末]]の中での位置づけ

S3はキーボードなしの機種の中で、手に持ってタッチ操作する用途に一番合う。Colorは小さな写真立てのような使い方向き。

#hardware #esp32 #m5stack

## 出典

- [PaperS3 - M5Stack Docs](https://docs.m5stack.com/ja/core/paperS3)
- [PaperColor - M5Stack Docs](https://docs.m5stack.com/ja/core/PaperColor)
- [M5PaperS3 - スイッチサイエンス](https://www.switch-science.com/products/10112)
- [M5Paper Color - スイッチサイエンス](https://www.switch-science.com/products/11199)
