// v0.141.0 通根行 node 冒烟（无 DOM）：算法真值 + 常量/插桩静态结构检查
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

// GT T0 口径真值（CANG_GAN: 子[癸] 亥[壬,甲] 戌[戊,辛,丁]）
eq('T0:癸坐子=本根', A.tongGen('癸','子'), '本根');
eq('T0:甲坐子=无根', A.tongGen('甲','子'), '无根');
eq('T0:壬坐亥=本根', A.tongGen('壬','亥'), '本根');
eq('T0:甲坐亥=中根', A.tongGen('甲','亥'), '中根');
eq('T0:丙坐亥=无根', A.tongGen('丙','亥'), '无根');
eq('T0:戊坐戌=本根', A.tongGen('戊','戌'), '本根');
eq('T0:辛坐戌=中根', A.tongGen('辛','戌'), '中根');
eq('T0:丁坐戌=余根', A.tongGen('丁','戌'), '余根');
eq('T0:庚坐戌=中根(辛位)', A.tongGen('庚','戌'), '中根');
eq('T0:纳强未漂移(剑锋金坐申=本根)', A.nayinQiang('剑锋金','申'), '本根');
eq('T0:genLevel 直调=纳强同值', A.genLevel('金','申'), A.nayinQiang('剑锋金','申'));

// 十二长生未漂移抽查（algorithm.js 重构不波及）
eq('XY:甲坐亥=长生', A.changSheng('甲','亥'), '长生');
eq('XY:丙坐寅=长生', A.changSheng('丙','寅'), '长生');
eq('XY:庚坐巳=长生', A.changSheng('庚','巳'), '长生');

// render.js 静态结构
const rs = fs.readFileSync(path.join(root, 'render.js'), 'utf8');
const keys = rs.match(/var LEVEL_ROW_KEYS = \[([^\]]+)\]/)[1].split(',').map(s => s.trim().replace(/^'|'$/g,''));
eq('RK:LEVEL_ROW_KEYS=61', keys.length, 61);
const labelSrc = rs.match(/var LEVEL_ROW_LABELS = \{([^\}]+)\}/)[1];
const labelKeys = labelSrc.match(/[A-Za-z_]\w*(?=:)/g) || [];
eq('RK:LABELS 覆盖全部 key', keys.every(k => labelKeys.indexOf(k) >= 0), true);
const groupSrc = rs.match(/var GEN_GROUP = \[([^\]]+)\]/)[1].split(',').map(s => s.trim().replace(/^'|'$/g,''));
eq('RK:GEN_GROUP=9', groupSrc.length, 9);
function keysOf(re) { const m = rs.match(re); return m ? (m[1].match(/[A-Za-z_]\w*(?=:)/g) || []) : []; }
eq('RK:GEN_REF 键=GEN_GROUP', keysOf(/var GEN_REF = \{([^\}]+)\}/).join(','), groupSrc.join(','));
eq('RK:GEN_TOKEN 键=GEN_GROUP', keysOf(/var GEN_TOKEN = \{([^\}]+)\}/).join(','), groupSrc.join(','));
eq('RK:GEN_A 展示序=GEN_GROUP', (rs.match(/var LEVEL_GEN_KEYS_A = \[([^\]]+)\]/)[1].split(',').map(s=>s.trim().replace(/^'|'$/g,''))).join(','), groupSrc.join(','));
const sitGen = rs.match(/var GEN_SIT_MAIN_KEYS = \[([^\]]+)\]/)[1].split(',').map(s=>s.trim().replace(/^'|'$/g,''));
eq('RK:GEN_SIT_MAIN=4', sitGen.length, 4);
eq('RK:GEN_SIT_SY=3', (rs.match(/var GEN_SIT_SY_KEYS = \[([^\]]+)\]/)[1].split(',').length), 3);
eq('RK:GEN_SIT_DL=2', (rs.match(/var GEN_SIT_DL_KEYS = \[([^\]]+)\]/)[1].split(',').length), 2);
eq('RK:GEN_SIT_MAIN_COL 键齐', keysOf(/var GEN_SIT_MAIN_COL = \{([^\}]+)\}/).join(','), sitGen.join(','));

// 插桩与刷新链路出现性
eq('ST:主+龙凤 GEN_GROUP concat 插桩=6', (rs.match(/concat\(GEN_GROUP\.map/g) || []).length, 6);
eq('ST:GEN_SIT_MAIN 插桩=4', (rs.match(/concat\(GEN_SIT_MAIN_KEYS\.map/g) || []).length, 4);
eq('ST:GEN_SIT_SY 插桩=3', (rs.match(/concat\(GEN_SIT_SY_KEYS\.map/g) || []).length, 3);
eq('ST:DL 刷新 GEN 循环=2 处', (rs.match(/GEN_GROUP\.forEach\(function\(k\) \{\n        var g = refs\[GEN_REF\[k\]\];/g) || []).length, 2);
eq('ST:DL 刷新 GEN_SIT 循环=2 处', (rs.match(/GEN_SIT_MAIN_KEYS\.forEach/g) || []).length, 2);
eq('ST:_applyZuoDlUpdates defs 含 Gen', /key:'yunGen'/.test(rs) && /key:'liuGen'/.test(rs), true);
eq('ST:_applySitDlUpdates 泛化', /SIT_DL_KEYS\.concat\(GEN_SIT_DL_KEYS\)\.forEach/.test(rs), true);
eq('ST:sitDLRowsMain 泛化', /SIT_DL_KEYS\.concat\(GEN_SIT_DL_KEYS\)\.map/.test(rs), true);
eq('ST:_mdlFillCell ng/sg 特支', /ng8' \|\| m\[0\] === 'ng9'/.test(rs) && /sg5' \|\| m\[0\] === 'sg6'/.test(rs), true);
eq('ST:弹层通根 zone', /clp-ztitle">通根</.test(rs), true);
eq('ST:ZUO 原循环未破坏', (rs.match(/ZUO_GROUP\.forEach\(function\(k\) \{\n        var g = refs\[ZUO_REF\[k\]\];/g) || []).length, 2);

// main.js 静态
const ms = fs.readFileSync(path.join(root, 'main.js'), 'utf8');
eq('MJ:EXP_MAIN 含 Gen 9 项', (ms.match(/'nianGen','yueGen','riGen','shiGen','taiGen','mingGen','shenGen','yunGen','liuGen'/g) || []).length >= 2, true);
eq('MJ:分组 61 断言', /分组六十一项可勾[\s\S]{0,200}'61'/.test(ms), true);
eq('MJ:通根 zone 序断言', /通根区上行九项序/.test(ms) && /通根区下行九项序/.test(ms), true);
eq('MJ:GT 组存在', /section:'通根行\(v0\.141\)'/.test(ms), true);
eq('MJ:GT T0 真值 9 条', (ms.match(/GT T0:/g) || []).length, 10);

console.log((total - fail) + '/' + total + ' passed' + (fail ? '  FAIL=' + fail : '  ALL-GREEN'));
process.exit(fail ? 1 : 0);
