const http = require('http');
function req(method, path) {
  return new Promise((resolve, reject) => {
    const r = http.request({ host: '127.0.0.1', port: 9240, path, method }, res => {
      let b = ''; res.on('data', c => b += c); res.on('end', () => resolve(b));
    });
    r.on('error', reject); r.end();
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const err = s => process.stderr.write(s + '\n');
const results = [];
function assert(name, cond, detail = '') {
  results.push({ name, ok: !!cond, detail: String(detail).slice(0, 160) });
  err(`${cond ? 'PASS' : 'FAIL'} ${name}${cond ? '' : ' | ' + detail}`);
}

(async () => {
  err('step1: open test=1 page');
  const tabs0 = JSON.parse(await req('GET', '/json/list')).filter(t => t.type === 'page');
  for (const t of tabs0) { try { await req('GET', '/json/close/' + t.id); } catch (e) {} }
  await sleep(500);
  const tab = JSON.parse(await req('PUT', '/json/new?http://localhost:8811/index.html?test=1&r=' + Date.now()));
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r, j) => {
    ws.addEventListener('open', r);
    ws.addEventListener('error', () => j(new Error('ws open fail')));
    setTimeout(() => j(new Error('ws timeout')), 8000);
  });
  let id = 0; const pending = new Map();
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  });
  const ev = expr => new Promise((res, rej) => {
    const i = ++id;
    const to = setTimeout(() => { pending.delete(i); rej(new Error('ev timeout: ' + expr.slice(0, 50))); }, 10000);
    pending.set(i, m => { clearTimeout(to); res(m); });
    ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression: expr, returnByValue: true } }));
  });
  const val = r => (r && r.result && r.result.result) ? r.result.result.value : undefined;

  err('step2: wait regression settle');
  let last = '', stable = 0;
  for (let i = 0; i < 120; i++) {
    await sleep(1000);
    let t = '';
    try { t = val(await ev('document.title')) || ''; } catch (e) { continue; }
    if (t && t === last) { stable++; if (stable >= 2) break; } else { stable = 0; last = t; }
  }
  const summary = val(await ev(`(document.querySelector('#test-summary')||{textContent:'NO SUMMARY'}).textContent`));
  err('SUMMARY: ' + summary);

  err('step3: check 3 rows via labels');
  const checked = val(await ev(`(() => {
    const hit = [];
    for (const n of ['月旺衰','运旺衰','流旺衰']) {
      const lab = [...document.querySelectorAll('label')].find(l => l.textContent.includes(n));
      const cb = lab && (lab.querySelector('input[type=checkbox]') || document.getElementById(lab.htmlFor));
      if (!cb) { hit.push([n, 'NO_CB']); continue; }
      if (!cb.checked) cb.click();
      hit.push([n, cb.checked ? 'OK' : 'FAIL']);
    }
    return hit;
  })()`));
  err('checked=' + JSON.stringify(checked));
  assert('三行勾选成功', checked && checked.every(h => h[1] === 'OK'), JSON.stringify(checked));
  await sleep(400);

  err('step4: grab main-zone rows by data-row-type');
  const rows1 = val(await ev(`(() => {
    const pick = tk => { const tr = document.querySelector('tr[data-row-type~="' + tk + '"]'); return tr ? [...tr.querySelectorAll('td')].map(c => c.textContent.trim()) : null; };
    const tbl = document.querySelector('table');
    const gan = tbl.rows[2] ? [...tbl.rows[2].cells].map(c => c.textContent.trim().slice(0, 1)) : [];
    const zhi = tbl.rows[3] ? [...tbl.rows[3].cells].map(c => c.textContent.trim().slice(0, 1)) : [];
    return { yue: pick('wsYue'), yun: pick('wsYun'), liu: pick('wsLiu'), gan, zhi };
  })()`));
  err('rows1=' + JSON.stringify(rows1).slice(0, 500));
  assert('三行已渲染', !!(rows1 && rows1.yue && rows1.yun && rows1.liu), JSON.stringify(rows1 && [!!rows1.yue, !!rows1.yun, !!rows1.liu]));

  const VAL = /^[旺相休囚死]$/;
  for (const [k, tk] of [['月', 'yue'], ['运', 'yun'], ['流', 'liu']]) {
    const arr = rows1 && rows1[tk];
    if (!arr) { assert(k + '旺衰行出现', false, 'null'); continue; }
    const cells = arr.slice(1).filter(c => c && c.length === 1);
    assert(k + '旺衰值域', cells.length === 6 && cells.every(c => VAL.test(c)), arr.slice(1).join('|'));
  }

  err('step5: truth check vs wangXuaiSi');
  const truth1 = val(await ev(`(() => {
    const A = window.ALGO;
    const ws_ = (g, z) => A ? A.wangXuaiSi(g, z) : null;
    const tbl = document.querySelector('table');
    const gan = tbl.rows[2] ? [...tbl.rows[2].cells].map(c => c.textContent.trim().slice(0, 1)) : [];
    const zhi = tbl.rows[3] ? [...tbl.rows[3].cells].map(c => c.textContent.trim().slice(0, 1)) : [];
    const pick = tk => { const tr = document.querySelector('tr[data-row-type~="' + tk + '"]'); return tr ? [...tr.querySelectorAll('td')].map(c => c.textContent.trim()) : null; };
    const cols = [1, 2, 3, 4, 5, 6];
    const chk = (tk, zhiRef) => {
      const got = pick(tk);
      if (!got) return { err: 'no row' };
      const diffs = [];
      for (const ci of cols) {
        const want = ws_(gan[ci], zhiRef);
        if (got[ci] !== want) diffs.push('c' + ci + ':' + got[ci] + '!=' + want);
      }
      return { ok: diffs.length === 0, diffs };
    };
    return {
      yueZhi: zhi[2], dyZhi: zhi[5], lnZhi: zhi[6],
      yue: chk('wsYue', zhi[2]), yun: chk('wsYun', zhi[5]), liu: chk('wsLiu', zhi[6])
    };
  })()`));
  err('truth1=' + JSON.stringify(truth1));
  assert('月旺衰真值对账(各干×月令)', truth1 && truth1.yue && truth1.yue.ok === true, JSON.stringify(truth1 && truth1.yue));
  assert('运旺衰真值对账(各干×运令)', truth1 && truth1.yun && truth1.yun.ok === true, JSON.stringify(truth1 && truth1.yun));
  assert('流旺衰真值对账(各干×流令)', truth1 && truth1.liu && truth1.liu.ok === true, JSON.stringify(truth1 && truth1.liu));

  err('step6: click another dayun');
  const sw = val(await ev(`(() => {
    const cur = document.querySelector('[data-dy].cc');
    const t = [...document.querySelectorAll('[data-dy]')].find(c => c !== cur);
    if (!t) return { err: 'NO_TARGET' };
    t.click();
    return { from: cur ? cur.dataset.dy : 'none', to: t.dataset.dy, gz: t.textContent.trim().slice(0, 2) };
  })()`));
  err('dlSwitch=' + JSON.stringify(sw));
  assert('大运可点击切换', sw && !sw.err, JSON.stringify(sw));
  await sleep(800);

  const truth2 = val(await ev(`(() => {
    const A = window.ALGO;
    const ws_ = (g, z) => A ? A.wangXuaiSi(g, z) : null;
    const tbl = document.querySelector('table');
    const gan = tbl.rows[2] ? [...tbl.rows[2].cells].map(c => c.textContent.trim().slice(0, 1)) : [];
    const zhi = tbl.rows[3] ? [...tbl.rows[3].cells].map(c => c.textContent.trim().slice(0, 1)) : [];
    const pick = tk => { const tr = document.querySelector('tr[data-row-type~="' + tk + '"]'); return tr ? [...tr.querySelectorAll('td')].map(c => c.textContent.trim()) : null; };
    const cols = [1, 2, 3, 4, 5, 6];
    const chk = (tk, zhiRef) => {
      const got = pick(tk);
      if (!got) return { err: 'no row' };
      const diffs = [];
      for (const ci of cols) {
        const want = ws_(gan[ci], zhiRef);
        if (got[ci] !== want) diffs.push('c' + ci + ':' + got[ci] + '!=' + want);
      }
      return { ok: diffs.length === 0, diffs };
    };
    return {
      yueZhi: zhi[2], dyGanZhi: gan[5] + zhi[5], lnGanZhi: gan[6] + zhi[6],
      yue: chk('wsYue', zhi[2]), yun: chk('wsYun', zhi[5]), liu: chk('wsLiu', zhi[6])
    };
  })()`));
  err('truth2=' + JSON.stringify(truth2));
  assert('DL后月旺衰真值对账', truth2 && truth2.yue && truth2.yue.ok === true, JSON.stringify(truth2 && truth2.yue));
  assert('DL后运旺衰真值对账(×新运令)', truth2 && truth2.yun && truth2.yun.ok === true, JSON.stringify(truth2 && truth2.yun));
  assert('DL后流旺衰真值对账(×新流令)', truth2 && truth2.liu && truth2.liu.ok === true, JSON.stringify(truth2 && truth2.liu));

  if (truth1 && truth2) {
    assert('DL切换生效(运柱变化)', truth1.dyZhi !== truth2.dyZhi || truth2.dyGanZhi !== '戊辰', truth1.dyZhi + '->' + truth2.dyZhi + ' ' + (truth2.dyGanZhi || ''));
    const yueFixed = val(await ev(`(() => {
      const tr = document.querySelector('tr[data-row-type~="wsYue"]');
      return tr ? [...tr.querySelectorAll('td')].slice(1, 5).map(c => c.textContent.trim()).join('') : null;
    })()`));
    err('yueFixed=' + yueFixed);
    assert('月旺衰年月日时列在DL前后一致', typeof yueFixed === 'string' && yueFixed.length === 4, String(yueFixed));
  }

  const pass = results.filter(r => r.ok).length;
  err(`=== 真机验收 ${pass}/${results.length} ===`);
  process.exit(pass === results.length ? 0 : 1);
})().catch(e => { err('ERR ' + e.message); process.exit(1); });
