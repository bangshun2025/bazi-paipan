// 隔离性能台：独立 user-data-dir + 独立端口，绝不碰用户的 Chrome 与真实档案数据
// 用法：node scripts/cdp-perf.js <setup.js|none> <measure.js> [url]
//   两个 js 都是返回 Promise 的表达式（顶层 await 已包进 async IIFE）
const http = require('http');
const fs = require('fs');
const { spawn } = require('child_process');

const PORT = 9231;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PROFILE = '/tmp/bz-perf-profile';
const URL = process.argv[4] || 'http://127.0.0.1:8813/index.html';

function req(method, path) {
  return new Promise((resolve, reject) => {
    const r = http.request({ host: '127.0.0.1', port: PORT, path, method }, res => {
      let b = ''; res.on('data', c => b += c); res.on('end', () => resolve(b));
    });
    r.on('error', reject); r.end();
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function ensureChrome() {
  // headless 下 /json/new 不可靠，直接让 Chrome 用启动参数打开目标页；
  // 已有实例就杀掉重来（隔离 profile，没有状态要保）
  try {
    const tabs = JSON.parse(await req('GET', '/json/list'));
    if (tabs.some(t => t.type === 'page' && t.url.indexOf('8813') >= 0)) return;
    require('child_process').execSync('pkill -f ' + PROFILE + ' || true');
    await sleep(800);
  } catch (e) {}
  const sep = URL.indexOf('?') >= 0 ? '&' : '?';
  const p = spawn(CHROME, [
    '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu',
    '--window-size=1600,1000', URL + sep + 'r=' + Date.now()
  ], { detached: true, stdio: 'ignore' });
  p.unref();
  for (let i = 0; i < 60; i++) {
    await sleep(250);
    try {
      const tabs = JSON.parse(await req('GET', '/json/list'));
      if (tabs.some(t => t.type === 'page' && t.url.indexOf('8813') >= 0)) return p;
    } catch (e) {}
  }
  throw new Error('chrome 启动超时');
}

(async () => {
  await ensureChrome();
  const tabs = JSON.parse(await req('GET', '/json/list')).filter(t => t.type === 'page');
  let tab = tabs.find(t => t.url.indexOf('8813') >= 0);
  if (!tab) {
    const sep = URL.indexOf('?') >= 0 ? '&' : '?';
    tab = JSON.parse(await req('PUT', '/json/new?' + URL + sep + 'r=' + Date.now()));
  }
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = new Map();
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
    if (m.method === 'Runtime.consoleAPICalled') {
      const a = (m.params.args || []).map(x => x.value !== undefined ? x.value : x.description).join(' ');
      console.error('[page] ' + a);
    }
  };
  const send = (method, params, ms) => new Promise((resolve, reject) => {
    const i = ++id;
    const tm = setTimeout(() => { pending.delete(i); reject(new Error('CDP timeout: ' + method)); }, ms || 60000);
    pending.set(i, m => { clearTimeout(tm); resolve(m); });
    ws.send(JSON.stringify({ id: i, method, params: params || {} }));
  });
  await send('Runtime.enable');
  await send('Page.enable');

  // 每次都强制刷新，确保跑的是最新代码
  const loaded = new Promise(res => {
    const h = e => {
      const m = JSON.parse(e.data);
      if (m.method === 'Page.loadEventFired') { ws.removeEventListener('message', h); res(); }
    };
    ws.addEventListener('message', h);
    setTimeout(res, 20000);
  });
  const nav = await send('Page.navigate', { url: URL + (URL.indexOf('?') >= 0 ? '&' : '?') + 'r=' + Date.now() });
  console.error('[nav] ' + JSON.stringify(nav.result));
  await loaded;

  const ev = async (expr, ms) => {
    const m = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, ms);
    const d = m.result && m.result.result;
    if (d && d.subtype === 'error') throw new Error('EXC: ' + d.description);
    return d ? d.value : null;
  };

  // 等模块就绪
  let ready = false;
  for (let i = 0; i < 80; i++) {
    ready = await ev("!!(window.ARCHIVE && window.APP && window.COMPARE && window.ALGO)");
    if (ready) break;
    await sleep(250);
  }
  if (!ready) {
    const st = await ev("JSON.stringify({url: location.href, ready: document.readyState, scripts: document.scripts.length, hasAPP: typeof window.APP, body: document.body ? document.body.innerHTML.length : 0})");
    throw new Error('模块未就绪 ' + st);
  }

  const setupArg = process.argv[2];
  if (setupArg && setupArg !== 'none') {
    const setupCode = fs.readFileSync(setupArg, 'utf8');
    const so = await ev('(async () => { ' + setupCode + ' })()');
    console.error('[setup] ' + JSON.stringify(so));
  }

  const code = fs.readFileSync(process.argv[3], 'utf8');
  const out = await ev('(async () => { ' + code + ' })().then(function (r) { return JSON.stringify(r); })');
  console.log(typeof out === 'string' ? out : JSON.stringify(out, null, 1));
  ws.close();
  process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
