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
  const tabs0 = JSON.parse(await req('GET', '/json/list')).filter(t => t.type === 'page' && /test=1/.test(t.url));
  let tab = tabs0[0];
  if (!tab) tab = JSON.parse(await req('PUT', '/json/new?http://localhost:8811/index.html?test=1&r=' + Date.now()));
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  const ev = async expr => {
    const m = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (m.result && m.result.exceptionDetails) return 'EXC: ' + JSON.stringify(m.result.exceptionDetails.text);
    return m.result && m.result.result ? m.result.result.value : '';
  };
  const expr = process.argv[2];
  const out = await ev(expr);
  console.log(typeof out === 'string' ? out : JSON.stringify(out, null, 1));
  process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
