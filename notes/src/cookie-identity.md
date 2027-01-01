---
created: 2027-01-01 22:42
updated: 2027-01-01 22:42
---
# Cookieの同一性

新しいCookieが既存のものを置き換えるか、別物として並ぶかの判定。[[rfc-10025|RFC 10025]]では、次の4つがすべて一致したときに同じCookieとみなす。

- 名前
- ドメイン
- パス
- host-onlyかどうか(`Domain`属性なしで設定されたか)

旧RFC 6265は前の3つだけで判定していた。

## Domainの有無を変えると二重になる

`https://site.example/`から次の順に設定した場合、ドメインはどちらも`site.example`だが、host-onlyかどうかが違う。

```http
Set-Cookie: SID=old; Path=/
Set-Cookie: SID=new; Path=/; Domain=site.example
```

旧RFCの規則では後者が前者を置き換える。RFC 10025では両方残り、`site.example`へのリクエストには両方付く。

```http
Cookie: SID=old; SID=new
```

パスの長さが同じなら、作成が古いほうを先に並べることが推奨されている。ただし全ブラウザがこの順とは限らず、サーバーは順序に依存すべきでないとされている。先頭の値を採用する実装だと、古い値を読み続けることになる。

## 消すとき

削除は、過去の`Expires`を付けた同じCookieで上書きする操作なので、同一性の条件が揃わないと消えない。`Domain`なしで作ったものは`Domain`なしで、`Domain`付きなら同じ`Domain`と`Path`で消す。`Domain`の有無を切り替えるときは、新しいCookieの発行と同時に古いほうを消すか、Cookie名を変えるのが安全だと思う。

ただし、同じ名前の`Set-Cookie`を1つのレスポンスに複数入れることは、サーバー側の規則で禁止されている。発行と削除を同名で同時に行うとこれに触れるので、規則に沿うなら名前を変えるほうがよい。

## 出典

- [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.txt) 3.1、4.1.1、4.2.2、5.7、5.8.3
- [RFC 6265](https://www.rfc-editor.org/rfc/rfc6265.txt) 5.3

#cookie #http #web
