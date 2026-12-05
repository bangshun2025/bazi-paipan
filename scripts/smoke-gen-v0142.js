// v0.142.0 旺衰行 node 冒烟（无 DOM）：算法真值 + 常量/插桩静态结构检查
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');
global.window = {};
vm.runInThisContext(fs.readFileSync(path.join(root, 'constants.js'), 'utf8'), { filename: 'constants.js' });
global.CONST = global.window.CONST;
vm.runInThisContext(fs.readFileSync(path.join(root, 'algorithm.js'), 'utf8'), { filename: 'algorithm.js' });
const A = window.ALGO;
let fail = 0, total = 0;
function eq(name, got, want) {
  total++;
  const ok = String(got) === String(want);
  if (!ok) { fail++; console.log('FAIL ' + name + ' got=' + got + ' want=' + want); }
}

// WS T0 口径真值（规律：令行旺/令所生相/生令休/克令囚/令所克死；辰戌丑未=四季土令）
eq('T0:甲坐寅=旺', A.wangXuaiSi('甲','寅'), '旺');
eq('T0:丙坐寅=相', A.wangXuaiSi('丙','寅'), '相');
eq('T0:壬坐寅=休', A.wangXuaiSi('壬','寅'), '休');
eq('T0:庚坐寅=囚', A.wangXuaiSi('庚','寅'), '囚');
eq('T0:戊坐寅=死', A.wangXuaiSi('戊','寅'), '死');
eq('T0:癸坐丑=死', A.wangXuaiSi('癸','丑'), '死');
eq('T0:壬坐午=囚', A.wangXuaiSi('壬','午'), '囚');
eq('T0:庚坐午=死', A.wangXuaiSi('庚','午'), '死');
eq('T0:辛坐巳=死', A.wangXuaiSi('辛','巳'), '死');
eq('T0:丁坐未=休', A.wangXuaiSi('丁','未'), '休');
eq('T0:戊坐戌=旺', A.wangXuaiSi('戊','戌'), '旺');
eq('T0:壬坐戌=死', A.wangXuaiSi('壬','戌'), '死');
eq('T0:庚坐酉=旺', A.wangXuaiSi('庚','酉'), '旺');
eq('T0:壬坐子=旺', A.wangXuaiSi('壬','子'), '旺');
eq('T0:空参空串', A.wangXuaiSi('','子') + '|' + A.wangXuaiSi('甲',''), '|');
eq('T0:全表覆盖20支不空', ['寅','卯','辰','巳','午','未','申','酉','戌','亥','子','丑'].every(z => ['甲','丙','戊','庚','壬'].every(g => ['旺','相','休','囚','死'].indexOf(A.wangXuaiSi(g,z)) >= 0)), true);

// 既有口径未漂移抽查
eq('XY:甲坐亥=长生', A.changSheng('甲','亥'), '长生');
eq('GT:癸坐子=本根', A.tongGen('癸','子'), '本根');

// render.js 静态结构
const rs = fs.readFileSync(path.join(root, 'render.js'), 'utf8');
const keys = rs.match(/var LEVEL_ROW_KEYS = \[([^\]]+)\]/)[1].split(',').map(s => s.trim().replace(/^'|'$/g,''));
eq('RK:LEVEL_ROW_KEYS=64', keys.length, 64);
eq('RK:ws 三键在册', ['wsYue','wsYun','wsLiu'].every(k => keys.indexOf(k) >= 0), true);
const labelSrc = rs.match(/var LEVEL_ROW_LABELS = \{([^\}]+)\}/)[1];
eq('RK:wsYue 标签', (labelSrc.match(/wsYue:'([^']+)'/) || [])[1], '月旺衰');
eq('RK:wsYun 标签', (labelSrc.match(/wsYun:'([^']+)'/) || [])[1], '运旺衰');
eq('RK:wsLiu 标签', (labelSrc.match(/wsLiu:'([^']+)'/) || [])[1], '流旺衰');
eq('RK:LEVEL_WS_KEYS=3', (rs.match(/var LEVEL_WS_KEYS = \[([^\]]+)\]/)[1].split(',').length), 3);
function keysOf(re) { const m = rs.match(re); return m ? (m[1].match(/[A-Za-z_]\w*(?=:)/g) || []) : []; }
eq('RK:WS_TOKEN', keysOf(/var WS_TOKEN = \{([^\}]+)\}/).join(','), 'wsYue,wsYun,wsLiu');
eq('RK:WS_SRC', keysOf(/var WS_SRC = \{([^\}]+)\}/).join(','), 'wsYun,wsLiu');
eq('RK:面板旺衰区', rs.indexOf('clp-ztitle">旺衰<') >= 0, true);
eq('ST:wangShuaiRowMain 插桩=2', (rs.match(/concat\(wangShuaiRowsMain\(/g) || []).length, 2);
eq('ST:_applyWangShuaiDlUpdates 挂载', (rs.match(/if \(refs\) _applyWangShuaiDlUpdates\(/g) || []).length, 1);
eq('ST:ALGO 导出 wangXuaiSi', rs.indexOf('var wangXuaiSi = ALGO.wangXuaiSi') >= 0, true);

// main.js 静态结构
const ms = fs.readFileSync(path.join(root, 'main.js'), 'utf8');
const expMain = ms.match(/var EXP_MAIN = \[([^\]]+)\]/)[1].split(',').map(s => s.trim().replace(/^'|'$/g,''));
eq('MJ:EXP_MAIN=62', expMain.length, 62);
eq('MJ:EXP_MAIN ws 序', expMain.slice(expMain.indexOf('zuoliuGen') + 1, expMain.indexOf('zuoliuGen') + 4).join(','), 'wsYue,wsYun,wsLiu');
eq('MJ:WS 断言组', ms.indexOf("section:'旺衰行(v0.142)'") >= 0, true);

// index.html 内联副本同步
const ix = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
eq('IX:内联 wangShuaiRowMain', ix.indexOf('function wangShuaiRowMain') >= 0, true);
eq('IX:内联 WS 断言组', ix.indexOf("section:'旺衰行(v0.142)'") >= 0, true);

console.log((fail ? '❌ 失败 ' + fail : '✅ 全过 ') + '/' + total);
process.exit(fail ? 1 : 0);
