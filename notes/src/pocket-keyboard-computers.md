---
created: 2026-12-31 20:57
updated: 2026-12-31 21:19
---
# キーボード付き携帯端末の比較 (Cardputer / PicoCalc / uConsole)

物理キーボード付きで持ち歩ける、ホビー向け小型端末の見取り図。

| | [[cardputer-zero|Cardputer Zero]] | [[cardputer|Cardputer-Adv]] | [[picocalc|PicoCalc]] | [[uconsole|uConsole]] (CM4) |
|---|---|---|---|---|
| 重さ (電池込み) | **97g** | **81g** | **約340g** | **約550〜610g** |
| サイズ (mm) | 84×54×23 | 84×54×20 | 170×102×30 | 170×130×26 |
| 電池もち | アイドル3時間46分、全負荷1時間20分 | 約10〜12時間 (計算値) | 約2日 (計算値) | 普段使い3〜4時間 |
| 電池 | 内蔵1750mAh | 内蔵1500mAh | 18650 ×2、別売 | 18650 ×2、別売 |
| 中身 | Linux (Pi CM0) | マイコン (ESP32-S3) | マイコン (Pi Pico) | Linux (Pi CM4) |
| RAM | 512MB | 512KB | 264KB | 4GB |
| 画面 | 1.9型 320×170 | 1.14型 240×135 | 4型 320×320 | 5型 1280×720 |
| 価格 | 189ドル (海外販売店) | 約30ドル | 89ドル | CM4なし129ドル、CM4込み249ドル (販売業者のブログによる) |

## 数字の読み方

- 重さは、Cardputerの2機種が公式値、PicoCalcとuConsoleが購入者の実測。
- **電池もちは条件が揃っていない。** 同じ条件で4機種を測った資料は見つからなかった。大まかな傾向として見ること。
    - Zero: Raspberry Pi公式マガジンの実測。
    - Adv: 1500mAhを公式の動作時電流120〜155mAで割った値。スピーカーなどを使えば短くなる。
    - PicoCalc: 2600mAhの18650を2本使い、購入者が測った0.42Wで割った値。
    - uConsole: 3500mAhを2本使ったレビューの体感。
- 18650の2機種は、予備のセルに入れ替えられる。内蔵電池の2機種は、モバイルバッテリーで補う。

## 選び方

- **ポケットに入れてLinuxを使う** — [[cardputer-zero|Cardputer Zero]]。軽さは圧倒的だが、電池は半日もたない。
- **画面を見ながらLinuxで作業する** — [[uconsole|uConsole]]。Zeroの約6倍の重さで、鞄に入れる前提。
- **電池を気にせずプログラミングで遊ぶ** — [[picocalc|PicoCalc]]。
- **安くて軽い単機能の道具を作る** — [[cardputer|Cardputer-Adv]]。

電池もちはマイコンの2機種が有利で、Linuxの2機種はどちらも数時間が目安になる。

#hardware #moc

## 出典

各機種の数字の出典は、それぞれのノートに記載。Cardputer-AdvのRAMは[ESP32-S3 - Espressif](https://www.espressif.com/en/products/socs/esp32-s3)による。
