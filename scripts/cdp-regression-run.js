const http = require('http');
function req(method, path) {
  return new Promise((resolve, reject) => {
    const r = http.request({ host: '127.0.0.1', port: 9230, path, method }, res => {
      let b = ''; res.on('data', c => b += c); res.on('end', () => resolve(b));
    });
    r.on('error', reject); r.end();
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const tabs0 = JSON.parse(await req('GET', '/json/list')).filter(t => t.type === 'page');
  for (const t of tabs0) { try { await req('GET', '/json/close/' + t.id); } catch (e) {} }
  await sleep(500);
  const tab = JSON.parse(await req('PUT', '/json/new?http://localhost:8811/index.html?test=1&r=' + Date.now()));
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const ev = expr => new Promise(res => { const i = ++id; pending.set(i, m => res(m.result)); ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression: expr, returnByValue: true } })); });
  let last = '', stable = 0;
  for (let i = 0; i < 300; i++) {
    await sleep(1000);
    const r = await ev(`document.title`);
    const t = r.result && r.result.result ? r.result.result.value : '';
    if (t && t === last) { stable++; if (stable >= 3) break; } else { stable = 0; last = t; }
    if (i % 5 === 0) process.stdout.write('.');
  }
  console.log('\nTITLE=' + last);
  const s = await ev(`(document.querySelector('#test-summary')||{textContent:'NO SUMMARY'}).textContent`);
  console.log('SUMMARY:', s.result && s.result.result ? s.result.result.value : JSON.stringify(s));
  const fails = await ev(`Array.from(document.querySelectorAll('#test-results div[style*="f44336"]')).filter(el=>!el.querySelector('div')).map(el=>el.textContent.trim()).join('\\n---\\n')`);
  const fv = fails.result && fails.result.result ? fails.result.result.value : '';
  console.log(fv ? 'FAILS:\n' + fv : 'ALL PASS');
  process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
