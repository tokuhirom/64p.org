---
created: 2027-01-02 21:33
updated: 2027-01-02 21:33
---
# 電子ペーパー付きマイコン端末の比較 (reTerminal / M5Paper / T-Deck Pro など)

[[e-paper|電子ペーパー]]とマイコン (ESP32やRaspberry Pi Pico系) が最初から一体になった、自分でプログラムを書ける端末の見取り図。はんだ付けも画面の配線もいらない。2027-01-02時点。

## キーボードなし

| 機種 | 画面 | 全面の書き換え | マイコン | 電池 | 価格 |
|---|---|---|---|---|---|
| [[reterminal-e-series|reTerminal E1001]] | 7.5型 白黒 800×480 | 2〜5秒 | ESP32-S3 | 2000mAh | 14,773円 |
| [[reterminal-e-series|reTerminal E1002]] | 7.3型 カラー 800×480 | 15〜20秒 | ESP32-S3 | 2000mAh | 20,383円 |
| [[m5paper|M5PaperS3]] | 4.7型 16階調 960×540、タッチ | 未確認 | ESP32-S3 | 1800mAh | 11,055円 |
| [[m5paper|M5Paper Color]] | 4型 カラー 600×400 | 15〜30秒 | ESP32-S3 | 1250mAh | 15,818円 |
| [[inky-frame|Inky Frame 7.3]] | 7.3型 カラー 800×480 | 20〜25秒 | Pico 2 W | 別売 (単3×3) | 94.5ポンド |
| [[badger-2350|Badger 2350]] | 2.7型 4階調 264×176 | 未確認 | RP2350 | 1000mAh | 69ドル |

円の価格はスイッチサイエンスの税込。カラーの3機種の画面は、どれもE InkのSpectra 6。

## キーボード付き

| 機種 | 画面 | マイコン | 電池 | 価格 | 形 |
|---|---|---|---|---|---|
| [[lilygo-t-deck-pro|T-Deck Pro]] | 3.1型 320×240、タッチ | ESP32-S3 + LoRa、GPS | 1400mAh | 約85〜103ドル | 手のひら |
| [[pocketmage|PocketMage]] | 3.1型 320×240 + 有機EL | ESP32-S3 | 1200mAh | キット185ドル、完成品235ドル | 手のひら |
| [[zerowriter|Zerowriter Ink]] | 5.2型 1280×720 | ESP32 | 5000mAh | 279ドル | 机に置く |
| [[zerowriter|Zerowriter Fold]] | 6型、ライト付き | 未確認 | 50〜100時間 (公称) | 289ドル | 机に置く、折りたたみ |

Pico系でキーボード一体の製品は、探した範囲では見つからなかった。画面が電子ペーパーでなくてよければ[[picocalc|PicoCalc]]がある。

## 日本での買いやすさと技適

| 機種 | 日本での入手 | 技適 |
|---|---|---|
| reTerminal E1002 | ◎ スイッチサイエンスに在庫11台 | 公式WikiにTELEC認証の記載あり。番号は未確認 |
| reTerminal E1001 | △ スイッチサイエンスは売り切れ | 同上 |
| M5PaperS3 | △ スイッチサイエンスは売り切れ (在庫限り) | 公式ドキュメントにMIC認証の記載あり。番号は未確認 |
| M5Paper Color | △ スイッチサイエンスは売り切れ | 確認できず |
| T-Deck Pro | △ 公式直販は売り切れ。国内店は未確認 | 証明書あり (211-250704)。4G版は要注意 |
| Inky Frame、Badger 2350 | △ 英Pimoroniなどから個人輸入。国内店は未確認 | 確認できず |
| PocketMage | △ 2027年3月末から発送予定 | 確認できず |
| Zerowriter | △ 直販 | 確認できず |

技適の調べ方や特例制度は[[pocket-keyboard-computers|キーボード付き携帯端末の比較]]にまとめてある。

## 選び方

- **壁や机に置いて天気や予定を出す**: [[reterminal-e-series|reTerminal]]。公称で3か月もち、ESPHomeにも対応する。こまめに更新するなら白黒のE1001、写真や色分けを見せたいならE1002。
- **手に持ってタッチで操作する**: [[m5paper|M5PaperS3]]。在庫探しからになる。
- **Picoで遊ぶ**: 置くなら[[inky-frame|Inky Frame]]、身につけるなら[[badger-2350|Badger 2350]]。
- **キーボード付きでプログラムを書いて遊ぶ**: [[lilygo-t-deck-pro|T-Deck Pro]]。
- **PDAとして使う**: [[pocketmage|PocketMage]]。
- **長い文章を書く**: [[zerowriter|Zerowriter]]。

カラーは1回の書き換えに15〜30秒かかる。数分おきに更新する用途やボタン操作には、白黒が向く。

#hardware #electronics #moc

## 出典

機種ごとの数字の出典は、それぞれのノートに記載。
