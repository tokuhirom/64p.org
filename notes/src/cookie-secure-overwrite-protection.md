---
created: 2027-01-01 22:42
updated: 2027-01-01 22:42
---
# Secure付きCookieの上書き保護

`Secure`属性は、もともと「安全な接続でだけ送る」という機密性のための指定だった。旧RFC 6265では、平文HTTPの応答から`Secure`付きCookieを上書きでき、完全性は守られないと明記されていた。[[rfc-10025|RFC 10025]]では設定側にも制限が入った。

安全でない接続から届いた`Set-Cookie`は、次の場合に無視される。

- `Secure`が付いている。
- `Secure`は付いていないが、既存の`Secure`付きCookieと重なる。重なるとは、名前が同じ、ドメインの一方が他方を含む、新しいCookieのパスが既存のパスと同じかその配下、をすべて満たすこと。

## パスの判定は片方向

既存が`Secure`付きの`a`(`Path=/login`)のとき、平文HTTPから同名の`a`を設定しようとすると次のようになる。

| 新しいCookieのパス | 結果 |
|---|---|
| `/login`、`/login/en` | 無視される |
| `/`、`/foo` | 設定できる |

既存のCookieに覆いかぶさるものだけを防ぐ設計で、Cookie固定攻撃の緩和が目的。同名のCookieが別パスに入る余地は残るので、確実に守りたいものは[[cookie-name-prefixes|`__Host-`]]にする。

## 「安全な接続」の定義

何を安全とみなすかはユーザーエージェントに任されている。RFCは典型例として、TLSを使う接続と、信頼できるホストへの接続を挙げる。多くのブラウザが`localhost`を信頼できるホストとみなす、という例も載っている。

## 出典

- [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.txt) 5.7、5.8.3
- [RFC 6265](https://www.rfc-editor.org/rfc/rfc6265.txt) 4.1.2.5

#cookie #http #security #web
