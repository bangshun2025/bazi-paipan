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
  const tab = JSON.parse(await req('PUT', '/json/new?about:blank'));
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  let id = 0; const pending = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  const ev = async expr => {
    const m = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
    return m.result && m.result.result ? m.result.result.value : '';
  };

  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  await send('Page.enable');
  await send('Page.navigate', { url: 'http://localhost:8811/index.html?test=1' });

  let last = '', stable = 0;
  for (let i = 0; i < 240; i++) {
    await sleep(1000);
    const t = await ev(`(document.querySelector('#test-summary')||{textContent:''}).textContent`);
    if (t && t === last) { stable++; if (stable >= 2) break; } else { stable = 0; last = t; }
    if (i % 5 === 0) process.stdout.write('.');
  }
  console.log('\nSUMMARY:', last || '(空)');
  const fails = await ev(`Array.from(document.querySelectorAll('#test-results div')).filter(el=>/f44336|#f44/.test(el.getAttribute('style')||'')&&!el.querySelector('div[style*="f44336"]')).map(el=>el.textContent.trim()).join('\\n---\\n')`);
  console.log(fails ? 'FAILS:\n' + fails : 'ALL PASS');
  process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
