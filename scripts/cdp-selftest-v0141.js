const http = require('http');

function req(method, path) {
  return new Promise((resolve, reject) => {
    const r = http.request({ host: '127.0.0.1', port: 9230, path, method }, res => {
      let b = '';
      res.on('data', c => b += c);
      res.on('end', () => resolve(b));
    });
    r.on('error', reject);
    r.end();
  });
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const tab = JSON.parse(await req('PUT', '/json/new?http://localhost:8811/index.html%3Ftest%3D1'));
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0;
  const pending = new Map();
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  const evalJs = expr => new Promise(res => {
    const i = ++id;
    pending.set(i, m => res(m.result));
    ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression: expr, returnByValue: true } }));
  });

  let last = '', stable = 0, tries = 0;
  while (tries < 240) {
    await sleep(1000);
    tries++;
    const r = await evalJs(`(document.querySelector('#test-summary')||{}).textContent||''`);
    const t = r.result && r.result.result ? r.result.result.value : '';
    if (t && t === last) { stable++; if (stable >= 2 && !/运行中/.test(t)) break; }
    else { stable = 0; last = t; }
    process.stdout.write('.');
  }
  console.log('\nTITLE=' + (await evalJs('document.title')).result?.result?.value);
  console.log('SUMMARY=' + last);
  const fails = await evalJs(`Array.from(document.querySelectorAll('#test-results [data-ok="0"], #test-results div[style*="f44336"]')).filter(el=>!el.querySelector('div[style*="f44336"]')).map(el=>el.textContent.trim()).slice(0,40).join('\\n')`);
  const fv = fails.result && fails.result.result ? fails.result.result.value : '';
  console.log(fv ? 'FAILS:\n' + fv : 'NO FAIL DETAIL');
  await req('GET', '/json/close/' + tab.id);
  process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
