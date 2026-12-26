# akaza - それでも統計的かな漢字変換を選ぶ理由

[IM2026](https://github.com/mamorlis/chaime/wiki/IM2026) のトーク（10分）。

- `main.txt` — スライド本体（presen5 の Hatena 記法）。数字の出典と計測条件は、各スライドの `<!-- -->` に書いてある（発表者ビューにメモとして出る）
- `index.html` — presen5 のビューア

ディレクトリ名の日付は仮のもの。トップページの一覧に発表日として出るので、発表日が違えば変える。

## 発表時

```sh
cd talks
python3 -m http.server 8000
# http://localhost:8000/20261226-im2026-akaza/ を開く
```

外部から読み込むものは無いので、事前の準備なしでネットワークなしでも動く。操作は [presen5 の README](../assets/presen5/README.md) を参照。

## 誤変換の例の確認

「ねこをかう」の例は akaza v2026.1226.0 の配布モデルと SKK-JISYO.L で確認した。「学習させれば直る」は、libakaza の `learn` で「猫/を/飼う」を1回学習させ、次の変換が直ることを確認した（学習データなしと、先に100・1,000・3,000文を学習させた状態の4通り）。モデルを更新すると変わるので、発表前に確かめる。

```sh
akaza-data check -n 2 -f json --eucjp-dict /path/to/SKK-JISYO.L --model-dir /path/to/akaza-default-model ねこをかう
akaza-data dump-bigram-dict unigram.model bigram.model | grep -E 'を/を (買う|飼う)/かう$'
```

## レイアウト検査

```sh
cd ../assets/presen5
npm run check:layout -- 20261226-im2026-akaza
```
