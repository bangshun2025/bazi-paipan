/* 八字排盘 v0.34.0 — archive.js */
(function() {

  // ===== 别名：来自 constants.js =====
  var LOC_DATA = CONST.LOC_DATA;
  var TG = CONST.TG;
  var DZ = CONST.DZ;
  var WU_XING = CONST.WU_XING;
  var WX_CSS = CONST.WX_CSS;
  var GONGWEI_MAP = CONST.GONGWEI_MAP;
  var GW_INDEX = CONST.GW_INDEX;
  var GONGWEI_COLORS = CONST.GONGWEI_COLORS;
  var GONGWEI_COLOR_KEYS = CONST.GONGWEI_COLOR_KEYS;
  var LUNAR_INFO = CONST.LUNAR_INFO;
  var LUNAR_NEW_YEAR = CONST.LUNAR_NEW_YEAR;
  var LUNAR_MONTH_OPTIONS = CONST.LUNAR_MONTH_OPTIONS;
  var NAYIN = CONST.NAYIN;
  var CANG_GAN = CONST.CANG_GAN;
  var ZHI_TWIN_MAIN = CONST.ZHI_TWIN_MAIN;
  var ZHI_TWIN_CANG = CONST.ZHI_TWIN_CANG;
  var twinPillars = CONST.twinPillars;
  var CS12_MAP = CONST.CS12_MAP;
  var CS12_N = CONST.CS12_N;
  var NAYIN_WX_YANG = CONST.NAYIN_WX_YANG;
  var KONG_WANG = CONST.KONG_WANG;
  var SOLAR_TERMS = CONST.SOLAR_TERMS;
  var S_TERM_NAME = CONST.S_TERM_NAME;
  var MONTH_TERM = CONST.MONTH_TERM;
  var WU_HU_DUN = CONST.WU_HU_DUN;
  var WU_SHU_DUN = CONST.WU_SHU_DUN;
  var SHI_SHEN_SHORT = CONST.SHI_SHEN_SHORT;
  var ZHI_WX = CONST.ZHI_WX;
  var ZHI_MAIN = CONST.ZHI_MAIN;
  var ARCH_KEY = CONST.ARCH_KEY;
  var TRASH_KEY = CONST.TRASH_KEY;
  var ARCH_KEY_OLD = CONST.ARCH_KEY_OLD;
  var TRASH_KEY_OLD = CONST.TRASH_KEY_OLD;
  var ARCH_BACKUP_KEY = CONST.ARCH_BACKUP_KEY;
  var PRIVACY_KEY = CONST.PRIVACY_KEY;

  // ===== v0.32.0 档案标签 =====
  var ARCH_TAG_KEY = 'bz_archive_default_tag';  // 默认标签（打开档案时默认只显示该标签）
  var TAG_MAX = 12;                             // 单条档案标签上限
  var TAG_UNTAGGED = '__untagged__';            // 「未分类」伪标签
  var CMP_PICK_TAG = '盘面对比';                 // v0.40.0 选盘自动标签（与选盘状态互为镜像）

  // ===== 别名：来自 algorithm.js =====
  var monthDays = ALGO.monthDays;
  var normalizeDate = ALGO.normalizeDate;
  var lunarToSolar = ALGO.lunarToSolar;
  var updateSolarPreview = ALGO.updateSolarPreview;
  var getLng = ALGO.getLng;
  var dayOfYear = ALGO.dayOfYear;
  var equationOfTime = ALGO.equationOfTime;
  var trueSolarTime = ALGO.trueSolarTime;
  var getSolarTerm = ALGO.getSolarTerm;
  var yearPillar = ALGO.yearPillar;
  var monthPillar = ALGO.monthPillar;
  var dayPillar = ALGO.dayPillar;
  var hourPillar = ALGO.hourPillar;
  var shiShen = ALGO.shiShen;
  var zhiShiShen = ALGO.zhiShiShen;
  var wxClass = ALGO.wxClass;
  var changSheng = ALGO.changSheng;
  var nayunChangSheng = ALGO.nayunChangSheng;
  var cangGanAt = ALGO.cangGanAt;
  var cangGanText = ALGO.cangGanText;
  var jieCai = ALGO.jieCai;
  var cangGanLayers = ALGO.cangGanLayers;
  var fmtCGLayer = ALGO.fmtCGLayer;
  var kongWang = ALGO.kongWang;
  var shenSha = ALGO.shenSha;
  var taiYuan = ALGO.taiYuan;
  var dzNum = ALGO.dzNum;
  var numZhi = ALGO.numZhi;
  var mingGong = ALGO.mingGong;
  var shenGong = ALGO.shenGong;
  var qiYunDays = ALGO.qiYunDays;
  var computeDaYun = ALGO.computeDaYun;
  var liuNianJZ = ALGO.liuNianJZ;
  var REN_YUAN = ALGO.REN_YUAN;
  var renYuanSiLing = ALGO.renYuanSiLing;
  var paipan = ALGO.paipan;
  var fmtDate = ALGO.fmtDate;
  var pad = ALGO.pad;
  var buildShunLabel = ALGO.buildShunLabel;

  // NOTE: RENDER 在 archive.js 之后加载，运行时通过 RENDER.xxx 调用

// ===== v0.9.0 预置数据（自在班16孩）=====
const PRESET_ARCHIVES = [
  {nickname:"六一",name:"杨禹赫",gender:"男",year:2021,month:6,day:1,hour:22,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"子旭",name:"彭子旭",gender:"男",year:2020,month:11,day:10,hour:16,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"子阳",name:"彭子阳",gender:"男",year:2020,month:11,day:10,hour:16,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"希希",name:"陈彦希",gender:"女",year:2019,month:6,day:6,hour:8,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"东东",name:"关旭峰",gender:"男",year:2019,month:9,day:23,hour:22,min:47,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"糯米",name:"熊朗翔",gender:"男",year:2020,month:8,day:6,hour:6,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"想想",name:"李帛锴",gender:"男",year:2019,month:8,day:9,hour:14,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"NONO",name:"吴不言",gender:"男",year:2019,month:10,day:18,hour:10,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"扬扬",name:"邵开扬",gender:"男",year:2020,month:4,day:14,hour:22,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"顶顶",name:"韦环骏",gender:"男",year:2020,month:8,day:31,hour:8,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"KK",name:"吴成溪",gender:"女",year:2019,month:10,day:18,hour:10,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"二哥",name:"何沛润",gender:"男",year:2019,month:8,day:23,hour:4,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"茂茂",name:"甘志茂",gender:"男",year:2019,month:6,day:26,hour:22,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"成哥",name:"肖竟成",gender:"男",year:2019,month:9,day:18,hour:0,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"笑笑",name:"谢锦萱",gender:"女",year:2019,month:6,day:30,hour:8,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null},
  {nickname:"妍语",name:"许妍语",gender:"女",year:2020,month:1,day:20,hour:0,min:0,prov:"",city:"",dist:"",useSolar:false,calendarType:"solar",isLeap:false,lunarMonth:null}
];

// ===== v0.9.0 迁移：旧版数据 → v2 =====
function migrateFromV1() {
  try {
    var oldArch = localStorage.getItem(ARCH_KEY_OLD);
    var newArch = localStorage.getItem(ARCH_KEY);
    if (oldArch && !newArch) {
      var oldData = JSON.parse(oldArch);
      if (Array.isArray(oldData) && oldData.length > 0) {
        localStorage.setItem(ARCH_BACKUP_KEY, oldArch);
        var now = new Date().toISOString();
        var migrated = oldData.map(function(a) {
          return {
            id: a.id || Date.now() + Math.random(),
            nickname: a.nickname || a.name || '',
            name: a.name || '未命名',
            gender: a.gender || '男',
            year: a.year, month: a.month, day: a.day,
            hour: a.hour || 0, min: a.min || 0,
            prov: a.prov || '', city: a.city || '', dist: a.dist || '',
            useSolar: a.useSolar || false,
            calendarType: a.calendarType || 'solar',
            isLeap: a.isLeap || false,
            lunarMonth: a.lunarMonth || null,
            bazi: null, sanyuan: null, extras: null,
            gongWeiType: null,
            createdAt: a.createdAt || now,
            updatedAt: a.updatedAt || now,
            isPreset: false
          };
        });
        localStorage.setItem(ARCH_KEY, JSON.stringify(migrated));
      }
    }
    var oldTrash = localStorage.getItem(TRASH_KEY_OLD);
    var newTrash = localStorage.getItem(TRASH_KEY);
    if (oldTrash && !newTrash) {
      localStorage.setItem(TRASH_KEY, oldTrash);
    }
  } catch(e) { console.warn('v0.9.0迁移失败:', e); }
}

// ===== v0.9.0 预置数据初始化 =====
function initPresetArchives() {
  var existing = getArchives();
  // 检测是否已存在预置数据（而非检测是否为空），避免用户已有旧档案时预置数据不写入
  var hasPreset = existing.some(function(a) { return a.isPreset === true; });
  if (!hasPreset) {
    var now = new Date().toISOString();
    // isPreset 标记可能因历史导入/同步丢失：按姓名+性别+生日查重，避免重复追加同一预置档案
    var presets = PRESET_ARCHIVES.filter(function(a) {
      return !existing.some(function(e) {
        return (e.name || '') === a.name && (e.gender || '') === a.gender
          && +e.year === a.year && +e.month === a.month && +e.day === a.day
          && (+e.hour || 0) === a.hour && (+e.min || 0) === a.min;
      });
    }).map(function(a, i) {
      return {
        id: Date.now() + i,
        nickname: a.nickname, name: a.name, gender: a.gender,
        year: a.year, month: a.month, day: a.day,
        hour: a.hour, min: a.min,
        prov: a.prov, city: a.city, dist: a.dist,
        useSolar: a.useSolar,
        calendarType: a.calendarType,
        isLeap: a.isLeap, lunarMonth: a.lunarMonth,
        bazi: null, sanyuan: null, extras: null,
        gongWeiType: null,
        createdAt: now, updatedAt: now,
        isPreset: true
      };
    });
    // 追加预置数据到现有档案（不替换用户自建档案）
    if (presets.length) {
      var merged = existing.concat(presets);
      saveArchivesRaw(merged);
    }
  }
  try { migrateOrphanRecNotes(); } catch (e) {}
}

// ===== v0.69.0 防丢：版本戳 / 删除墓碑 / 读改写合并 =====
// 病根：saveArchives 整表覆盖。两个标签页各持一份内存副本，后写的一方会把
// 另一方才新增的档案整段抹掉（renderArchiveModal 排序回写同样会触发）。
// 对策：每次写前比对版本戳，发现外部写过就先按 id 合并再落盘；删除另记墓碑，
// 避免合并时把已删档案复活。
var ARCH_REV_KEY = 'bz_archives_rev';
var ARCH_TOMB_KEY = 'bz_archives_tomb';
var TRASH_REV_KEY = 'bz_trash_rev';
var BACKUP_AT_KEY = 'bz_last_backup_at';
var _archRevSeen = null;
var _trashRevSeen = null;
var _quotaWarnAt = 0;

function readNum(key) {
  try { return Number(localStorage.getItem(key)) || 0; } catch(e) { return 0; }
}
function writeNum(key, n) {
  try { localStorage.setItem(key, String(n)); } catch(e) {}
}
function readRawArr(key) {
  try {
    var arr = JSON.parse(localStorage.getItem(key));
    return Array.isArray(arr) ? arr : [];
  } catch(e) { return []; }
}

function archKeyOf(a) {
  if (!a) return '';
  if (a.id !== undefined && a.id !== null && a.id !== '') return 'id:' + a.id;
  return 'fp:' + (a.name || '') + '|' + (a.gender || '') + '|'
    + (a.year || '') + '-' + (a.month || '') + '-' + (a.day || '')
    + '|' + (a.hour || '') + ':' + (a.min || 0);
}
function archTs(a) {
  var t = Date.parse((a && (a.updatedAt || a.createdAt)) || '');
  return isNaN(t) ? 0 : t;
}
function getTomb() {
  try {
    var o = JSON.parse(localStorage.getItem(ARCH_TOMB_KEY));
    return (o && typeof o === 'object') ? o : {};
  } catch(e) { return {}; }
}
function addTomb(id) {
  if (id === undefined || id === null || id === '') return;
  var t = getTomb();
  t[String(id)] = Date.now();
  try { localStorage.setItem(ARCH_TOMB_KEY, JSON.stringify(t)); } catch(e) {}
}

// 合并两份档案表：同键取 updatedAt 较新者，两侧独有都保留，墓碑命中的丢弃
function mergeArchives(a, b) {
  var tomb = getTomb();
  var out = [];
  var seen = {};
  function take(list) {
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (!it) continue;
      var k = archKeyOf(it);
      if (!k) continue;
      var tid = (it.id !== undefined && it.id !== null) ? String(it.id) : '';
      if (tid && tomb[tid] && archTs(it) <= Number(tomb[tid])) continue;
      if (!(k in seen)) { seen[k] = out.length; out.push(it); continue; }
      var cur = out[seen[k]];
      if (archTs(it) > archTs(cur)) out[seen[k]] = it;
    }
  }
  take(a);
  take(b);
  return out;
}

function onStorageWriteFail() {
  var now = Date.now();
  try { setBackupHint('保存失败：本地存储已满，请立即点「导出备份」'); } catch(e) {}
  if (now - _quotaWarnAt < 60000) return;
  _quotaWarnAt = now;
  try {
    alert('⚠ 保存失败：浏览器本地存储已满。\n\n请立刻点「⬇ 导出备份」把档案存成 JSON 文件，'
      + '再清理旧档案或分析记录后重试。');
  } catch(e) {}
}

// 写档案：外部变更过（版本戳前进）就先合并，内容没变则不写、不广播
function writeArchives(arr) {
  // 本地传入的排在前面（显示顺序 = 索引顺序），盘上独有项追加末尾，保证不丢
  var out = mergeArchives(arr || [], readRawArr(ARCH_KEY));
  var json = JSON.stringify(out);
  var old = null;
  try { old = localStorage.getItem(ARCH_KEY); } catch(e) {}
  if (json !== old) {
    try { localStorage.setItem(ARCH_KEY, json); }
    catch(e) { onStorageWriteFail(); return false; }
  }
  _archRevSeen = Date.now();
  writeNum(ARCH_REV_KEY, _archRevSeen);
  try { syncTouch(); } catch(e) {}
  return true;
}

// ===== v0.9.0 核心读写函数 =====
function getArchives() {
  var arr = readRawArr(ARCH_KEY);
  _archRevSeen = readNum(ARCH_REV_KEY);
  return arr;
}

function saveArchives(arr) {
  return writeArchives(arr);
}

// 强制整表写（迁移/初始化用，不合并）
function saveArchivesRaw(arr) {
  try { localStorage.setItem(ARCH_KEY, JSON.stringify(arr || [])); }
  catch(e) { onStorageWriteFail(); return false; }
  _archRevSeen = Date.now();
  writeNum(ARCH_REV_KEY, _archRevSeen);
  try { syncTouch(); } catch(e) {}
  return true;
}

function getTrash() {
  var arr = readRawArr(TRASH_KEY);
  _trashRevSeen = readNum(TRASH_REV_KEY);
  return arr;
}

function saveTrash(arr) {
  var out = arr || [];
  var merged = [];
  var seen = {};
  [out, readRawArr(TRASH_KEY)].forEach(function(list) {
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (!it) continue;
      var k = archKeyOf(it) + '|' + (it.deletedAt || '');
      if (seen[k]) continue;
      seen[k] = true;
      merged.push(it);
    }
  });
  out = merged;
  var json = JSON.stringify(out);
  var old = null;
  try { old = localStorage.getItem(TRASH_KEY); } catch(e) {}
  if (json !== old) {
    try { localStorage.setItem(TRASH_KEY, json); }
    catch(e) { onStorageWriteFail(); return false; }
  }
  _trashRevSeen = Date.now();
  writeNum(TRASH_REV_KEY, _trashRevSeen);
  return true;
}

// ===== 隐私模式（v0.19.0）=====
// 默认开启：无键或 '1' → 开启；'0' → 关闭
function getPrivacyMode() {
  return localStorage.getItem(PRIVACY_KEY) !== '0';
}
function setPrivacyMode(on) {
  localStorage.setItem(PRIVACY_KEY, on ? '1' : '0');
}
// 统一显示名：隐私关闭维持现状（小名 / 正名）；隐私开启降级链 艺名 → 小名 → 匿名
function getDisplayName(a) {
  if (!a) return '';
  if (!getPrivacyMode()) {
    return (a.nickname || '') ? (a.nickname + ' / ' + a.name) : a.name;
  }
  return (a.yiming && a.yiming.trim()) ? a.yiming
    : (a.nickname && a.nickname.trim()) ? a.nickname
    : '匿名';
}
// 盘面 header 专用：永远艺名优先，空则匿名（不随隐私开关变化）
function getChartDisplayName(a) {
  if (!a) return '匿名';
  return (a.yiming && a.yiming.trim()) ? a.yiming.trim() : '匿名';
}
// 切换开关：更新两处按钮状态 + 重渲染档案面板（若开）+ 重排当前标题（若 output 有数据）
function togglePrivacy() {
  var on = !getPrivacyMode();
  setPrivacyMode(on);
  // 更新两处按钮
  var b1 = document.getElementById('btnPrivacy');
  var b2 = document.getElementById('btnPrivacy2');
  var label = on ? '🔒 隐私' : '🔓 隐私';
  [b1, b2].forEach(function(b) {
    if (!b) return;
    b.textContent = label;
    if (on) b.classList.add('privacy-on'); else b.classList.remove('privacy-on');
  });
  // 重渲染档案面板（若开）
  refreshArchiveModalIfOpen();
  // 输入框遮罩随开关刷新（v0.106.0）
  if (window.APP && typeof APP.applyInputPrivacy === 'function') APP.applyInputPrivacy();
  // 对比卡卡头名字随开关刷新
  if (window.COMPARE && typeof COMPARE.refreshNames === 'function') COMPARE.refreshNames();
  // header 生辰（bzMetaDate）是渲染期按隐私烘死的，开关后必须重排当前盘，否则屏幕停在旧口径
  if (window.BZ_TABS && typeof BZ_TABS.rerenderActive === 'function') BZ_TABS.rerenderActive();
}

// 档案保存后刷新弹窗列表（如果弹窗当前可见）
function refreshArchiveModalIfOpen() {
  var overlay = document.getElementById('archiveOverlay');
  if (overlay && overlay.classList.contains('show')) {
    renderArchiveModal();
  }
}

// v0.154.5 显示名基线：表单值偏离基线 = 用户手改过（含清空），此时以表单为准；
// 未偏离则按「防被动空表单抹档」还原档案旧值（v0.133.0 的原始诉求）
var _idBase = { id: null, nickname: null, yiming: null };

// v0.154.7 档案血缘：表单当前对应的档案编号。改名/改艺名仍属同一条档案，
// 排盘时按编号更新原档，不再因为「姓名+生日」匹配不上而新建重复档案。
function setArchiveLineage(id) {
  _idBase.id = (id == null || id === '') ? null : id;
}
function getArchiveLineage() { return _idBase.id; }

function getFormData() {
  // window.APP 挂载在 main.js 尾部，排盘回归测试同步段执行期尚未挂载，须安全回退
  var _app = window.APP || {};
  var isLunar = (_app.calendarType === 'lunar');
  return {
    nickname: document.getElementById('inNickname').value || '',
    yiming: document.getElementById('inYiming').value || '',
    name: document.getElementById('inName').value || '未命名',
    gender: document.getElementById('inGender').value,
    year: parseInt(document.getElementById('inYear').value),
    month: parseInt(isLunar
      ? document.getElementById('inMonthSelect').value
      : document.getElementById('inMonth').value),
    day: parseInt(document.getElementById('inDay').value),
    hour: parseInt(document.getElementById('inHour').value),
    min: parseInt(document.getElementById('inMin').value) || 0,
    prov: document.getElementById('useSolar').checked ? document.getElementById('inProv').value : '',
    city: document.getElementById('useSolar').checked ? document.getElementById('inCity').value : '',
    dist: document.getElementById('useSolar').checked ? document.getElementById('inDist').value : '',
    useSolar: document.getElementById('useSolar').checked,
    // v0.8.0 农历字段
    calendarType: _app.calendarType,
    isLeap: isLunar ? document.getElementById('inLeap').checked : false,
    lunarMonth: isLunar ? parseInt(document.getElementById('inMonthSelect').value) : null,
    // v0.43.0 儒略历开关（仅新历模式有意义）
    isJulian: !isLunar ? !!(document.getElementById('useJulian') && document.getElementById('useJulian').checked) : false
  };
}

function setFormData(d, keepLineage) {
  var _app = window.APP || {};
  // v0.8.0 先切换历法模式（会重建月控件），再回填值
  var calType = d.calendarType || 'solar';
  if (calType !== _app.calendarType && typeof _app.toggleCalendar === 'function') {
    _app.toggleCalendar(calType);
  }
  document.getElementById('inNickname').value = d.nickname || '';
  document.getElementById('inYiming').value = d.yiming || '';
  document.getElementById('inName').value = d.name;
  document.getElementById('inGender').value = d.gender;
  document.getElementById('inYear').value = d.year;
  if (calType === 'lunar') {
    // v0.111.1 启动恢复时农历控件尚未由 toggleCalendar 创建，置空跳过赋值防炸断主脚本
    var ms = document.getElementById('inMonthSelect');
    if (ms) ms.value = d.lunarMonth || d.month;
    var lk = document.getElementById('inLeap');
    if (lk) lk.checked = !!d.isLeap;
  } else {
    document.getElementById('inMonth').value = d.month;
  }
  document.getElementById('inDay').value = d.day;
  document.getElementById('inHour').value = d.hour;
  document.getElementById('inMin').value = d.min || 0;
  document.getElementById('useJulian').checked = !!(calType === 'solar' && d.isJulian);
  document.getElementById('useSolar').checked = d.useSolar;
  if (typeof _app.toggleSolar === 'function') _app.toggleSolar();
  // v0.34.0 同步回填地址：onProvChange/onCityChange 都是同步建 option，
  // 原先 50ms 两级 setTimeout 会让紧随其后的排盘拿不到 市/区县（真太阳时失准），
  // 且跨模块裸调用 onProvChange/onCityChange 在 IIFE 下是 ReferenceError（中断排盘）。
  if (d.useSolar && d.prov) {
    document.getElementById('inProv').value = d.prov;
    if (typeof _app.onProvChange === 'function') _app.onProvChange();
    var cSel = document.getElementById('inCity');
    if (d.city && hasOption(cSel, d.city)) cSel.value = d.city;
    if (typeof _app.onCityChange === 'function') _app.onCityChange();
    var dSel = document.getElementById('inDist');
    if (d.dist && hasOption(dSel, d.dist)) dSel.value = d.dist;
  }
  _idBase.nickname = d.nickname || '';
  _idBase.yiming = d.yiming || '';
  // 表单被整体替换即视为换了一份来源：无 id 就断开血缘（避免改动误写进上一条档案）。
  // keepLineage 供标签切回/同标签回填使用——那两种场景血缘由标签的 bh 决定。
  if (!keepLineage) _idBase.id = (d && d.id != null) ? d.id : null;
  else if (d && d.id != null) _idBase.id = d.id;
}

// ============================================================
// v0.86.8 记住最后查看的盘 — 刷新后恢复，不再跳回默认盘
// ============================================================
var LAST_CHART_KEY = 'bz_last_chart';

function isTestMode() {
  return /[\?&]test=1(&|$)/.test(location.search);
}

function bzDbgLog(ev, a, b) {
  try {
    var L = null;
    try { L = JSON.parse(localStorage.getItem('bz_dbg_log') || '[]'); } catch (e) { L = []; }
    if (!L || !L.push) L = [];
    L.push({ t: new Date().toISOString().slice(11, 23), ev: ev, a: String(a).slice(0, 60), b: String(b).slice(0, 30), st: new Error().stack.split('\n').slice(2, 5).join(' | ').slice(0, 260) });
    localStorage.setItem('bz_dbg_log', JSON.stringify(L).slice(0, 40000));
  } catch (e) {}
}

function saveLastChart() {
  if (isTestMode()) return;
  try {
    var __fd = getFormData();
    localStorage.setItem(LAST_CHART_KEY, JSON.stringify(__fd));
    bzDbgLog('save', (__fd && __fd.name) + '|' + (__fd && __fd.year), document.getElementById('inName') ? document.getElementById('inName').value : 'NO-DOM');
  } catch (e) {}
}

function parseLastChart(raw) {
  if (!raw) return null;
  var d = null;
  try { d = JSON.parse(raw); } catch (e) { return null; }
  // hour=0（子时）合法，四个时间字段只拒绝 null/undefined/NaN
  if (!d || isNaN(d.year) || isNaN(d.month) || isNaN(d.day) ||
      d.hour === null || d.hour === undefined || isNaN(d.hour)) return null;
  return d;
}

function restoreLastChart() {
  if (isTestMode()) return false;
  var raw = null;
  try { raw = localStorage.getItem(LAST_CHART_KEY); } catch (e) {}
  var d = parseLastChart(raw);
  var formName = document.getElementById('inName') ? document.getElementById('inName').value : 'NO-DOM';
  if (!d) { bzDbgLog('restore-miss', String(raw).slice(0, 40), formName); return false; }
  try { setFormData(d); } catch (e) { bzDbgLog('restore-err', e.message, formName); return false; }
  bzDbgLog('restore-hit', (d.name || '') + '|' + d.year, formName);
  return true;
}

// 下拉框里没有该选项时保持原值，避免回填出列表里不存在的地址
function hasOption(sel, val) {
  if (!sel) return false;
  for (var i = 0; i < sel.options.length; i++) {
    if (sel.options[i].value === val) return true;
  }
  return false;
}

// v0.154.5 落档可见反馈：排盘自动写档案后给一条短提示，避免「改了小名不知道存没存」
function bzSavedToast(msg) {
  var old = document.getElementById('bzSavedToast');
  if (old) old.remove();
  var t = document.createElement('div');
  t.id = 'bzSavedToast';
  t.style.cssText = 'position:fixed;right:18px;bottom:18px;z-index:99995;background:#1f7a3f;color:#fff;'
    + 'padding:9px 14px;border-radius:9px;font-size:13px;box-shadow:0 6px 20px rgba(0,0,0,.22);max-width:320px;';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(function() { if (t.parentNode) t.remove(); }, 2800);
}

function autoSaveArchive() {
  var d = getFormData();
  if (!d.name) return;
  var archives = getArchives();
  var ts = new Date().toISOString();
  // 附加当前排盘计算结果
  var baziData = getCurrentBaziResult();
  d.bazi = baziData.bazi;
  d.sanyuan = baziData.sanyuan;
  d.extras = baziData.extras;
  d.gongWeiType = baziData.gongWeiType;
  var existIdx = archives.findIndex(function(a) { return sameArchivePerson(a, d); });
  // v0.154.7 血缘优先：表单是从某条档案回填来的、且生辰未变时，改姓名/艺名只是在编辑那条档案，
  // 排盘按原编号更新。此前只按「姓名+性别+生日」匹配，改名匹配不上就新建一条，
  // 同一个孩子于是变成两条档案、两个标签（v0.154.4~v0.154.6 反复修的「重复打开」）。
  var lineageIdx = -1;
  if (_idBase.id != null) {
    lineageIdx = archives.findIndex(function(a) { return String(a.id) === String(_idBase.id); });
    if (lineageIdx >= 0 && !sameBirthMoment(archives[lineageIdx], d)) lineageIdx = -1;
  }
  if (existIdx < 0 && lineageIdx >= 0) existIdx = lineageIdx;
  var savedToast = '';
  if (existIdx >= 0) {
    // v0.133.0 身份字段防清空，v0.154.5 收窄：只有表单值仍等于回填基线（用户没动过该字段）
    // 才还原档案旧值；用户手改/手清空则以表单为准，否则清空小名永远不生效
    var prev = archives[existIdx];
    var merged = Object.assign({}, prev, d, {updatedAt: ts});
    ['yiming', 'nickname'].forEach(function(k) {
      var edited = _idBase[k] !== null && String(d[k] || '') !== String(_idBase[k]);
      if (edited) return;
      if (!String(d[k] || '').trim() && String(prev[k] || '').trim()) merged[k] = prev[k];
    });
    if (String(merged.nickname || '') !== String(prev.nickname || '')
      || String(merged.yiming || '') !== String(prev.yiming || '')) {
      savedToast = '档案已更新：' + getDisplayName(merged);
    }
    archives[existIdx] = merged;
    recordUsage(archives[existIdx].id);
  } else {
    var nid = Date.now();
    var created = Object.assign({}, d, {id: nid, createdAt: ts, updatedAt: ts, isPreset: false});
    archives.push(created);
    recordUsage(nid);
    savedToast = '新建档案：' + getDisplayName(created);
  }
  saveArchives(archives);
  if (savedToast) bzSavedToast(savedToast);
  refreshArchiveModalIfOpen();
}

function saveArchive() {
  var d = getFormData();
  if (!d.name) { alert('请填写姓名'); return; }
  var archives = getArchives();
  var ts = new Date().toISOString();
  // 附加当前排盘计算结果
  var baziData = getCurrentBaziResult();
  d.bazi = baziData.bazi;
  d.sanyuan = baziData.sanyuan;
  d.extras = baziData.extras;
  d.gongWeiType = baziData.gongWeiType;
  // 检查同一条记录（姓名+性别+生日）是否已存在
  var existIdx = archives.findIndex(function(a) { return sameArchivePerson(a, d); });
  if (existIdx >= 0) {
    if (!confirm('「' + getDisplayName(d) + '」已存在，覆盖更新？')) return;
    archives[existIdx] = Object.assign({}, archives[existIdx], d, {updatedAt: ts});
    recordUsage(archives[existIdx].id);
    _idBase.id = archives[existIdx].id;
  } else {
    var nid2 = Date.now();
    archives.push(Object.assign({}, d, {id: nid2, createdAt: ts, updatedAt: ts, isPreset: false}));
    recordUsage(nid2);
    _idBase.id = nid2;
  }
  saveArchives(archives);
  refreshArchiveModalIfOpen();
}

function loadArchive(idx) {
  if (typeof idx !== 'number') return;
  var archives = getArchives();
  if (!archives[idx]) return;
  setFormData(archives[idx]);
  APP.doPaipan();
}

function delArchive() {
  // 此函数依赖 archSel，现已移除。保留函数体供兼容，实际删除操作通过弹窗内的按钮进行。
  // 如需删除，请在终端中手动操作 localStorage。
  alert('请在档案弹窗中操作。如需删除，请联系开发者。');
}

// v0.12.0 软删除：移入回收站
function moveToTrash(idx) {
  var archives = getArchives();
  if (!archives[idx]) return;
  var a = archives[idx];
  var extraMsg = a.isPreset ? '\n⚠ 这是预置档案，删除后可在回收站恢复。' : '';
  if (!confirm('确定删除「' + getDisplayName(a) + '」的档案？可在回收站恢复。' + extraMsg)) return;
  var ts = new Date().toISOString();
  var trashItem = Object.assign({}, a, {deletedAt: ts});
  addTomb(a.id);
  var trash = getTrash();
  trash.push(trashItem);
  saveTrash(trash);
  archives.splice(idx, 1);
  saveArchives(archives);
  // v0.100.1 删重复档案时分析记录随唯一幸存者迁移，避免变孤儿（旧回收逻辑按 name+gender 匹配，性别翻转场景覆盖不到）
  var survivor = findUniqueSurvivorArchive(a, archives);
  if (survivor) migrateAllNotesToSurvivor(a, survivor);
  refreshArchiveModalIfOpen();
}

// ============================================================
// v0.12.0 编辑弹窗
// ============================================================
var _editOriginal = null; // 编辑前的档案快照，用于检测未保存修改
var _editIdx = -1;

function openEditPanel(idx) {
  var archives = getArchives();
  if (!archives[idx]) return;
  var a = archives[idx];
  _editIdx = idx;
  _editOriginal = JSON.parse(JSON.stringify(a));

  document.getElementById('editNickname').value = a.nickname || '';
  document.getElementById('editYiming').value = a.yiming || '';
  document.getElementById('editName').value = a.name || '';
  document.getElementById('editGender').value = a.gender;
  var isLunar = a.calendarType === 'lunar';
  if (isLunar) {
    document.getElementById('editCalLunar').checked = true;
  } else {
    document.getElementById('editCalSolar').checked = true;
  }
  editCalChange(); // 切换月控件
  document.getElementById('editYear').value = a.year;
  if (isLunar) {
    var ms = document.getElementById('editMonthSelect');
    if (ms) ms.value = a.lunarMonth || a.month;
    document.getElementById('editLeap').checked = !!a.isLeap;
  } else {
    document.getElementById('editMonth').value = a.month;
  }
  document.getElementById('editDay').value = a.day;
  document.getElementById('editHour').value = a.hour;
  document.getElementById('editMin').value = a.min || 0;
  document.getElementById('editSolar').checked = a.useSolar;
  editSolarToggle();
  if (a.useSolar) {
    if (a.prov) { document.getElementById('editProv').value = a.prov; editProvChange(); }
    setTimeout(function() {
      if (a.city) { document.getElementById('editCity').value = a.city; editCityChange(); }
      setTimeout(function() {
        if (a.dist) document.getElementById('editDist').value = a.dist;
      }, 80);
    }, 80);
  }
  document.getElementById('editOverlay').classList.add('show');
  // 清除错误标记
  document.getElementById('editName').classList.remove('edit-error');
  document.getElementById('editYear').classList.remove('edit-error');
  document.getElementById('editMonth').classList.remove('edit-error');
  document.getElementById('editDay').classList.remove('edit-error');
  document.getElementById('editHour').classList.remove('edit-error');
  document.getElementById('editMin').classList.remove('edit-error');
}

function closeEditPanel() {
  var edited = getEditFormData();
  var o = _editOriginal || {};
  // 旧档案缺 useSolar/calendarType/min/lunarMonth 等字段（undefined），与表单读出的
  // false/0/null 严格不等会误判「有未保存修改」而弹确认——行点击打开编辑器是主路径，必须归一化
  var nz = function(v, dft) { return (v === undefined || v === null) ? dft : v; };
  var changed = edited.name !== nz(o.name, '')
    || edited.nickname !== nz(o.nickname, '')
    || edited.yiming !== nz(o.yiming, '')
    || edited.gender !== o.gender
    || edited.year !== o.year
    || edited.month !== o.month
    || edited.day !== o.day
    || edited.hour !== o.hour
    || edited.min !== nz(o.min, 0)
    || edited.useSolar !== !!o.useSolar
    || edited.calendarType !== nz(o.calendarType, 'solar')
    || edited.isLeap !== !!o.isLeap
    || edited.lunarMonth !== nz(o.lunarMonth, null)
    || (edited.useSolar && (edited.prov !== nz(o.prov, '') || edited.city !== nz(o.city, '') || edited.dist !== nz(o.dist, '')));
  if (changed && !confirm('有未保存的修改，确定关闭？')) return;
  document.getElementById('editOverlay').classList.remove('show');
  _editOriginal = null;
  _editIdx = -1;
}

function getEditFormData() {
  var isLunar = document.getElementById('editCalLunar').checked;
  var monthVal;
  if (isLunar) {
    var ms = document.getElementById('editMonthSelect');
    monthVal = ms ? parseInt(ms.value) : 1;
  } else {
    monthVal = parseInt(document.getElementById('editMonth').value);
  }
  return {
    nickname: document.getElementById('editNickname').value || '',
    yiming: document.getElementById('editYiming').value || '',
    name: document.getElementById('editName').value || '',
    gender: document.getElementById('editGender').value,
    year: parseInt(document.getElementById('editYear').value) || 0,
    month: monthVal || 0,
    day: parseInt(document.getElementById('editDay').value) || 0,
    hour: parseInt(document.getElementById('editHour').value) || 0,
    min: parseInt(document.getElementById('editMin').value) || 0,
    calendarType: isLunar ? 'lunar' : 'solar',
    isLeap: isLunar ? document.getElementById('editLeap').checked : false,
    lunarMonth: isLunar ? monthVal : null,
    useSolar: document.getElementById('editSolar').checked,
    prov: document.getElementById('editSolar').checked ? document.getElementById('editProv').value : '',
    city: document.getElementById('editSolar').checked ? document.getElementById('editCity').value : '',
    dist: document.getElementById('editSolar').checked ? document.getElementById('editDist').value : ''
  };
}

function isBirthFieldChanged(oldData, newData) {
  var keys = ['year','month','day','hour','min','gender','APP.calendarType','isLeap','lunarMonth','useSolar'];
  if (newData.useSolar) keys.push('prov', 'city', 'dist');
  for (var i = 0; i < keys.length; i++) {
    if (oldData[keys[i]] !== newData[keys[i]]) return true;
  }
  return false;
}

function saveEdit() {
  var edited = getEditFormData();
  // 校验
  var valid = true;
  if (!edited.name || edited.name.trim() === '') {
    document.getElementById('editName').classList.add('edit-error');
    valid = false;
  }
  if (/[<>&\"]/.test(edited.name)) {
    document.getElementById('editName').classList.add('edit-error');
    alert('姓名包含非法字符（< > & "）');
    valid = false;
  }
  if (!edited.year || edited.year < 1 || edited.year > 2100) {
    document.getElementById('editYear').classList.add('edit-error');
    valid = false;
  }
  if (!edited.month || edited.month < 1 || edited.month > 12) {
    var mel = document.getElementById('editMonth') || document.getElementById('editMonthSelect');
    if (mel) mel.classList.add('edit-error');
    valid = false;
  }
  if (!edited.day || edited.day < 1 || edited.day > 31) {
    document.getElementById('editDay').classList.add('edit-error');
    valid = false;
  }
  if (edited.hour < 0 || edited.hour > 23 || edited.hour === undefined) {
    document.getElementById('editHour').classList.add('edit-error');
    valid = false;
  }
  if (edited.min < 0 || edited.min > 59) {
    document.getElementById('editMin').classList.add('edit-error');
    valid = false;
  }
  if (!valid) {
    if (!document.getElementById('editName').classList.contains('edit-error')) {
      alert('请检查红色标注的字段');
    }
    return;
  }

  // 从 localStorage 重新读取，避免并发覆盖
  var archives = getArchives();
  var old = archives[_editIdx];
  if (!old) { alert('档案已被删除'); closeEditPanel(); return; }

  // 出生字段变更 → 清除排盘缓存
  if (isBirthFieldChanged(old, edited)) {
    edited.bazi = null;
    edited.sanyuan = null;
    edited.extras = null;
  } else {
    edited.bazi = old.bazi;
    edited.sanyuan = old.sanyuan;
    edited.extras = old.extras;
    edited.gongWeiType = old.gongWeiType;
  }

  // 同名同性别冲突检查（排除自身）
  var conflictIdx = -1;
  for (var c = 0; c < archives.length; c++) {
    if (c === _editIdx) continue;
    if (sameArchivePerson(archives[c], edited)) {
      conflictIdx = c;
      break;
    }
  }
  if (conflictIdx >= 0) {
    if (!confirm('「' + getDisplayName(edited) + '」已存在，覆盖更新？')) return;
    // 删除冲突项，保留当前编辑项
    archives.splice(conflictIdx, 1);
    if (conflictIdx < _editIdx) _editIdx--;
  }

  edited.updatedAt = new Date().toISOString();
  if (old.isPreset) edited.isPreset = false;
  else edited.isPreset = old.isPreset;

  // 合并到原对象
  archives[_editIdx] = Object.assign({}, old, edited);
  saveArchives(archives);
  migrateRecNotesKeys(old, edited);
  try { migrateRecAudioKeys(old, edited); } catch (e) {}
  // 直接关闭弹窗（不经过 closeEditPanel，避免"未保存修改"确认）
  document.getElementById('editOverlay').classList.remove('show');
  _editOriginal = null;
  _editIdx = -1;
  refreshArchiveModalIfOpen();
}

// ===== v0.55.1 分析记录随档案变更迁移（记录 key 含 name|gender|公历y|m|d|h|mi） =====
function archiveSolarYmd(a) {
  var y = +a.year, m = +a.month, d = +a.day;
  if (a.calendarType === 'lunar') {
    var s = lunarToSolar(y, m, d, !!a.isLeap);
    if (!s) return null;
    y = s.y; m = s.m; d = s.d;
  }
  return { y: y, m: m, d: d };
}

// v0.153.2 同源判定（邦顺 2026-12-09 定）：姓名 + 性别 + 生日（公历化后同年月日）全同才算同一条记录。
// 起因：两套「石崇」命盘（公历 259/8/14 与 249/8/4）同名同性别不同生日，入档时被旧规则判为同一人而互相覆盖。
// 任一方没有生日信息时退回「姓名 + 性别」（保持旧行为，避免空盘刷出一堆同名重复档案）。
function sameArchivePerson(a, b) {
  if (!a || !b) return false;
  if ((a.name || '') !== (b.name || '')) return false;
  if ((a.gender || '') !== (b.gender || '')) return false;
  if (!a.year || !a.month || !a.day || !b.year || !b.month || !b.day) return true;
  var sa = archiveSolarYmd(a), sb = archiveSolarYmd(b);
  if (!sa || !sb) return true;
  return sa.y === sb.y && sa.m === sb.m && sa.d === sb.d;
}
// v0.103.0 编号挂载：档案/记录/录音改挂档案编号（#id），改名改生日不再迁移键。
// 未建档的无名盘保持原指纹段，建档（autoSaveArchive）时由 migrateFreeNotesToArchive 绑定编号。
// v0.154.7 同一人判定：性别 + 公历化生日 + 时刻。血缘档案据此判断「这还是在改同一个人」。
function sameBirthMoment(a, b) {
  if (!a || !b) return false;
  if ((a.gender || '') !== (b.gender || '')) return false;
  if (Number(a.hour) !== Number(b.hour)) return false;
  if ((Number(a.min) || 0) !== (Number(b.min) || 0)) return false;
  var sa = archiveSolarYmd(a), sb = archiveSolarYmd(b);
  if (!sa || !sb) return false;
  return sa.y === sb.y && sa.m === sb.m && sa.d === sb.d;
}
function findArchiveByNameGender(name, gender) {
  var archives = getArchives();
  for (var i = 0; i < archives.length; i++) {
    if ((archives[i].name || '') === (name || '') && (archives[i].gender || '') === (gender || '')) return archives[i];
  }
  return null;
}
function mountSegOf(d) {
  if (!d) return null;
  var a = d.name ? findArchiveByNameGender(d.name, d.gender) : null;
  if (a && a.id != null) return '#' + a.id;
  return [d.name || '', d.gender || '', d.y, d.m, d.d, d.h, d.mi].join('|');
}
function recNotesKeyFor(a, suffix) {
  if (!a || a.id == null) return null;
  return 'bz_rec_notes_' + (suffix || '') + '#' + a.id;
}
var REC_SUFFIXES = ['', 'twin|'];
function migrateRecNotesKeys(oldA, newA) {
  for (var i = 0; i < REC_SUFFIXES.length; i++) {
    var ok = recNotesKeyFor(oldA, REC_SUFFIXES[i]);
    var nk = recNotesKeyFor(newA, REC_SUFFIXES[i]);
    if (!ok || !nk || ok === nk) continue;
    var ov = null, nv = null;
    try { ov = localStorage.getItem(ok); nv = localStorage.getItem(nk); } catch (e) {}
    if (ov == null || (nv != null && nv !== '')) continue;
    try { localStorage.setItem(nk, ov); localStorage.removeItem(ok); } catch (e) {}
  }
}
function parseRecNotesKey(key) {
  if (typeof key !== 'string' || key.indexOf('bz_rec_notes_') !== 0) return null;
  var rest = key.slice('bz_rec_notes_'.length);
  var suffix = '';
  if (rest.indexOf('twin|') === 0) { suffix = 'twin|'; rest = rest.slice(5); }
  var dim = '';
  if (rest.charAt(0) === '§') {
    var cut = rest.indexOf('|');
    if (cut < 1) return null;
    dim = rest.slice(0, cut + 1);
    rest = rest.slice(cut + 1);
  }
  if (/^#\d+$/.test(rest)) return { suffix: suffix, dim: dim, fp: rest, id: +rest.slice(1), parts: [rest] };
  var parts = rest.split('|');
  if (parts.length !== 7) return null;
  return { suffix: suffix, dim: dim, fp: parts.join('|'), parts: parts };
}

// v0.100.1 删除档案时找唯一幸存者：同公历生日+时辰，姓名或性别至少一项相同；
// 命中多个视为不可判定（重名/多胞胎），不迁移。
// 条件必须保留 OR：改名（同名不成立）与性别纠正（同性别不成立）都靠它才能搬过去，
// 收紧成 AND 会让记录变孤儿。误搬风险由 migrateAllNotesToSurvivor 的原文快照兜底
function findUniqueSurvivorArchive(del, archives) {
  var s = archiveSolarYmd(del);
  if (!s) return null;
  var dh = +del.hour || 0, dmi = +del.min || 0, dn = del.name || '', dg = del.gender || '';
  var hits = [];
  for (var i = 0; i < archives.length; i++) {
    var a = archives[i];
    var as = archiveSolarYmd(a);
    if (!as || as.y !== s.y || as.m !== s.m || as.d !== s.d) continue;
    if ((+a.hour || 0) !== dh || (+a.min || 0) !== dmi) continue;
    if ((a.name || '') === dn || (a.gender || '') === dg) hits.push(a);
  }
  return hits.length === 1 ? hits[0] : null;
}

// v0.100.6 任何自动改写记录键之前先把原值留一份，出问题能人工找回
function backupNoteValue(val, label) {
  if (!val) return;
  try {
    var d = new Date();
    var tag = 'bz_bak_note_' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate())
      + '_' + String(label || '').replace(/[|§]/g, '_') + val.length + '字';
    if (!localStorage.getItem(tag)) localStorage.setItem(tag, val);
  } catch (e) {}
}

// v0.100.1 被删档案的全部记录键（含 twin/维度段）迁移到幸存者；幸存键非空时保留旧键不覆盖
function migrateAllNotesToSurvivor(del, survivor) {
  var ok = recNotesKeyFor(del, '');
  var nk0 = recNotesKeyFor(survivor, '');
  if (!ok || !nk0 || ok === nk0) return;
  var dfp = ok.slice('bz_rec_notes_'.length);
  var sfp = nk0.slice('bz_rec_notes_'.length);
  var keys = [];
  try { for (var i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)); } catch (e) { return; }
  for (var k = 0; k < keys.length; k++) {
    var key = keys[k];
    var p = parseRecNotesKey(key);
    if (!p || p.fp !== dfp) continue;
    var nk = 'bz_rec_notes_' + p.suffix + p.dim + sfp;
    var ov = null, nv = null;
    try { ov = localStorage.getItem(key); nv = localStorage.getItem(nk); } catch (e) {}
    if (ov == null || ov === '' || (nv != null && nv !== '')) continue;
    backupNoteValue(ov, (del.name || '') + (p.dim || ''));
    try { localStorage.setItem(nk, ov); localStorage.removeItem(key); } catch (e) {}
  }
  migrateRecAudioKeys(del, survivor);
}

// v0.103.0 一次性搬家：旧「姓名|性别|公历y|m|d|h|mi」指纹键 → 唯一匹配档案的「#编号」键。
// 两轮匹配（生日时辰精确 / 姓名性别唯一），匹配不唯一的键保持指纹形态（自由盘语义）。
// 录音 IndexedDB 侧由 migrateAudioKeysToIdMount 异步承接（大 blob 逐条短事务，先复制后删除）。
function moveFreeKeyToArchive(key, p, a) {
  var nk = 'bz_rec_notes_' + p.suffix + p.dim + '#' + a.id;
  if (!nk || nk === key) return;
  var ov = null, nv = null;
  try { ov = localStorage.getItem(key); nv = localStorage.getItem(nk); } catch (e) {}
  if (ov == null || ov === '') { try { localStorage.removeItem(key); } catch (e) {} return; }
  // v0.154.3 镜像键与原键同值时不再拼接，否则重复迁移会让内容翻倍
  var merged = (nv != null && nv !== '') ? (ov === nv ? nv : ov + '\n\n' + nv) : ov;
  try { backupNoteValue(merged, p.parts[0] + '编号迁移'); } catch (e) {}
  try { localStorage.setItem(nk, merged); localStorage.removeItem(key); } catch (e) {}
}
function parseAudioKey(key) {
  if (typeof key !== 'string' || key.indexOf('bz_rec_audio_') !== 0) return null;
  var rest = key.slice('bz_rec_audio_'.length);
  var suffix = '';
  if (rest.indexOf('twin|') === 0) { suffix = 'twin|'; rest = rest.slice(5); }
  if (/^#\d+$/.test(rest)) return { suffix: suffix, fp: rest, parts: [rest], id: +rest.slice(1) };
  var parts = rest.split('|');
  if (parts.length !== 7) return null;
  return { suffix: suffix, fp: parts.join('|'), parts: parts };
}
// v0.103.0 建档即绑定：新建/覆盖档案时，把同名同性别自由指纹键挂到档案编号下
function migrateFreeNotesToArchive(a) {
  if (!a || a.id == null) return;
  var keys = [];
  try { for (var i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)); } catch (e) { return; }
  for (var k = 0; k < keys.length; k++) {
    var p = parseRecNotesKey(keys[k]);
    if (!p || p.id != null || p.parts.length !== 7) continue;
    if ((p.parts[0] || '') !== (a.name || '') || (p.parts[1] || '') !== (a.gender || '')) continue;
    moveFreeKeyToArchive(keys[k], p, a);
  }
}
function migrateAudioKeysToIdMount(archives) {
  var rq = indexedDB.open('bz_rec_audio', 1);
  rq.onupgradeneeded = function() {
    var db0 = rq.result;
    if (!db0.objectStoreNames.contains('clips')) {
      var st0 = db0.createObjectStore('clips', { keyPath: 'id' });
      st0.createIndex('key', 'key', { unique: false });
    }
  };
  rq.onsuccess = function() {
    var db = rq.result;
    var clips = [];
    var rc = db.transaction('clips', 'readonly').objectStore('clips').openCursor();
    rc.onsuccess = function() {
      var cur = rc.result;
      if (cur) { clips.push(cur.value); cur.continue(); return; }
      var freeKeys = {};
      for (var i = 0; i < clips.length; i++) {
        var p = parseAudioKey(clips[i].key);
        if (p && p.id == null) freeKeys[clips[i].key] = p;
      }
      var plans = [];
      for (var fk in freeKeys) {
        var p2 = freeKeys[fk];
        var hits = [];
        for (var j = 0; j < archives.length; j++) {
          var a = archives[j];
          if ((a.gender || '') !== p2.parts[1]) continue;
          var s = archiveSolarYmd(a);
          if (!s || s.y !== +p2.parts[2] || s.m !== +p2.parts[3] || s.d !== +p2.parts[4]) continue;
          if ((+a.hour || 0) !== +p2.parts[5] || (+a.min || 0) !== +p2.parts[6]) continue;
          hits.push(a);
        }
        if (hits.length === 1) {
          if (hits[0].id != null) plans.push({ oldKey: fk, newKey: 'bz_rec_audio_' + p2.suffix + '#' + hits[0].id });
        } else {
          if (hits.length > 1) {
            var nmh2 = [];
            for (var n2 = 0; n2 < hits.length; n2++) if ((hits[n2].name || '') === p2.parts[0]) nmh2.push(hits[n2]);
            if (nmh2.length === 1) hits = nmh2;
          }
          if (hits.length !== 1) {
            hits = [];
            for (var j2 = 0; j2 < archives.length; j2++) {
              if ((archives[j2].name || '') === p2.parts[0] && (archives[j2].gender || '') === p2.parts[1]) hits.push(archives[j2]);
            }
          }
          if (hits.length === 1 && hits[0].id != null) plans.push({ oldKey: fk, newKey: 'bz_rec_audio_' + p2.suffix + '#' + hits[0].id });
        }
      }
      var idx = 0;
      function step() {
        if (idx >= plans.length) {
          try { localStorage.setItem('bz_mount_v1_audio', '1'); } catch (e) {}
          db.close();
          return;
        }
        var pl = plans[idx++];
        var tx = db.transaction('clips', 'readwrite');
        var st = tx.objectStore('clips');
        var greq = st.index('key').getAll(pl.oldKey);
        greq.onsuccess = function() {
          var rows = greq.result || [];
          var n = 0;
          if (!rows.length) { step(); return; }
          rows.forEach(function(c) {
            var nc = Object.assign({}, c, { id: pl.newKey + '|' + c.ts, key: pl.newKey });
            var pr = st.put(nc);
            pr.onsuccess = function() {
              var dr = st.delete(c.id);
              dr.onsuccess = function() { if (++n === rows.length) setTimeout(step, 0); };
              dr.onerror = function() { if (++n === rows.length) setTimeout(step, 0); };
            };
            pr.onerror = function() { if (++n === rows.length) setTimeout(step, 0); };
          });
        };
        greq.onerror = function() { step(); };
      }
      setTimeout(step, 0);
    };
    rc.onerror = function() { db.close(); };
  };
  rq.onerror = function() {};
}
function migrateOrphanRecNotes() {
  if (localStorage.getItem('bz_mount_v1') === '1') { 
    try { if (localStorage.getItem('bz_mount_v1_audio') !== '1') { var arcs0 = getArchives(); if (arcs0.length) migrateAudioKeysToIdMount(arcs0); } } catch (e) {}
    return;
  }
  var archives = getArchives();
  var keys = [];
  try { for (var i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)); } catch (e) { return; }
  for (var k = 0; k < keys.length; k++) {
    var key = keys[k];
    if (key.indexOf('bz_rec_notes_') !== 0) continue;
    var p = parseRecNotesKey(key);
    if (!p || p.id != null || p.parts.length !== 7) continue;
    var hits = [];
    for (var j = 0; j < archives.length; j++) {
      var a = archives[j];
      if ((a.gender || '') !== p.parts[1]) continue;
      var s = archiveSolarYmd(a);
      if (!s || s.y !== +p.parts[2] || s.m !== +p.parts[3] || s.d !== +p.parts[4]) continue;
      if ((+a.hour || 0) !== +p.parts[5] || (+a.min || 0) !== +p.parts[6]) continue;
      hits.push(a);
    }
      if (hits.length === 1) { moveFreeKeyToArchive(key, p, hits[0]); continue; }
      if (hits.length > 1) {
        var nmh = [];
        for (var n1 = 0; n1 < hits.length; n1++) if ((hits[n1].name || '') === p.parts[0]) nmh.push(hits[n1]);
        if (nmh.length === 1) { moveFreeKeyToArchive(key, p, nmh[0]); continue; }
      }
      hits = [];
      for (var j2 = 0; j2 < archives.length; j2++) {
        if ((archives[j2].name || '') === p.parts[0] && (archives[j2].gender || '') === p.parts[1]) hits.push(archives[j2]);
      }
      if (hits.length === 1) moveFreeKeyToArchive(key, p, hits[0]);
    }  // 维度可见性键同构搬家
  for (var k3 = 0; k3 < keys.length; k3++) {
    var key3 = keys[k3];
    if (key3.indexOf('bz_dim_vis_') !== 0) continue;
    var fp3 = key3.slice('bz_dim_vis_'.length);
    var seg3 = /^#\d+$/.test(fp3) ? null : fp3;
    if (!seg3) continue;
    var pr3 = seg3.split('|');
    if (pr3.length !== 7) continue;
    var hits3 = [];
    for (var j3 = 0; j3 < archives.length; j3++) {
      if ((archives[j3].name || '') === pr3[0] && (archives[j3].gender || '') === pr3[1]) hits3.push(archives[j3]);
    }
    if (hits3.length !== 1) continue;
    try {
      var v3 = localStorage.getItem(key3);
      if (v3 != null && localStorage.getItem('bz_dim_vis_#' + hits3[0].id) == null) {
        localStorage.setItem('bz_dim_vis_#' + hits3[0].id, v3);
        localStorage.removeItem(key3);
      }
    } catch (e) {}
  }
  try { localStorage.setItem('bz_mount_v1', '1'); } catch (e) {}
  try { if (localStorage.getItem('bz_mount_v1_audio') !== '1') migrateAudioKeysToIdMount(archives); } catch (e) {}
}

// ===== v0.80.0 录音随档案变更迁移（IndexedDB fire-and-forget，键指纹与分析记录同构） =====
function migrateRecAudioKeys(oldA, newA) {
  if (!window.RENDER || typeof window.RENDER.recAudioRewriteKey !== 'function') return;
  for (var i = 0; i < REC_SUFFIXES.length; i++) {
    var ok = recNotesKeyFor(oldA, REC_SUFFIXES[i]);
    var nk = recNotesKeyFor(newA, REC_SUFFIXES[i]);
    if (!ok || !nk || ok === nk) continue;
    try {
      window.RENDER.recAudioRewriteKey(
        'bz_rec_audio_' + ok.slice(REC_NOTES_PREFIX.length),
        'bz_rec_audio_' + nk.slice(REC_NOTES_PREFIX.length)
      ).catch(function() {});
    } catch (e) {}
  }
}

// 编辑弹窗 — 历法切换
function editCalChange() {
  var isLunar = document.getElementById('editCalLunar').checked;
  var mc = document.getElementById('editMonthCell');
  var lg = document.getElementById('editLeapGroup');
  if (isLunar) {
    mc.innerHTML = '<select id="editMonthSelect" style="width:60px;">'
      + '<option value="1">正月</option><option value="2">二月</option><option value="3">三月</option>'
      + '<option value="4">四月</option><option value="5">五月</option><option value="6">六月</option>'
      + '<option value="7">七月</option><option value="8">八月</option><option value="9">九月</option>'
      + '<option value="10">十月</option><option value="11">冬月</option><option value="12">腊月</option>'
      + '</select>';
    lg.style.display = 'inline';
  } else {
    mc.innerHTML = '<input type="number" id="editMonth" min="1" max="12" placeholder="月" style="width:48px;">';
    lg.style.display = 'none';
  }
}

// 编辑弹窗 — 真太阳时切换
function editSolarToggle() {
  var checked = document.getElementById('editSolar').checked;
  document.getElementById('editSolarGroup').style.display = checked ? 'flex' : 'none';
  if (!checked) {
    document.getElementById('editProv').value = '';
    document.getElementById('editCity').innerHTML = '<option value="">—</option>';
    document.getElementById('editDist').innerHTML = '<option value="">—</option>';
  }
}

// 编辑弹窗 — 省市区联动
function editProvChange() {
  var prov = document.getElementById('editProv').value;
  var citySel = document.getElementById('editCity');
  var distSel = document.getElementById('editDist');
  citySel.innerHTML = '<option value="">—</option>';
  distSel.innerHTML = '<option value="">—</option>';
  if (!prov || !LOC_DATA[prov]) return;
  var cities = LOC_DATA[prov].cities;
  var names = Object.keys(cities).sort();
  for (var i = 0; i < names.length; i++) {
    citySel.innerHTML += '<option value="' + names[i] + '">' + names[i] + '</option>';
  }
}

function editCityChange() {
  var prov = document.getElementById('editProv').value;
  var city = document.getElementById('editCity').value;
  var distSel = document.getElementById('editDist');
  distSel.innerHTML = '<option value="">—</option>';
  if (!prov || !city || !LOC_DATA[prov] || !LOC_DATA[prov].cities[city]) return;
  var dists = LOC_DATA[prov].cities[city].dist;
  if (!dists) return;
  for (var i = 0; i < dists.length; i++) {
    distSel.innerHTML += '<option value="' + dists[i] + '">' + dists[i] + '</option>';
  }
}

// ---- 回收站 ----
function showTrash() {
  renderTrash();
  document.getElementById('trashOverlay').classList.add('show');
}

function hideTrash() {
  document.getElementById('trashOverlay').classList.remove('show');
}

function renderTrash() {
  const list = document.getElementById('trashList');
  const trash = getTrash();
  if (!trash.length) {
    list.innerHTML = '<div style="color:var(--c-gray);text-align:center;padding:20px;">回收站为空</div>';
    return;
  }
  list.innerHTML = trash.map((a, i) => {
    const solar = a.useSolar ? '☀' : '';
    var delTime = a.deletedAt ? new Date(a.deletedAt).toLocaleString('zh-CN', {year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).replace(/\//g,'-') : '';
    return `<div style="display:flex;flex-direction:column;padding:8px 8px;border-bottom:1px solid rgba(128,128,128,.15);">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span>${getDisplayName(a)} ${a.gender === '男' ? '♂' : '♀'} ${a.year}/${a.month}/${a.day} ${a.hour}:${String(a.min||0).padStart(2,'0')} ${solar}</span>
        <div style="display:flex;gap:6px;">
          <button class="archive-row-edit" onclick="ARCHIVE.restoreFromTrash(${i})" title="恢复">↩️ 恢复</button>
          <button class="archive-row-del" onclick="ARCHIVE.permanentDelete(${i})" title="彻底删除">🗑️ 彻底删除</button>
        </div>
      </div>
      ${delTime ? '<div style="font-size:11px;color:var(--c-gray);margin-top:2px;">删除于: ' + delTime + '</div>' : ''}
    </div>`;
  }).join('');
}

function restoreFromTrash(idx) {
  const trash = getTrash();
  if (!trash[idx]) return;
  const item = trash[idx];
  const { deletedAt, ...arch } = item;
  // 恢复后预置标记置为false（PRD E1）
  const restored = Object.assign({}, arch, { isPreset: false, updatedAt: new Date().toISOString() });
  const archives = getArchives();
  const existIdx = archives.findIndex(a => sameArchivePerson(a, restored));
  if (existIdx >= 0) {
    if (!confirm('「' + getDisplayName(restored) + '」已存在，覆盖恢复？')) return;
    archives[existIdx] = restored;
  } else {
    archives.push(restored);
  }
  saveArchives(archives);
  trash.splice(idx, 1);
  saveTrash(trash);
  refreshArchiveModalIfOpen();
  renderTrash();
}

// v0.12.0 彻底删除单条
function permanentDelete(idx) {
  const trash = getTrash();
  if (!trash[idx]) return;
  if (!confirm('确定彻底删除「' + getDisplayName(trash[idx]) + '」？此操作不可恢复。')) return;
  if (trash[idx].id !== undefined && trash[idx].id !== null) deleteNote(trash[idx].id);
  trash.splice(idx, 1);
  saveTrash(trash);
  renderTrash();
}

function emptyTrash() {
  const trash = getTrash();
  if (!trash.length) return;
  if (!confirm('确定清空回收站？所有档案将被永久删除。')) return;
  trash.forEach(function(a) { if (a && a.id !== undefined && a.id !== null) deleteNote(a.id); });
  saveTrash([]);
  hideTrash();
}

// ============================================================
// v0.9.0 档案管理 — 当前排盘结果存取
// ============================================================
var _currentBaziResult = null;

function setCurrentBaziResult(data) {
  _currentBaziResult = data;
}

function getCurrentBaziResult() {
  if (!_currentBaziResult) {
    return { bazi: null, sanyuan: null, extras: null, gongWeiType: null };
  }
  return {
    bazi: _currentBaziResult.bazi,
    sanyuan: _currentBaziResult.sanyuan,
    extras: _currentBaziResult.extras,
    gongWeiType: _currentBaziResult.gongWeiType || null
  };
}

// ============================================================
// v0.9.0 档案管理 — 展开渲染引擎
// ============================================================

function escHtml(s) {
  if (!s) return '';
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function openArchivePanel() {
  var searchEl = document.getElementById('archive-search-modal');
  _searchKeyword = '';
  if (searchEl) searchEl.value = '';
  // 默认标签：打开时只显示默认标签下的档案；未设默认 / 默认标签已空 → 显示全部
  _activeTag = resolveDefaultFilter();
  hideDefaultTagPicker();
  restoreTagbarH();
  bindTagbarGrip();
  renderArchiveModal();
  document.getElementById('archiveOverlay').classList.add('show');
  if (searchEl) setTimeout(function() { searchEl.focus(); }, 100);
}

function closeArchivePanel() {
  hideDefaultTagPicker();
  document.getElementById('archiveOverlay').classList.remove('show');
  if (window.COMPARE && COMPARE.flush) COMPARE.flush();
}

// ============================================================
// v0.32.0 档案标签（行内直接填 + 标签筛选 + 默认标签）
// ============================================================

// 单条档案的标签（缺省 / 脏数据一律降级为空数组）
function getArchiveTags(a) {
  if (!a || !Array.isArray(a.tags)) return [];
  var out = [];
  for (var i = 0; i < a.tags.length; i++) {
    var t = String(a.tags[i] == null ? '' : a.tags[i]).trim();
    if (t && out.indexOf(t) < 0) out.push(t);
  }
  return out;
}

// 输入框文本 → 标签数组：空格 / 逗号 / 顿号 / 分号 / 竖线分隔，去重并限量
function parseTagInput(v) {
  var parts = String(v == null ? '' : v).split(/[\s,，、;；|]+/);
  var out = [];
  for (var i = 0; i < parts.length; i++) {
    var t = parts[i].trim();
    if (!t || out.indexOf(t) >= 0) continue;
    out.push(t);
    if (out.length >= TAG_MAX) break;
  }
  return out;
}

// 行内标签输入落库（失焦 / 回车触发）。只重绘标签栏，不重绘列表：
// 若当场重绘列表，输入框 blur 与「修改」按钮 click 之间节点被替换，点击会丢。
function saveRowTags(idx, value) {
  var archives = getArchives();
  if (!archives[idx]) return;
  var tags = parseTagInput(value);
  if (getArchiveTags(archives[idx]).join('\u0001') === tags.join('\u0001')) return;
  archives[idx].tags = tags;
  saveArchives(archives);
  renderTagBar();
}

function getDefaultTag() {
  try { return localStorage.getItem(ARCH_TAG_KEY) || ''; } catch (e) { return ''; }
}

function setDefaultTag(tag) {
  var t = String(tag || '').trim();
  if (t) localStorage.setItem(ARCH_TAG_KEY, t);
  else localStorage.removeItem(ARCH_TAG_KEY);
}

// 默认标签若已不在任何档案上 → 回落「全部」，避免打开就是空列表
function resolveDefaultFilter() {
  var def = getDefaultTag();
  if (!def) return '';
  var archives = getArchives();
  for (var i = 0; i < archives.length; i++) {
    if (getArchiveTags(archives[i]).indexOf(def) >= 0) return def;
  }
  return '';
}

function matchTagFilter(a, filter) {
  if (!filter) return true;
  var tags = getArchiveTags(a);
  if (filter === TAG_UNTAGGED) return tags.length === 0;
  return tags.indexOf(filter) >= 0;
}

// 现存标签汇总：按标签名排序（中文按拼音），附条数与未分类数
function collectTags(archives) {
  var counts = {}, list = [], untagged = 0;
  for (var i = 0; i < archives.length; i++) {
    var tags = getArchiveTags(archives[i]);
    if (!tags.length) untagged++;
    for (var j = 0; j < tags.length; j++) {
      if (counts[tags[j]]) { counts[tags[j]]++; continue; }
      counts[tags[j]] = 1;
      list.push(tags[j]);
    }
  }
  list.sort(function(a, b) { return a.localeCompare(b, 'zh'); });
  return { tags: list, counts: counts, untagged: untagged, total: archives.length };
}

function renderTagBar(archives) {
  var bar = document.getElementById('archive-tag-bar');
  if (!bar) return;
  var hasUntagged = false;
  var info = collectTags(archives || getArchives());
  var def = getDefaultTag();
  var html = '<span class="archive-tag-label">标签</span>'
    + '<button class="archive-tag-chip' + (_activeTag === '' ? ' active' : '') + '" data-tag="">全部<span class="n">' + info.total + '</span></button>';
  for (var i = 0; i < info.tags.length; i++) {
    var t = info.tags[i];
    html += '<button class="archive-tag-chip' + (_activeTag === t ? ' active' : '') + '" data-tag="' + escHtml(t) + '">'
      + (t === def ? '<span class="star">★</span>' : '') + escHtml(t) + '<span class="n">' + info.counts[t] + '</span></button>';
  }
  hasUntagged = info.untagged > 0;
  if (hasUntagged) {
    html += '<button class="archive-tag-chip' + (_activeTag === TAG_UNTAGGED ? ' active' : '') + '" data-tag="' + TAG_UNTAGGED + '">未分类<span class="n">' + info.untagged + '</span></button>';
  }
  bar.innerHTML = html;
  if (!bar._tagBound) {
    bar.addEventListener('click', function(e) {
      var el = e.target.closest ? e.target.closest('.archive-tag-chip') : null;
      if (!el) return;
      setTagFilter(el.getAttribute('data-tag') || '');
    });
    bar._tagBound = true;
  }
  var btn = document.getElementById('btnDefaultTag');
  if (btn) btn.textContent = def ? ('🏷 默认：' + def) : '🏷 默认标签';
  renderDefaultTagPicker(info, def);
}

function renderDefaultTagPicker(info, def) {
  var panel = document.getElementById('archive-tag-default-panel');
  if (!panel) return;
  var html = '<div class="archive-tag-default-title">默认标签：打开档案时默认只显示该标签（随时点上方标签可切换）</div>'
    + '<label class="archive-tag-default-opt"><input type="checkbox" class="archive-tag-default-cb" data-tag=""' + (def ? '' : ' checked') + '>全部显示</label>';
  for (var i = 0; i < info.tags.length; i++) {
    var t = info.tags[i];
    html += '<label class="archive-tag-default-opt"><input type="checkbox" class="archive-tag-default-cb" data-tag="' + escHtml(t) + '"'
      + (t === def ? ' checked' : '') + '>' + escHtml(t) + '<span class="n">' + info.counts[t] + '</span></label>';
  }
  if (info.untagged > 0) {
    html += '<label class="archive-tag-default-opt"><input type="checkbox" class="archive-tag-default-cb" data-tag="' + TAG_UNTAGGED + '"'
      + (def === TAG_UNTAGGED ? ' checked' : '') + '>未分类<span class="n">' + info.untagged + '</span></label>';
  }
  panel.innerHTML = html;
  if (!panel._tagBound) {
    panel.addEventListener('change', function(e) {
      var el = e.target;
      if (!el || !el.classList || !el.classList.contains('archive-tag-default-cb')) return;
      var tag = el.getAttribute('data-tag') || '';
      setDefaultTag(tag);
      _activeTag = tag ? resolveDefaultFilter() : '';
      hideDefaultTagPicker();
      renderArchiveModal();
    });
    panel._tagBound = true;
  }
}

function toggleDefaultTagPicker() {
  var panel = document.getElementById('archive-tag-default-panel');
  if (!panel) return;
  var show = panel.style.display === 'none' || !panel.style.display;
  renderTagBar();
  panel.style.display = show ? 'block' : 'none';
}

function hideDefaultTagPicker() {
  var panel = document.getElementById('archive-tag-default-panel');
  if (panel) panel.style.display = 'none';
}

function setTagFilter(tag) {
  _activeTag = String(tag || '');
  hideDefaultTagPicker();
  renderArchiveModal();
}

// ===== v0.137.0 标签栏高度可拖（默认三行 104px，持久化 bz_tagbar_h）=====
var TAGBAR_H_KEY = 'bz_tagbar_h', TAGBAR_H_DEF = 104, TAGBAR_H_MIN = 40, TAGBAR_H_MAX = 400;
function applyTagbarH(h, persist) {
  h = Math.max(TAGBAR_H_MIN, Math.min(TAGBAR_H_MAX, Math.round(h)));
  document.documentElement.style.setProperty('--bz-tagbar-h', h + 'px');
  if (persist) { try { localStorage.setItem(TAGBAR_H_KEY, String(h)); } catch (e) {} }
  return h;
}
function restoreTagbarH() {
  var h = TAGBAR_H_DEF;
  try { var s = parseInt(localStorage.getItem(TAGBAR_H_KEY), 10); if (s > 0) h = s; } catch (e) {}
  return applyTagbarH(h);
}
function bindTagbarGrip() {
  var grip = document.getElementById('archive-tagbar-grip');
  if (!grip || grip._bzBound) return;
  grip._bzBound = true;
  grip.addEventListener('pointerdown', function(e) {
    e.preventDefault();
    var bar = document.getElementById('archive-tag-bar');
    if (!bar) return;
    // 拖动对象是 max-height 上限（内容不足时 rect.height 不随拖动变）
    var startH = parseFloat(getComputedStyle(bar).maxHeight) || TAGBAR_H_DEF;
    var startY = e.clientY;
    grip.classList.add('dragging');
    try { grip.setPointerCapture(e.pointerId); } catch (_) {}
    var curH = startH;
    function onMove(ev) { curH = applyTagbarH(startH + (ev.clientY - startY)); }
    function onUp() {
      grip.classList.remove('dragging');
      grip.removeEventListener('pointermove', onMove);
      grip.removeEventListener('pointerup', onUp);
      grip.removeEventListener('pointercancel', onUp);
      applyTagbarH(curH, true);
    }
    grip.addEventListener('pointermove', onMove);
    grip.addEventListener('pointerup', onUp);
    grip.addEventListener('pointercancel', onUp);
  });
  grip.addEventListener('dblclick', function() { applyTagbarH(TAGBAR_H_DEF, true); });
}

// 排序键 = 列表所见的那一行名字（隐私关：小名 / 姓名；隐私开：艺名 → 小名 → 匿名），
// 保证「看到的顺序 = 拼音顺序」，隐私开关切换后同样成立
function archiveSortKey(a) {
  return getDisplayName(a);
}

// 按名字拼音升序（中文按拼音，localeCompare 'zh'）；同名再按正名、更新时间兜底。
// v0.86.0 起也是三键排序的公共兜底比较器
function archiveCmpByName(a, b) {
  var c = archiveSortKey(a).localeCompare(archiveSortKey(b), 'zh');
  if (c !== 0) return c;
  c = String((a && a.name) || '').localeCompare(String((b && b.name) || ''), 'zh');
  if (c !== 0) return c;
  return String((b && b.updatedAt) || '').localeCompare(String((a && a.updatedAt) || ''));
}

function sortArchivesByName(archives) {
  archives.sort(archiveCmpByName);
  return archives;
}

// ===== v0.86.0 档案排序三键：创建日期 / 使用频次 / 最近使用 =====
// 频次与最近使用是本机行为数据，单独存 bz_arch_usage，不并入档案对象——
// 排个盘不该 bump updatedAt，避免触发云同步的读改写合并
var USAGE_KEY = 'bz_arch_usage';
var _sortMode = 'created';  // created | freq | recent
var _sortDir = 'desc';      // created/freq 共用：desc=默认（最新创建/使用最多在前），asc=翻转

function getUsageMap() {
  try {
    var o = JSON.parse(localStorage.getItem(USAGE_KEY));
    return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
  } catch (e) { return {}; }
}

function recordUsage(id) {
  if (id === undefined || id === null || id === '') return;
  var m = getUsageMap();
  var it = m[String(id)] || { n: 0, t: 0 };
  it.n = (Number(it.n) || 0) + 1;
  it.t = Date.now();
  m[String(id)] = it;
  try { localStorage.setItem(USAGE_KEY, JSON.stringify(m)); } catch (e) {}
}

function usageOf(id) {
  var it = (id === undefined || id === null) ? null : getUsageMap()[String(id)];
  return it ? { n: Number(it.n) || 0, t: Number(it.t) || 0 } : { n: 0, t: 0 };
}

function createdTs(a) {
  var t = Date.parse((a && a.createdAt) || '');
  return isNaN(t) ? 0 : t;
}

function setSort(mode) {
  if (mode === 'created' || mode === 'freq') {
    // 已在该键上 → 翻转方向；从别的键切过来 → 回默认方向
    if (_sortMode === mode) _sortDir = (_sortDir === 'desc') ? 'asc' : 'desc';
    else { _sortMode = mode; _sortDir = 'desc'; }
  } else if (mode === 'recent') {
    _sortMode = mode;
  }
  renderArchiveModal();
}

function getSortState() {
  return { mode: _sortMode, dir: _sortDir };
}

function renderSortBar() {
  var bar = document.getElementById('archive-modal-sortbar');
  if (!bar) return;
  var opts = [
    { k: 'created', label: '创建日期', title: (_sortMode === 'created' && _sortDir === 'desc') ? '当前：最新创建在前，再点一次改最旧在前' : '按创建日期排（默认最新在前）' },
    { k: 'freq', label: '使用频次', title: (_sortMode === 'freq' && _sortDir === 'desc') ? '当前：使用多在前，再点一次改少在前' : '按使用次数排（默认多在前）' },
    { k: 'recent', label: '最近使用', title: '按最后一次使用时间，最近在前；没用过的沉底' }
  ];
  var html = '<span class="archive-sort-label">排序</span>';
  for (var i = 0; i < opts.length; i++) {
    var on = _sortMode === opts[i].k;
    var arrow = on ? (opts[i].k !== 'recent' && _sortDir === 'asc' ? ' ↑' : ' ↓') : '';
    html += '<button class="archive-sort-btn' + (on ? ' active' : '') + '" title="' + opts[i].title
      + '" onclick="ARCHIVE.setSort(\'' + opts[i].k + '\')">' + opts[i].label + arrow + '</button>';
  }
  // v0.88.2 一键清空档案行勾选（= 清空盘面对比的选择）
  var nPick = 0;
  try {
    var st = JSON.parse(localStorage.getItem('bz_cmp_state'));
    if (Array.isArray(st)) {
      for (var j = 0; j < st.length; j++) { if (st[j] && st[j].type === 'arch') nPick++; }
    }
  } catch (e) { nPick = 0; }
  html += '<button class="archive-select-all-cmp" title="全选当前标签筛选（含搜索词）下的所有档案"'
    + ' onclick="ARCHIVE.selectAllVisible()">全选</button>';
  html += '<button class="archive-clear-cmp"' + (nPick ? '' : ' disabled')
    + ' title="清空所有档案行勾选 = 清空盘面对比的选择"'
    + ' onclick="ARCHIVE.clearCmpPicks()">清空勾选' + (nPick ? '（' + nPick + '）' : '') + '</button>';
  // v0.120.1 标签页打所选：将勾选档案逐个打开为标签页
  html += '<button class="archive-open-tabs"' + (nPick ? '' : ' disabled')
    + ' title="将勾选的档案按显示顺序逐个打开为标签页"'
    + ' onclick="ARCHIVE.openSelectedTabs()">标签页打所选' + (nPick ? '（' + nPick + '）' : '') + '</button>';
  bar.innerHTML = html;
}

// 按当前排序键排（点击排序按钮 → setSort → renderArchiveModal → 这里）。
// 所有键同值时都回落到名字拼音序，保证顺序稳定可复现
function sortArchives(archives) {
  if (_sortMode === 'freq') {
    archives.sort(function(a, b) {
      var d = usageOf(b && b.id).n - usageOf(a && a.id).n;
      if (d !== 0) return _sortDir === 'asc' ? -d : d;
      return archiveCmpByName(a, b);
    });
  } else if (_sortMode === 'recent') {
    archives.sort(function(a, b) {
      var d = usageOf(b && b.id).t - usageOf(a && a.id).t;
      return d !== 0 ? d : archiveCmpByName(a, b);
    });
  } else {
    archives.sort(function(a, b) {
      var d = createdTs(b) - createdTs(a);
      if (d !== 0) return _sortDir === 'asc' ? -d : d;
      return archiveCmpByName(a, b);
    });
  }
  return archives;
}

// v0.38.0 档案行勾选 → 盘面对比选盘（与 COMPARE.pickToggle 同键，语义为置位而非翻转）
function cmpPick(id, checked) {
  var entries;
  try { entries = JSON.parse(localStorage.getItem('bz_cmp_state')); } catch(e) { entries = null; }
  if (!Array.isArray(entries)) entries = [];
  var found = -1;
  for (var i = 0; i < entries.length; i++) {
    if (entries[i] && entries[i].type === 'arch' && String(entries[i].id) === String(id)) { found = i; break; }
  }
  if (checked && found < 0) entries.push({ type: 'arch', id: id });
  if (!checked && found >= 0) entries.splice(found, 1);
  localStorage.setItem('bz_cmp_state', JSON.stringify(entries));

  // 勾选只动这一行：重建整表在「全部」标签下要重排 200+ 行，体感是勾不上
  var tagsChanged = writeCmpTag(id, checked);
  if (tagsChanged) { renderTagBar(); patchRowTags(id); }
  renderSortBar();
  if (tagsChanged && ((checked && _activeTag === TAG_UNTAGGED) || (!checked && _activeTag === CMP_PICK_TAG))) {
    renderArchiveModal();
  }
  if (window.COMPARE && COMPARE.markDirty) COMPARE.markDirty();
}

// v0.88.2 一键清空档案行勾选（= 清空盘面对比的选择；含「当前盘」条目一并清掉）
function clearCmpPicks() {
  if (window.COMPARE && typeof COMPARE.clear === 'function') COMPARE.clear();
  else localStorage.setItem('bz_cmp_state', '[]');
  renderArchiveModal();
}

// v0.130.4 全选当前筛选下所有档案（标签 + 搜索词 + AI 过滤口径与列表渲染一致）
// v0.154.0：一次写盘一次重绘，不再逐条走 cmpPick（旧实现每条都整表写 + 全量重绘）
function selectAllVisible() {
  var aiOn = !!(window.RENDER_AI && RENDER_AI.aiActive && RENDER_AI.aiActive());
  var k = aiOn ? '' : _searchKeyword.trim().toLowerCase();
  var list = sortArchives(getArchives());
  var hits = [], n = 0;
  for (var i = 0; i < list.length; i++) {
    var a = list[i];
    if (!a) continue;
    if (!matchTagFilter(a, _activeTag)) continue;
    if (aiOn && !RENDER_AI.aiMatch(a)) continue;
    if (k && !archiveMatchesKeyword(a, k)) continue;
    hits.push(a);
    n++;
  }
  if (n) {
    var entries;
    try { entries = JSON.parse(localStorage.getItem('bz_cmp_state')); } catch(e) { entries = null; }
    if (!Array.isArray(entries)) entries = [];
    var seen = {};
    for (var e = 0; e < entries.length; e++) {
      if (entries[e] && entries[e].type === 'arch') seen[String(entries[e].id)] = 1;
    }
    for (var h = 0; h < hits.length; h++) {
      var hid = String(hits[h].id);
      if (!seen[hid]) { entries.push({ type: 'arch', id: hits[h].id }); seen[hid] = 1; }
    }
    try { localStorage.setItem('bz_cmp_state', JSON.stringify(entries)); } catch(e2) {}

    var archives = getArchives(), dirty = false;
    for (var j = 0; j < archives.length; j++) {
      if (!archives[j] || !seen[String(archives[j].id)]) continue;
      var tags = getArchiveTags(archives[j]);
      if (tags.indexOf(CMP_PICK_TAG) >= 0) continue;
      tags.push(CMP_PICK_TAG);
      archives[j].tags = tags;
      dirty = true;
    }
    if (dirty) saveArchives(archives);
  }
  renderTagBar();
  renderArchiveModal();
  if (window.COMPARE && COMPARE.markDirty) COMPARE.markDirty();
  return n;
}

// v0.120.1 标签页打所选：将勾选的档案按面板显示顺序逐个打开为标签页（勾选保留，打开后收起面板）
function pickedArchiveIds() {
  var ids = [];
  try {
    var st = JSON.parse(localStorage.getItem('bz_cmp_state'));
    if (Array.isArray(st)) {
      for (var i = 0; i < st.length; i++) { if (st[i] && st[i].type === 'arch') ids.push(String(st[i].id)); }
    }
  } catch (e) {}
  return ids;
}

function openSelectedTabs() {
  var ids = pickedArchiveIds();
  if (!ids.length) return 0;
  if (!window.BZ_TABS || typeof BZ_TABS.openFromArchive !== 'function') return 0;
  var list = sortArchives(getArchives());
  var opened = 0;
  for (var i = 0; i < list.length; i++) {
    var a = list[i];
    if (!a || ids.indexOf(String(a.id)) < 0) continue;
    BZ_TABS.openFromArchive(a);
    opened++;
  }
  var ov = document.getElementById('archiveOverlay');
  if (ov) ov.classList.remove('show');
  renderSortBar();
  return opened;
}

// v0.40.0 选盘状态与「盘面对比」标签互为镜像：勾上补标、取消摘标（手动标签不受影响）
// 只写库并返回是否变化，渲染交给调用方（对比页要全量刷新，档案行只要局部更新）
function writeCmpTag(id, on) {
  var archives = getArchives();
  for (var i = 0; i < archives.length; i++) {
    if (String(archives[i].id) !== String(id)) continue;
    var tags = getArchiveTags(archives[i]);
    var at = tags.indexOf(CMP_PICK_TAG);
    if (on && at < 0) {
      tags.push(CMP_PICK_TAG);
    } else if (!on && at >= 0) {
      tags.splice(at, 1);
    } else {
      return false;
    }
    archives[i].tags = tags;
    saveArchives(archives);
    return true;
  }
  return false;
}

function syncCmpTag(id, on) {
  var changed = writeCmpTag(id, on);
  if (changed) {
    renderTagBar();
    refreshArchiveModalIfOpen();
  }
  return changed;
}

// 批量版：一次读一次写一次重绘。清空勾选 219 条若逐条走 syncCmpTag，
// 每条都要 getArchives（parse 260KB）+ saveArchives（merge+stringify）≈ 500ms
function syncCmpTagBatch(ids, on) {
  if (!ids || !ids.length) return 0;
  var want = {};
  for (var i = 0; i < ids.length; i++) want[String(ids[i])] = 1;
  var archives = getArchives();
  var changed = 0;
  for (var j = 0; j < archives.length; j++) {
    var a = archives[j];
    if (!a || !want[String(a.id)]) continue;
    var tags = getArchiveTags(a);
    var at = tags.indexOf(CMP_PICK_TAG);
    if (on && at < 0) { tags.push(CMP_PICK_TAG); }
    else if (!on && at >= 0) { tags.splice(at, 1); }
    else { continue; }
    a.tags = tags;
    changed++;
  }
  if (changed) {
    saveArchives(archives);
    renderTagBar();
    refreshArchiveModalIfOpen();
  }
  return changed;
}

// 勾选后只回填该行的标签输入框，避免整表重建（输入中的框不动，免得吞掉用户正在打的字）
function patchRowTags(id) {
  var cb = document.querySelector('#archive-modal-list .archive-row-cmp[data-id="' + String(id).replace(/"/g, '') + '"]');
  if (!cb || !cb.parentNode) return;
  var input = cb.parentNode.querySelector('.archive-row-tags');
  if (!input || document.activeElement === input) return;
  var archives = getArchives();
  for (var i = 0; i < archives.length; i++) {
    if (String(archives[i].id) !== String(id)) continue;
    input.value = getArchiveTags(archives[i]).join(' ');
    return;
  }
}

function archiveOrderKey(list) {
  var out = [];
  for (var i = 0; i < list.length; i++) out.push(String(list[i] && list[i].id));
  return out.join('\u0001');
}

function renderArchiveModal() {
  var listEl = document.getElementById('archive-modal-list');
  if (!listEl) return;
  var archives = getArchives();

  // 落盘顺序 = 显示顺序：行内 ✏️修改/🗑️删除/排盘 都按数组索引定位，两者必须一致。
  // 但顺序没变就不必写盘——否则切换标签/搜一个字都要整表 merge + 序列化 + 写 localStorage。
  var orderBefore = archiveOrderKey(archives);
  sortArchives(archives);
  if (archiveOrderKey(archives) !== orderBefore) saveArchives(archives);

  renderTagBar(archives);
  renderSortBar();
  renderArchiveBackupWarn();

  var _aiOn = !!(window.RENDER_AI && RENDER_AI.aiActive && RENDER_AI.aiActive());
  var k = _aiOn ? '' : _searchKeyword.trim().toLowerCase(); // AI 模式下关键词过滤让位
  if (archives.length === 0) {
    listEl.innerHTML = '<div class="archive-modal-empty">暂无档案，排盘后自动保存</div>';
    return;
  }

  var html = '';
  var hit = 0;
  for (var i = 0; i < archives.length; i++) {
    var a = archives[i];
    if (!matchTagFilter(a, _activeTag)) continue;
    if (_aiOn && !RENDER_AI.aiMatch(a)) continue;
    if (k && !archiveMatchesKeyword(a, k)) continue;
    html += archiveRowHtml(a, i);
    hit++;
  }
  if (window.RENDER_AI) RENDER_AI.aiStatus(hit);
  listEl.innerHTML = hit ? html : '<div class="archive-modal-empty">未找到匹配档案</div>';
}

function archiveMatchesKeyword(a, k) {
  return (a.nickname || '').toLowerCase().indexOf(k) >= 0
    || (a.yiming || '').toLowerCase().indexOf(k) >= 0
    || (a.name || '').toLowerCase().indexOf(k) >= 0
    || getArchiveTags(a).join(' ').toLowerCase().indexOf(k) >= 0;
}

function archiveRowHtml(a, idx) {
  var genderIcon = a.gender === '男' ? '♂' : '♀';
  var genderCls = a.gender === '男' ? 'male' : 'female';
  // v0.38.0 行首勾选 = 盘面对比选盘（按 id 记入 bz_cmp_state，与列表排序无关）
  var picked = !!(window.COMPARE && typeof COMPARE.isPicked === 'function' && COMPARE.isPicked('arch', a.id));
  return '<div class="archive-modal-row">'
    + '<input type="checkbox" class="archive-row-cmp" data-id="' + String(a.id).replace(/"/g, '') + '" title="勾选加入盘面对比"'
    + (picked ? ' checked' : '')
    + ' onchange="ARCHIVE.cmpPick(\'' + String(a.id).replace(/'/g, '') + '\', this.checked)">'
    + '<div class="archive-row-info" title="点击编辑档案" onclick="ARCHIVE.openEditPanel(' + idx + ')">'
    + '<span class="archive-row-name">' + escHtml(getDisplayName(a)) + '</span>'
    + '<span class="archive-row-gender ' + genderCls + '">' + genderIcon + '</span>'
    + '<span class="archive-row-date">' + escHtml(a.year + '年') + '</span>'
    + '</div>'
    + '<div class="archive-row-actions">'
    + '<input class="archive-row-tags" type="text" placeholder="标签" title="多个标签用空格分隔，回车保存"'
    + ' value="' + escHtml(getArchiveTags(a).join(' ')) + '"'
    + ' onchange="ARCHIVE.saveRowTags(' + idx + ', this.value)"'
    + ' onkeydown="if(event.key===\'Enter\'){this.blur();}">'
    + '<button class="archive-row-note" title="命盘分析记录" onclick="ARCHIVE.openNotePanel(' + idx + ')">📝 记录</button>'
    + '<button class="archive-row-edit" onclick="ARCHIVE.openEditPanel(' + idx + ')">✏️ 修改</button>'
    + '<button class="archive-row-del" onclick="ARCHIVE.moveToTrash(' + idx + ')">🗑️ 删除</button>'
    + '<button class="archive-row-btn" onclick="ARCHIVE.loadFromArchive(' + idx + ')">排盘</button>'
    + '</div>'
    + '</div>';
}

// 标签筛选与搜索词（两者叠加生效）
var _activeTag = '';
var _searchKeyword = '';

// P1：搜索防抖 150ms，减少输入过程中的中间态渲染
var _filterTimer = null;
function onArchiveSearch(val) {
  clearTimeout(_filterTimer);
  _filterTimer = setTimeout(function() { filterArchives(val); }, 150);
}

function filterArchives(keyword) {
  _searchKeyword = String(keyword == null ? '' : keyword);
  renderArchiveModal();
}

function loadFromArchive(idx) {
  var archives = getArchives();
  if (!archives[idx]) return;
  closeArchivePanel();
  // 对比页(z 1000)全屏盖住主界面，不关的话新盘已排出但被挡住，看起来像按钮失灵
  if (window.COMPARE && typeof COMPARE.isOpen === 'function' && COMPARE.isOpen()) COMPARE.close();
  // v0.107.0 档案排盘走标签页：总是开新标签承载该盘；BZ_TABS 未挂载时回退原地排盘
  if (window.BZ_TABS && typeof BZ_TABS.openFromArchive === 'function') {
    BZ_TABS.openFromArchive(archives[idx]);
  } else {
    setFormData(archives[idx]);
    APP.doPaipan();
  }
  // Scroll to top to see form
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================

  // ============================================================
// v0.43.0 命盘分析记录：右侧滑出抽屉，内容按档案 id 存 localStorage
// ============================================================
var NOTE_KEY_PREFIX = 'bz_note_';
var _noteArchId = null;   // 当前抽屉绑定的档案 id（字符串）
var _noteTimer = null;    // 输入防抖句柄

function noteKey(id) { return NOTE_KEY_PREFIX + id; }

function readNote(id) {
  try {
    var v = JSON.parse(localStorage.getItem(noteKey(id)));
    if (v && typeof v.text === 'string') return v;
  } catch (e) {}
  return { text: '', updatedAt: null };
}

function openNotePanel(idx) {
  var archives = getArchives();
  var a = archives[idx];
  if (!a) return;
  flushNote();
  _noteArchId = String(a.id);
  var data = readNote(_noteArchId);
  document.getElementById('noteTitle').textContent = '📝 命盘分析记录 · ' + getDisplayName(a);
  document.getElementById('noteText').value = data.text;
  updateNoteMeta(data.updatedAt);
  document.getElementById('noteOverlay').classList.add('show');
}

function closeNotePanel() {
  flushNote();
  document.getElementById('noteOverlay').classList.remove('show');
  _noteArchId = null;
}

function onNoteInput() {
  if (!_noteArchId) return;
  document.getElementById('noteStatus').textContent = '正在输入…';
  document.getElementById('noteCount').textContent = document.getElementById('noteText').value.length + ' 字';
  clearTimeout(_noteTimer);
  _noteTimer = setTimeout(noteSaveNow, 800);
}

function noteSaveNow() {
  if (!_noteArchId) return;
  clearTimeout(_noteTimer);
  _noteTimer = null;
  var ts = new Date().toISOString();
  localStorage.setItem(noteKey(_noteArchId), JSON.stringify({ text: document.getElementById('noteText').value, updatedAt: ts }));
  updateNoteMeta(ts);
}

function flushNote() {
  if (_noteTimer) noteSaveNow();
}

function updateNoteMeta(ts) {
  document.getElementById('noteCount').textContent = document.getElementById('noteText').value.length + ' 字';
  var st = document.getElementById('noteStatus');
  if (!ts) { st.textContent = '尚未保存'; return; }
  var d = new Date(ts);
  st.textContent = '已自动保存 ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}

function deleteNote(id) {
  localStorage.removeItem(noteKey(id));
}

// ============================================================
// v0.66.0 备份：档案 + 回收站 + 分析记录 一键导出 / 导入 JSON
// 分析记录只存本机 localStorage（不上云），换电脑 / 清缓存前必须先导一份
// ============================================================
var REC_NOTES_PREFIX = 'bz_rec_notes_';
var REC_DIM_MARK = '§'; // v0.87.0 维度键段标记：bz_rec_notes_[twin|]§维度名|指纹
var BACKUP_APP = 'bazi-paipan';

function collectPrefix(prefix) {
  var out = {};
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(prefix) === 0) out[k] = localStorage.getItem(k) || '';
    }
  } catch (e) {}
  return out;
}

function collectRecNotes() {
  return collectPrefix(REC_NOTES_PREFIX);
}

// v0.100.6 备份补齐三类此前完全没进备份的内容：📝抽屉记录、✦Agent 会话、自动改写前的原值快照
// v0.105.0 补齐分析维度配置：全局维度表 bz_dim_list_v1 + 每命盘显隐 bz_dim_vis_*（此前换机即丢维度）
function buildBackup() {
  return {
    app: BACKUP_APP,
    exportedAt: new Date().toISOString(),
    archives: getArchives(),
    trash: getTrash(),
    recNotes: collectRecNotes(),
    drawerNotes: collectPrefix('bz_note_'),
    agentConvs: collectPrefix('bz_agent_conv_'),
    noteBackups: collectPrefix('bz_bak_note_'),
    dims: collectPrefix('bz_dim_')
  };
}

function backupFilename(t) {
  t = t || new Date();
  return '八字排盘备份-' + t.getFullYear() + pad(t.getMonth() + 1) + pad(t.getDate())
    + '-' + pad(t.getHours()) + pad(t.getMinutes()) + '.json';
}

function setBackupHint(msg) {
  var el = document.getElementById('archiveBackupHint');
  if (el) el.textContent = msg || '';
}

function exportBackup() {
  var data = buildBackup();
  var json = JSON.stringify(data, null, 2);
  var blob = new Blob([json], { type: 'application/json' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = backupFilename();
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function() { URL.revokeObjectURL(url); }, 10000);
  writeNum(BACKUP_AT_KEY, Date.now());
  renderArchiveBackupWarn();
  setBackupHint('已导出 ' + data.archives.length + ' 条档案、' + Object.keys(data.recNotes).length + ' 条分析记录');
  return data;
}

// ===== v0.69.0 备份强提示 =====
// 档案只在浏览器本地，清缓存 / 换电脑即归零；距上次导出超 7 天就顶上常驻警示
var BACKUP_WARN_DAYS = 7;

function backupAgeDays() {
  var t = readNum(BACKUP_AT_KEY);
  if (!t) return null;
  return Math.floor((Date.now() - t) / 86400000);
}

function backupWarnText(archiveCount) {
  var n = (archiveCount === undefined) ? getArchives().length : archiveCount;
  if (!n) return '';
  var d = backupAgeDays();
  if (d === null) return '⚠ 还没导出过备份 · 清浏览器缓存会全部丢失，点此导出';
  if (d >= BACKUP_WARN_DAYS) return '⚠ 已 ' + d + ' 天未导出备份 · 清浏览器缓存会全部丢失，点此导出';
  return '';
}

function renderArchiveBackupWarn() {
  var el = document.getElementById('archiveBackupWarn');
  if (!el) return;
  var msg = backupWarnText();
  el.textContent = msg;
  el.style.display = msg ? 'block' : 'none';
}

function pickImportBackup() {
  var el = document.getElementById('archiveImportFile');
  if (el) { el.value = ''; el.click(); }
}

// 合并式导入：档案按 id、记录按键，已存在的一律跳过，绝不覆盖现有内容
function importBackup(obj) {
  var res = { addedArchives: 0, skippedArchives: 0, addedNotes: 0, keptNotes: 0, addedTrash: 0, addedExtras: 0 };
  if (!obj || !Array.isArray(obj.archives)) return res;
  var arr = getArchives();
  var ids = {};
  for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].id) ids[arr[i].id] = true;
  for (var j = 0; j < obj.archives.length; j++) {
    var a = obj.archives[j];
    if (!a || !a.id) continue;
    if (ids[a.id]) { res.skippedArchives++; continue; }
    arr.push(a);
    ids[a.id] = true;
    res.addedArchives++;
  }
  if (res.addedArchives) saveArchives(arr);
  if (Array.isArray(obj.trash) && obj.trash.length) {
    var tr = getTrash(), tids = {};
    for (var m = 0; m < tr.length; m++) if (tr[m] && tr[m].id) tids[tr[m].id] = true;
    for (var n = 0; n < obj.trash.length; n++) {
      var t = obj.trash[n];
      if (!t || !t.id || tids[t.id]) continue;
      tr.push(t); tids[t.id] = true; res.addedTrash++;
    }
    if (res.addedTrash) saveTrash(tr);
  }
  var notes = obj.recNotes || {};
  for (var k in notes) {
    if (!Object.prototype.hasOwnProperty.call(notes, k) || k.indexOf(REC_NOTES_PREFIX) !== 0) continue;
    var cur = '';
    try { cur = localStorage.getItem(k) || ''; } catch (e) { cur = ''; }
    if (cur.trim()) { res.keptNotes++; continue; }
    try { localStorage.setItem(k, String(notes[k] == null ? '' : notes[k])); res.addedNotes++; } catch (e) {}
  }
  var extraBuckets = ['drawerNotes', 'agentConvs', 'noteBackups', 'dims'];
  for (var b = 0; b < extraBuckets.length; b++) {
    var bucket = obj[extraBuckets[b]] || {};
    for (var ek in bucket) {
      if (!Object.prototype.hasOwnProperty.call(bucket, ek)) continue;
      var ec = '';
      try { ec = localStorage.getItem(ek) || ''; } catch (err) { ec = ''; }
      if (ec.trim()) continue;
      try { localStorage.setItem(ek, String(bucket[ek] == null ? '' : bucket[ek])); res.addedExtras++; } catch (err) {}
    }
  }
  return res;
}

function onImportFile(input) {
  var f = input && input.files && input.files[0];
  if (!f) return;
  var reader = new FileReader();
  reader.onload = function() {
    var obj = null;
    try { obj = JSON.parse(String(reader.result)); } catch (e) { obj = null; }
    if (!obj || !Array.isArray(obj.archives)) {
      alert('这不是八字排盘的备份文件（缺少 archives 字段）');
      input.value = '';
      return;
    }
    var nNotes = obj.recNotes ? Object.keys(obj.recNotes).length : 0;
    var ok = window.confirm('即将导入备份：\n· 档案 ' + obj.archives.length + ' 条（已存在的跳过）\n· 分析记录 ' + nNotes + ' 条（已有内容的不覆盖）\n· 抽屉记录 / Agent 会话 / 原值快照（同规则）\n\n不会删除或覆盖任何现有内容，是否继续？');
    if (!ok) { input.value = ''; return; }
    var r = importBackup(obj);
    if (typeof refreshArchiveModalIfOpen === 'function') refreshArchiveModalIfOpen();
    var msg = '导入完成：新增档案 ' + r.addedArchives + ' 条（跳过 ' + r.skippedArchives + '），新增记录 ' + r.addedNotes + ' 条（保留 ' + r.keptNotes + '），新增抽屉/会话/快照 ' + r.addedExtras + ' 条';
    setBackupHint(msg);
    alert(msg);
    input.value = '';
  };
  reader.readAsText(f);
}

// ============================================================
// v0.79.0 本地文件夹同步（File System Access API）
// 档案 / 分析记录 / 每人盘面 Markdown 实时写入本地固定目录，
// 数据不再只活在 localStorage 里，清缓存也不会归零。
// ============================================================
var SYNC_DB = 'bz_sync_db', SYNC_STORE = 'handles', SYNC_ID = 'dir';
var SYNC_ON_KEY = 'bz_sync_on', SYNC_NAME_KEY = 'bz_sync_name', SYNC_AT_KEY = 'bz_sync_at';
var _syncDir = null, _syncTimer = 0, _syncRunning = false, _syncPending = false, _syncDirty = false;

function syncSupported() {
  return typeof window.showDirectoryPicker === 'function';
}
function syncPad2(n) {
  n = Number(n) || 0;
  return (n < 10 ? '0' : '') + n;
}
function syncOpenDb() {
  return new Promise(function(res, rej) {
    var r = indexedDB.open(SYNC_DB, 1);
    r.onupgradeneeded = function() { r.result.createObjectStore(SYNC_STORE); };
    r.onsuccess = function() { res(r.result); };
    r.onerror = function() { rej(r.error); };
  });
}
function syncDbOp(mode, fn) {
  return syncOpenDb().then(function(db) {
    return new Promise(function(res) {
      var rq = fn(db.transaction(SYNC_STORE, mode).objectStore(SYNC_STORE));
      rq.onsuccess = function() { res(rq.result); };
      rq.onerror = function() { res(null); };
    });
  }).catch(function() { return null; });
}
function syncEl() { return document.getElementById('syncHint'); }
function syncSetHint(text, color) {
  var el = syncEl();
  if (!el) return;
  el.textContent = text || '';
  el.style.color = color || '#0a7d33';
}
function syncShowBtn(id, on) {
  var b = document.getElementById(id);
  if (b) b.style.display = on ? '' : 'none';
}
function syncStatus() {
  var on = localStorage.getItem(SYNC_ON_KEY) === '1';
  var nm = localStorage.getItem(SYNC_NAME_KEY) || '';
  syncShowBtn('btnSyncOff', on && !!nm);
  syncShowBtn('btnSyncNow', on && !!nm);
  var pick = document.getElementById('btnSyncFolder');
  if (pick) pick.textContent = (on && nm) ? ('📁 ' + nm) : '📁 本地同步';
  if (!syncSupported()) {
    syncSetHint('当前浏览器不支持本地同步（需 Chrome/Edge，且用 https 或 localhost 打开）', '#b3261e');
    return;
  }
  if (!on || !nm) { syncSetHint('未开启：档案只存在浏览器里，清缓存会丢', '#b26a00'); return; }
  var at = readNum(SYNC_AT_KEY);
  var when = at ? new Date(at).toTimeString().slice(0, 8) : '—';
  syncSetHint('已同步到「' + nm + '」· 上次 ' + when, '#0a7d33');
}
function syncGz(o) { return o && o.gan ? (o.gan + o.zhi) : '—'; }

function syncChartMd(a, noteText, dimNotes) {
  var L = [];
  var nm = a.name || '未命名';
  var isLunar = a.calendarType === 'lunar';
  var sol = isLunar ? archiveSolarYmd(a) : null;
  var birth = '出生：' + a.year + '-' + syncPad2(a.month) + '-' + syncPad2(a.day)
    + ' ' + syncPad2(a.hour) + ':' + syncPad2(a.min || 0);
  if (sol) birth += '（农历，公历 ' + sol.y + '-' + syncPad2(sol.m) + '-' + syncPad2(sol.d) + '）';
  else if (isLunar) birth += '（农历）';
  L.push('# ' + nm + '　' + (a.gender || ''));
  L.push('');
  L.push(birth);
  if (a.updatedAt) L.push('');
  if (a.updatedAt) L.push('档案更新：' + a.updatedAt);
  L.push('');
  var al = null;
  try {
    al = window.ALGO.paipan(nm, a.gender || '男', sol ? sol.y : a.year, sol ? sol.m : a.month, sol ? sol.d : a.day, a.hour, a.min || 0);
  } catch (e) {}
  if (!al) {
    L.push('（排盘失败：生日字段不完整）');
    L.push('');
    if (noteText) { L.push('## 分析记录'); L.push(''); L.push(noteText); }
    appendDimMd(L, dimNotes);
    return L.join('\n') + '\n';
  }
  var heads = ['年柱', '月柱', '日柱', '时柱'];
  var g = [al.nian.gan, al.yue.gan, al.ri.gan, al.shi.gan];
  var z = [al.nian.zhi, al.yue.zhi, al.ri.zhi, al.shi.zhi];
  L.push('## 四柱');
  L.push('');
  L.push('| 　 | ' + heads.join(' | ') + ' |');
  L.push('| --- | --- | --- | --- | --- |');
  L.push('| 天干 | ' + g.join(' | ') + ' |');
  L.push('| 地支 | ' + z.join(' | ') + ' |');
  L.push('| 藏干 | ' + z.map(function(zz) { return (CANG_GAN[zz] || []).join(''); }).join(' | ') + ' |');
  L.push('| 十神 | ' + g.map(function(gg, i) {
    if (i === 2) return '日主';
    var s = '';
    try { s = window.ALGO.shiShen(al.ri.gan, gg, true) || ''; } catch (e) {}
    return s || '—';
  }).join(' | ') + ' |');
  L.push('');
  L.push('## 要位');
  L.push('');
  L.push('- 生肖：' + (al.shengXiao || '—'));
  L.push('- 命宫：' + syncGz(al.ming));
  L.push('- 身宫：' + syncGz(al.shen));
  L.push('- 胎元：' + syncGz(al.tai));
  L.push('- 胎年：' + syncGz(al.taiNian));
  if (al.qiYun) {
    L.push('- 起运：' + al.qiYun.years + ' 年 ' + al.qiYun.months + ' 个月 ' + al.qiYun.days + ' 天，'
      + al.qiYun.jyYear + ' 年交运'
      + (al.qiYun.shun === undefined || al.qiYun.shun === null ? '' : (al.qiYun.shun ? '（顺排）' : '（逆排）')));
  }
  L.push('');
  if (al.daYun && al.daYun.length) {
    L.push('## 大运');
    L.push('');
    L.push('| 起于 | 年龄 | 干支 |');
    L.push('| --- | --- | --- |');
    for (var i = 0; i < al.daYun.length; i++) {
      L.push('| ' + al.daYun[i].startYear + ' | ' + al.daYun[i].startAge + ' 岁 | '
        + al.daYun[i].gan + al.daYun[i].zhi + ' |');
    }
    L.push('');
  }
  L.push('## 分析记录');
  L.push('');
  L.push(noteText ? noteText : '（暂无）');
  L.push('');
  appendDimMd(L, dimNotes);
  return L.join('\n');
}

function syncNoteOf(a, notes) {
  var base = recNotesKeyFor(a, '');
  if (base && notes[base]) return notes[base];
  // 旧版指纹键兜底（编号挂载上线前的存量记录）
  var sd = archiveSolarYmd(a) || { y: a.year, m: a.month, d: a.day };
  var base0 = REC_NOTES_PREFIX + (a.name || '') + '|' + (a.gender || '') + '|'
    + sd.y + '|' + sd.m + '|' + sd.d + '|' + (+a.hour || 0) + '|' + (+a.min || 0);
  if (notes[base0]) return notes[base0];
  var pfx = (a.name || '') + '|' + (a.gender || '') + '|' + sd.y + '|' + sd.m + '|' + sd.d + '|';
  var best = '';
  for (var k in notes) {
    if (k.indexOf(REC_NOTES_PREFIX + pfx) !== 0) continue;
    if (k.indexOf(REC_DIM_MARK) >= 0) continue; // v0.87.0：维度键不参与主记录兜底，防串档
    if ((notes[k] || '').trim().length > best.trim().length) best = notes[k];
  }
  return best;
}

// v0.87.0：收集该档案全部分析维度的文档 → [['维度名', 内容], …]（只收有内容的）
// 维度名来源：全局维度表（RENDER.dimList）优先；RENDER 不在时从键名反推，保证同步不依赖渲染层
function syncNoteDimsOf(a, notes) {
  var sd = archiveSolarYmd(a) || { y: a.year, m: a.month, d: a.day };
  var pfx = REC_NOTES_PREFIX + REC_DIM_MARK;
  var dims = (window.RENDER && typeof window.RENDER.dimList === 'function') ? window.RENDER.dimList() : [];
  var order = [];
  dims.forEach(function(dm) {
    if (dm !== '分析记录' && order.indexOf(dm) < 0) order.push(dm);
  });
  for (var k in notes) {
    if (k.indexOf(pfx) !== 0) continue;
    var rest = k.slice(pfx.length);
    var cut = rest.indexOf('|');
    if (cut <= 0) continue;
    var dm2 = rest.slice(0, cut);
    if (order.indexOf(dm2) < 0) order.push(dm2);
  }
  var tail = '#' + a.id;
  var tail0 = (a.name || '') + '|' + (a.gender || '') + '|' + sd.y + '|' + sd.m + '|' + sd.d + '|' + (+a.hour || 0) + '|' + (+a.min || 0);
  var out = [];
  for (var i = 0; i < order.length; i++) {
    var txt = notes[pfx + order[i] + '|' + tail] || notes[pfx + order[i] + '|' + tail0] || '';
    if (String(txt).trim()) out.push([order[i], txt]);
  }
  return out;
}

function appendDimMd(L, dimNotes) {
  (dimNotes || []).forEach(function(it) {
    L.push('## 分析记录·' + it[0]);
    L.push('');
    L.push(it[1] || '（暂无）');
    L.push('');
  });
}

function syncBuildFiles() {
  var arch = getArchives();
  var notes = collectRecNotes();
  var files = [];
  files.push(['archives.json', JSON.stringify(arch, null, 2) + '\n']);
  files.push(['records.json', JSON.stringify(notes, null, 2) + '\n']);
  var used = {};
  var idx = ['# 八字排盘档案总览', '', '更新时间：' + new Date().toISOString(), '',
    '共 ' + arch.length + ' 份档案。每人一份「盘面-姓名.md」，含四柱、大运与分析记录。', '',
    '| 姓名 | 性别 | 出生 | 记录字数 |', '| --- | --- | --- | --- |'];
  for (var i = 0; i < arch.length; i++) {
    var a = arch[i];
    var nm = a.name || '未命名';
    var note = syncNoteOf(a, notes);
    var dimNotes = syncNoteDimsOf(a, notes);
    var allLen = note.trim().length;
    dimNotes.forEach(function(it) { allLen += String(it[1] || '').trim().length; });
    var fn = '盘面-' + nm + '.md';
    if (used[fn]) fn = '盘面-' + nm + '-' + (a.id || i) + '.md';
    used[fn] = true;
    files.push([fn, syncChartMd(a, note, dimNotes)]);
    var vf = syncVerDecide(a, i, note, Date.now());
    if (vf) files.push([vf, '<!-- 八字排盘记录版本 ' + new Date().toISOString() + ' -->\n' + syncChartMd(a, note, dimNotes)]);
    idx.push('| ' + nm + ' | ' + (a.gender || '') + ' | '
      + a.year + '-' + syncPad2(a.month) + '-' + syncPad2(a.day) + ' ' + syncPad2(a.hour) + ':' + syncPad2(a.min || 0)
      + ' | ' + allLen + ' |');
  }
  idx.push('');
  files.push(['INDEX.md', idx.join('\n')]);
  return files;
}

function syncWriteOne(dir, name, text) {
  return dir.getFileHandle(name, { create: true }).then(function(fh) {
    return fh.createWritable();
  }).then(function(w) {
    return w.write(text).then(function() { return w.close(); });
  });
}

// 出生数据护栏：写「盘面-*.md」前比对旧文件出生行，不一致先把旧盘面备份进「历史/」再覆盖
function birthLineOf(md) {
  var m = /^出生：.*$/m.exec(md || '');
  return m ? m[0] : '';
}
function syncBirthGuardDecide(oldText, newText, name, now) {
  if (!oldText || birthLineOf(oldText) === birthLineOf(newText)) return null;
  var d = new Date(now);
  return name.replace(/\.md$/, '') + '-' + syncPad2(d.getMonth() + 1) + '-' + syncPad2(d.getDate())
    + '_' + syncPad2(d.getHours()) + '-' + syncPad2(d.getMinutes()) + '-' + syncPad2(d.getSeconds()) + '-出生变更.md';
}
function syncBirthGuardWrite(dir, name, newText) {
  return dir.getFileHandle(name).then(function(fh) {
    return fh.getFile().then(function(f) { return f.slice(0, 600).text(); });
  }).catch(function() { return ''; }).then(function(old) {
    var hn = syncBirthGuardDecide(old, newText, name, Date.now());
    if (!hn) return false;
    return dir.getDirectoryHandle('历史', { create: true }).then(function(hd) {
      return syncWriteOne(hd, hn, '<!-- 出生数据变更，覆盖前旧盘面自动备份 -->\n' + old).then(function() { return true; });
    });
  }).then(function(saved) {
    return syncWriteOne(dir, name, newText).then(function() { return saved; });
  });
}

function syncAll() {
  if (!_syncDir) return Promise.resolve(0);
  if (_syncRunning) { _syncPending = true; return Promise.resolve(-1); }
  _syncRunning = true;
  var files = [];
  try { files = syncBuildFiles(); } catch (e) { _syncRunning = false; return Promise.resolve(0); }
  var p = Promise.resolve();
  files.forEach(function(f) {
    p = p.then(function() {
      var name = f[0], slash = name.indexOf('/');
      if (slash < 0) {
        if (/^盘面-.+\.md$/.test(name)) return syncBirthGuardWrite(_syncDir, name, f[1]);
        return syncWriteOne(_syncDir, name, f[1]);
      }
      return _syncDir.getDirectoryHandle(name.slice(0, slash), { create: true }).then(function(d) {
        return syncWriteOne(d, name.slice(slash + 1), f[1]);
      });
    });
  });
  return p.then(function() {
    _syncRunning = false;
    _syncDirty = false;
    writeNum(SYNC_AT_KEY, Date.now());
    syncStatus();
    if (_syncPending) { _syncPending = false; return syncAll(); }
    return files.length;
  }).catch(function(err) {
    _syncRunning = false;
    syncSetHint('同步失败：' + (err && err.name === 'NotAllowedError' ? '目录权限已失效，点「本地同步」重新选择' : (err && err.message) || '未知错误'), '#b3261e');
    return 0;
  });
}

function syncTouch() {
  if (!_syncDir) return;
  if (localStorage.getItem(SYNC_ON_KEY) !== '1') return;
  _syncDirty = true;
  clearTimeout(_syncTimer);
  _syncTimer = setTimeout(function() { syncAll(); }, 1200);
}

function pickSyncFolder() {
  if (!syncSupported()) {
    alert('当前浏览器不支持本地文件夹同步。\n\n请用 Chrome 或 Edge，通过 https:// 或 localhost 打开本页面（file:// 不支持）。');
    return;
  }
  window.showDirectoryPicker({ mode: 'readwrite', id: 'bz-sync', startIn: 'documents' })
    .then(function(handle) {
      _syncDir = handle;
      localStorage.setItem(SYNC_ON_KEY, '1');
      localStorage.setItem(SYNC_NAME_KEY, handle.name || '已选目录');
      return syncDbOp('readwrite', function(st) { return st.put(handle, SYNC_ID); })
        .then(function() { return syncAll(); });
    })
    .then(function(n) {
      if (n > 0) syncSetHint('已开启：' + n + ' 个文件已写入「' + (localStorage.getItem(SYNC_NAME_KEY) || '') + '」', '#0a7d33');
    })
    .catch(function(err) {
      if (err && err.name === 'AbortError') return;
      syncSetHint('选择目录失败：' + ((err && err.message) || '未知错误'), '#b3261e');
    });
}

function syncAllNow() {
  if (!_syncDir) { pickSyncFolder(); return; }
  syncSetHint('正在同步……', '#b26a00');
  syncAll().then(function(n) {
    if (n > 0) syncSetHint('已同步 ' + n + ' 个文件 · ' + new Date().toTimeString().slice(0, 8), '#0a7d33');
  });
}

function syncOff() {
  if (!confirm('关闭后，档案与分析记录将不再写入本地文件夹（浏览器里的数据不受影响）。确定关闭？')) return;
  clearTimeout(_syncTimer);
  _syncDir = null;
  localStorage.setItem(SYNC_ON_KEY, '0');
  syncDbOp('readwrite', function(st) { return st['delete'](SYNC_ID); });
  syncStatus();
}

// Chrome 偶发 queryPermission 永久 pending（目录句柄后端失效，重启/升级后出现过）——超时按需重授处理，别让链条挂死
function syncPermOf(h, ms) {
  var t = new Promise(function(res) { setTimeout(function() { res('prompt'); }, ms || 2500); });
  return Promise.race([h.queryPermission({ mode: 'readwrite' }), t]).catch(function() { return 'denied'; });
}

function syncResume() {
  if (!syncSupported()) { syncStatus(); return; }
  if (localStorage.getItem(SYNC_ON_KEY) !== '1') { syncStatus(); return; }
  syncDbOp('readonly', function(st) { return st.get(SYNC_ID); }).then(function(h) {
    if (!h || !h.queryPermission) { syncStatus(); return; }
    return syncPermOf(h).then(function(perm) {
      if (perm === 'granted') {
        _syncDir = h;
        return syncAll();
      }
      syncSetHint('目录权限需重新授予，点「' + (localStorage.getItem(SYNC_NAME_KEY) || '本地同步') + '」重选一次即可', '#b26a00');
    });
  }).catch(function() { syncStatus(); });
}

function syncSubDir(sub) {
  if (!_syncDir) return Promise.resolve(null);
  if (!sub) return Promise.resolve(_syncDir);
  return _syncDir.getDirectoryHandle(sub, { create: true }).catch(function() { return null; });
}
function syncReadText(sub, name) {
  if (!_syncDir || !name) return Promise.resolve(null);
  return syncSubDir(sub).then(function(d) {
    if (!d) return null;
    return d.getFileHandle(name).then(function(fh) { return fh.getFile(); })
      .then(function(f) { return f.text(); });
  }).catch(function() { return null; });
}
function syncWriteBlob(sub, name, blob) {
  if (!_syncDir || !name || !blob) return Promise.resolve(false);
  return syncSubDir(sub).then(function(d) {
    if (!d) return false;
    return d.getFileHandle(name, { create: true }).then(function(fh) {
      return fh.createWritable();
    }).then(function(w) { return w.write(blob).then(function() { return w.close(); }); });
  }).then(function(ok) {
    if (ok) { writeNum(SYNC_AT_KEY, Date.now()); syncStatus(); }
    return !!ok;
  }).catch(function() { return false; });
}
function syncDeleteFile(sub, name) {
  if (!_syncDir || !name) return Promise.resolve(false);
  return syncSubDir(sub).then(function(d) {
    if (!d) return false;
    return d.removeEntry(name).then(function() { return true; }).catch(function() { return false; });
  });
}

// ===== v0.81.0 分析记录版本管理：内容变化落「历史/盘面-姓名-时间.md」，10 分钟窗内持续编辑复用同一版 =====
var _syncVerMemo = {};
function syncVerReset() { _syncVerMemo = {}; }
function syncVerKey(a, idx) {
  return (a.name || '') + '|' + (a.gender || '') + '|' + a.year + '|' + a.month + '|'
    + a.day + '|' + a.hour + '|' + (a.min || 0) + '|' + (a.id || idx);
}
function syncVerDecide(a, idx, noteText, now) {
  now = new Date(now);
  var vk = syncVerKey(a, idx);
  var memo = _syncVerMemo[vk];
  if (!memo) { _syncVerMemo[vk] = { text: noteText || '', at: now.getTime(), file: '', bornAt: 0 }; return ''; }
  if ((memo.text || '') === (noteText || '')) return '';
  if (memo.file && now.getTime() - memo.bornAt < 600000) {
    memo.text = noteText || ''; memo.at = now.getTime();
    return memo.file;
  }
  var file = '历史/盘面-' + (a.name || '未命名') + '-'
    + syncPad2(now.getMonth() + 1) + '-' + syncPad2(now.getDate()) + '_'
    + syncPad2(now.getHours()) + '-' + syncPad2(now.getMinutes()) + '-' + syncPad2(now.getSeconds()) + '.md';
  memo.text = noteText || ''; memo.at = now.getTime(); memo.bornAt = now.getTime(); memo.file = file;
  return file;
}

// ===== v0.83.5 右栏「档案md」：打开当前命盘在本地同步目录里的最新 Markdown =====
function syncEnsureDir() {
  if (_syncDir) return Promise.resolve(_syncDir);
  if (localStorage.getItem(SYNC_ON_KEY) !== '1') return Promise.resolve(null);
  return syncDbOp('readonly', function(st) { return st.get(SYNC_ID); }).then(function(h) {
    if (!h || !h.queryPermission) return null;
    return syncPermOf(h).then(function(perm) {
      if (perm !== 'granted') return null;
      _syncDir = h;
      return h;
    });
  }).catch(function() { return null; });
}

function syncWaitIdle(tries) {
  tries = tries || 0;
  if (!_syncDir) return Promise.resolve(0);
  if ((_syncRunning || _syncPending) && tries < 60) {
    return new Promise(function(r) { setTimeout(r, 120); }).then(function() { return syncWaitIdle(tries + 1); });
  }
  if (!_syncDirty) return Promise.resolve(0);
  clearTimeout(_syncTimer);
  return syncAll().then(function(n) {
    if (n === -1 && tries < 60) {
      return new Promise(function(r) { setTimeout(r, 120); }).then(function() { return syncWaitIdle(tries + 1); });
    }
    return n;
  }).catch(function() { return 0; });
}

function syncListDir(dir) {
  var out = [];
  if (!dir || typeof dir.values !== 'function') return Promise.resolve(out);
  var it = dir.values();
  return new Promise(function(done) {
    (function next() {
      it.next().then(function(r) {
        if (r.done) return done(out);
        out.push(r.value);
        next();
      }).catch(function() { done(out); });
    })();
  });
}

// 同名档案可能落成「盘面-姓名.md」或「盘面-姓名-<id>.md」，按 mtime 取最新那份
function syncChartNameMatch(nm, fn) {
  var head = '盘面-' + nm;
  fn = String(fn || '');
  if (fn.indexOf(head) !== 0 || !/\.md$/.test(fn)) return false;
  var tail = fn.slice(head.length);
  return tail === '.md' || /^-[^\/]*\.md$/.test(tail);
}
function syncNewestOf(list) {
  var best = null;
  (list || []).forEach(function(o) {
    if (o && (!best || (o.lastModified || 0) > (best.lastModified || 0))) best = o;
  });
  return best;
}
function syncLatestChartFile(nm, dir) {
  dir = dir || _syncDir;
  return syncListDir(dir).then(function(items) {
    var cands = (items || []).filter(function(h) {
      return h && h.kind === 'file' && syncChartNameMatch(nm, h.name);
    });
    if (!cands.length) return null;
    return Promise.all(cands.map(function(h) {
      return h.getFile().then(function(f) {
        return { h: h, name: h.name, lastModified: (f && f.lastModified) || 0, f: f };
      }).catch(function() { return null; });
    })).then(function(list) {
      var best = syncNewestOf(list);
      return best ? { h: best.h, f: best.f } : null;
    });
  });
}

// 每人主档名固定为「盘面-姓名.md」，直接一次定位；重名落带 id 后缀的才回退全目录扫描
function syncChartFileQuick(nm, dir) {
  dir = dir || _syncDir;
  if (!dir) return Promise.resolve(null);
  return dir.getFileHandle('盘面-' + nm + '.md').then(function(h) {
    return h.getFile().then(function(f) { return { h: h, f: f }; });
  }).catch(function() { return syncLatestChartFile(nm, dir); });
}

function syncEscapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function syncChartMdState(msg, cls) {
  var pre = document.getElementById('chartmdPre');
  if (!pre) return;
  pre.textContent = msg;
  pre.className = 'chartmd-pre' + (cls ? ' ' + cls : '');
}

function syncCloseChartMd() {
  var ov = document.getElementById('chartmdOverlay');
  if (ov) ov.classList.remove('show');
}

function syncCopyChartMd() {
  var pre = document.getElementById('chartmdPre');
  if (!pre || !pre.textContent) return;
  var btn = document.getElementById('chartmdCopy');
  var done = function() {
    if (!btn) return;
    var t = btn.textContent;
    btn.textContent = '已复制';
    setTimeout(function() { btn.textContent = t; }, 1200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(pre.textContent).then(done, function() {});
  } else {
    var ta = document.createElement('textarea');
    ta.value = pre.textContent;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(ta);
  }
}

var CHARTMD_EDITOR_SRV = 'http://127.0.0.1:9876';

function syncJoyDirOf() {
  return String(localStorage.getItem('bz_joywrite_dir') || '').replace(/\/+$/, '');
}

function openChartMd() {
  var out = document.getElementById('output');
  var d = window._paipanData || (out && out._paipanData) || {};
  var nm = String(d.name || '').trim();
  var ta = document.querySelector('.record-panel .rec-text');
  if (ta) { try { ta.blur(); } catch (e) {} }
  var ov = document.getElementById('chartmdOverlay');
  var title = document.getElementById('chartmdTitle');
  if (!nm) {
    syncChartMdState('当前盘面没有姓名，定位不到档案 md。\n\n请先把这份盘「存为档案」，或从档案里打开命盘。', 'err');
    if (ov) ov.classList.add('show');
    return;
  }
  if (!syncSupported()) {
    syncChartMdState('当前浏览器不支持读取本地文件夹。\n\n请用 Chrome 或 Edge 打开 https:// 或 localhost 版本。', 'err');
    if (ov) ov.classList.add('show');
    return;
  }
  if (title) title.textContent = '盘面-' + nm + '.md';
  syncChartMdState('正在同步并读取最新 md……', 'hint');
  if (ov) ov.classList.add('show');
  syncEnsureDir().then(function(dir) {
    if (!dir) throw new Error('没有可用的本地同步目录（未开启，或目录权限已失效）。\n\n请在档案面板里点一次本地同步按钮，重选目录授权。');
    return syncWaitIdle(0).then(function() { return syncChartFileQuick(nm); });
  }).then(function(best) {
    if (!best) throw new Error('同步目录里没找到「盘面-' + nm + '.md」。\n\n这份盘可能还没存成档案，或存在别的目录里。');
    var editorOn = localStorage.getItem('bz_chartmd_noeditor') !== '1';
    var dir = syncJoyDirOf();
    var dirReady = dir ? Promise.resolve(dir) : fetch('./ext.yml').then(function(r) { return r.text(); }).then(function(t) {
      var m = t.match(/^joy_write_sync_dir:\s*"?([^"\n]+)"?\s*$/m);
      if (m) { dir = m[1].trim(); try { localStorage.setItem('bz_joywrite_dir', dir); } catch (e) {} }
      return dir;
    }).catch(function() { return ''; });
    if (editorOn) return dirReady.then(function(dd) {
      if (!dd) return best.f.text().then(function(text) {
        if (!ov || !ov.classList.contains('show')) return;
        if (title) title.textContent = best.h.name;
        syncChartMdState('⚠ 未配置档案目录（bz_joywrite_dir），暂以本地预览打开。\n\n────────────\n\n' + text, 'err');
      });
      var fp = dd + '/' + best.h.name;
      return fetch(CHARTMD_EDITOR_SRV + '/open-file?path=' + encodeURIComponent(fp))
        .then(function(r) {
          if (!r.ok) throw new Error('编辑器服务返回 ' + r.status);
          return r.text();
        }).then(function(url) {
          window.open(url, '_blank');
          if (ov) ov.classList.remove('show');
        }).catch(function(err) {
          return best.f.text().then(function(text) {
            if (!ov || !ov.classList.contains('show')) return;
            if (title) title.textContent = best.h.name;
            syncChartMdState('⚠ 写作大师编辑器打开失败（' + ((err && err.message) || '未知') + '）。\n可尝试点 Dock 上的「编辑器」启动后再试。以下为本地预览：\n\n────────────\n\n' + text, 'err');
          });
        });
    });
    return best.f.text().then(function(text) { return { name: best.h.name, text: text }; });
  }).then(function(o) {
    if (!o) return;
    if (!ov || !ov.classList.contains('show')) return;
    if (title) title.textContent = o.name;
    syncChartMdState(o.text, '');
  }).catch(function(err) {
    if (!ov || !ov.classList.contains('show')) return;
    syncChartMdState((err && err.message) || '未知错误', 'err');
  });
}

// ===== 挂载到全局命名空间 =====
  window.ARCHIVE = {
    PRESET_ARCHIVES: PRESET_ARCHIVES,
    buildBackup: buildBackup,
    exportBackup: exportBackup,
    pickImportBackup: pickImportBackup,
    importBackup: importBackup,
    onImportFile: onImportFile,
    collectRecNotes: collectRecNotes,
    syncSupported: syncSupported,
    syncStatus: syncStatus,
    syncAll: syncAll,
    syncBirthGuardDecide: syncBirthGuardDecide,
    syncBirthGuardWrite: syncBirthGuardWrite,
    syncAllNow: syncAllNow,
    syncTouch: syncTouch,
    syncResume: syncResume,
    syncBuildFiles: syncBuildFiles,
    syncWriteBlob: syncWriteBlob,
    syncReadText: syncReadText,
    syncDeleteFile: syncDeleteFile,
    syncChartMd: syncChartMd,
    openChartMd: openChartMd,
    syncCloseChartMd: syncCloseChartMd,
    syncCopyChartMd: syncCopyChartMd,
    syncJoyDirOf: syncJoyDirOf,
    syncLatestChartFile: syncLatestChartFile,
    syncChartNameMatch: syncChartNameMatch,
    syncNewestOf: syncNewestOf,
    syncEscapeHtml: syncEscapeHtml,
    syncVerDecide: syncVerDecide,
    syncVerReset: syncVerReset,
    pickSyncFolder: pickSyncFolder,
    syncOff: syncOff,
    backupFilename: backupFilename,
    migrateFromV1: migrateFromV1,
    initPresetArchives: initPresetArchives,
    getArchives: getArchives,
    saveArchives: saveArchives,
    saveArchivesRaw: saveArchivesRaw,
    mergeArchives: mergeArchives,
    archKeyOf: archKeyOf,
    addTomb: addTomb,
    getTomb: getTomb,
    backupAgeDays: backupAgeDays,
    backupWarnText: backupWarnText,
    renderArchiveBackupWarn: renderArchiveBackupWarn,
    getTrash: getTrash,
    saveTrash: saveTrash,
    refreshArchiveModalIfOpen: refreshArchiveModalIfOpen,
    getFormData: getFormData,
    setFormData: setFormData,
    saveLastChart: saveLastChart,
    restoreLastChart: restoreLastChart,
    parseLastChart: parseLastChart,
    LAST_CHART_KEY: LAST_CHART_KEY,
    saveLastChart: saveLastChart,
    restoreLastChart: restoreLastChart,
    LAST_CHART_KEY: LAST_CHART_KEY,
    autoSaveArchive: autoSaveArchive,
    saveArchive: saveArchive,
    loadArchive: loadArchive,
    delArchive: delArchive,
    moveToTrash: moveToTrash,
    openEditPanel: openEditPanel,
    closeEditPanel: closeEditPanel,
    getEditFormData: getEditFormData,
    isBirthFieldChanged: isBirthFieldChanged,
    saveEdit: saveEdit,
    migrateRecNotesKeys: migrateRecNotesKeys,
    migrateOrphanRecNotes: migrateOrphanRecNotes,
    migrateRecAudioKeys: migrateRecAudioKeys,
    migrateFreeNotesToArchive: migrateFreeNotesToArchive,
    findArchiveByNameGender: findArchiveByNameGender,
    sameArchivePerson: sameArchivePerson,
    sameBirthMoment: sameBirthMoment,
    setArchiveLineage: setArchiveLineage,
    getArchiveLineage: getArchiveLineage,
    mountSegOf: mountSegOf,
    archiveSolarYmd: archiveSolarYmd,
    parseRecNotesKey: parseRecNotesKey,
    recNotesKeyFor: recNotesKeyFor,
    editCalChange: editCalChange,
    editSolarToggle: editSolarToggle,
    editProvChange: editProvChange,
    editCityChange: editCityChange,
    showTrash: showTrash,
    hideTrash: hideTrash,
    renderTrash: renderTrash,
    restoreFromTrash: restoreFromTrash,
    permanentDelete: permanentDelete,
    emptyTrash: emptyTrash,
    setCurrentBaziResult: setCurrentBaziResult,
    getCurrentBaziResult: getCurrentBaziResult,
    escHtml: escHtml,
    openArchivePanel: openArchivePanel,
    closeArchivePanel: closeArchivePanel,
    renderArchiveModal: renderArchiveModal,
    cmpPick: cmpPick,
    clearCmpPicks: clearCmpPicks,
    selectAllVisible: selectAllVisible,
    pickedArchiveIds: pickedArchiveIds,
    openSelectedTabs: openSelectedTabs,
    syncCmpTag: syncCmpTag,
    syncCmpTagBatch: syncCmpTagBatch,
    onArchiveSearch: onArchiveSearch,
    filterArchives: filterArchives,
    // v0.32.0 标签
    TAG_UNTAGGED: TAG_UNTAGGED,
    TAG_MAX: TAG_MAX,
    ARCH_TAG_KEY: ARCH_TAG_KEY,
    getArchiveTags: getArchiveTags,
    parseTagInput: parseTagInput,
    saveRowTags: saveRowTags,
    getDefaultTag: getDefaultTag,
    setDefaultTag: setDefaultTag,
    resolveDefaultFilter: resolveDefaultFilter,
    matchTagFilter: matchTagFilter,
    collectTags: collectTags,
    renderTagBar: renderTagBar,
    renderDefaultTagPicker: renderDefaultTagPicker,
    toggleDefaultTagPicker: toggleDefaultTagPicker,
    hideDefaultTagPicker: hideDefaultTagPicker,
    setTagFilter: setTagFilter,
    // v0.137.0 标签栏高度可拖
    applyTagbarH: applyTagbarH,
    restoreTagbarH: restoreTagbarH,
    bindTagbarGrip: bindTagbarGrip,
    TAGBAR_H_DEF: TAGBAR_H_DEF,
    archiveRowHtml: archiveRowHtml,
    // v0.33.0 按名字拼音排序
    archiveSortKey: archiveSortKey,
    sortArchivesByName: sortArchivesByName,
    // v0.86.0 排序三键
    archiveCmpByName: archiveCmpByName,
    sortArchives: sortArchives,
    setSort: setSort,
    getSortState: getSortState,
    renderSortBar: renderSortBar,
    recordUsage: recordUsage,
    usageOf: usageOf,
    USAGE_KEY: USAGE_KEY,
    getActiveTagFilter: function() { return _activeTag; },
    getPrivacyMode: getPrivacyMode,
    setPrivacyMode: setPrivacyMode,
    getDisplayName: getDisplayName,
    getChartDisplayName: getChartDisplayName,
    togglePrivacy: togglePrivacy,
    loadFromArchive: loadFromArchive,
    // v0.43.0 命盘分析记录
    openNotePanel: openNotePanel,
    closeNotePanel: closeNotePanel,
    onNoteInput: onNoteInput,
    noteSaveNow: noteSaveNow,
    readNote: readNote,
    deleteNote: deleteNote,
    noteKey: noteKey,
  };

  // ===== v0.69.0 跨标签页同步：别的窗口写过档案，本页立刻跟上 =====
  // 只更新基线 + 重渲染，不写盘，避免两个标签页互相触发写入
  window.addEventListener('storage', function(e) {
    if (!e.key) return;
    if (e.key === ARCH_KEY || e.key === ARCH_REV_KEY) {
      _archRevSeen = readNum(ARCH_REV_KEY);
      try { refreshArchiveModalIfOpen(); } catch (err) {}
      try { renderArchiveBackupWarn(); } catch (err) {}
    } else if (e.key === TRASH_KEY || e.key === TRASH_REV_KEY) {
      _trashRevSeen = readNum(TRASH_REV_KEY);
    }
  });

  // ===== v0.32.0 回归测试段（?test=1，经 __testAppend 追加到统一统计）=====
  // archive.js 早于 main.js 加载，__testAppend（main.js 定义）此刻尚不存在，
  // 故断言推到 load 之后跑，确保并入统一统计
  function runV032Tests() {
    var t = function(label, ok, detail) {
      var item = { label: label, ok: !!ok, detail: detail };
      if (window.__testAppend) window.__testAppend(item);
      else if (window.console) console.log((ok ? '✅ ' : '❌ ') + label, detail || '');
    };
    var eqJson = function(a, b) { return JSON.stringify(a) === JSON.stringify(b); };

    // T01 标签解析
    t('v0.32 T01:空格分隔', eqJson(parseTagInput('自在班 老大'), ['自在班', '老大']), JSON.stringify(parseTagInput('自在班 老大')));
    t('v0.32 T01:中英分隔符混用', eqJson(parseTagInput('a,b，c、d;e；f|g'), ['a', 'b', 'c', 'd', 'e', 'f', 'g']), JSON.stringify(parseTagInput('a,b，c、d;e；f|g')));
    t('v0.32 T01:重复标签去重', eqJson(parseTagInput('a a  a'), ['a']), JSON.stringify(parseTagInput('a a  a')));
    t('v0.32 T01:空输入得空数组', parseTagInput('   ').length === 0, JSON.stringify(parseTagInput('   ')));
    t('v0.32 T01:上限 12 个', parseTagInput('t1 t2 t3 t4 t5 t6 t7 t8 t9 t10 t11 t12 t13').length === 12, parseTagInput('t1 t2 t3 t4 t5 t6 t7 t8 t9 t10 t11 t12 t13').length);

    // T02 标签读取（脏数据降级）
    t('v0.32 T02:空值过滤+trim+去重', eqJson(getArchiveTags({ tags: ['a', '', '  ', null, 'a', ' b '] }), ['a', 'b']), JSON.stringify(getArchiveTags({ tags: ['a', '', '  ', null, 'a', ' b '] })));
    t('v0.32 T02:无 tags 字段→空数组', getArchiveTags({}).length === 0 && getArchiveTags(null).length === 0, 'nos');

    // T03 筛选匹配
    t('v0.32 T03:空筛选命中全部', matchTagFilter({ tags: [] }, '') === true);
    t('v0.32 T03:命中标签', matchTagFilter({ tags: ['班A', '班B'] }, '班B') === true);
    t('v0.32 T03:未命中标签', matchTagFilter({ tags: ['班A'] }, '班B') === false);
    t('v0.32 T03:未分类伪标签', matchTagFilter({ tags: [] }, TAG_UNTAGGED) === true && matchTagFilter({ tags: ['x'] }, TAG_UNTAGGED) === false);

    // T04 标签汇总
    var info = collectTags([{ tags: ['乙', '甲'] }, { tags: ['甲'] }, { tags: [] }]);
    t('v0.32 T04:标签去重+计数', info.tags.length === 2 && info.tags.indexOf('甲') >= 0 && info.tags.indexOf('乙') >= 0 && info.counts['甲'] === 2 && info.counts['乙'] === 1, JSON.stringify(info.tags));
    t('v0.32 T04:标签按名排序(ASCII)', eqJson(collectTags([{ tags: ['b'] }, { tags: ['a'] }]).tags, ['a', 'b']), JSON.stringify(collectTags([{ tags: ['b'] }, { tags: ['a'] }]).tags));
    t('v0.32 T04:未分类计数', info.untagged === 1 && info.total === 3, info.untagged + '/' + info.total);

    // T05 默认标签读写（用完还原）
    var bakDefault = getDefaultTag();
    setDefaultTag('回归默认');
    t('v0.32 T05:写后读一致', getDefaultTag() === '回归默认', getDefaultTag());
    setDefaultTag('');
    t('v0.32 T05:清空后为空', getDefaultTag() === '', getDefaultTag());

    // T06-T08 渲染冒烟 + 筛选 + 默认标签（临时替换档案库，断言后完整还原）
    var bakArch = localStorage.getItem(ARCH_KEY);
    try {
      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 't1', name: '测试甲', gender: '男', year: 2020, month: 1, day: 1, hour: 0, min: 0, tags: ['自在班', '老大'], updatedAt: '2020-01-02T00:00:00.000Z' },
        { id: 't2', name: '测试乙', gender: '女', year: 2021, month: 2, day: 2, hour: 1, min: 0, updatedAt: '2020-01-01T00:00:00.000Z' }
      ]));
      _activeTag = ''; _searchKeyword = '';
      renderArchiveModal();
      var rows = document.querySelectorAll('#archive-modal-list .archive-modal-row');
      t('v0.32 T06:无标签旧档案照常渲染', rows.length === 2, rows.length);
      var tagInput = document.querySelector('#archive-modal-list .archive-row-tags');
      t('v0.32 T06:标签框紧邻记录按钮之前', !!tagInput && !!tagInput.nextElementSibling && tagInput.nextElementSibling.className.indexOf('archive-row-note') === 0, tagInput && tagInput.nextElementSibling && tagInput.nextElementSibling.className);
      t('v0.32 T06:记录按钮后接修改按钮', !!tagInput && !!tagInput.nextElementSibling && tagInput.nextElementSibling.nextElementSibling.className.indexOf('archive-row-edit') === 0, tagInput && tagInput.nextElementSibling && tagInput.nextElementSibling.nextElementSibling && tagInput.nextElementSibling.nextElementSibling.className);
      t('v0.32 T06:标签框回填多标签', !!tagInput && tagInput.value === '自在班 老大', tagInput && tagInput.value);
      t('v0.32 T06:标签栏 全部+2标签+未分类', document.querySelectorAll('#archive-tag-bar .archive-tag-chip').length === 4, document.querySelectorAll('#archive-tag-bar .archive-tag-chip').length);

      saveRowTags(0, '自在班 新标签');
      var t1 = getArchives().filter(function(x) { return x.id === 't1'; })[0];
      t('v0.32 T07:行内填写直接入库', eqJson(getArchiveTags(t1), ['自在班', '新标签']), JSON.stringify(getArchiveTags(t1)));
      saveRowTags(0, '');
      t1 = getArchives().filter(function(x) { return x.id === 't1'; })[0];
      t('v0.32 T07:清空输入即删标签', getArchiveTags(t1).length === 0, JSON.stringify(getArchiveTags(t1)));
      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 't1', name: '测试甲', gender: '男', year: 2020, month: 1, day: 1, hour: 0, min: 0, tags: ['自在班', '老大'], updatedAt: '2020-01-02T00:00:00.000Z' },
        { id: 't2', name: '测试乙', gender: '女', year: 2021, month: 2, day: 2, hour: 1, min: 0, updatedAt: '2020-01-01T00:00:00.000Z' }
      ]));
      renderArchiveModal();

      setTagFilter('自在班');
      t('v0.32 T07:按标签筛选剩 1 行', document.querySelectorAll('#archive-modal-list .archive-modal-row').length === 1, document.querySelectorAll('#archive-modal-list .archive-modal-row').length);
      setTagFilter(TAG_UNTAGGED);
      var editBtn = document.querySelector('#archive-modal-list .archive-row-edit');
      t('v0.32 T07:未分类筛选剩 1 行且索引正确', document.querySelectorAll('#archive-modal-list .archive-modal-row').length === 1 && !!editBtn && editBtn.getAttribute('onclick').indexOf('openEditPanel(1)') >= 0, editBtn && editBtn.getAttribute('onclick'));
      setTagFilter('不存在的标签');
      t('v0.32 T07:空结果出提示', !!document.querySelector('#archive-modal-list .archive-modal-empty'), document.querySelector('#archive-modal-list').textContent);
      setTagFilter('');
      filterArchives('测试乙');
      t('v0.32 T08:搜索与标签筛选叠加', document.querySelectorAll('#archive-modal-list .archive-modal-row').length === 1, document.querySelectorAll('#archive-modal-list .archive-modal-row').length);
      filterArchives('');
      setDefaultTag('自在班');
      t('v0.32 T08:默认标签存在时命中', resolveDefaultFilter() === '自在班', resolveDefaultFilter());
      setDefaultTag('不存在的标签');
      t('v0.32 T08:默认标签失效回落全部', resolveDefaultFilter() === '', resolveDefaultFilter());
    } catch (e) {
      t('v0.32 T06:渲染冒烟异常', false, String(e));
    } finally {
      if (bakArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, bakArch);
      setDefaultTag(bakDefault);
      _activeTag = ''; _searchKeyword = '';
      renderArchiveModal();
    }
  }
  // ===== v0.137.0 回归测试段（?test=1）：标签栏高度可拖 =====
  function runV0137Tests() {
    var t = function(label, ok, detail) {
      var item = { label: label, ok: !!ok, detail: detail };
      if (window.__testAppend) window.__testAppend(item);
      else if (window.console) console.log((ok ? '✅ ' : '❌ ') + label, detail || '');
    };
    var bakH = localStorage.getItem(TAGBAR_H_KEY);
    try {
      localStorage.removeItem(TAGBAR_H_KEY);
      t('v0.137 T01:grip 元素存在', !!document.getElementById('archive-tagbar-grip'), !!document.getElementById('archive-tagbar-grip'));
      restoreTagbarH();
      var mh = getComputedStyle(document.getElementById('archive-tag-bar')).maxHeight;
      t('v0.137 T02:默认上限=104px（三行）', mh === '104px', mh);
      t('v0.137 T03:夹紧 上400/下40', applyTagbarH(9999) === TAGBAR_H_MAX && applyTagbarH(-5) === TAGBAR_H_MIN, applyTagbarH(9999) + '/' + applyTagbarH(-5));
      applyTagbarH(150, true);
      t('v0.137 T04:持久化 bz_tagbar_h=150', localStorage.getItem(TAGBAR_H_KEY) === '150', localStorage.getItem(TAGBAR_H_KEY));
    } catch (e) {
      t('v0.137 T01:标签栏拖高异常', false, String(e));
    } finally {
      if (bakH === null) localStorage.removeItem(TAGBAR_H_KEY); else localStorage.setItem(TAGBAR_H_KEY, bakH);
      restoreTagbarH();
    }
  }
  // ===== v0.33.0 回归测试段（?test=1，经 __testAppend 追加到统一统计）：档案按名字拼音排序 =====
  function runV033Tests() {
    var t = function(label, ok, detail) {
      var item = { label: label, ok: !!ok, detail: detail };
      if (window.__testAppend) window.__testAppend(item);
      else if (window.console) console.log((ok ? '✅ ' : '❌ ') + label, detail || '');
    };
    var idsOf = function(arr) { return arr.map(function(x) { return x && x.id; }).join(','); };
    var shownNames = function() {
      return [].map.call(document.querySelectorAll('#archive-modal-list .archive-row-name'), function(el) { return el.textContent; }).join(',');
    };
    var syncPrivacyBtns = function() {
      var on = getPrivacyMode();
      [document.getElementById('btnPrivacy'), document.getElementById('btnPrivacy2')].forEach(function(b) {
        if (!b) return;
        b.textContent = on ? '🔒 隐私' : '🔓 隐私';
        if (on) b.classList.add('privacy-on'); else b.classList.remove('privacy-on');
      });
    };
    var bakArch = localStorage.getItem(ARCH_KEY);
    var bakPrivacy = localStorage.getItem(PRIVACY_KEY);
    var bakDefault = getDefaultTag();
    try {
      // T01 纯汉字按读音升序（非 UTF-16 码位序：码位序会得 张,李,王,陈）
      var hz = [{ id: 'h1', name: '张伟' }, { id: 'h2', name: '李娜' }, { id: 'h3', name: '王芳' }, { id: 'h4', name: '陈晨' }];
      sortArchivesByName(hz);
      t('v0.33 T01:汉字按拼音升序', idsOf(hz) === 'h4,h2,h3,h1', idsOf(hz));
      var byCode = [{ name: '张伟' }, { name: '李娜' }, { name: '王芳' }, { name: '陈晨' }]
        .sort(function(x, y) { return x.name < y.name ? -1 : 1; }).map(function(x) { return x.name; }).join(',');
      t('v0.33 T01:与码位序不同（真按读音）', idsOf(hz) === 'h4,h2,h3,h1' && byCode !== '陈晨,李娜,王芳,张伟', byCode);

      // T02 排序键 = 列表所见显示名（隐私关：小名 / 姓名；隐私开：小名）
      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 's1', name: '李帛锴', nickname: '想想', gender: '男', year: 2019, month: 8, day: 9, hour: 14, min: 0, updatedAt: '2020-01-03T00:00:00.000Z' },
        { id: 's2', name: '杨禹赫', nickname: '六一', gender: '男', year: 2021, month: 6, day: 1, hour: 22, min: 0, updatedAt: '2020-01-01T00:00:00.000Z' },
        { id: 's3', name: '熊朗翔', nickname: '糯米', gender: '男', year: 2020, month: 8, day: 6, hour: 6, min: 0, updatedAt: '2020-01-02T00:00:00.000Z' }
      ]));
      setPrivacyMode(false);
      renderArchiveModal();
      t('v0.33 T02:隐私关按小名升序', shownNames() === '六一 / 杨禹赫,糯米 / 熊朗翔,想想 / 李帛锴', shownNames());
      setPrivacyMode(true);
      renderArchiveModal();
      t('v0.33 T02:隐私开仍按小名升序', shownNames() === '六一,糯米,想想', shownNames());

      // T03 落盘顺序 = 显示顺序（行内 ✏️修改/🗑️删除/排盘 都按数组索引定位，此为前提）
      var storedIds = idsOf(getArchives());
      t('v0.33 T03:落盘顺序=显示顺序', storedIds === 's2,s3,s1', storedIds);
      t('v0.33 T03:不再按修改时间排', storedIds !== 's1,s3,s2', storedIds);

      // T04 行内索引取到的就是那一行的人
      var rows = document.querySelectorAll('#archive-modal-list .archive-modal-row');
      var oc3 = rows[2] ? rows[2].querySelector('.archive-row-edit').getAttribute('onclick') : '';
      var idx3 = Number((oc3.match(/openEditPanel\((\d+)\)/) || [])[1]);
      t('v0.33 T04:第3行索引=2', idx3 === 2, oc3);
      t('v0.33 T04:索引取到同一条档案', (getArchives()[idx3] || {}).id === 's1', 'idx=' + idx3);

      // T05 同名兜底（按更新时间新在前）+ 幂等
      var dup = [{ name: '张伟', updatedAt: '2020-01-01T00:00:00.000Z' }, { id: 'd2', name: '张伟', updatedAt: '2020-02-01T00:00:00.000Z' }];
      sortArchivesByName(dup);
      t('v0.33 T05:同名按更新时间新在前', dup[0].id === 'd2', dup.map(function(x) { return x.updatedAt; }).join(','));
      var idem = [{ id: 'i1', name: '王芳' }, { id: 'i2', name: '李娜' }, { id: 'i3', name: '张伟' }, { id: 'i4', name: '陈晨' }];
      sortArchivesByName(idem);
      var once = idsOf(idem);
      sortArchivesByName(idem);
      t('v0.33 T05:排序幂等', idsOf(idem) === once, once);

      // T06 脏数据兜底（缺字段 / null 不抛错，空名回落匿名）
      var okDirty = true;
      try { sortArchivesByName([null, {}, { name: '' }, { nickname: null, name: '阿三' }]); } catch (e) { okDirty = false; }
      t('v0.33 T06:脏数据不抛错', okDirty);
      setPrivacyMode(true);
      t('v0.33 T06:无名字段回落 匿名/空', archiveSortKey({}) === '匿名' && archiveSortKey(null) === '', JSON.stringify([archiveSortKey({}), archiveSortKey(null)]));
    } catch (e) {
      t('v0.33 T00:测试异常', false, String(e));
    } finally {
      if (bakArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, bakArch);
      if (bakPrivacy === null) localStorage.removeItem(PRIVACY_KEY); else localStorage.setItem(PRIVACY_KEY, bakPrivacy);
      setDefaultTag(bakDefault);
      syncPrivacyBtns();
      _activeTag = ''; _searchKeyword = '';
      renderArchiveModal();
    }
  }
  // ===== v0.34.0 回归测试段：点档案行「排盘」必须立即排盘（出生地回填要同步、且不得抛错） =====
  function runV034Tests() {
    var t = function(label, ok, detail) {
      var item = { label: label, ok: !!ok, detail: detail };
      if (window.__testAppend) window.__testAppend(item);
      else if (window.console) console.log((ok ? '✅ ' : '❌ ') + label, detail || '');
    };
    var val = function(id) { var el = document.getElementById(id); return el ? el.value : null; };
    var bakArch = localStorage.getItem(ARCH_KEY);
    var bakUsage = localStorage.getItem(USAGE_KEY);
    var bakForm = getFormData();
    try {
      // T01 回填含出生地的档案不得抛错（旧版裸调 onProvChange/onCityChange → ReferenceError，中断排盘）
      var threw = null;
      try {
        setFormData({ name: '回归出生地', gender: '男', year: 2000, month: 1, day: 1, hour: 12, min: 0,
                      useSolar: true, prov: '四川省', city: '乐山市', dist: '市中区', calendarType: 'solar' });
      } catch (e) { threw = String(e); }
      t('v0.34 T01:回填出生地不抛错', threw === null, threw || 'ok');

      // T02 省/市/区县同步就位（旧版 50ms 两级定时器 → setFormData 返回时仍是上一条档案的地址）
      t('v0.34 T02:省市区同步就位',
        val('inProv') === '四川省' && val('inCity') === '乐山市' && val('inDist') === '市中区',
        [val('inProv'), val('inCity'), val('inDist')].join('/'));

      // T03 列表里不存在的区县不写入，省/市保持合法值
      setFormData({ name: '回归脏地址', gender: '男', year: 2000, month: 1, day: 1, hour: 12, min: 0,
                    useSolar: true, prov: '四川省', city: '乐山市', dist: '不存在的区', calendarType: 'solar' });
      t('v0.34 T03:未知区县不写入', val('inDist') !== '不存在的区' && val('inProv') === '四川省' && val('inCity') === '乐山市',
        [val('inProv'), val('inCity'), val('inDist')].join('/'));

      // T04 端到端：档案行「排盘」→ 立刻出该档案的结果（含真太阳时）
      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 'v34e2e', name: '回归真太阳时', gender: '男', year: 2000, month: 1, day: 1, hour: 12, min: 0,
          useSolar: true, prov: '四川省', city: '乐山市', dist: '市中区', calendarType: 'solar',
          updatedAt: '2026-09-19T00:00:00.000Z' }
      ]));
      var pvBak34 = ARCHIVE.getPrivacyMode();
      ARCHIVE.setPrivacyMode(false);
      loadFromArchive(0);
      var outEl = document.getElementById('output');
      var txt = outEl ? outEl.innerText : '';
      t('v0.34 T04:点档案立即排该档案', val('inName') === '回归真太阳时' && txt.indexOf('2000年1月1日') >= 0,
        txt.replace(/\s+/g, ' ').slice(0, 48));
      t('v0.34 T04:真太阳时随出生地生效', txt.indexOf('真太阳时') >= 0);
      t('v0.34 T04:点击后排盘弹窗已关闭', !document.getElementById('archiveOverlay').classList.contains('show'));
      ARCHIVE.setPrivacyMode(pvBak34);

      // T05/T06 农历档案回填（v0.43.6）：旧版走 ALGO.toggleCalendar（内部引用未定义 calendarType）
      // → ReferenceError 中断，农历档案点「排盘」无反应
      var threwLunar = null;
      try {
        setFormData({ name: '回归农历', gender: '女', year: 1979, month: 8, day: 25, hour: 10, min: 0,
                      useSolar: false, calendarType: 'lunar', lunarMonth: 8, isLeap: false });
      } catch (e) { threwLunar = String(e); }
      t('v0.34 T05:农历档案回填不抛错', threwLunar === null, threwLunar || 'ok');
      t('v0.34 T05:农历月控件就位', !!document.getElementById('inMonthSelect') && document.getElementById('inMonthSelect').value === '8' && APP.calendarType === 'lunar',
        [APP.calendarType, document.getElementById('inMonthSelect') ? document.getElementById('inMonthSelect').value : 'null'].join('/'));

      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 'v34lunar', name: '回归农历档案', gender: '女', year: 1979, month: 8, day: 25, hour: 10, min: 0,
          useSolar: false, calendarType: 'lunar', lunarMonth: 8, isLeap: false,
          updatedAt: '2026-10-06T00:00:00.000Z' }
      ]));
      loadFromArchive(0);
      var txtLunar = (document.getElementById('output') || {}).innerText || '';
      t('v0.34 T06:农历档案点排盘立即出盘', val('inName') === '回归农历档案' && txtLunar.indexOf('乙卯') >= 0,
        txtLunar.replace(/\s+/g, ' ').slice(0, 48));
    } catch (e) {
      t('v0.34 T00:测试异常', false, String(e));
    } finally {
      if (bakArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, bakArch);
      if (bakUsage === null) localStorage.removeItem(USAGE_KEY); else localStorage.setItem(USAGE_KEY, bakUsage);
      setFormData(bakForm);
      APP.doPaipan();
      renderArchiveModal();
    }
  }
  // ===== v0.43.0 回归测试段（?test=1，经 __testAppend 追加到统一统计）：命盘分析记录 =====
  function runV043Tests() {
    var t = function(label, ok, detail) {
      var item = { label: label, ok: !!ok, detail: detail };
      if (window.__testAppend) window.__testAppend(item);
      else if (window.console) console.log((ok ? '✅ ' : '❌ ') + label, detail || '');
    };
    var bakArch = localStorage.getItem(ARCH_KEY);
    var bakPrivacy = getPrivacyMode();
    var ov = document.getElementById('noteOverlay');
    var ta = document.getElementById('noteText');
    if (!ov || !ta) { t('v0.43 T00:记录抽屉 DOM 缺失', false, 'noteOverlay/noteText'); return; }
    try {
      setPrivacyMode(false);
      // T01 行内按钮：存在、索引正确、位于标签框与修改键之间
      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 't43note', name: '记录测试', gender: '男', year: 2000, month: 1, day: 1, hour: 0, min: 0, updatedAt: '2026-09-28T00:00:00.000Z' }
      ]));
      _activeTag = ''; _searchKeyword = '';
      renderArchiveModal();
      var noteBtn = document.querySelector('#archive-modal-list .archive-row-note');
      t('v0.43 T01:记录按钮存在且索引正确', !!noteBtn && (noteBtn.getAttribute('onclick') || '').indexOf('openNotePanel(0)') >= 0, noteBtn && noteBtn.getAttribute('onclick'));

      // T02 点击滑出抽屉：标题带档案显示名、空白页
      noteBtn.click();
      t('v0.43 T02:点击滑出抽屉', ov.classList.contains('show'), ov.className);
      t('v0.43 T02:标题带档案名', document.getElementById('noteTitle').textContent.indexOf('记录测试') >= 0, document.getElementById('noteTitle').textContent);
      t('v0.43 T02:新档案空白页', ta.value === '' && document.getElementById('noteStatus').textContent === '尚未保存', document.getElementById('noteStatus').textContent);

      // T03 输入即落盘 bz_note_<id>（JSON 带时间戳）+ 字数统计
      ta.value = '案例一：乙木生巳月。';
      onNoteInput();
      noteSaveNow();
      var raw = localStorage.getItem(noteKey('t43note'));
      var parsed = null;
      try { parsed = JSON.parse(raw); } catch (e) {}
      t('v0.43 T03:输入落盘 bz_note_<id>', !!parsed && parsed.text === '案例一：乙木生巳月。' && typeof parsed.updatedAt === 'string', raw);
      t('v0.43 T03:字数统计', document.getElementById('noteCount').textContent === (ta.value.length + ' 字'), document.getElementById('noteCount').textContent);

      // T04 关闭再开：文本回填 + 状态行
      closeNotePanel();
      t('v0.43 T04:关闭后抽屉收起', !ov.classList.contains('show'), ov.className);
      openNotePanel(0);
      t('v0.43 T04:重开回填已存文本', ta.value === '案例一：乙木生巳月。', ta.value);
      t('v0.43 T04:状态行显示已保存', document.getElementById('noteStatus').textContent.indexOf('已自动保存') >= 0, document.getElementById('noteStatus').textContent);

      // T05 档案改名（nickname）后记录仍按 id 绑定不丢
      var arr5 = getArchives();
      arr5[0].nickname = '改名了';
      saveArchives(arr5);
      renderArchiveModal();
      openNotePanel(0);
      t('v0.43 T05:改名后记录仍在', ta.value === '案例一：乙木生巳月。', ta.value);
      t('v0.43 T05:标题随改名', document.getElementById('noteTitle').textContent.indexOf('改名了') >= 0, document.getElementById('noteTitle').textContent);

      // T06 多档案隔离：第二条档案各写各的
      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 't43note', name: '记录测试', gender: '男', year: 2000, month: 1, day: 1, hour: 0, min: 0, updatedAt: '2026-09-28T00:00:00.000Z' },
        { id: 't43blank', name: '空白测试', gender: '女', year: 2001, month: 1, day: 1, hour: 0, min: 0, updatedAt: '2026-09-28T00:00:00.000Z' }
      ]));
      _activeTag = ''; _searchKeyword = '';
      renderArchiveModal();
      document.querySelectorAll('#archive-modal-list .archive-row-note')[1].click();
      t('v0.43 T06:第二档案是独立空白页', ta.value === '', ta.value);
      closeNotePanel();
      openNotePanel(0);
      t('v0.43 T06:第一档案记录不受干扰', ta.value === '案例一：乙木生巳月。', ta.value);
      closeNotePanel();
    } catch (e) {
      t('v0.43 T00:测试异常', false, String(e));
    } finally {
      localStorage.removeItem(noteKey('t43note'));
      localStorage.removeItem(noteKey('t43blank'));
      if (bakArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, bakArch);
      setPrivacyMode(bakPrivacy);
      _activeTag = ''; _searchKeyword = '';
      renderArchiveModal();
    }
  }
  // ===== v0.86.0 回归测试段（?test=1，经 __testAppend 追加到统一统计）：档案排序三键 =====
  function runV086Tests() {
    var t = function(label, ok, detail) {
      var item = { label: label, ok: !!ok, detail: detail };
      if (window.__testAppend) window.__testAppend(item);
      else if (window.console) console.log((ok ? '✅ ' : '❌ ') + label, detail || '');
    };
    var shownIds = function() {
      return [].map.call(document.querySelectorAll('#archive-modal-list .archive-row-cmp'), function(el) { return el.getAttribute('data-id'); }).join(',');
    };
    var sortBtn = function(k) { return document.querySelector('#archive-modal-sortbar .archive-sort-btn[onclick*="\'' + k + '\'"]'); };
    var bakArch = localStorage.getItem(ARCH_KEY);
    var bakUsage = localStorage.getItem(USAGE_KEY);
    var bakForm = getFormData();
    try {
      // T01 默认 = 创建日期·最新在前，排序栏三键齐、当前键高亮带 ↓
      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 'k1', name: '创建最早', gender: '男', year: 2000, month: 1, day: 1, hour: 0, min: 0, createdAt: '2026-01-01T00:00:00.000Z' },
        { id: 'k2', name: '创建最晚', gender: '男', year: 2000, month: 1, day: 2, hour: 0, min: 0, createdAt: '2026-03-01T00:00:00.000Z' },
        { id: 'k3', name: '创建居中', gender: '男', year: 2000, month: 1, day: 3, hour: 0, min: 0, createdAt: '2026-02-01T00:00:00.000Z' }
      ]));
      setSort('freq'); setSort('created'); // 归位默认态（created+desc）
      _activeTag = ''; _searchKeyword = '';
      renderArchiveModal();
      var st = getSortState();
      t('v0.86 T01:默认 created+desc', st.mode === 'created' && st.dir === 'desc', JSON.stringify(st));
      t('v0.86 T01:默认最新在前', shownIds() === 'k2,k3,k1', shownIds());
      t('v0.86 T01:排序栏三键齐', document.querySelectorAll('#archive-modal-sortbar .archive-sort-btn').length === 3, document.querySelectorAll('#archive-modal-sortbar .archive-sort-btn').length);
      t('v0.86 T01:当前键高亮', sortBtn('created').className.indexOf('active') >= 0 && sortBtn('created').textContent.indexOf('↓') >= 0, sortBtn('created').textContent);

      // T02 再点一次创建日期 → 最旧在前（↑）
      sortBtn('created').click();
      t('v0.86 T02:再点改最旧在前', shownIds() === 'k1,k3,k2', shownIds());
      t('v0.86 T02:箭头翻 ↑', getSortState().dir === 'asc' && sortBtn('created').textContent.indexOf('↑') >= 0, sortBtn('created').textContent);

      // T03 第三次点 → 回最新在前
      sortBtn('created').click();
      t('v0.86 T03:三击回最新在前', shownIds() === 'k2,k3,k1' && getSortState().dir === 'desc', shownIds());

      // T04 频次键：多到少；并列回落拼音名序
      localStorage.setItem(USAGE_KEY, JSON.stringify({ k1: { n: 5, t: 1000 }, k2: { n: 1, t: 3000 }, k3: { n: 3, t: 2000 } }));
      sortBtn('freq').click();
      t('v0.86 T04:频次多到少', shownIds() === 'k1,k3,k2', shownIds());
      localStorage.setItem(USAGE_KEY, '{}');
      renderArchiveModal();
      t('v0.86 T04:零频次回落名序(居中最晚最早)', shownIds() === 'k3,k2,k1', shownIds());

      // T04b 频次键双向翻转（v0.86.2）：再点少到多 ↑、三击回多到少
      localStorage.setItem(USAGE_KEY, JSON.stringify({ k1: { n: 5, t: 1000 }, k2: { n: 1, t: 3000 }, k3: { n: 3, t: 2000 } }));
      renderArchiveModal();
      sortBtn('freq').click();
      t('v0.86 T04b:频次再点少到多', shownIds() === 'k2,k3,k1', shownIds());
      t('v0.86 T04b:箭头翻 ↑', getSortState().dir === 'asc' && sortBtn('freq').textContent.indexOf('↑') >= 0, sortBtn('freq').textContent);
      sortBtn('freq').click();
      t('v0.86 T04b:三击回多到少', shownIds() === 'k1,k3,k2' && getSortState().dir === 'desc', shownIds());

      // T05 最近使用键：最后一次使用时间近在前，没用过的沉底
      var now = Date.now();
      localStorage.setItem(USAGE_KEY, JSON.stringify({ k1: { n: 2, t: now - 60000 }, k2: { n: 9, t: now } }));
      sortBtn('recent').click();
      t('v0.86 T05:最近在前没用过沉底', shownIds() === 'k2,k1,k3', shownIds());
      t('v0.86 T05:最近键高亮带 ↓', sortBtn('recent').className.indexOf('active') >= 0 && sortBtn('recent').textContent.indexOf('↓') >= 0, sortBtn('recent').textContent);

      // T06 切回创建键 → 回默认最新（不残留 ↑）
      sortBtn('created').click();
      t('v0.86 T06:切回创建键回默认最新', shownIds() === 'k2,k3,k1' && getSortState().dir === 'desc', JSON.stringify(getSortState()));

      // T07 端到端：点行内「排盘」→ 使用频次 +1、最近使用时间落盘
      var u2 = usageOf('k2'); u2.t = now - 5000;
      localStorage.setItem(USAGE_KEY, JSON.stringify((function(){ var m = JSON.parse(localStorage.getItem(USAGE_KEY)); m.k2 = u2; return m; })()));
      var before = usageOf('k2');
      document.querySelector('#archive-modal-list .archive-row-btn').click();
      var after = usageOf('k2');
      t('v0.86 T07:点排盘频次+1', after.n === before.n + 1, before.n + '→' + after.n);
      t('v0.86 T07:最近使用时间刷新', after.t >= now && after.t > before.t, String(after.t));

      // T08 落盘顺序 = 显示顺序（行内索引定位的前提）
      t('v0.86 T08:落盘顺序=显示顺序', shownIds() === [].map.call(getArchives(), function(a) { return String(a.id); }).join(','), shownIds());

      // T09 脏数据兜底：缺 createdAt / 坏 usage 不抛错
      var okDirty = true;
      try {
        localStorage.setItem(ARCH_KEY, JSON.stringify([{ id: 'd1', name: '甲' }, { id: 'd2', name: '乙' }]));
        localStorage.setItem(USAGE_KEY, 'not-json');
        ['created', 'freq', 'recent'].forEach(function(k) { setSort(k); });
      } catch (e) { okDirty = false; }
      t('v0.86 T09:脏数据不抛错', okDirty);
      t('v0.86 T09:坏 usage 视为空表', usageOf('d1').n === 0 && usageOf('d1').t === 0, JSON.stringify(usageOf('d1')));

      // T10 点档案行默认打开编辑器（v0.86.3）；旧档案缺字段直关不误弹确认
      localStorage.setItem(ARCH_KEY, JSON.stringify([
        { id: 'e1', name: '点开测甲', gender: '男', year: 2000, month: 1, day: 1, hour: 0, createdAt: '2026-01-01T00:00:00.000Z' },
        { id: 'e2', name: '点开测乙', gender: '女', year: 2000, month: 1, day: 2, hour: 0, createdAt: '2026-02-01T00:00:00.000Z' }
      ]));
      setSort('freq'); setSort('created'); _activeTag = ''; _searchKeyword = '';
      renderArchiveModal();
      var infos = document.querySelectorAll('#archive-modal-list .archive-row-info');
      t('v0.86 T10:行点击接 openEditPanel', infos.length === 2 && String(infos[1].getAttribute('onclick')).indexOf('openEditPanel(1)') >= 0, infos[1] && infos[1].getAttribute('onclick'));
      t('v0.86 T10:行指针手型', getComputedStyle(infos[0]).cursor === 'pointer', getComputedStyle(infos[0]).cursor);
      infos[1].click();
      var ov = document.getElementById('editOverlay');
      t('v0.86 T10:点行打开编辑器', !!ov && ov.classList.contains('show'), ov && ov.className);
      closeEditPanel();
      t('v0.86 T10:无修改直关不误弹', !!ov && !ov.classList.contains('show'), ov && ov.className);
    } catch (e) {
      t('v0.86 T00:测试异常', false, String(e));
    } finally {
      if (bakArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, bakArch);
      if (bakUsage === null) localStorage.removeItem(USAGE_KEY); else localStorage.setItem(USAGE_KEY, bakUsage);
      setSort('freq'); setSort('created'); // 归位默认态
      _activeTag = ''; _searchKeyword = '';
      setFormData(bakForm);
      renderArchiveModal();
    }
  }
  if (/[\?&]test=1(&|$)/.test(location.search)) {
    // v0.153.2 档案同源判定（姓名 + 性别 + 生日）——纯函数，不碰真实档案
    function runV1532Tests() {
      var t = function(label, ok, detail) {
        var item = { label: label, ok: !!ok, detail: detail };
        if (window.__testAppend) window.__testAppend(item);
        else if (window.console) console.log((ok ? '✅ ' : '❌ ') + label, detail || '');
      };
      var A = { name: '石崇', gender: '男', year: 259, month: 8, day: 14 };
      var B = { name: '石崇', gender: '男', year: 249, month: 8, day: 4 };
      t('v0.153.2 A01:同名同性别不同生日不算同一条', sameArchivePerson(A, B) === false, 'A/B');
      t('v0.153.2 A02:姓名性别生日全同算同一条', sameArchivePerson(A, Object.assign({}, A)) === true, 'A/A');
      t('v0.153.2 A03:性别不同不算同一条', sameArchivePerson(A, Object.assign({}, A, { gender: '女' })) === false, 'gender');
      t('v0.153.2 A04:姓名不同不算同一条', sameArchivePerson(A, Object.assign({}, A, { name: '绿珠' })) === false, 'name');
      t('v0.153.2 A05:生日差一天不算同一条', sameArchivePerson(A, Object.assign({}, A, { day: 15 })) === false, 'day');
      t('v0.153.2 A06:任一方无生日退回姓名+性别', sameArchivePerson({ name: '乙', gender: '男' }, { name: '乙', gender: '男', year: 2000, month: 1, day: 1 }) === true, 'nobirth');
      var LU = { name: '丙', gender: '女', year: 1982, month: 9, day: 2, calendarType: 'lunar' };
      t('v0.153.2 A07:农历同日仍算同一条', sameArchivePerson(LU, Object.assign({}, LU)) === true, 'lunar');
      t('v0.153.2 A08:农历与公历同日不算同一条', sameArchivePerson(LU, Object.assign({}, LU, { calendarType: 'solar' })) === false, 'lunar/solar');
    }
    var runAllTests = function() { runV032Tests(); runV0137Tests(); runV033Tests(); runV034Tests(); runV043Tests(); runV086Tests(); runV1532Tests(); };
    if (document.readyState === 'complete') runAllTests();
    else window.addEventListener('load', runAllTests);
  }
})();
