---
created: 2026-12-31 21:27
updated: 2026-12-31 21:27
---
# HackberryPi CM5

BlackBerryのキーボードと4インチの正方形タッチ画面を組み合わせた、携帯Linux機。ZitaoTechの設計で、Elecrowが販売している。頭脳のRaspberry Pi CM5 (Cortex-A76 ×4、2.4GHz) は別売り。

## スペック

| 項目 | 内容 |
|---|---|
| 画面 | 4インチ 720×720、マルチタッチ |
| キーボード | BlackBerry 9900 (Q20などの版もあり)、トラックパッド付き。VIALでキー割り当てを変更可 |
| 映像出力 | フルサイズHDMI ×1 |
| USB | USB 3.0 ×2 |
| ストレージ | microSD (32GB付属)、2242サイズのNVMe SSD |
| 電池 | 内蔵5000mAh |
| サイズ | 143.5×91.8×17.6mm |
| 重さ | **306g** (電池、CM5、放熱板込み、公式値) |

Elecrowの商品ページには660gという表示もある。設計者のGitHubの寸法表と商品ページの仕様表はどちらも306gなので、660gは梱包込みの重さではないかと推測している。

## バッテリーもち

公式値で、アイドル約5時間、普段使いで3〜4時間。満充電まで2〜3時間。

## 値段

- 本体158ドル (9900キーボード版)。CM5は別に67.50ドル程度から。
- eMMCなしの**CM5 Lite**を選ぶ。eMMC版ではmicroSDが使えない。

## 使い勝手

日本の購入者は、見た目と質の高さを評価する一方、ファンがなく背面の放熱板がかなり熱くなること、スマホほど気軽に出し入れできない重さを弱点に挙げている。

## 日本での入手と技適

- 国内の取扱店は見つからなかった。Elecrowから個人輸入する。日本の購入者は、CM5と合わせて3万円以上、SSDを足すと5万円近くと書いている。
- 無線はCM5が担い、CM5の技適番号は020-250058。HackberryPiとしての技適表示や、アンテナを含めた扱いは確認できていない。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

[[uconsole|uConsole]]より軽く、CPUも新しい。フルサイズHDMIがあるので、外部モニタやプロジェクタにつなぎやすい。画面が正方形なので、横長のアプリは窮屈になる。

#hardware #linux #raspberry-pi

## 出典

- [HackberryPi_CM5_9900 - Elecrow](https://www.elecrow.com/hackberrypi-cm5-9900.html)
- [ZitaoTech/HackberryPiCM5 - GitHub](https://github.com/ZitaoTech/HackberryPiCM5)
- [HackberryPi CM5 前から欲しかったものを購入してしまった](https://sfnews42.com/hackberrypi-cm5/)
- [Pocket computers - Atomic Creations](https://atomiccreations.co/blogs/news/pocket-computers)
- [HackberryPi CM5 - 購入者のブログ](https://nekomemo2.jugem.jp/?eid=2096)
- [CM5 技適認証 総務省登録完了](https://www.atmos-hamamatsu.com/arrivals/?mode=detail&article=18)
