---
created: 2026-12-31 20:35
updated: 2026-12-31 20:57
---
# Cardputer Zero (M5Stack CardputerZero)

M5Stackのカードサイズ・キーボード付きLinux端末。[[raspberry-pi-compute-module-zero|Raspberry Pi Compute Module 0 (CM0)]]を積んでいて、Raspberry Pi OS系のDebianが動く。名前と大きさは[[cardputer|Cardputer]]と揃っているが、あちらはESP32-S3のマイコン機で、中身は別物。Cardputer用のファームウェアはZeroでは動かない。

2026年5月26日〜7月3日のKickstarterで13,644人から約1,496万香港ドルを集めた。

## スペック

| 項目 | 内容 |
|---|---|
| SoC | RP3A0 (Cortex-A53 ×4, 1GHz) |
| RAM | 512MB LPDDR2 |
| ストレージ | microSD (32GB付属、Liteは別売) |
| 画面 | 1.9インチ 320×170 (ST7789v3) |
| キーボード | 46キー |
| カメラ | IMX219 8MP |
| 無線 | Wi-Fi 2.4GHz (b/g/n)、Bluetooth 4.2/BLE、赤外線送受信 |
| 有線 | 10/100M Ethernet (USB接続のSR9900A) |
| 映像出力 | 1080p30 |
| USB | USB-A ×1、USB-C ×2 (Host/Slave切替スイッチあり) |
| 拡張 | Grove互換のHY2.0-4P (I2C/UART)、14ピンEXTバス (SPI/UART/I2C/USB/GPIO) |
| 音 | 1Wスピーカー、マイク、3.5mm TRRS |
| 電池 | 1750mAh |
| サイズ | 84.0×54.0×23.1mm、97.2g |

## モデルの違い

| | v1.0 (C154-V1) | Kickstarter版 (C154) | Lite (C155) |
|---|---|---|---|
| 位置づけ | 一般販売の標準版 | クラファン版 | クラファン版 |
| カメラ | あり | あり | なし |
| 6軸IMU (BMI270) | あり | あり | なし |
| 地磁気 (BMM150) | **なし** | あり | なし |
| microSD 32GB | 付属 | 付属 | なし |
| 色 | グレー | グレー / 透明ブラック | グレー / 透明ブラック |

方位を使うアプリは、v1.0では動作が変わる可能性がある。

## 値段と入手性 (2026-12-31時点)

- Kickstarterの超早割は標準89ドル、Lite 59ドル。当時の想定小売価格は149ドルと99ドル。
- 一般発売は2026年12月31日の予定と、M5Stack関係者がRedditのAMAで答えている。
- 販売店のOpenELABは189ドルで「back in 12.31」と表示。
- 日本の代理店での発売日と価格は確認できなかった。

## OSとソフトウェア

以下は2026年11月に届いた実機の報告から。

- Debian 13 (trixie)、カーネル6.18、Python 3.13。
- 標準ランチャーのAPPLaunchは、X11もWaylandも使わず、LVGLで`/dev/fb0` (320×170, RGB565) に直接描いている。SDL2で開いたウィンドウは液晶に出なかったとのこと。
- 自作アプリは`/usr/share/APPLaunch/applications/`に`.desktop`を置くとランチャーに並ぶ。ESC長押しで終了。
- 公式系の[アプリテンプレート](https://github.com/CardputerZero/Template)はLVGL + CMake。PC上のシミュレータでUIを確認できる。
- 日本語入力は、ランチャーのforkで[[fcitx|fcitx5]]とD-Busでつなぎ、候補をLVGL側で描く実装がある。変換エンジンはmozc / anthy / skkから選ぶ。
- 代替環境として[Gh0st OS](https://github.com/therezor/CardPuterZeroOS)や、[[kali-linux|Kali Linux]]を載せる[kali-on-cardputerzero](https://github.com/on-my-machine-works/kali-on-cardputerzero)が出ている。

## 使う前に知っておくこと

### 電池は長くない

Raspberry Pi公式マガジンの実測で、アイドル約3時間46分、CPU全負荷で約1時間20分。全負荷では79.5℃まで上がってスロットリングした。起動は約41秒。同誌の評価は10点満点中10点。

有線LANとUSBハブの電源を本体のスイッチで切るのが効く。放電が約423mAから約275mAに減ったという報告がある。

### 使えるメモリは初期状態で352MB

GPU用に128MB確保されているため。`/boot/firmware/config.txt`の`gpu_mem`を128から64にすると415MBになる。この設定でもカメラのプレビューと撮影は動いたとのこと。動画は未検証。

### カメラが更新で動かなくなることがある

カメラアプリと`libcamera`の版が食い違うと起動しない。2026年11月10日のKickstarter Updateでも、動いているなら更新を避けるよう案内された。`.deb`を入れる前に`apt-get -s install`で試算し、microSDのバックアップも取っておくのが安全。

### 拡張モジュール (Cap)

- 5V出力は既定でOFF。`/sys/class/leds/ext_5v_out/brightness`に`1`を書くと給電される。
- 公式ドキュメントのピン番号がCardputer-Adv用のことがあり、Zeroでは番号が違う (例: LoRaのRSTはG3ではなくGPIO26)。
- 電源を入れたままの抜き差しは不可。

### 技適

- 本体は番号020-260249。認証の対象はCompute Module 0。
- Capは別に確認が必要。Cap LoRa-1262 (211-251216) の認証条件は922.0〜923.4MHz、125kHz幅で5mW、1回0.4秒未満など。標準アプリの既定設定がこの範囲に収まるかは未確認とされている。
- この節は個人の実機レポートの読み取りなので、送信する前に総務省の技適検索で原本を確認すること。

## CardputerとZeroのどちらか

- **[[cardputer|Cardputer-Adv]]** — 約30ドル。すぐ起動し、単機能の道具に向く。
- **Zero** — SSH、Python、カメラ、有線LAN、外部モニタなど、普通のLinuxとして使いたいとき向け。起動待ちと充電の手間は増える。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

97gと軽く、ポケットに入るLinux機。画面とメモリに余裕が欲しいなら[[uconsole|uConsole]] (約550g) 、電池もちを優先してマイコンで遊ぶなら[[picocalc|PicoCalc]] (約340g) が比較対象になる。

#hardware #linux #m5stack #raspberry-pi

## 出典

- [CardputerZero - M5Stack Docs](https://docs.m5stack.com/en/CardputerZero)
- [CardputerZero - Kickstarter](https://www.kickstarter.com/projects/m5stack/cardputerzero)
- [M5 CardputerZero - M5Stack Store](https://shop.m5stack.com/pages/m5-cardputerzero)
- [Cardputer Zero review - Raspberry Pi Official Magazine](https://magazines-assets.raspberrypi.com/articles/cardputer-zero)
- [Cardputer Zero が届いた日に調べた 8 つのこと - 鶚/みさご](https://note.com/osprey74/n/n34849ce36dc4)
- [一般発売は12月31日予定！ 50台限定の「CardputerZero v1.0」を先行入手 - 富永道也](https://note.com/4989er/n/n67d9809d6e94)
- [CardputerZero のランチャーで日本語入力できるようにしてみた - Qiita](https://qiita.com/halasun/items/61df9144bc1d4cc0dfc7)
- [M5Stack Linux ボード史 - Qiita](https://qiita.com/nnn112358/items/6d66b4975020d19db617)
- [cardputerzero-batt-opt - GitHub](https://github.com/vasilpetrov/cardputerzero-batt-opt)
- [CardputerZero/launcher - GitHub](https://github.com/CardputerZero/launcher)
- [Cardputer Zero CM0 Pocket Linux Computer - OpenELAB](https://openelab.com/products/m5stack-cardputer-zero-linux-handheld-computer)
- [Cardputer ADV vs CardputerZero - Atomic Creations](https://atomiccreations.co/blogs/news/cardputer-adv-vs-cardputerzero)
