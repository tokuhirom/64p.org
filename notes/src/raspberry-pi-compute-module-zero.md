---
created: 2026-12-31 20:35
updated: 2026-12-31 20:35
---
# Raspberry Pi Compute Module 0 (CM0)

Raspberry Pi Zero 2 Wと同じRP3A0を、基板に直接はんだ付けできる39×33mmのモジュールにしたもの。中国のOEM向けに2025年9月に発表された。[[cardputer-zero|Cardputer Zero]]の心臓部。

## スペック

- Cortex-A53 ×4、1GHz。RAMは512MB LPDDR2。
- eMMCはなし / 8GB / 16GB。
- Wi-Fi 4 (2.4GHz) とBluetoothはオプション。
- H.264の1080p30デコードとエンコード。HDMI、CSI、DSI、USB 2.0、GPIO 28本。

性能は同じチップのZero 2 Wと実質同じ。Jeff Geerlingの試用では、512MBのRAMでChromiumはほぼ使えなかったとのこと。

## 中国以外で手に入りにくい理由

発表時、Eben Uptonは中国のOEM市場に特化した製品だと説明し、国外で売る予定は当面ないとしていた。Raspberry Piのエンジニアによると、LPDDR2の供給が限られていて、Zero 2 Wと取り合いになるのが背景にある。

価格は発表時に約18ドルからと報じられた。2026年4月には、AliExpressで無線付き8GB版が33ドル台から売られていたが、非公式ルートなのでサポートや保証は期待できない。

単体では買いにくいので、Cardputer Zeroのような組み込み済みの製品が入手経路になる。

#hardware #raspberry-pi

## 出典

- [Compute Module Zero - Raspberry Pi](https://www.raspberrypi.com/products/compute-module-zero/)
- [CM0 - a new Raspberry Pi you can't buy - Jeff Geerling](https://www.jeffgeerling.com/blog/2025/cm0-new-raspberry-pi-you-cant-buy/)
- [Raspberry Pi Unveils the $18 Compute Module 0 - Hackster.io](https://www.hackster.io/news/raspberry-pi-unveils-the-18-compute-module-0-but-only-for-chinese-customers-for-now-913bf59ab6cc)
- [Raspberry Pi CM0 is now sold for $33 and up on AliExpress - CNX Software](https://www.cnx-software.com/2026/04/27/raspberry-pi-cm0-system-on-module-is-now-sold-for-33-and-up-on-aliexpress/)
