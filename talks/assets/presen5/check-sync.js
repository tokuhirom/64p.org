// 発表者ビューとスライドの窓のどちらか片方だけをリロードしても、両方が同じ main.txt の
// 同じページ・同じステップを出し続けるかを、Playwright (Chromium) で検査する。
//
//   npm run check:sync
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const HTML = `<!doctype html><meta charset="utf-8"><title>t</title>
<div id="header"><div id="title"></div><div id="page_info"><span id="time"></span><span id="used_time"></span><span id="current_page"></span>/<span id="total_page"></span></div></div>
<div id="topics"></div><script src="/presen5/presen5.js"></script>`;
const deck = (tag, n) => "@duration 10\n" + Array.from({ length: n }, (_, i) =>
    `* ${tag}-${i + 1}\n→${tag}-${i + 1}-a\n→${tag}-${i + 1}-b`).join("\n----\n");

let main_txt = "";
const server = http.createServer((req, res) => {
    const p = req.url.split("?")[0];
    const file = p.startsWith("/presen5/") && path.join(__dirname, path.basename(p));
    const body = p === "/talk/" ? HTML : p === "/talk/main.txt" ? main_txt : file && fs.existsSync(file) ? fs.readFileSync(file) : null;
    const type = p.endsWith(".js") ? "text/javascript" : p.endsWith(".css") ? "text/css" : p.endsWith(".txt") ? "text/plain" : "text/html";
    res.writeHead(body === null ? 404 : 200, { "content-type": type + "; charset=utf-8" });
    res.end(body === null ? "" : body);
});

// 両方の窓に出ている「見出し・総ページ数・表示中の → 行の数」
const slide_view = (w) => w.evaluate(() => [
    document.querySelector("#topics h2").textContent.trim(),
    Number(document.getElementById("total_page").textContent),
    document.querySelectorAll("#topics .step:not(.step_hidden)").length
].join(" "));
const presenter_view = (w) => w.evaluate(() => [
    document.querySelector("#pv_current h2").textContent.trim(),
    Number(document.getElementById("pv_current_caption").textContent.match(/\/ (\d+)/)[1]),
    document.querySelectorAll("#pv_current .step:not(.pv_dim)").length
].join(" "));

(async () => {
    await new Promise((r) => server.listen(0, "127.0.0.1", r));
    const browser = await chromium.launch();
    let failed = 0;

    async function scenario(name, run) {
        main_txt = deck("old", 5);
        const context = await browser.newContext();
        const slide = await context.newPage();
        const errors = [];
        context.on("page", (w) => w.on("pageerror", (e) => errors.push(e.message)));
        slide.on("pageerror", (e) => errors.push(e.message));
        slide.on("dialog", (d) => { errors.push(d.message()); d.dismiss(); });
        await slide.goto(`http://127.0.0.1:${server.address().port}/talk/`);
        await slide.waitForSelector("#topics h2");
        const [presenter] = await Promise.all([context.waitForEvent("page"), slide.keyboard.press("s")]);
        await presenter.waitForSelector("#pv_current h2");

        async function expect(want) {
            let got;
            for (let i = 0; i < 30; i++) {
                got = await Promise.all([slide_view(slide), presenter_view(presenter)]).catch((e) => [e.message, ""]);
                if (got[0] === want && got[1] === want) { return; }
                await slide.waitForTimeout(100);
            }
            throw new Error(`期待: ${want} / スライド: ${got[0]} / 発表者ビュー: ${got[1]}`);
        }
        const press = async (w, n) => { for (let i = 0; i < n; i++) { await w.keyboard.press("j"); } };
        try {
            await press(slide, 4); // 2ページ目の → を1行出したところ
            await expect("old-2 5 1");
            await run({ slide, presenter, expect, press });
            if (errors.length) { throw new Error(errors.join(" / ")); }
            console.log("ok   " + name);
        } catch (e) {
            failed++;
            console.log("FAIL " + name + "\n     " + e.message);
        }
        await context.close();
    }

    await scenario("スライドだけリロード（main.txt は同じ）", async ({ slide, presenter, expect, press }) => {
        await slide.reload();
        await expect("old-2 5 1");
        await press(presenter, 1);
        await expect("old-2 5 2");
    });
    await scenario("発表者ビューだけリロード（main.txt は同じ）", async ({ slide, presenter, expect, press }) => {
        await presenter.reload();
        await expect("old-2 5 1");
        await press(slide, 1);
        await expect("old-2 5 2");
    });
    await scenario("main.txt を直してスライドだけリロード", async ({ slide, presenter, expect, press }) => {
        main_txt = deck("new", 7);
        await slide.reload();
        await expect("new-2 7 1");
        await press(presenter, 2);
        await expect("new-3 7 0");
    });
    await scenario("main.txt を直して発表者ビューだけリロード", async ({ slide, presenter, expect, press }) => {
        main_txt = deck("new", 7);
        await presenter.reload();
        await expect("new-2 7 1");
        await press(slide, 2);
        await expect("new-3 7 0");
    });
    await scenario("main.txt を直してスライドで r", async ({ slide, expect }) => {
        main_txt = deck("new", 7);
        await slide.keyboard.press("r");
        await expect("new-2 7 1");
    });
    await scenario("直すたびに片方ずつ交互にリロード", async ({ slide, presenter, expect }) => {
        const windows = [slide, presenter, presenter, slide, slide];
        for (let i = 0; i < windows.length; i++) {
            main_txt = deck("v" + i, 6 + i);
            await windows[i].reload();
            await expect(`v${i}-2 ${6 + i} 1`);
        }
    });
    await scenario("ページを減らして発表者ビューだけリロード", async ({ presenter, expect }) => {
        main_txt = deck("new", 1);
        await presenter.reload();
        await expect("new-1 1 1");
    });

    await browser.close();
    server.close();
    process.exit(failed ? 1 : 0);
})();
