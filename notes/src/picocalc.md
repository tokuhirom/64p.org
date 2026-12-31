---
created: 2026-12-31 20:57
updated: 2026-12-31 21:27
---
# PicoCalc (ClockworkPi)

電卓のような形をした、Raspberry Pi Picoベースの携帯端末の組み立てキット。89ドル。電源を入れるとすぐBASIC (MMBasic) が使える。中身はマイコンなので、標準の構成では普通のLinux機にはならない。2025年に登場。

## スペック

| 項目 | 内容 |
|---|---|
| コア | Raspberry Pi Pico 1 H (Cortex-M0+ ×2、RAM 264KB、Flash 2MB)。Pico互換品と差し替え可 |
| 画面 | 4インチ 320×320 IPS |
| キーボード | QWERTY、バックライトあり |
| ストレージ | 32GB SDカード付属 |
| 音 | ステレオスピーカー |
| 電池 | 18650 ×2 (**別売**) |
| サイズ | 約170×102×30mm (実測) |
| 重さ | **約340g** (18650を2本込み、購入者の実測) |

サイズを167×97mmとする記事もあるが、フォーラムではメイン基板だけの寸法ではないかと指摘されている。公式の商品ページに寸法と重さの記載はない。

## バッテリーもち

USB電流計で0.42W (5.24V、0.08A) という購入者の計測がある。2600mAhの18650 (9.62Wh) 1本で約23時間、2本なら約2日になる計算。

ただし割り算で出した理論値で、電池が切れるまで動かした記録ではない。電圧変換の損失や画面の明るさによって短くなる。

フォーラムには、内蔵の過充電保護が働かず安い電池をだめにしたという報告もある。素性のはっきりしたセルを使う。

## ソフトウェア

- MMBasicのほか、MicroPythonやC/C++ (Pico SDK) で開発できる。
- PicoをLuckfox Lyraに差し替えてLinuxを動かす、コミュニティの試みもある。

## 日本での入手と技適

- 公式直販の発送目安は約60日で、輸入時の税は購入者負担。以前の目安が約30営業日だったころ、日本の購入者は52日で受け取っている。
- 国内ではゲームガジェットが24,800円で受注している (在庫販売ではなく取り寄せ)。
- 付属のPico 1 Hには無線がないので、技適は必要ない。Pico WHなど無線付きに差し替えるなら、その基板の技適を確かめること。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

Linuxを捨てる代わりに、すぐ起動して電池が長くもつ。BASICやマイコンのプログラミングを楽しむための端末。

#hardware #raspberry-pi #clockworkpi

## 出典

- [PicoCalc - ClockworkPi](https://www.clockworkpi.com/product-page/picocalc)
- [clockworkpi/PicoCalc - GitHub](https://github.com/clockworkpi/PicoCalc)
- [重さの実測 - ᴍᴀʀ (X)](https://x.com/Mar35x/status/1905939401567527339) (検索結果に出た本文で確認)
- [picocalc のバッテリー駆動時間はどれくらい？](https://ncode.syosetu.com/n1836lc/24)
- [Dimensions of picocalc? - ClockworkPi forum](https://forum.clockworkpi.com/t/dimensions-of-picocalc/16442)
- [PicoCalc 18650 battery advice? - ClockworkPi forum](https://forum.clockworkpi.com/t/picocalc-18650-battery-advice/16209?page=2)
- [Luckfox Lyra on PicoCalc - ClockworkPi forum](https://forum.clockworkpi.com/t/luckfox-lyra-on-picocalc/16280)
- [PicoCalc - ゲームガジェット](https://www.gamegadget.jp/product/1510)
- [PicoCalc raspberry pi picoで動くハンドヘルドコンピュータ](https://sfnews42.com/picocalc/)
