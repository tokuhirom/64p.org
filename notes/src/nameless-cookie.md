---
created: 2027-01-01 22:42
updated: 2027-01-01 22:42
---
# 名前なしCookie

`=`を含まない`Set-Cookie`から作られる、名前が空のCookie。

```http
Set-Cookie: token
```

旧RFC 6265では、`=`がない場合も名前が空の場合も、`Set-Cookie`全体を無視する決まりだった。[[rfc-10025|RFC 10025]]では、名前が空で値が`token`のCookieとして保存する。送り返すときは`=`を付けず、値だけを出力する。

```http
Cookie: token
```

名前も値も空なら拒否される。

## 接頭辞のなりすまし対策

値だけが出力されるので、値を`__Host-SID=evil`にすると、サーバーからは`__Host-SID`という名前のCookieに見えてしまう。

```http
Set-Cookie: =__Host-SID=evil
```

これを防ぐため、名前が空で値が`__Secure-`または`__Host-`で始まるCookieは拒否される(大文字小文字は区別しない)。[[cookie-name-prefixes|接頭辞]]の保証を守るための規則。

## サーバーは作らない

ブラウザは受け入れるが、サーバーが名前なしCookieを発行することは禁止されている。送り返されるときの形が予測できないため。受け入れ側は寛容に、作る側は厳格に、という使い分けになっている。

## 出典

- [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.txt) 4.1.1、5.6、5.7、5.8.3
- [RFC 6265](https://www.rfc-editor.org/rfc/rfc6265.txt) 5.2

#cookie #http #security #web
