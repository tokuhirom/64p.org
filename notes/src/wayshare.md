---
created: 2027-01-02 20:07
updated: 2027-01-02 20:07
---
# WayShare

[[hyprland|Hyprland]]のデスクトップを、Mac標準の[[macos-screen-sharing|画面共有]]アプリやRDPクライアントから操作できるようにするサーバー。**Mac側に何も入れなくてよい**。Wes Grimesが開発し、Apache License 2.0。[[omarchy|Omarchy]]のパッケージにもなっている。

## 特徴

- Macの画面共有から接続する (TCP 5900)。RDPも初期状態で有効 (TCP 3389) で、Windows AppやFreeRDPからもつながる。
- Appleの「高パフォーマンス」モードに対応し、HEVC映像と音声をSRTPで送る。同時に1接続まで。
- エンコードはVA-API。使えなければx265 (CPU) になる。**NVENCは非対応**なので、NVIDIA機はCPUエンコードになる。[[echo-remote-desktop|Echo]]はNVIDIA GPU必須なので、ちょうど逆。

## 注意点

- 標準モードの画面とクリップボードは暗号化されない。[[tailscale|Tailscale]]などのVPN越しに使うのが安全。
- Hyprland 0.56以降とsystemdが必要。
- Intel N100機での検証では、高パフォーマンスモードで4Kが約7fps、1920×1080が30fps。

## 導入

```sh
omarchy pkg add wayshare
wayshare setup
```

READMEによると、Omarchyのパッケージは今のところedgeチャンネルだけ。stableでは公式のインストールスクリプトかmiseで入れる。

他のツールとの違いは[[remote-desktop-tools|リモートデスクトップツールの比較]]を参照。

#remote-desktop #omarchy #hyprland #wayland

## 出典

- [wesleygrimes/wayshare - GitHub](https://github.com/wesleygrimes/wayshare)
- [High Performance mode - WayShare](https://github.com/wesleygrimes/wayshare/blob/main/docs/high-performance.md)
- [Security - WayShare](https://github.com/wesleygrimes/wayshare/blob/main/docs/security.md)
- [How to Control an Omarchy PC from a Mac with WayShare](https://www.starryhope.com/linux/wayshare-mac-screen-sharing/)
