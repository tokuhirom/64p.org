---
created: 2026-12-31 21:27
updated: 2026-12-31 21:27
---
# PocketTerm35 (Waveshare)

普通のRaspberry Pi 5またはPi 4Bをそのまま中に入れて使う、3.5インチ画面の携帯Linux端末。67キーのシリコンキーボード、十字キー、有線LANが付く。2026年4月発売。

## スペック

| 項目 | 内容 |
|---|---|
| コア | Raspberry Pi 5またはPi 4B (Compute Moduleではなく通常の基板) |
| 画面 | 3.5インチ 640×480 IPS、タッチ |
| 端子 | Gigabit Ethernet、USB 3.0、USB 2.0、USB-C (給電)、3.5mm |
| 電池 | 5000mAh (構成により付属か別売)。給電しながら使える |
| サイズ | 168.5×93.5×37mm |
| 重さ | **公式の記載なし。実測も見つからず** |

外部モニタ用のHDMI端子は外に出ていない、と購入者が報告している。プレゼンなどで外部画面につなぐ用途では注意。

## 構成と値段

| 型番 | Pi | 電池 |
|---|---|---|
| PocketTerm35-Pi5 | Pi 5 1GB付き、148.99ドル (2026年4月) | 付属 |
| PocketTerm35-Pi4 | Pi 4B 2GB付き、179.99ドル (同) | 付属 |
| PocketTerm35-RPI-ACCE | なし | 付属 (公式の表記では選択式) |
| PocketTerm35-RPI-ACCE-EN | なし | なし |

直販の価格帯は87.99〜181.99ドル。

## バッテリーもち

公式の時間表記はない。Pi 5版の購入者の感想は次のとおりで、短い。

- 体感で1時間もたなかった。
- 計測はしていないが、実用で1〜2時間。

## 使う前に知っておくこと

- 別に買った電池は、コネクタの極性が逆だった例がある。線の色で判断せず、テスターで確認してからつなぐ。
- Pi 5版はかなり熱くなる。
- Piをシャットダウンしたあと、端末側の電源も切る必要がある。
- 裏蓋を勢いよく開けると、スピーカーの線が切れるおそれがある。

## 日本での入手と技適

- 大阪の[シリコンハウス共立](https://x.com/kyohritsu/status/2098692596768092268)が、Piも電池も付かないRPI-ACCE-ENを24,200円で入荷している。Amazon.co.jpにもPi 5版の商品ページがある (価格と在庫は未確認)。
- 無線はRaspberry Pi本体が担う。Pi 5の技適番号は020-230329。国内で買ったPiを入れる構成が分かりやすい。端末としての技適表示は確認できていない。

## [[pocket-keyboard-computers|キーボード付き携帯端末]]の中での位置づけ

手持ちのRaspberry Piを使い回せて、有線LANとUSB 3.0がそのまま使えるのが強み。電池もちはLinux機のなかでも短い部類なので、給電しながら使う前提で考えるとよい。

#hardware #linux #raspberry-pi

## 出典

- [PocketTerm35 - Waveshare](https://www.waveshare.com/pocketterm35.htm)
- [PocketTerm35 - Waveshare Docs](https://docs.waveshare.com/PocketTerm35)
- [PocketTerm35 - CNX Software](https://www.cnx-software.com/2026/04/14/pocketterm35-a-raspberry-pi-4-5-based-handheld-linux-terminal-with-3-5-inch-touch-display-and-built-in-keyboard/)
- [PocketTerm35が149ドルで発売 - デイリーガジェット](https://daily-gadget.net/umpc/112325/)
- [PocketTerm35-Pi5購入レビュー - Paws and Power](https://pawsandpower.hatenablog.com/entry/2026/06/28/141655)
- [PocketTerm35 Hands-on #1 - ton-technotes](https://ton-technotes.com/en/blog/2026-05-06-pocketterm35-review-01-unboxing/)
- [Raspberry Pi 5の技適の進捗ウォッチ - あっきぃ日誌](https://akkiesoft.hatenablog.jp/entry/20240115/1705287573)
- 共立の入荷情報は、検索結果に出た投稿の本文で確認。
