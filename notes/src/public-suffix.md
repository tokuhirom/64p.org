---
created: 2027-01-01 22:53
updated: 2027-01-01 22:54
---
# パブリックサフィックス (Public Suffix List)

`com`や`co.jp`のように、その直下に一般の利用者が名前を登録できるドメインの末尾。eTLD(effective TLD)とも呼ぶ。1つ左のラベルまで含めたものが登録可能ドメイン(registrable domain、eTLD+1)で、Webではこれが「同じサイト」の単位になる。

| ホスト名 | パブリックサフィックス | 登録可能ドメイン |
|---|---|---|
| `www.example.com` | `com` | `example.com` |
| `www.example.co.jp` | `co.jp` | `example.co.jp` |
| `alice.github.io` | `github.io` | `alice.github.io` |

ドットの数では決められず、計算で求める方法もない。そのため、Public Suffix List(PSL)という一覧表を参照する。Mozillaのプロジェクトとして始まり、ボランティアが保守している。

## 使われる場面

- **Cookieの設定範囲**: `Domain=co.jp`のようなCookieを拒否し、無関係なサイトへCookieが届くのを防ぐ。
- **SameSiteの判定**: [[samesite-cookie|SameSite]]のサイトは、スキームと登録可能ドメインの組。`http`と`https`は別サイト、ポート違いは同じサイトになる。
- **DMARCの組織ドメイン**: [[dmarc|DMARC]]の旧仕様(RFC 7489)がPSLの利用に触れていた。受信側ごとに違う一覧を使う恐れがあり、RFC 9989ではDNS Tree Walkに変わった。

## 一覧の書式

1行に1規則で、最も長く一致した規則を使う。

- `*.kawasaki.jp` — `*`は左端のラベル1つ分に一致する。`foo.kawasaki.jp`自体がパブリックサフィックスになる。
- `!city.kawasaki.jp` — `!`はワイルドカードの例外で、ほかの規則より優先される。`city.kawasaki.jp`は登録可能ドメインとして扱われ、Cookieを設定できる。

## ICANNとPRIVATEの2区分

- **ICANN**: `com`、`jp`、`co.jp`など、レジストリが管理する本来の登録単位。
- **PRIVATE**: 民間の事業者が、互いに信頼関係のない利用者へサブドメインを配っているドメイン。`github.io`、`pages.dev`、`workers.dev`、`vercel.app`、`herokuapp.com`などが載っている。

PRIVATEに載ることで、`alice.github.io`と`bob.github.io`は別サイトになり、片方が`Domain=github.io`のCookieで他方に干渉することもできない。利用者にサブドメインを配るサービスを作るなら、登録を検討する対象になる。裏を返すと、載っていないドメインの配下は全員が同じサイトとして扱われ、SameSiteは利用者間の[[csrf|CSRF]]を防がない。

## 運用上の注意

- **反映の遅れ**: ブラウザやライブラリは一覧の写しを取り込むので、変更が届く時期はまちまち。登録も取り消しもすぐには効かない。
- **既存のCookieへの影響**: 自分のドメインが載ると、そのドメインを`Domain`に指定したCookieは使えなくなる。[[rfc-10025|RFC 10025]]は、保存済みのCookieも送らない手順にしている。
- **安全の証明ではない**: 掲載は事業者や配下のサイトの信頼性を示すものではない、とPSL自身が明記している。

## 出典

- [Public Suffix List](https://publicsuffix.org/) / [publicsuffix/list (README)](https://github.com/publicsuffix/list)
- [PSLの書式](https://github.com/publicsuffix/list/blob/main/docs/format.md) / [登録ガイドライン](https://github.com/publicsuffix/list/blob/main/docs/guidelines.md)
- [Site - MDN](https://developer.mozilla.org/en-US/docs/Glossary/Site)
- [golang.org/x/net/publicsuffix](https://pkg.go.dev/golang.org/x/net/publicsuffix)
- [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.txt) 2.3、5.7、5.8.3、8.9
- [RFC 9989 (DMARC)](https://www.rfc-editor.org/rfc/rfc9989.txt) 4.10

#dns #cookie #security #web
