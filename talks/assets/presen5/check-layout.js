// presen5 のトークで、全スライドが 16:9 の PC とスマホで画面内に収まり、文字が小さすぎないことを確認する。
// fit.js を読み込んでいるトークが対象。
// 使い方（talks/assets/presen5 で）:
//   npm run check:layout -- <トークのディレクトリ名>     (失敗があれば一覧を出して終了コード 1)
//   スクリーンショットも見たいとき: SHOTS=dir npm run check:layout -- <トーク>
//   一部のスライドだけ: SLIDES=1,57,134 npm run check:layout -- <トーク>  （画面右上と同じ 1 始まりのページ番号）
// Playwright と Chromium が必要。外部への通信は全部遮断した状態で開く（オフライン確認を兼ねる）。
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..', '..');     // talks/
const TALK = (process.argv[2] || '').replace(/\/+$/, '').split('/').pop();
if (!TALK || !fs.existsSync(path.join(ROOT, TALK, 'main.txt'))) {
  console.error('使い方: npm run check:layout -- <talks/ 以下のトークのディレクトリ名>');
  process.exit(2);
}
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
                '.txt': 'text/plain; charset=utf-8', '.wasm': 'application/wasm', '.png': 'image/png' };

const VIEWPORTS = [
  { name: 'PC 1920x1080', options: { viewport: { width: 1920, height: 1080 } } },
  { name: 'PC 1280x720',  options: { viewport: { width: 1280, height: 720 } } },
  { name: 'iPhone 13',    options: devices['iPhone 13'] },
  { name: 'Pixel 7',      options: devices['Pixel 7'] },
];

function serve() {
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      const f = path.join(ROOT, u);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

(async () => {
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}/${TALK}/index.html`;
  const browser = await chromium.launch();
  const failures = [];
  const shots = process.env.SHOTS;
  if (shots) fs.mkdirSync(shots, { recursive: true });

  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext(vp.options);
    await ctx.route('**/*', r => /^http:\/\/127\.0\.0\.1:/.test(r.request().url()) ? r.continue() : r.abort());
    const page = await ctx.newPage();
    await page.goto(base + '#1');
    await page.waitForFunction(() => /^\d+$/.test(document.getElementById('total_page').textContent));
    const total = Number(await page.textContent('#total_page'));
    const only = process.env.SLIDES ? process.env.SLIDES.split(',').map(Number) : null;
    let checked = 0;
    for (let i = 0; i < total; i++) {
      if (only && !only.includes(i + 1)) continue;
      await page.evaluate(n => { location.hash = '#' + (n + 1); }, i);
      await page.waitForFunction(n => document.getElementById('current_page').textContent === String(n + 1)
        && document.getElementById('topics').dataset.fitOk !== undefined, i);
      await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      const res = await page.evaluate(() => {
        window.presenFit && window.presenFit();
        const t = document.getElementById('topics');
        const W = window.innerWidth, H = window.innerHeight;
        const nav = document.getElementById('presen_nav');
        const navH = nav && getComputedStyle(nav).display !== 'none' ? nav.getBoundingClientRect().height : 0;
        const en = t.querySelector('.en');
        const enRect = en ? en.getBoundingClientRect() : null;
        const bottomLimit = (enRect ? enRect.top : H - navH) + 1;
        const problems = [];
        if (t.dataset.fitOk !== '1') problems.push(`下限 ${t.dataset.fitMin}px まで縮めても収まらない`);
        for (const el of t.querySelectorAll('*')) {
          if (el.closest('.en')) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.left < -1 || r.right > W + 1) { problems.push(`横にはみ出し: ${el.tagName} "${el.textContent.trim().slice(0, 30)}"`); break; }
          if (r.bottom > bottomLimit) { problems.push(`下にはみ出し: ${el.tagName} "${el.textContent.trim().slice(0, 30)}"`); break; }
        }
        if (enRect) {
          if (enRect.bottom > H - navH + 1 || enRect.top < 0) problems.push('英語字幕が画面外');
          if (enRect.height > H * 0.35) problems.push(`英語字幕が高すぎる (${Math.round(enRect.height)}px)`);
        }
        return { problems, size: t.dataset.fitSize, first: (t.innerText.split('\n')[0] || '').slice(0, 40) };
      });
      if (shots) await page.screenshot({ path: path.join(shots, `${vp.name.replace(/\W+/g, '_')}-${String(i + 1).padStart(3, '0')}.png`) });
      if (res.problems.length) failures.push(`[${vp.name}] #${i + 1} (${res.size}px) ${res.first}\n    ${res.problems.join('\n    ')}`);
      checked++;
    }
    console.log(`${vp.name}: ${checked} slides checked`);
    await ctx.close();
  }

  // iframe（デモなど）があるページ: iframe にフォーカスがあっても j で次へ進めること。
  // 入力欄があれば、入力中は j が文字入力になり、Esc で抜けると j で進めることも確かめる
  const allSections = fs.readFileSync(path.join(ROOT, TALK, 'main.txt'), 'utf8').split('\n----\n');
  const framePages = allSections.map((sec, i) => /<iframe\s/.test(sec) ? i + 1 : null).filter(n => n !== null && n < allSections.length);
  if (framePages.length) {
    const navCtx = await browser.newContext(VIEWPORTS[1].options);
    await navCtx.route('**/*', r => /^http:\/\/127\.0\.0\.1:/.test(r.request().url()) ? r.continue() : r.abort());
    const navPage = await navCtx.newPage();
    for (const n of framePages) {
      await navPage.goto(base + '#' + n);
      await navPage.waitForFunction(n => location.hash === '#' + n && document.querySelector('#topics iframe'), n);
      const frame = navPage.frameLocator('#topics iframe');
      await frame.locator('body').waitFor();
      const input = frame.locator('textarea, input[type=text]').first();
      if (await input.count()) {
        await input.click();
        await navPage.keyboard.press('j');
        await navPage.waitForTimeout(200);
        if (await navPage.evaluate(() => location.hash) !== '#' + n) failures.push(`[iframe] #${n}: 入力欄で j を押したらページが進んだ`);
        await navPage.keyboard.press('Escape');
      } else {
        await frame.locator('body').click({ position: { x: 2, y: 2 } });
      }
      await navPage.keyboard.press('j');
      try {
        await navPage.waitForFunction(n => location.hash === '#' + (n + 1), n, { timeout: 3000 });
      } catch (e) {
        failures.push(`[iframe] #${n}: iframe にフォーカスがあるときに j で次へ進めない`);
      }
    }
    console.log(`iframe: ${framePages.length} pages checked (${framePages.join(', ')})`);
    await navCtx.close();
  }

  // 発表者ビュー: スライドの窓と一緒に開いて、ページ送りが同期することを確かめる
  {
    const pvCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await pvCtx.route('**/*', r => /^http:\/\/127\.0\.0\.1:/.test(r.request().url()) ? r.continue() : r.abort());
    const errors = [];
    const main = await pvCtx.newPage();
    main.on('pageerror', e => errors.push(e.message));
    await main.goto(base + '#1');
    await main.waitForFunction(() => /^\d+$/.test(document.getElementById('total_page').textContent));
    const pv = await pvCtx.newPage();
    pv.on('pageerror', e => errors.push(e.message));
    await pv.goto(base + '?presenter#1');
    await pv.waitForFunction(() => document.getElementById('pv_current_caption') && /^いま 1 \//.test(document.getElementById('pv_current_caption').textContent));
    await pv.keyboard.press('j');
    await pv.keyboard.press('j');
    try {
      await main.waitForFunction(() => location.hash !== '#1', null, { timeout: 3000 });
      await pv.waitForFunction(h => document.getElementById('pv_current_caption').textContent.startsWith('いま ' + h.slice(1) + ' /'), await main.evaluate(() => location.hash), { timeout: 3000 });
    } catch (e) {
      failures.push('[発表者ビュー] j でスライドの窓が進まない、または発表者ビューが追従しない');
    }
    if (errors.length) failures.push('[発表者ビュー] JavaScript のエラー: ' + errors.join(' / '));
    console.log(`発表者ビュー: ${await pv.textContent('#pv_pace_label')}（${await pv.textContent('#pv_current_caption')}）`);
    await pvCtx.close();
  }

  // 英語字幕（@en）を使っているトークなら、字幕の無いページを知らせる（失敗にはしない）
  const withEn = allSections.map(sec => /^@en(\s|$)/m.test(sec));
  if (withEn.some(Boolean)) {
    const missing = withEn.map((has, i) => has ? null : i + 1).filter(n => n !== null);
    if (missing.length) console.log(`英語字幕 (@en) が無いページ: ${missing.join(', ')}`);
  }

  await browser.close();
  srv.close();
  if (failures.length) {
    console.log(`\nNG: ${failures.length}\n` + failures.join('\n'));
    process.exit(1);
  }
  console.log('OK: all slides fit');
})();
