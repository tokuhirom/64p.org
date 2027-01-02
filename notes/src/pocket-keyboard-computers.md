---
created: 2026-12-31 20:57
updated: 2027-01-02 21:33
---
# キーボード付き携帯端末の比較 (Cardputer / uConsole / PocketTerm35 など)

物理キーボード付きで持ち歩ける、ホビー向け小型端末の見取り図。2026-12-31時点 (T-Deck ProとPocketMageは2027-01-02)。

## Linux機

| 機種 | 重さ (電池込み) | 電池もち | 画面 | RAM | 価格 |
|---|---|---|---|---|---|
| [[cardputer-zero|Cardputer Zero]] | **97g** | アイドル3時間46分、全負荷1時間20分 (実測) | 1.9型 320×170 | 512MB | 189ドル (海外販売店) |
| [[mecha-comet|Mecha Comet]] | **225g** (キーボード別) | 約7時間 (公称、出荷前) | 3.92型 1080×1240 | 2〜8GB | 239ドルから、キーボード25ドル |
| [[hackberrypi-cm5|HackberryPi CM5]] | **306g** | 普段使い3〜4時間 (公称) | 4型 720×720 | CM5次第 | 158ドル + CM5 |
| [[uconsole|uConsole]] (CM4) | **約550〜610g** | 普段使い3〜4時間 (レビュー) | 5型 1280×720 | 4GB | CM4なし129ドル、込み249ドル |
| [[pocketterm35|PocketTerm35]] (Pi 5) | **未確認** | 約1〜2時間 (体感) | 3.5型 640×480 | 1GBから | 148.99ドル (Pi 5 1GB込み) |
| [[mnt-pocket-reform|MNT Pocket Reform]] | **1100g** | 約4時間 (公称)、2〜5時間 (実測) | 7型 1920×1200 | 8〜32GB | 1,419ユーロから |

## マイコン機

| 機種 | 重さ (電池込み) | 電池もち | 画面 | 中身 | 価格 |
|---|---|---|---|---|---|
| [[cardputer|Cardputer-Adv]] | **81g** | 約10〜12時間 (計算値) | 1.14型 240×135 | ESP32-S3 | 約30ドル |
| [[lilygo-t-deck-plus|T-Deck Plus]] | **約153g** | 約12時間、多用すると1日に1〜2回充電 | 2.8型 320×240 | ESP32-S3 + LoRa、GPS | 約77ドル |
| [[lilygo-t-lora-pager|T-LoRa Pager]] | **未確認** | 約18時間 (画面消灯中心)、使い続けると5〜10時間 | 2.33型 480×222 | ESP32-S3 + LoRa、GPS、NFC | 約92ドル |
| [[lilygo-t-deck-pro|T-Deck Pro]] | **未確認** | 未確認 | 3.1型 320×240 電子ペーパー | ESP32-S3 + LoRa、GPS | 約85〜103ドル |
| [[pocketmage|PocketMage]] | **未確認** | 約7日 (公称、出荷前) | 3.1型 320×240 電子ペーパー + 有機EL | ESP32-S3 | キット185ドル、完成品235ドル |
| [[picocalc|PicoCalc]] | **約340g** | 約2日 (計算値) | 4型 320×320 | Raspberry Pi Pico | 89ドル |

## 日本での買いやすさと技適

| 機種 | 日本での入手 | 技適 |
|---|---|---|
| Cardputer-Adv | ◎ スイッチサイエンスで6,336円、在庫100個以上 | 番号は未確認。届いたら表示を確かめる |
| T-Deck Plus | ○ 千石電商で15,500円 | あり (211-240915) |
| T-LoRa Pager | ○ 千石電商で16,300円 | あり (211-250802) |
| PocketTerm35 | ○ シリコンハウス共立で24,200円 (Piと電池なし) | Pi 5はあり (020-230329)。端末の表示は未確認 |
| PicoCalc | △ ゲームガジェットで24,800円 (取り寄せ)、または直販 | 無線なしのPico Hなら不要 |
| Cardputer Zero | △ 国内代理店の販売は未確認 | あり (020-260249) |
| HackberryPi CM5 | △ Elecrowから個人輸入。CM5も別に用意 | CM5はあり (020-250058)。端末の表示は未確認 |
| T-Deck Pro | △ 公式直販は売り切れ。国内店は未確認 | あり (211-250704)。4Gは認証書に載っていない |
| PocketMage | △ 2027年3月末から発送予定 | 確認できず |
| uConsole | △ 直販から個人輸入。数か月かかった報告が多い | CM4の証明書はある。端末の表示と4G版は未確認 |
| MNT Pocket Reform | △ ベルリンの直販。日本への発送条件は未確認 | 確認できず |
| Mecha Comet | × 未出荷の予約販売 | 確認できず |

### 技適の見方

- 無線モジュールに技適があっても、**端末として表示があるかは別の話**。CM4内蔵の別製品で、本体にも書類にも技適の表示がなく問題になった例がある。モジュールの技適マークを、組み込んだ最終製品に表示することは認められている。
- 認証は出力やアンテナの条件込み。LILYGOの2機種の認証は923MHz・3mWで、LoRaチップ自体はもっと強い出力を出せる。送信設定を認証の範囲に合わせること。
- 表示を確認できない機種は、有線LANで使う、無線なしのCompute Moduleを選ぶ、といった避け方がある。
- 総務省の特例制度では、届出をすれば技適のないWi-FiやBluetooth機器を最長180日使える。個人でも届け出られるが、実験などの目的に限られる。LTEは対象外。920MHz帯のLoRaは、2026年の改正後の扱いを総務省に確認したほうがよい。
- 番号は販売店や個人の記事も参考にしている。買う前に[総務省の技適検索](https://www.tele.soumu.go.jp/giteki/SearchServlet?pageID=js01)で原本を確かめること。

## 数字の読み方

- **電池もちは条件が揃っていない。** 同じ条件で全機種を測った資料は見つからなかった。大まかな傾向として見ること。「計算値」は電池容量を消費電力で割った値で、実際には短くなる。
- 重さは、Zero、Adv、Comet、HackberryPi、Pocket Reformが公式値。PicoCalc、uConsole、T-Deck Plusは購入者やレビューの実測。

## 選び方

- **日本ですぐ買える** — [[cardputer|Cardputer-Adv]]。
- **ポケットに入れてLinuxを使う** — [[cardputer-zero|Cardputer Zero]]。軽さは圧倒的だが、電池は半日もたない。
- **外部モニタにつなぐ** — フルサイズHDMIのある[[hackberrypi-cm5|HackberryPi CM5]]。
- **横長の画面でLinux作業をする** — [[uconsole|uConsole]]。納期は長めに見る。
- **手持ちのRaspberry Piを使う** — [[pocketterm35|PocketTerm35]]。給電しながら使う前提で。
- **小型ノートPCとして使う** — [[mnt-pocket-reform|MNT Pocket Reform]]。
- **電池を気にせずプログラミングで遊ぶ** — [[picocalc|PicoCalc]]。
- **LoRaでメッシュ通信をする** — [[lilygo-t-deck-plus|T-Deck Plus]]。
- **電子ペーパーの画面で使う** — [[lilygo-t-deck-pro|T-Deck Pro]]か[[pocketmage|PocketMage]]。キーボードなしの機種も含めた比較は[[e-paper-microcontroller-devices|電子ペーパー付きマイコン端末の比較]]。

いま買えるLinux機は、どれも電池が数時間以内。長くもたせたいならマイコン機になる。

#hardware #moc

## 出典

機種ごとの数字の出典は、それぞれのノートに記載。ここだけの出典は次のとおり。

- [Cardputer Adv - スイッチサイエンス](https://www.switch-science.com/products/10737)
- [T-Deck Plus - 千石電商](https://www.sengoku.co.jp/mod/sgk_cart/detail.php?code=EEHD-6S8P)
- [T-LoRa Pager - 千石電商](https://www.sengoku.co.jp/mod/sgk_cart/detail.php?code=EEHD-6VYZ)
- [PicoCalc - ゲームガジェット](https://www.gamegadget.jp/product/1510)
- [CM5 技適認証 総務省登録完了](https://www.atmos-hamamatsu.com/arrivals/?mode=detail&article=18)
- [CM4の日本向け証明書 - Raspberry Pi](https://pip.raspberrypi.com/categories/642-japan)
- [Cutie Piがきたが……アレがない？ - あっきぃ日誌](https://akkiesoft.hatenablog.jp/entry/20220428/1651078379)
- [特例制度及び技適マーク等の表示について (総務省、2026年3月)](https://www8.cao.go.jp/kisei-kaikaku/kisei/meeting/wg/2501_04startup/260319/startup12_01.pdf)
- [技適未取得機器の特例制度](https://denpa-shinsei.jp/giteki-mitokutoku-tokurei/)
