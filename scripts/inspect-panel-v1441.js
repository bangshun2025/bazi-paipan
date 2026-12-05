const http = require('http');
const WS = globalThis.WebSocket;
const sleep = ms => new Promise(r => setTimeout(r, ms));
function json(url) {
  return new Promise((res, rej) => {
    http.get(url, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } }); }).on('error', rej);
  });
}
async function main() {
  const list = await json('http://localhost:9241/json/list');
  const page = list.find(t => t.type === 'page');
  const ws = new WS(page.webSocketDebuggerUrl);
  let mid = 0; const pending = {};
  const send = (method, params) => new Promise((res, rej) => { const id = ++mid; pending[id] = res; ws.send(JSON.stringify({ id, method, params })); });
  ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; } });
  ws.addEventListener('open', async () => {
    const ev = expr => send('Runtime.evaluate', { expression: expr, returnByValue: true });
    const val = r => (r && r.result && r.result.result) ? r.result.result.value : undefined;
    try {
      await send('Page.enable', {});
      await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
      await send('Page.navigate', { url: 'http://localhost:8811/index.html?test=1&r=' + Date.now() });
      await sleep(1500);
      await ev('try { localStorage.clear(); } catch (e) {}');
      await send('Page.navigate', { url: 'http://localhost:8811/index.html?test=1&r=' + Date.now() });
      let last = '', stable = 0;
      for (let i = 0; i < 60; i++) {
        await sleep(1000);
        let t = '';
        try { t = val(await ev('document.title')) || ''; } catch (e) { continue; }
        if (t && t === last) { stable++; if (stable >= 3) break; } else { stable = 0; last = t; }
      }
      const out = val(await ev(`(function(){
        var lvBtn=document.getElementById('btnCmpLevel');
        if(!lvBtn) return 'no-btn';
        if(!document.getElementById('cmpLevelPop').classList.contains('open')) lvBtn.click();
        var lv=document.getElementById('cmpLevelPop');
        if(!lv.classList.contains('open')) return 'not-open';
        var g=[].slice.call(lv.querySelectorAll('.clp-tzgrid'))[2];
        var cs=getComputedStyle(g);
        var el=g.querySelector('.clp-item');
        var cb=el.querySelector('input');
        var range=document.createRange();range.selectNodeContents(el);
        return JSON.stringify({vw:innerWidth,popW:lv.offsetWidth,popMin:getComputedStyle(lv).minWidth,gridW:g.offsetWidth,cols:cs.gridTemplateColumns,itemW:el.offsetWidth,cbW:cb.offsetWidth,txtW:Math.round(range.getBoundingClientRect().width),pad:getComputedStyle(el).padding,fs:getComputedStyle(el).fontSize});
      })()`));
      process.stderr.write('OUT: ' + out + '\n');
      ws.close();
      process.exit(0);
    } catch (e) { process.stderr.write('ERR ' + e.message + '\n'); ws.close(); process.exit(1); }
  });
  setTimeout(() => { process.stderr.write('TIMEOUT\n'); process.exit(2); }, 120000);
}
main().catch(e => { process.stderr.write('FATAL ' + e.message + '\n'); process.exit(1); });
