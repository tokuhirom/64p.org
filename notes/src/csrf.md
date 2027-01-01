---
created: 2027-01-01 22:53
updated: 2027-01-01 22:54
---
# CSRF (クロスサイトリクエストフォージェリ)

ログイン中のユーザーのブラウザに、別のサイトから意図しないリクエストを送らせる攻撃。ブラウザが宛先のCookieを自動で付けるため、サーバーからは本人の操作と区別できない。送金、パスワード変更、権限付与など、状態を変える操作が狙われる。

```html
<!-- 攻撃者のページ。開いただけで送信される -->
<form action="https://bank.example/transfer" method="post">
  <input type="hidden" name="to" value="attacker">
</form>
<script>document.forms[0].submit()</script>
```

この例のようなPOSTは、Cookieが`SameSite=Lax`なら送信時にCookieが外れて失敗する。ただし後述の穴がある。

攻撃者は応答を読めなくても、リクエストが実行されれば目的を達する。HTMLフォームの送信はCORSのプリフライトの対象外なので、CORSの設定では止まらない。

## 対策

前提として、GETで状態を変えない。以下の対策の多くは、GETなどの安全なメソッドを素通しする。

| 方法 | 仕組み |
|---|---|
| CSRFトークン | セッションごとの推測できない値をフォームやヘッダーに載せ、サーバーで照合する |
| 署名付き二重送信Cookie | サーバーに状態を持たない方式。セッションに結び付けたHMACをトークンにして、フォームやヘッダーで送らせる |
| Fetch Metadata | ブラウザが付ける`Sec-Fetch-Site`を見て、別サイトからの変更リクエストを拒否する |
| カスタムヘッダー必須 | 独自ヘッダーが付くとプリフライトが必要になる性質を使う。JavaScriptから呼ぶAPI向け |

OWASPは、まずフレームワークの組み込み機能を使うことを勧めている。二重送信Cookieのうち、Cookieと送信値の一致だけを見る単純な方式は非推奨。兄弟サブドメインなどからCookieを植え付けられると破られる。

### Sec-Fetch-Siteによる判定

トークンの埋め込みが要らず、サーバー側だけで済む。主要ブラウザは2023年3月までに対応済み。Goは1.25から標準ライブラリに`http.CrossOriginProtection`を持っていて、判定は次のとおり。

1. `GET`、`HEAD`、`OPTIONS`は許可。
2. `Sec-Fetch-Site`が`same-origin`か`none`なら許可、それ以外は拒否。`same-site`も拒否になる。
3. `Sec-Fetch-Site`がなければ、`Origin`のホストと`Host`を比べ、違えば拒否。
4. どちらのヘッダーもなければ、同一オリジンかブラウザ以外とみなして許可。

信頼するオリジンと除外パスは個別に登録できる。

## SameSiteだけでは足りない理由

[[samesite-cookie|SameSite属性]]は多層防御の1つという位置づけで、次の穴が残る。

- `Lax`はトップレベルのGETにCookieを付けるので、GETで状態を変える処理は守れない。
- 判定の単位はオリジンではなくサイト。`app.example.com`のCookieは、`other.example.com`から来たリクエストにも付く。サイトの境界は[[public-suffix|パブリックサフィックス]]で決まる。
- 指定なしのCookieには、作成直後だけクロスサイトのPOSTでも送る互換モードがありうる。

## XSSとの関係

XSSがあると、同一オリジンのスクリプトとしてトークンを読んだり正規のリクエストを送ったりできるので、CSRF対策はすべて破られる。XSS対策は別に必要。

攻撃者が操作できる値(URLのハッシュなど)からリクエスト先を組み立てているJavaScriptも、正規のトークン付きで偽のリクエストを送らされる。クライアントサイドCSRFと呼ばれ、トークンでもSameSiteでも防げない。入力の検証で防ぐ。

## 出典

- [Cross-Site Request Forgery Prevention Cheat Sheet - OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
- [net/http/csrf.go - Go](https://github.com/golang/go/blob/master/src/net/http/csrf.go)
- [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.txt) 5.6.7、8.8

#csrf #cookie #http #security #web
