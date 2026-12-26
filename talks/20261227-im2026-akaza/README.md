# akaza - 統計的かな漢字変換を選ぶ理由

[IM2026](https://github.com/mamorlis/chaime/wiki/IM2026) （2026-12-27）のトーク（10分）。

- `main.txt` — スライド本体（presen5 の Hatena 記法）。数字の出典と計測条件は、各スライドの `<!-- -->` に書いてある（発表者ビューにメモとして出る）
- `index.html` — presen5 のビューア

## 発表時

```sh
cd talks
python3 -m http.server 8000
# http://localhost:8000/20261227-im2026-akaza/ を開く
```

外部から読み込むものは無いので、事前の準備なしでネットワークなしでも動く。操作は [presen5 の README](../assets/presen5/README.md) を参照。

## 誤変換の例の確認

「ほんはあつい」「きょうはあつい」の例は akaza v2026.1226.0 の配布モデルと SKK-JISYO.L で確認した。「1回ずつ学習させれば、両方覚えられる」は、libakaza の `learn` で「今日/は/暑い」「本/は/厚い」を1回ずつ学習させ、次の変換が両方正しくなることを確認した（学習データなしと、先に1,000・3,000文を学習させた状態の3通り）。skip-bigram の重みが 0.2（既定値）と 0 の場合を比べている。モデルを更新すると変わるので、発表前に確かめる。

```sh
akaza-data check -n 3 -f json --eucjp-dict /path/to/SKK-JISYO.L --model-dir /path/to/akaza-default-model ほんはあつい
akaza-data dump-bigram-dict unigram.model bigram.model | grep -E 'は/は (暑い|厚い|熱い)/あつい$'
```

## レイアウト検査

```sh
cd ../assets/presen5
npm run check:layout -- 20261227-im2026-akaza
```
