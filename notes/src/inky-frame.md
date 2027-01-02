---
created: 2027-01-02 21:33
updated: 2027-01-02 21:33
---
# Inky Frame (Pimoroni)

Raspberry Pi Pico 2 Wを背面に載せた、7.3型のカラー[[e-paper|電子ペーパー]]。写真立てやダッシュボード向けで、MicroPythonが最初から入っている。

## スペック

| 項目 | 内容 |
|---|---|
| マイコン | Raspberry Pi Pico 2 W (RP2350、150MHz、SRAM 520KB、Flash 4MB) + PSRAM 8MB |
| 画面 | 7.3型 800×480、6色 (Spectra 6) |
| 書き換え | 約20〜25秒 |
| 入力 | LED付きボタン5個 |
| 無線 | 2.4GHz |
| 電池 | なし。コネクタあり。アクセサリーキットに単3×3本の電池ケース |
| その他 | RTC、microSD、Qw/STコネクタ×2 |

RTCで起こすディープスリープ中の消費電流は約20μA。開発はMicroPythonかC/C++。

## 4型と5.7型は終売

以前は4.0型 (640×400、書き換え約40秒) と5.7型 (600×448、約30秒) もあった。どちらもPico W搭載の7色版で、Pimoroniは取り扱いを終え、後継として7.3型を案内している。

## 日本での入手と技適

- 英The Pi Hutで本体94.5ポンド、アクセサリーキット込み105ポンド。2027-01-02時点で売り切れ。
- Pimoroniは日本にも発送する。輸入時の税は別。
- 国内の取扱店と技適は確認できていない。

## [[e-paper-microcontroller-devices|電子ペーパー付きマイコン端末]]の中での位置づけ

[[reterminal-e-series|reTerminal E1002]]と同じ大きさのカラー画面で、中身がPico。電池は内蔵しない。Pico 2 Wの作例やMicroPythonに慣れているならこちら。

#hardware #raspberry-pi

## 出典

- [Inky Frame 7.3" (Pico 2 W Aboard) - Pimoroni](https://shop.pimoroni.com/products/inky-frame-7-3)
- [Inky Frame 4.0" - Pimoroni](https://shop.pimoroni.com/products/inky-frame-4)
- [Inky Frame 5.7" - Pimoroni](https://shop.pimoroni.com/products/inky-frame-5-7)
- [Inky Frame 7.3" - The Pi Hut](https://thepihut.com/collections/pico/products/inky-frame-7-3-pico-2-w-aboard)
- [電子ペーパー製品一覧 (日本向け表示) - Pimoroni](https://shop.pimoroni.com/en-jp/collections/e-ink-and-e-paper-displays-for-raspberry-pi-and-pico)
