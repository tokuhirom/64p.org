---
created: 2026-12-31 21:27
updated: 2026-12-31 21:27
---
# MNT Pocket Reform

ベルリンのMNT Researchが作る、7インチのオープンハードウェア小型ノートPC。CPUはモジュール式で交換できる。Debianが動く。

## スペック

| 項目 | 内容 |
|---|---|
| CPU / RAM | RK3588 (16GB、32GB)、QCS6490 (8GB)、QCS8550 (12GB) から選択。初期はi.MX8M Plus (8GB) |
| 画面 | 7インチ 1920×1200 |
| 映像出力 | USB-CのDisplayPort。HDMIはモジュール次第 (RK3588はmicro HDMI、QCS6490はなし) |
| 端子 | USB-C ×2、1Gbps Ethernet (ixコネクタ)、microSD、SIM、イヤホン |
| 電池 | リチウムイオン2セル、計8000mAh |
| サイズ | 200×126×45mm |
| 重さ | **1100g** (公式値) |

## バッテリーもち

公式は約4時間。RK3588版を利用者が各2回測った結果は次のとおり。

| 条件 | 時間 |
|---|---|
| 省電力 (最低輝度、軽い編集) | 4時間56分 |
| 画面を消してアイドル | 5時間23分 |
| 1080p動画 | 2時間47分 |
| CPU全負荷、最大輝度 | 2時間04分 |

公称8200mAhの薄型セル2枚に替えて、省電力で10時間を超えた例もある。純正の改造ではなく、コネクタの極性を間違えると危険と注意されている。

## 値段

公式ストアで1,419ユーロから。RK3588版は+150ユーロ。充電器は別売り。

## 日本での入手と技適

- 国内の取扱店は見つからなかった。ベルリンの直販かCrowd Supplyなどの海外販売になる。
- 技適の情報は見つからなかった。Wi-Fiカードは時期で異なり、MT7612U搭載カードとする資料と、Intel AX210のセットを売る公式ストアがある。有線LAN端子があるので、無線を使わない運用もできる。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

ポケットサイズというより小型ノートPC。両手で普通に打てて画面も広いが、重さと価格はこの中で最大。

#hardware #linux

## 出典

- [MNT Pocket Reform - MNT Research Shop](https://shop.mntre.com/products/mnt-pocket-reform)
- [MNT Pocket Reform - Crowd Supply](https://www.crowdsupply.com/mnt/pocket-reform)
- [Battery life tests with RK3588 - MNT Community](https://community.mnt.re/t/battery-life-tests-with-rk3588/3397)
- [Getting more than 10 hours of battery runtime - MNT Community](https://community.mnt.re/t/getting-more-than-10-hours-of-battery-runtime-from-the-rk3588-pocket-reform/3506)
- [MNT Pocket Reform - Mouser](https://www.mouser.com/en/new/mnt-research/mnt-research-mnt-pocket-reform-laptop/)
- [Pocket Reform Wi-Fi Card + Antennas - MNT Research Shop](https://shop.mntre.com/products/mnt-pocket-reform-wi-fi-bundle)
