(function () {
    "use strict";
    /*global document, setInterval, clearInterval, location, window, alert */
    
    var Presen = {
        start_time: new Date(),
        init: function (loaded) {
            this.steps = 0;
            this.use_data(loaded);
            this.init_title();
            this.init_page();
            this.step = this.saved_step(this.page);
            this.rewrite();
    
            document.getElementById("total_page").innerHTML = Presen.sections.length;
    
            var self = this;
    
            setInterval(function () { self.cron(); }, 500);
        },
        // URL の #N は画面の表示と同じ 1 始まり（内部の this.page は 0 始まり）。
        // スライドを減らした後の古いリンクなど、範囲外のページ番号は端に寄せる
        page_from_hash: function () {
            var n = Number(location.hash.substr(1));
            if (location.hash === "" || isNaN(n)) {
                return 0;
            }
            return Math.max(0, Math.min(Math.floor(n) - 1, this.sections.length - 1));
        },
        init_page: function () {
            this.page = this.page_from_hash();
        },
        // → 行の途中でページを再読み込みしても、同じところから続ける
        save_step: function () {
            try {
                sessionStorage.setItem("presen5:step:" + this.talk_path(), this.page + ":" + this.step);
            } catch (e) { /* sessionStorage が使えなくても動く */ }
        },
        saved_step: function (page) {
            try {
                var saved = (sessionStorage.getItem("presen5:step:" + this.talk_path()) || "").split(":");
                return Number(saved[0]) === page ? Number(saved[1]) || 0 : 0;
            } catch (e) {
                return 0;
            }
        },
        init_sections: function() {
            this.sections = this.data.split('\n----\n');
            this.plan = Presen.parse_plan(this.sections);
        },
        init_title: function() {
            var title = this.sections[0].split(/\n/)[0];
            document.title = title;
            document.getElementById("title").innerHTML = title;
        },
        has_next: function () {
            return this.page < this.sections.length - 1;
        },
        next: function () {
            if (!this.sections) {
                return;
            }
            // ページ内に未表示の → 行があれば先にそれを1行ずつ出す
            if (this.step < this.steps) {
                this.step++;
                this.apply_step();
                return;
            }
            if (!this.has_next()) {
                return;
            }
            this.page++;
            this.step = 0;
            this.rewrite();
        },
        has_prev: function () {
            return this.page > 0;
        },
        prev: function(){
            if (!this.sections) {
                return;
            }
            if (this.step > 0) {
                this.step--;
                this.apply_step();
                return;
            }
            if (!this.has_prev()) {
                return; // nop.
            }
            this.page--;
            this.step = -1; // 前のページに戻るときは → 行を全部出した状態にする
            this.rewrite();
        },
        cron: function () {
            var now = new Date();
            document.getElementById("time").innerHTML = now.hms();
    
            document.getElementById("current_page").innerHTML = (Presen.page + 1);
    
            var used_time = parseInt((now - Presen.start_time) / 1000, 10);
            var used_min = parseInt(used_time / 60.0, 10);
            var used_sec = parseInt(used_time - (used_min * 60.0), 10);
            document.getElementById('used_time').innerHTML = '' + Presen.two_column(used_min) + ':' + Presen.two_column(used_sec);
    
            var body = document.documentElement;
            var topic = document.getElementById('topics');
            if (topic.offsetWidth > body.clientWidth) {
                topic.innerHTML = ' ' + topic.offsetWidth + " " + body.clientWidth;
            }
    
            Presen.formatter.render(Presen.page_info);
        },
        rewrite: function() {
            var p = this.page;
            if (!this.format_cache[p]) {
                this.format_cache[p] = this.formatter.format(this.sections[p]);
            }
            var topics = document.getElementById("topics");
            topics.innerHTML = this.format_cache[p][0];
            this.page_info = this.format_cache[p];
            this.steps = topics.querySelectorAll(".step").length;
            topics.querySelectorAll("iframe").forEach(Presen.observe_iframe_keys);
            if (this.step === -1 || this.step > this.steps) {
                this.step = this.steps;
            }
            this.apply_step();
            location.hash = "#" + (p + 1);
        },
        apply_step: function () {
            var step = this.step;
            document.querySelectorAll("#topics .step").forEach(function (el, i) {
                el.classList.toggle("step_hidden", i >= step);
            });
            Presen.save_step();
            Presen.broadcast_state();
        },
        two_column: function (i) {
            var m = "" + i;
            if (m.length === 1) { m = "0" + m; }
            return m;
        },
        change_font_size: function (selector, factor) {
            var element = document.querySelector(selector);
            var px = window.getComputedStyle(element).fontSize;
            px = parseInt(px.replace('px', ''), 10) + factor;
            px = "" + px + "px";
            element.style.fontSize = px;
        }
    };
    
    Presen.Formatter = {
        'Takahashi': {
            format: function (src) {
                var lines = src.split(/\n/);
    
                var context = lines.map(function (v) {
                    return '<span>' + v.replace(/`(.*?)`/g, '<code>$1</code>') + "</span><br>";
                });
    
                var w = Math.max(...lines.map(v => v.length));
                var h = lines.length;
    
                var font_size = (
                    '' + Math.min(
                        parseInt(window.innerWidth / w + 10, 10),
                        parseInt(window.innerHeight / h - 30, 10)
                    ) + "px"
                );
                return [context.join("\n"), font_size];
            },
            render: function (page_info) {
                document.getElementById("topics").style.fontSize = page_info[1];
            }
        },
        'Hatena': {
            format_text: function (text) {
                text = text.replace(/\\p\{WHITE FROWNING FACE\}/, '&#x2639;')
                    .replace(/\\p\{WHITE SMILING FACE\}/g, '&#x263a;')
                    .replace(/\\p\{BLACK SMILING FACE\}/g, '&#x263b;');
                // `...` の中は記法を解釈しない（コード中の ** や {{ }} をそのまま出す）
                return text.split(/(`.*?`)/).map(function (part, i) {
                    if (i % 2 === 1) {
                        return '<code>' + part.slice(1, -1) + '</code>';
                    }
                    return part
                        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
                        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\{\{(.+?)\}\}/g, '<span class="big">$1</span>'); // {{...}}: 大きく赤く
                }).join("");
            },
            format: function (text) {
                var lines = text.split(/\n/);
                var context = [];
                var en = [];
                var mode = "p";
                var pre_max = 0;
                lines.forEach(function (v) {
                    // @en 行: 英語字幕。複数行あれば改行でつなぎ、ページ下部にまとめて出す
                    if (mode !== "pre" && /^@en(\s|$)/.test(v)) {
                        en.push(Presen.Formatter.Hatena.format_text(v.replace(/^@en\s?/, "")));
                        return;
                    }
                    // @time / @duration は発表者ビュー用の予定。スライドには出さない
                    if (mode !== "pre" && /^@(time|duration)(\s|$)/.test(v)) {
                        return;
                    }
                    // @agenda: @time に章名を書いたものを一覧にする
                    if (mode !== "pre" && /^@agenda\s*$/.test(v)) {
                        (Presen.plan ? Presen.plan.marks : []).forEach(function (m) {
                            if (m.label) {
                                context.push(Presen.Formatter.Hatena.format_text(m.label).tag("div", "list"));
                            }
                        });
                        return;
                    }
                    if (/^(\*\s)/.test(v)) {
                        context.push(v.replace(/^\*+/, "").tag("h2"));
                        return;
                    }
                    if (/^(\*+)/.test(v)) {
                        context.push(v.replace(/^\*+/, "").tag("h3"));
                        return;
                    }
                    if (/^\-\-/.test(v)) {
                        context.push(Presen.Formatter.Hatena.format_text(v.replace(/^--/, '')).tag("div", "list_child"));
                        return;
                    }
                    if (/^\-/.test(v)) {
                        context.push(Presen.Formatter.Hatena.format_text(v.replace(/^-/, '')).tag("div", "list"));
                        return;
                    }
                    
                    if (/^\>\|\|/.test(v)) { // >||
                        mode = "pre";
                        context.push("<pre>");
                        return;
                    }
                    if (/^\|\|</.test(v)) { // ||<
                        mode = "p";
                        context.push("</pre>");
                        return;
                    }
                    
                    if (mode === "pre") {
                        pre_max = Math.max(v.length, pre_max);
                        context.push(v.replace(/&lt;B&gt;/g, "<B>").replace(/&lt;\/B&gt;/g, "</B>").tag("span") + "\n");
                    } else if (/^→/.test(v)) {
                        // → で始まる行は next で1行ずつ表示する
                        context.push((Presen.Formatter.Hatena.format_text(v).tag("span") + "<br>").tag("span", "step"));
                    } else {
                        context.push(Presen.Formatter.Hatena.format_text(v).tag("span") + "<br>");
                    }
                });
                if (en.length) {
                    context.push(en.join("<br>").tag("div", "en"));
                }
                var pre_font_size = '' + parseInt(window.innerWidth / pre_max + 10, 10) + "px";
                return [context.join(""), pre_font_size];
            },
            render: function (page_info) {
                var pre = document.querySelector("#topics pre");
                if (pre) {
                    pre.style.fontSize = page_info[1];
                }
            }
        }
    };
    
    window.Presen = Presen; // 発表者ビューや検査スクリプトから使う

    Date.prototype.hms = function () {
        return '' + Presen.two_column(this.getHours()) + ":" + Presen.two_column(this.getMinutes()) + ":" + Presen.two_column(this.getSeconds());
    };
    
    String.prototype.tag = function(tag, classname){
        return ['<', tag, (classname ? " class='" + classname + "'" : ""), '>', this, '</', tag, '>'].join("");
    };
    
    Presen.observe_key_event = function () {
        document.addEventListener("keydown", Presen.handle_key);
    };

    // スライド内の iframe（デモなど）にフォーカスがあってもページ送りできるようにする。
    // 同じオリジンの iframe だけ。入力欄にいるときは文字入力を優先し、Esc で入力欄から抜けるとページ送りに戻る
    Presen.is_editable = function (el) {
        return !!(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)));
    };
    Presen.observe_iframe_keys = function (iframe) {
        var attach = function () {
            var doc;
            try {
                doc = iframe.contentDocument;
            } catch (e) {
                return; // 別オリジン
            }
            if (!doc || doc.presen5_keys) {
                return;
            }
            doc.presen5_keys = true;
            doc.addEventListener("keydown", function (e) {
                if (Presen.is_editable(e.target)) {
                    if (e.key === "Escape") {
                        e.target.blur();
                    }
                    return;
                }
                Presen.handle_key(e);
            });
        };
        iframe.addEventListener("load", attach);
        if (iframe.contentDocument && iframe.contentDocument.readyState === "complete") {
            attach();
        }
    };

    Presen.handle_key = function (e) {
            if (e.ctrlKey || e.metaKey || e.altKey) {
                return; // ブラウザのショートカットや、デモの Ctrl+Enter などは邪魔しない
            }
            if (Presen.is_editable(e.target)) {
                return;
            }
            switch(e.keyCode){
                case 82: // r
                    // ページを再読み込みするとフルスクリーンが解除されるので、main.txt だけ読み直す
                    Presen.reload_data();
                    break;
                
                case 80: // p
                case 75: // k
                case 38: Presen.prev();e.stopPropagation();break;
                
                case 78: // n
                case 74: // j
                case 40: Presen.next();e.stopPropagation();break;
    
                case 70: // f
                    Presen.toggle_fullscreen();
                    e.stopPropagation();
                    break;

                case 83: // s
                    Presen.open_presenter();
                    e.stopPropagation();
                    break;
    
                case 190: // > and .
                    Presen.change_font_size('#topics', +10);
                    break;
                case 188: // < and ,
                    Presen.change_font_size('#topics', -10);
                    break;
            }
    };
    
    // スマホ向け: スワイプ・タップ・画面下のボタンでページ遷移できるようにする
    Presen.observe_touch_event = function () {
        var start = null;
        var SWIPE_MIN = 40; // px

        document.addEventListener("touchstart", function (e) {
            if (e.touches.length !== 1) {
                start = null;
                return;
            }
            start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }, { passive: true });

        document.addEventListener("touchend", function (e) {
            if (!start) {
                return;
            }
            var t = e.changedTouches[0];
            var dx = t.clientX - start.x;
            var dy = t.clientY - start.y;
            start = null;
            // 縦スクロール・ピンチ等は邪魔しない
            if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.5) {
                return;
            }
            if (dx < 0) {
                Presen.next();
            } else {
                Presen.prev();
            }
        }, { passive: true });

        // 画面の左1/3タップで戻る、それ以外で進む（リンク・ボタン・テキスト選択中は除く）
        document.addEventListener("click", function (e) {
            if (e.target.closest("a, button, pre, #header")) {
                return;
            }
            var sel = window.getSelection && window.getSelection();
            if (sel && String(sel).length > 0) {
                return;
            }
            if (e.clientX < window.innerWidth / 3) {
                Presen.prev();
            } else {
                Presen.next();
            }
        });

        var nav = document.createElement("div");
        nav.id = "presen_nav";
        [["prev", "\u2039", "前のページ"], ["next", "\u203a", "次のページ"]].forEach(function (b) {
            var button = document.createElement("button");
            button.type = "button";
            button.className = "presen_nav_" + b[0];
            button.textContent = b[1];
            button.setAttribute("aria-label", b[2]);
            button.addEventListener("click", function (e) {
                e.stopPropagation();
                Presen[b[0]]();
            });
            nav.appendChild(button);
        });
        document.body.appendChild(nav);

        // ブラウザの戻る/進むや手動での #N 変更に追従する
        window.addEventListener("hashchange", function () {
            if (!Presen.sections) {
                return;
            }
            var p = Presen.page_from_hash();
            if (p === Presen.page) {
                location.hash = "#" + (p + 1); // 範囲外の番号を打ち込まれたら表示中のページに戻す
                return;
            }
            Presen.page = p;
            Presen.step = 0;
            Presen.rewrite();
        });
    };

    // PDF出力: 印刷直前に全スライドを1ページ1枚で並べた要素を作り、
    // ブラウザの印刷ダイアログから「PDFとして保存」してもらう。
    // → 行は全部表示した状態で出す。
    Presen.build_print = function () {
        Presen.clear_print();
        if (!Presen.sections) {
            return;
        }
        var container = document.createElement("div");
        container.id = "print_slides";
        document.body.appendChild(container);

        var takahashi = Presen.formatter === Presen.Formatter.Takahashi;
        Presen.sections.forEach(function (section, i) {
            var slide = document.createElement("div");
            slide.className = "print_slide";
            var topics = document.createElement("div");
            topics.className = "print_topics";
            topics.innerHTML = Presen.formatter.format(section)[0];
            slide.appendChild(topics);
            var num = document.createElement("div");
            num.className = "print_page_number";
            num.textContent = (i + 1) + " / " + Presen.sections.length;
            slide.appendChild(num);
            container.appendChild(slide);

            // ページに収まるまで文字を小さくする
            var cs = window.getComputedStyle(slide);
            var max_w = slide.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
            var max_h = slide.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
            var size = takahashi ? 200 : 68;
            topics.style.fontSize = size + "px";
            while (size > 10 && (topics.scrollHeight > max_h || topics.scrollWidth > max_w)) {
                size = Math.floor(size * 0.92);
                topics.style.fontSize = size + "px";
            }
        });
    };
    Presen.clear_print = function () {
        var old = document.getElementById("print_slides");
        if (old) {
            old.parentNode.removeChild(old);
        }
    };
    Presen.observe_print_event = function () {
        // ボタン以外(Ctrl+P やブラウザメニュー)からの印刷にも対応する
        window.addEventListener("beforeprint", Presen.build_print);
        window.addEventListener("afterprint", Presen.clear_print);

        var button = document.createElement("button");
        button.type = "button";
        button.id = "pdf_button";
        button.textContent = "PDF";
        button.title = "印刷ダイアログから「PDFとして保存」で全スライドをPDFにできます";
        button.addEventListener("click", function (e) {
            e.stopPropagation();
            Presen.build_print();
            window.print();
        });
        var page_info = document.getElementById("page_info");
        page_info.insertBefore(button, page_info.firstChild);
    };

    // 発表者ビューを開くボタン（s キーでも開く）。スマホでは出さない
    Presen.observe_presenter_button = function () {
        var button = document.createElement("button");
        button.type = "button";
        button.id = "presenter_button";
        button.textContent = "発表者";
        button.title = "発表者ビューを別ウィンドウで開きます（s キーでも開きます）";
        button.addEventListener("click", function (e) {
            e.stopPropagation();
            Presen.open_presenter();
            button.blur();
        });
        var page_info = document.getElementById("page_info");
        page_info.insertBefore(button, page_info.firstChild);
    };

    // フルスクリーン: f キーか「全画面」ボタンで切り替える。
    // iPhone の Safari のように Fullscreen API が使えないブラウザではボタンを出さない
    Presen.fullscreen_element = function () {
        return document.fullscreenElement || document.webkitFullscreenElement || null;
    };
    Presen.toggle_fullscreen = function () {
        var root = document.documentElement;
        if (Presen.fullscreen_element()) {
            (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        } else if (root.requestFullscreen) {
            root.requestFullscreen().catch(function () {});
        } else if (root.webkitRequestFullscreen) {
            root.webkitRequestFullscreen();
        }
    };
    Presen.observe_fullscreen_event = function () {
        if (!(document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
            return;
        }
        var button = document.createElement("button");
        button.type = "button";
        button.id = "fullscreen_button";
        button.title = "フルスクリーン表示を切り替えます（f キーでも切り替わります）";
        var update = function () {
            button.textContent = Presen.fullscreen_element() ? "全画面を終了" : "全画面";
        };
        update();
        document.addEventListener("fullscreenchange", update);
        document.addEventListener("webkitfullscreenchange", update);
        button.addEventListener("click", function (e) {
            e.stopPropagation();
            Presen.toggle_fullscreen();
            button.blur(); // フォーカスが残ると矢印キーやスペースがボタンに取られる
        });
        var page_info = document.getElementById("page_info");
        page_info.insertBefore(button, page_info.firstChild);
    };

    // -------------------------------------------------------------------------
    
    // -------------------------------------------------------------------------
    // 時間の予定: スライドに書いた「@time 3:30 章名」と「@duration 40」（分）を読む。
    // @time は「このスライドを何分何秒に始める予定か」。章名を書くと @agenda と発表者ビューの章一覧に出る
    Presen.parse_plan = function (sections) {
        var plan = { duration: null, marks: [] };
        sections.forEach(function (sec, page) {
            var pre = false;
            sec.split(/\n/).forEach(function (line) {
                if (/^>\|\|/.test(line)) { pre = true; return; }
                if (/^\|\|</.test(line)) { pre = false; return; }
                if (pre) { return; }
                var m = line.match(/^@time\s+(\d+):(\d{1,2})(?:\s+(.+))?\s*$/);
                if (m) {
                    var heading = (sec.split(/\n/).filter(function (l) { return !/^(@|<!--)/.test(l) && l.trim() !== ""; })[0] || "").replace(/^\*+\s*/, "");
                    plan.marks.push({ page: page, t: Number(m[1]) * 60 + Number(m[2]), label: m[3] || null, name: m[3] || heading });
                }
                var d = line.match(/^@duration\s+(\d+(?:\.\d+)?)\s*$/);
                if (d) {
                    plan.duration = Math.round(Number(d[1]) * 60);
                }
            });
        });
        plan.marks.sort(function (a, b) { return a.page - b.page; });
        return plan;
    };
    // p ページ目（0 始まり）を始める予定の時刻（秒）。p = 総ページ数 なら終わりの予定。@time が無ければ null
    Presen.planned_time = function (p) {
        var plan = Presen.plan, n = Presen.sections.length;
        if (!plan || (!plan.marks.length && !plan.duration)) {
            return null;
        }
        var anchors = [{ page: 0, t: 0 }];
        plan.marks.forEach(function (m) {
            if (m.page === 0) { anchors[0] = { page: 0, t: m.t }; } else { anchors.push({ page: m.page, t: m.t }); }
        });
        if (plan.duration !== null && anchors[anchors.length - 1].page < n) {
            anchors.push({ page: n, t: plan.duration });
        }
        for (var i = 0; i < anchors.length - 1; i++) {
            var a = anchors[i], b = anchors[i + 1];
            if (p >= a.page && p <= b.page) {
                return a.t + (b.t - a.t) * (p - a.page) / Math.max(1, b.page - a.page);
            }
        }
        return anchors[anchors.length - 1].t;
    };

    // 発表者ビュー（別ウィンドウ）との同期。同じ main.txt を開いている窓どうしで BroadcastChannel を使う
    // .../talk/ と .../talk/index.html を同じトークとして扱う
    //
    // - state (スライド → 発表者ビュー): いまのページ・ステップと、表示中の main.txt
    // - hello (発表者ビュー → スライド): 状態がほしい。発表者ビューの main.txt も付ける
    // - go    (発表者ビュー → スライド): ページ送り
    // main.txt は窓ごとに読み込むので、片方だけ再読み込みすると中身が食い違うことがある。
    // 中身を読み込んだ時刻 (loaded_at) と一緒に渡し合い、後から読み込んだほうに両方を揃える
    Presen.talk_path = function () {
        return location.pathname.replace(/index\.html$/, "");
    };
    Presen.channel = function () {
        if (Presen._channel === undefined) {
            Presen._channel = window.BroadcastChannel ? new BroadcastChannel("presen5:" + Presen.talk_path()) : null;
        }
        return Presen._channel;
    };
    Presen.broadcast_state = function () {
        var ch = Presen.channel();
        if (ch && !Presen.is_presenter) {
            ch.postMessage({ type: "state", page: Presen.page, step: Presen.step, steps: Presen.steps, loaded: Presen.loaded });
        }
    };
    Presen.observe_channel = function () {
        var ch = Presen.channel();
        if (!ch) {
            return;
        }
        ch.addEventListener("message", function (e) {
            var m = e.data || {};
            if (!Presen.sections) {
                return; // まだ main.txt を読み込み中。読み終わったら init が状態を送る
            }
            if (m.type === "hello") {
                if (m.loaded && m.loaded.loaded_at > Presen.loaded.loaded_at) {
                    Presen.replace_data(m.loaded);
                } else {
                    Presen.broadcast_state();
                }
            } else if (m.type === "go") {
                if (m.cmd === "next") { Presen.next(); }
                if (m.cmd === "prev") { Presen.prev(); }
                if (m.cmd === "page") {
                    Presen.page = Math.max(0, Math.min(m.page, Presen.sections.length - 1));
                    Presen.step = 0;
                    Presen.rewrite();
                }
            }
        });
    };
    Presen.open_presenter = function () {
        window.open(location.pathname + "?presenter" + location.hash, "presen5_presenter_" + location.pathname, "width=1280,height=800");
    };
    Presen.script_base = (document.currentScript && document.currentScript.src || "").replace(/[^\/]*$/, "");

    // main.txt を取ってくる。loaded_at は、どちらの窓の中身が新しいかを比べるための時刻
    Presen.fetch_data = function () {
        var loaded_at = Date.now();
        return fetch('main.txt', { cache: 'no-cache' }) // GitHub Pages は max-age=600 なので、更新がすぐ見えるよう毎回確認する
            .then(response => response.text())
            .then(text => ({ text: text, loaded_at: loaded_at }));
    };

    // fetch_data の結果（か、もう片方の窓から届いたもの）を使う。先頭の "Format: ..." 行を見て formatter を決める
    Presen.use_data = function (loaded) {
        var text = loaded.text;
        var formatter = Presen.Formatter.Hatena;
        var matched = text.match(/^Format: \s*(.*)\n/);
        if (matched) {
            var format = matched[1];
            formatter = Presen.Formatter[format];
            if (!formatter) {
                alert("Unknown format: " + format);
            }
            text = text.substr(matched[0].length);
        }
        Presen.loaded = loaded;
        Presen.formatter = formatter;
        Presen.data = text;
        Presen.init_sections();
        Presen.format_cache = [];
    };

    // ページを開いたまま main.txt の中身を差し替え、今のページ・ステップのまま描き直す
    Presen.replace_data = function (loaded) {
        Presen.use_data(loaded);
        Presen.init_title();
        Presen.page = Math.max(0, Math.min(Presen.page, Presen.sections.length - 1));
        Presen.rewrite(); // 発表者ビューにも新しい中身が届く
        document.getElementById("total_page").innerHTML = Presen.sections.length;
    };

    // r キー: main.txt を読み直す
    Presen.reload_data = function () {
        if (!Presen.sections) {
            return;
        }
        Presen.fetch_data().then(Presen.replace_data).catch(function (e) {
            alert(e);
        });
    };

    document.addEventListener("DOMContentLoaded", function () {
        if (/(^\?|&)presenter(&|=|$)/.test(location.search)) {
            // 発表者ビュー: presenter.js / presenter.css を読み込んで、スライドの代わりに出す
            Presen.is_presenter = true;
            var css = document.createElement("link");
            css.rel = "stylesheet";
            css.href = Presen.script_base + "presenter.css";
            document.head.appendChild(css);
            var js = document.createElement("script");
            js.src = Presen.script_base + "presenter.js";
            document.body.appendChild(js);
            return;
        }
        Presen.fetch_data().then(function (d) {
            try {
                Presen.init(d);
            } catch(e) {
                alert(e);
            }
        });
        Presen.observe_channel();
        Presen.observe_presenter_button();
    
        document.body.classList.add('takahashi');
    
        Presen.observe_key_event();
        Presen.observe_touch_event();
        Presen.observe_print_event();
        Presen.observe_fullscreen_event();
    });
    
})();
