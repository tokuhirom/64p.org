---
created: 2026-12-31 20:57
updated: 2026-12-31 21:27
---
# uConsole (ClockworkPi)

5インチ画面と74キーのキーボードが付いた、携帯Linux機の組み立てキット。頭脳はモジュール式で、Raspberry Pi CM4が標準的な選択肢。2022年10月に発表され、2023年7月から出荷されている。

## スペック

| 項目 | 内容 |
|---|---|
| コア | Raspberry Pi CM4 (Cortex-A72 ×4、1.5GHz、RAM 4GB) など |
| 画面 | 5インチ 1280×720 IPS |
| キーボード | 74キー、バックライト、小型トラックボール、ゲームボタン |
| 無線 | Wi-Fi 802.11ac、Bluetooth 5.0。4G/LTEモジュールを追加可 |
| 映像出力 | micro HDMI |
| USB | USB 2.0 ×1、充電用USB-C |
| ストレージ | microSD |
| 電池 | 18650 ×2 (**別売**) |
| サイズ | 約170×130×26mm |
| 重さ | **548g** (CM4 + 4G版、18650を2本込み、購入者の実測) |

別の購入者の実測は613g (うち電池が約100g)。使っていないスタンドとねじを外すと約20g軽くなったとのこと。公式ページに重さの記載はない。

[[raspberry-pi-compute-module-zero|CM0]]は基板にはんだ付けする別形状なので、CM4の代わりに挿すことはできない。CM5はコミュニティのパッチで動く。

## バッテリーもち

使い方とセルで大きく変わる。

| 構成 | 条件 | 時間 |
|---|---|---|
| CM4、3500mAh ×2 | 普段使い (レビュー) | 約3〜4時間 |
| CM4、3400mAh ×2 | ブラウザ、メール、短い動画 | 約2.5〜3時間 |
| CM4、3500mAh ×2 | フォーラムの報告 | 約5〜6時間 |
| CM5、3000mAh ×2 | 軽い使い方 / 活発な使い方 | 約3.5時間 / 約90分 |

- CM4でWi-Fiオン、低クロック時の電流は約600mA (4V、約2.4W)。全コア全負荷では約6W。
- 画面の明かりを0、Wi-FiとBluetoothを切ったアイドルで1.94W、6000mAhなら約11.4時間という予測値もある。実用時の目安にはならない。
- 4Gモジュールは消費が大きい。
- CM4には実用的なスリープがなく、使わないときは電源を切る運用になる。

## 値段と納期

- 直販キットは、CM4なしで129ドル、CM4込みで249ドル (販売業者Atomic Creationsのブログによる、2026年9月時点)。公式の商品ページでは129ドルの表示と、CM4が「Optional」であることまで確認した。買うときは購入画面のCoreの選択肢で確かめること。
- 2025年のレビューでは、CM4なしのキットを買って、CM4 Liteを別に用意していた。
- 公式の納期目安は約90営業日。フォーラムでは、直販で約7〜9か月かかった報告が複数ある (2025年8〜10月の注文分など)。
- 販売店やAliExpress経由で、数週間以内に届いた例もある。

## 日本での入手と技適

- 国内の正規取扱店は見つからなかった。直販から個人輸入する。
- 日本の購入者の例では、本体とは別に、輸入時の税と手数料で2,500〜3,000円ほどかかっている。
- 日本からの注文で、2023年11月に頼んで9か月以上かかった例がある。
- 無線はCM4が担い、Raspberry PiはCM4の日本向け証明書を公開している。uConsoleとしての技適表示や、付属の高利得アンテナを含めた扱いは確認できていない。
- 4G/LTEモジュールの技適も確認できていない。総務省の180日の特例制度はLTEが対象外なので、日本で使うならWi-Fi版が無難。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

画面とメモリに余裕があり、小さなノートPCに近い使い方ができる。その分、重くて大きい。

#hardware #linux #raspberry-pi #clockworkpi

## 出典

- [uConsole - ClockworkPi](https://www.clockworkpi.com/uconsole)
- [uConsole Kit RPI-CM4 Lite - ClockworkPi](https://www.clockworkpi.com/product-page/uconsole-kit-rpi-cm4-lite)
- [Pocket computers - Atomic Creations](https://atomiccreations.co/blogs/news/pocket-computers)
- [uConsole - Wikipedia](https://en.wikipedia.org/wiki/UConsole)
- [ClockworkPi uConsole: 開封の儀と簡単レビュー - RemoteRoom](https://remoteroom.jp/diary/2023-07-17/)
- [Weight Reduction of the uConsole - ClockworkPi forum](https://forum.clockworkpi.com/t/weight-reduction-of-the-uconsole/21676)
- [Clockwork Pi uConsole CM4: A Review - #! code](https://www.hashbangcode.com/article/clockwork-pi-uconsole-cm4-review)
- [uConsole Review: CM5 and RF Board - M0MNF](https://m0mnf.com/reviews/uconsole.php)
- [Battery life - ClockworkPi forum](https://forum.clockworkpi.com/t/battery-life-how-to-get-most-out-of-battery/16048)
- [Power consumption - ClockworkPi forum](https://forum.clockworkpi.com/t/power-consumption/17052)
- [Increasing run-time - ClockworkPi forum](https://forum.clockworkpi.com/t/increasing-run-time/11316)
- [Nearly 6 months later - ClockworkPi forum](https://forum.clockworkpi.com/t/nearly-6-months-later-still-no-updates-on-shipping/22373)
- [uConsole - 05 - 関税？](https://obally.hatenablog.com/entry/2025/05/11/104103)
- [uConsoleの話 - 久道秀作](https://note.com/kudoshusak/n/nf126fb7dcdf1)
- [CM4の日本向け証明書 - Raspberry Pi](https://pip.raspberrypi.com/categories/642-japan)
