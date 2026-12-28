// presen5 の発表者ビュー。スライドの窓で s キー（か「発表者」ボタン）を押すと、
// index.html?presenter が別ウィンドウで開き、presen5.js がこのファイルを読み込む。
//
// - いちばん上に「ペースが合っているか」を大きく出す（main.txt の @time / @duration から予定を作る）
// - いまのスライド・次のスライド・メモ（<!-- --> の中身）・章ごとの予定
// - j/k や矢印キーで、スライドの窓のページを送れる
(function () {
    "use strict";
    var P = window.Presen;
    var state = { page: 0, step: 0, steps: 0 };
    var STORE = "presen5:start:" + P.talk_path();
    var start = null; // タイマーを始めた時刻 (ms)。null なら止まっている
    var $ = function (id) { return document.getElementById(id); };

    try {
        var saved = Number(localStorage.getItem(STORE));
        if (saved) {
            start = saved; // 発表者ビューを閉じて開き直してもタイマーを続ける
        }
    } catch (e) { /* localStorage が使えなくても動く */ }

    function save_start() {
        try {
            if (start) { localStorage.setItem(STORE, String(start)); } else { localStorage.removeItem(STORE); }
        } catch (e) { /* ignore */ }
    }

    // 秒を m:ss に
    function mmss(sec) {
        sec = Math.round(Math.abs(sec));
        var m = Math.floor(sec / 60), s = sec % 60;
        return m + ":" + (s < 10 ? "0" : "") + s;
    }
    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
        });
    }

    function elapsed() {
        return start ? (Date.now() - start) / 1000 : 0;
    }
    function total_time() {
        if (P.plan && P.plan.duration !== null) {
            return P.plan.duration;
        }
        return P.planned_time(P.sections.length);
    }

    // ---------------------------------------------------------------------
    // 画面を組み立てる

    document.body.innerHTML = [
        '<div id="pv" data-pace="idle">',
        '  <div id="pv_top">',
        '    <div id="pv_pace"><div id="pv_pace_label"></div><div id="pv_pace_detail"></div></div>',
        '    <div id="pv_clock">',
        '      <div id="pv_elapsed">0:00</div>',
        '      <div id="pv_clock_sub"></div>',
        '      <button type="button" id="pv_timer"></button>',
        '    </div>',
        '  </div>',
        '  <div id="pv_track"><div id="pv_track_segments"></div><div id="pv_track_fill"></div><div id="pv_track_here" title="いまのスライドの予定の位置"></div></div>',
        '  <div id="pv_main">',
        '    <div id="pv_current_box" class="pv_box"><div class="pv_caption" id="pv_current_caption"></div><div class="preview_topics" id="pv_current"></div></div>',
        '    <div id="pv_side">',
        '      <div id="pv_next_box" class="pv_box"><div class="pv_caption" id="pv_next_caption"></div><div class="preview_topics" id="pv_next"></div></div>',
        '      <div id="pv_notes_box" class="pv_box"><div class="pv_caption">メモ</div><div id="pv_notes"></div></div>',
        '    </div>',
        '  </div>',
        '  <div id="pv_chapters" class="pv_box"></div>',
        '  <div id="pv_help">j / k・矢印キー: ページ送り　t: タイマー開始　（ペースの予定は main.txt の @time / @duration）</div>',
        '</div>'
    ].join("\n");
    document.title = "発表者ビュー - " + document.title;

    $("pv_timer").addEventListener("click", function () {
        if (start) {
            if (!window.confirm("タイマーを 0 に戻しますか？")) {
                return;
            }
            start = null;
        } else {
            start = Date.now();
        }
        save_start();
        update();
        this.blur();
    });

    // スライドの HTML を発表者ビュー用に作る。iframe（デモ）は中身を動かさず枠だけ出す
    function preview_html(page) {
        if (page < 0 || page >= P.sections.length) {
            return '<div class="pv_end">（おしまい）</div>';
        }
        return P.formatter.format(P.sections[page])[0]
            .replace(/<iframe[\s\S]*?<\/iframe>/g, '<div class="pv_iframe">デモ (iframe)</div>');
    }

    // 章（@time を書いたスライド）の一覧と、帯グラフの区切りは main.txt を読んだときに作る
    function render_static() {
        var marks = P.plan.marks;
        var n = P.sections.length;
        var total = total_time();
        if (!marks.length || total === null) {
            $("pv_chapters").innerHTML = '<div class="pv_none">main.txt に @time が無いので、ペースは出せません。章の最初のスライドに「@time 3:30 章名」、最初のスライドに「@duration 40」（分）と書くと出ます。</div>';
            $("pv_track_segments").innerHTML = "";
            return;
        }
        var rows = marks.map(function (m, i) {
            var next_page = i + 1 < marks.length ? marks[i + 1].page : n;
            var next_t = i + 1 < marks.length ? marks[i + 1].t : total;
            return '<tr data-i="' + i + '"><td class="pv_t">' + mmss(m.t) + '</td><td class="pv_name">' + esc(m.name) +
                (m.label ? '' : ' <span class="pv_sub">(章の一部)</span>') + '</td><td class="pv_num">' + (next_page - m.page) +
                ' 枚</td><td class="pv_num">' + mmss(next_t - m.t) + '</td></tr>';
        });
        $("pv_chapters").innerHTML = '<table><thead><tr><th>開始</th><th>章</th><th>枚数</th><th>予定</th></tr></thead><tbody>' + rows.join("") + '</tbody></table>';
        $("pv_track_segments").innerHTML = marks.map(function (m, i) {
            var next_t = i + 1 < marks.length ? marks[i + 1].t : total;
            return '<div class="pv_seg" style="left:' + (100 * m.t / total) + '%;width:' + (100 * (next_t - m.t) / total) + '%" title="' + esc(m.name) + '"></div>';
        }).join("");
    }

    // ペースの判定: いまのスライドの予定の時間帯 [このスライドの予定, 次のスライドの予定] と、経過時間を比べる
    function pace() {
        var t0 = P.planned_time(state.page), t1 = P.planned_time(state.page + 1);
        if (t0 === null) {
            return { kind: "none" };
        }
        if (!start) {
            return { kind: "idle", t0: t0, t1: t1 };
        }
        var e = elapsed();
        if (e > t1) {
            var d = e - t1;
            return { kind: d > 90 ? "late3" : d > 30 ? "late2" : "late1", d: d, t0: t0, t1: t1 };
        }
        if (e < t0) {
            var a = t0 - e;
            return { kind: a > 30 ? "early2" : "early1", d: a, t0: t0, t1: t1 };
        }
        return { kind: "ok", d: t1 - e, t0: t0, t1: t1 };
    }

    var LABELS = {
        none: function () { return ["予定なし", "main.txt に @time / @duration を書くとペースを出せます"]; },
        idle: function () { return ["スタート前", "j でページを進めるか、t でタイマーが始まります"]; },
        ok: function (p) { return ["ちょうどいい", "このスライドはあと " + mmss(p.d)]; },
        late1: function (p) { return ["少し遅れ +" + mmss(p.d), "このまま少し急ぎめに"]; },
        late2: function (p) { return ["遅れ +" + mmss(p.d), "巻いていこう"]; },
        late3: function (p) { return ["かなり遅れ +" + mmss(p.d), "大きく巻いて！ 飛ばせるスライドは飛ばす"]; },
        early1: function (p) { return ["少し早い −" + mmss(p.d), "このままで大丈夫"]; },
        early2: function (p) { return ["早すぎ −" + mmss(p.d), "ゆっくりでいい。話を足してもいい"]; }
    };

    function current_chapter() {
        var idx = -1;
        P.plan.marks.forEach(function (m, i) {
            if (m.page <= state.page) { idx = i; }
        });
        return idx;
    }

    var shown_chapter = null;
    function update() {
        if (!P.sections) {
            return;
        }
        var n = P.sections.length;
        var e = elapsed();
        var total = total_time();
        var p = pace();
        var label = LABELS[p.kind](p);
        $("pv").dataset.pace = p.kind;
        $("pv_pace_label").textContent = label[0];
        var detail = label[1];
        if (p.t0 !== undefined) {
            detail += "　/　このスライドの予定 " + mmss(p.t0) + "〜" + mmss(p.t1);
        }
        $("pv_pace_detail").textContent = detail;

        $("pv_elapsed").textContent = mmss(e);
        var rest_slides = n - state.page - 1;
        var sub = [];
        if (total !== null) {
            var rest = total - e;
            sub.push((rest >= 0 ? "残り " : "超過 ") + mmss(rest) + " / " + mmss(total));
            if (start && rest_slides > 0 && rest > 0) {
                sub.push("残り " + rest_slides + " 枚・1枚 " + Math.round(rest / rest_slides) + " 秒");
            }
        }
        sub.push(new Date().toTimeString().slice(0, 5));
        $("pv_clock_sub").textContent = sub.join("　");
        $("pv_timer").textContent = start ? "リセット" : "スタート (t)";

        // 帯グラフ: 塗り = 経過時間、縦線 = いまのスライドの予定の位置
        if (total) {
            $("pv_track_fill").style.width = Math.min(100, 100 * e / total) + "%";
            var t0 = P.planned_time(state.page);
            $("pv_track_here").style.left = (t0 === null ? 0 : Math.min(100, 100 * t0 / total)) + "%";
            $("pv_track_here").style.display = t0 === null ? "none" : "block";
        }

        // 章の一覧: いまの章を強調、終わった章は薄く
        var ci = current_chapter();
        document.querySelectorAll("#pv_chapters tbody tr").forEach(function (tr) {
            var i = Number(tr.dataset.i);
            tr.className = i === ci ? "pv_now" : i < ci ? "pv_done" : "";
        });
        if (ci !== shown_chapter) {
            shown_chapter = ci;
            var row = document.querySelector("#pv_chapters tr.pv_now");
            if (row) {
                row.scrollIntoView({ block: "center" }); // いまの章が一覧の見える位置に来るように
            }
        }
    }

    // ページやステップが変わったときだけ描き直す
    var drawn = null;
    function draw_slides() {
        var key = state.page + ":" + state.step;
        if (drawn === key) {
            return;
        }
        drawn = key;
        var n = P.sections.length;
        $("pv_current").innerHTML = preview_html(state.page);
        $("pv_current").querySelectorAll(".step").forEach(function (el, i) {
            el.classList.toggle("pv_dim", i >= state.step);
        });
        var steps_left = state.steps - state.step;
        $("pv_current_caption").textContent = "いま " + (state.page + 1) + " / " + n +
            (state.steps ? "　→ " + state.step + " / " + state.steps : "");
        $("pv_next").innerHTML = preview_html(state.page + 1);
        $("pv_next_caption").textContent = (steps_left > 0 ? "（このページにあと " + steps_left + " 行）次のスライド " : "次のスライド ") +
            (state.page + 2 <= n ? state.page + 2 : "");
        var notes = (P.sections[state.page] || "").match(/<!--[\s\S]*?-->/g) || [];
        $("pv_notes").innerHTML = notes.length
            ? notes.map(function (c) { return '<div class="pv_note">' + esc(c.replace(/^<!--\s*|\s*-->$/g, "")) + '</div>'; }).join("")
            : '<div class="pv_none">（このスライドのメモは無し）</div>';
    }

    function use(loaded) {
        P.use_data(loaded);
        drawn = null;
        render_static();
    }
    function hello() {
        if (ch) {
            ch.postMessage({ type: "hello", loaded: P.loaded });
        }
    }

    // スライドの窓から届く状態
    var ch = P.channel();
    var synced = false; // スライドの窓から一度でも状態が届いたか
    if (ch) {
        ch.addEventListener("message", function (ev) {
            var m = ev.data || {};
            if (m.type !== "state") {
                return;
            }
            if (!start && m.page > 0 && state.page === 0 && synced) {
                start = Date.now(); // 1枚目から進めたら自動でタイマーを始める
                save_start();
            }
            synced = true;
            state = { page: m.page, step: m.step, steps: m.steps };
            if (m.loaded && (!P.loaded || m.loaded.loaded_at >= P.loaded.loaded_at)) {
                if (!P.loaded || m.loaded.text !== P.loaded.text) {
                    use(m.loaded);
                }
                P.loaded = m.loaded;
            } else if (m.loaded && m.loaded.text !== P.loaded.text) {
                hello(); // こちらの main.txt のほうが新しいので、スライドの窓に渡す
                return;  // 揃った状態がすぐ届くので、それを待って描く
            }
            draw_slides();
            update();
        });
    }
    function send(cmd) {
        if (ch) {
            ch.postMessage({ type: "go", cmd: cmd });
        }
    }

    document.addEventListener("keydown", function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey) {
            return;
        }
        if (/^(j|n|ArrowDown|ArrowRight|PageDown| )$/.test(e.key)) {
            send("next");
            e.preventDefault();
        } else if (/^(k|p|ArrowUp|ArrowLeft|PageUp)$/.test(e.key)) {
            send("prev");
            e.preventDefault();
        } else if (e.key === "t" && !start) {
            start = Date.now();
            save_start();
            update();
        }
    });

    // URL の #N（1 始まり）を最初のページにしておき、スライドの窓から本当の状態をもらう
    state.page = Math.max(0, (Number(location.hash.slice(1)) || 1) - 1);
    P.fetch_data().then(function (loaded) {
        // 読み込んでいる間に、スライドの窓からもっと新しいものが届いていたらそちらを使う
        if (!P.loaded || loaded.loaded_at > P.loaded.loaded_at) {
            use(loaded);
        }
        draw_slides();
        update();
        hello();
    });
    setInterval(update, 250);
})();
