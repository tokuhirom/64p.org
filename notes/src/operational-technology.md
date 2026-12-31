---
created: 2026-12-31 22:28
updated: 2026-12-31 22:28
---
# OT（Operational Technology、制御・運用技術）

設備やプロセスを監視・制御して、物理的な環境に直接働きかけるシステムや機器の総称。工場の生産ライン、発電所、水道、パイプラインなどを動かしている側の技術で、情報を扱うITと対比して使われる。

NIST SP 800-82 Rev. 3 は、産業用制御システム（ICS）のほか、ビルオートメーション、交通システム、入退室などの物理アクセス制御、物理環境の監視・計測システムも例に挙げている。ICSはOTの一部という関係。

## 構成要素

- **PLC**（Programmable Logic Controller） — センサーの入力を受けて機器を動かす制御装置。SCADAやDCSの部品としても使われる
- **DCS**（Distributed Control System） — 同じ拠点内の生産システムを制御する
- **SCADA**（Supervisory Control and Data Acquisition） — 広い範囲に散らばった設備のデータを集めて、集中的に監視・制御する
- **HMI**（Human-Machine Interface） — オペレーターが監視・操作する画面

## ITとの違い

NIST SP 800-82 Rev. 3 の比較表から抜粋。

| | IT | OT |
| --- | --- | --- |
| 性能 | リアルタイム性は不要。遅延やジッターは許容できる | リアルタイム。遅延やジッターは許容できない |
| 可用性 | 再起動してもよい | 再起動できないことが多い。停止は数日〜数週間前から計画する |
| 優先するもの | データの機密性と完全性 | 人の安全、次にプロセスの保護 |
| 変更 | すぐ適用する。自動化もしやすい | 十分に試験して段階的に入れる。サポート切れのOSが残ることもある |
| 機器の寿命 | 3〜5年 | 10〜15年 |

「脆弱性が出たらすぐパッチを当てて再起動」というITの常識がそのまま通用しない。機器のメモリや計算能力に余裕がなく、セキュリティ機能を後から足せないこともある。

## IT/OT境界

ネットワークの階層分けには、1990年代にパデュー大学で作られた **Purdueモデル** がよく使われる。

```mermaid
flowchart TB
  L45["レベル4〜5: 社内IT (業務システム、ERP)"]
  DMZ["DMZ"]
  L3["レベル3: 製造オペレーション (MES)"]
  L2["レベル2: 監視制御 (SCADA、HMI)"]
  L1["レベル1: 基本制御 (PLC)"]
  L0["レベル0: 物理プロセス (センサー、アクチュエーター)"]
  L45 <--> DMZ <--> L3 <--> L2 <--> L1 <--> L0
```

ITとOTの間にDMZを挟み、社内ネットワークとOTが直接通信しないようにする。ITに侵入されても、OTまで到達させないための構成。

## 攻撃されると物理的な被害になる

IPAがまとめている事例から。

- 2010年 **Stuxnet** — 核燃料施設を狙った、制御システムを標的とする世界初のマルウェア
- 2015年・2016年 ウクライナ — 電力設備への攻撃で大規模停電
- 2017年 — プラントの安全計装システムがマルウェアに感染し、操業停止
- 2021年 米国の水道局 — 薬液の投入量を遠隔操作で変更された。飲料水の汚染は未遂
- 2021年 米国の燃料パイプライン — [[ransomware|ランサムウェア]]で操業停止

最後のパイプラインの件では、CISAによるとランサムウェアが入ったのはIT側で、OTが直接影響を受けた形跡はなかった。会社が安全のために一部のOTを自分で切り離している。OTに侵入されなくても、ITの被害で物理的な操業が止まることがある。

## AIワームと日本のOT

このノートを書くきっかけになった[ラックのブログ記事](https://devblog.lac.co.jp/entry/20261218)の主張。

- 日本のOTはインターネットとの接点が少なく、「無菌室」のように隔離されてきたので、比較的安全だった
- しかし、LLMを内蔵して攻撃手法をその場で考えながら自己増殖するAIワームが、限られたIT/OT境界も突破する時が来るかもしれない
- 要塞化だけに頼るより、ITから切り離した状態でも操業を続けられる **縮退運転** を整理し、発動の判断基準を決めて訓練しておくのが現実的

CISAも上記のパイプラインの件を受けた勧告で、ITが侵害されてもOTを必要な能力で動かし続けられるようにし、手動制御を定期的に試験することを勧めている。

#security #ot

## 出典

- [AIワームが工場を爆発させる - ラック・セキュリティごった煮ブログ](https://devblog.lac.co.jp/entry/20261218)
- [NIST SP 800-82 Rev. 3: Guide to Operational Technology (OT) Security (PDF)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf)
- [NIST Publishes SP 800-82, Revision 3](https://csrc.nist.gov/News/2023/NIST-publishes-SP-800-82-Revision-3)
- [What Is the Purdue Model? | Fortinet](https://www.fortinet.com/resources/cyberglossary/purdue-model)
- [制御システムのインシデント事例 | IPA](https://www.ipa.go.jp/security/controlsystem/incident.html)
- [DarkSide Ransomware: Best Practices for Preventing Business Disruption (AA21-131A) | CISA](https://www.cisa.gov/ncas/alerts/aa21-131a)
