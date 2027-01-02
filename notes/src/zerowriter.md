---
created: 2027-01-02 21:33
updated: 2027-01-02 21:33
---
# Zerowriter (Ink / Fold)

[[e-paper|電子ペーパー]]と61キーのメカニカルキーボードを組み合わせた、文章を書くことに絞ったワープロ。ポケットに入れる大きさではなく、机や膝に置いて両手で打つ。

## スペック

| 項目 | Zerowriter Ink | Zerowriter Fold |
|---|---|---|
| 画面 | 5.2インチ 1280×720 | 6インチ、明るさを変えられるフロントライト付き |
| キーボード | 61キー、Kailh Choc Pro Red | 61キー、Kailh Choc Pro Red (交換可) |
| 形 | 一枚板 | 折りたたみ |
| マイコン | ESP32 | 未確認 |
| 電池 | 5000mAh (交換可) | 50〜100時間 (公称) |
| サイズ | 300×195×15mm | 約305×127×32mm |
| 重さ | **未確認** | **約900g未満** |
| 価格 | 279ドル | 289ドル |

Inkは現在Ink+として売られている。上の数字はInkの発売時の記事のもので、Ink+との違いは確認できていない。

## 自作・改造

Inkは、電子ペーパー付きESP32ボードのInkplate 5が土台で、ソフトはArduinoで書かれている。ソースはGitHubにある。FoldのOSもソースを公開する予定とされている。

## 日本での入手と技適

- InkはCrowd Supply、Foldは公式サイトで予約を受け付けている。送料と関税は別。
- Foldの出荷時期は情報によって違う。公式サイトはKickstarterの支援者向けが2026年12月からで、サイトでの注文はその後。記事では2027年1月や3月としている。
- 技適は確認できていない。

## [[e-paper-microcontroller-devices|電子ペーパー付きマイコン端末]]の中での位置づけ

長い文章を打つための機種。持ち歩くPDAなら[[pocketmage|PocketMage]]。

#hardware #esp32 #keyboard

## 出典

- [Zerowriter](https://zerowriter.ink/)
- [Zerowriter Ink - Crowd Supply](https://crowdsupply.com/zerowriter/zerowriter-ink)
- [zerowriter/zerowriter_ink - GitHub](https://github.com/zerowriter/zerowriter_ink)
- [Zerowriter Ink is now shipping - Liliputing](https://liliputing.com/zerowriter-ink-is-now-shipping-an-open-source-e-ink-word-processor-with-a-mechanical-keyboard/)
- [Zerowriter Fold - Liliputing](https://liliputing.com/zerwriter-fold-distraction-free-writing-device-has-an-e-ink-display-mechanical-keyboard-and-clamshell-design-crowdfunding/)
- [Zerowriter Fold - Notebookcheck](https://www.notebookcheck.net/Zerowriter-Fold-Modern-e-ink-typewriter-debuts-with-100-hour-battery-life.1302723.0.html)
