const http = require('http');
const fs = require('fs');
function req(method, path) {
  return new Promise((resolve, reject) => {
    const r = http.request({ host: '127.0.0.1', port: 9230, path, method }, res => {
      let b = ''; res.on('data', c => b += c); res.on('end', () => resolve(b));
    });
    r.on('error', reject); r.end();
  });
}
(async () => {
  const tabs = JSON.parse(await req('GET', '/json/list')).filter(t => t.type === 'page' && /cz=1/.test(t.url));
  const tab = tabs[0];
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  const clip = JSON.parse(process.argv[3] || 'null');
  const params = { format: 'png' };
  if (clip) params.clip = Object.assign({ scale: 2 }, clip);
  const r = await send('Page.captureScreenshot', params);
  fs.writeFileSync(process.argv[2], Buffer.from(r.result.data, 'base64'));
  console.log('saved ' + process.argv[2]);
  process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
