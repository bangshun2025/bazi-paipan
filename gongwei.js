/* 八字排盘 v0.36.0 — gongwei.js */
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

  // ===== 别名：来自 algorithm.js =====
  var monthDays = ALGO.monthDays;
  var normalizeDate = ALGO.normalizeDate;
  var lunarToSolar = ALGO.lunarToSolar;
  var toggleCalendar = ALGO.toggleCalendar;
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

// ===== v0.13.0 宫位自定义 — 数据层 =====
// 全局状态变量
let gongWeiGroups = [];
let gongWeiTrash = [];

// ===== v0.25.0 宫位配置保护 — schema 版本 =====
const GONGWEI_SCHEMA_VERSION = 1;

// ===== v0.25.0 宫位配置保护 — 容错工具 =====
function gzIsTestMode() {
  return /[\?&]test=1(&|$)/.test(location.search);
}
function notifyCorrupt() {
  // 回归测试（?test=1）跳过 alert，避免阻塞断言
  if (gzIsTestMode()) return;
  alert('宫位配置数据已损坏，已为您备份原数据并恢复默认设置。可在宫位设置中导入备份。');
}
// 同键名 corrupt 备份只保留最近 1 份：先清旧键再写新键（命名带时间戳区分来源）
function backupCorrupt(key, raw) {
  var short = String(key).replace(/^bz_gongwei_/, '');
  var prefix = 'bz_gongwei_' + short + '_corrupt_';
  var toRemove = [];
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(prefix) === 0) toRemove.push(k);
    }
    for (var j = 0; j < toRemove.length; j++) localStorage.removeItem(toRemove[j]);
    localStorage.setItem(prefix + Date.now(), raw);
  } catch (e) {}
}
// 统一「缺失 vs 损坏」二分容错：
//   缺失（首启，键不存在）→ 正常 fallback，不提示；
//   损坏（JSON.parse 异常 / 非数组 / 空数组且 emptyIsCorrupt=true）→ 备份损坏串 + 提示 + fallback。
function safeLoad(key, fallback, emptyIsCorrupt) {
  var raw = null;
  try { raw = localStorage.getItem(key); } catch (e) {}
  if (!raw) return fallback();
  try {
    var v = JSON.parse(raw);
    if (Array.isArray(v) && v.length > 0) return v;
    if (Array.isArray(v) && v.length === 0) {
      if (emptyIsCorrupt === false) return v; // trash/selected/fav 空数组为正常清空态
      backupCorrupt(key, raw); notifyCorrupt(); return fallback();
    }
    backupCorrupt(key, raw); notifyCorrupt(); return fallback();
  } catch (e) {
    backupCorrupt(key, raw); notifyCorrupt(); return fallback();
  }
}

// ===== localStorage 读写 =====
function loadGroups() {
  return safeLoad('bz_gongwei_groups', function() { return initGongWeiGroups(); }, true);
}
function loadTrash() {
  return safeLoad('bz_gongwei_trash', function() { return []; }, false);
}
function loadSelected() {
  return safeLoad('bz_gongwei_selected', function() { return []; }, false);
}
function persistGroups() {
  localStorage.setItem('bz_gongwei_groups', JSON.stringify(gongWeiGroups));
  if (window.GONGWEI_CLOUD && window.GONGWEI_CLOUD.markDirty) window.GONGWEI_CLOUD.markDirty();
}
function persistTrash() {
  localStorage.setItem('bz_gongwei_trash', JSON.stringify(gongWeiTrash));
  if (window.GONGWEI_CLOUD && window.GONGWEI_CLOUD.markDirty) window.GONGWEI_CLOUD.markDirty();
}
function persistSelected() {
  localStorage.setItem('bz_gongwei_selected', JSON.stringify(selectedGongWei));
  if (window.GONGWEI_CLOUD && window.GONGWEI_CLOUD.markDirty) window.GONGWEI_CLOUD.markDirty();
}
// ===== v0.20.0 常用宫位数据层 =====
function loadFav() {
  return safeLoad('bz_gongwei_fav', function() { return []; }, false);
}
function persistFav(arr) {
  localStorage.setItem('bz_gongwei_fav', JSON.stringify(arr));
  if (window.GONGWEI_CLOUD && window.GONGWEI_CLOUD.markDirty) window.GONGWEI_CLOUD.markDirty();
}
// ===== v0.36.0 胎年宫位显示开关 =====
// 胎年标签可留空；默认不显示，由宫位面板勾选控制（本地显示偏好，不入导出/云同步载荷）
function loadShowTaiNian() {
  try { return localStorage.getItem('bz_gongwei_show_tainian') === '1'; } catch (e) { return false; }
}
function persistShowTaiNian() {
  try { localStorage.setItem('bz_gongwei_show_tainian', showTaiNian ? '1' : '0'); } catch (e) {}
}
function isFav(name) { var fav = loadFav(); for (var i = 0; i < fav.length; i++) { if (fav[i] === name) return true; } return false; }
function getFavGroups() { var fav = loadFav(); var result = []; for (var i = 0; i < fav.length; i++) { var g = findGroupByName(fav[i]); if (g) result.push(g); } return result; }
function nowISO() { return new Date().toISOString(); }
function generateGwId() { return 'gw_' + Date.now().toString(36); }
function findGroupByName(name) {
  var n = name.replace(/宫位$/, '').toLowerCase();
  for (var i = 0; i < gongWeiGroups.length; i++) {
    if (gongWeiGroups[i].name.replace(/宫位$/, '').toLowerCase() === n) return gongWeiGroups[i];
  }
  return null;
}
function getGroupColor(name, isPreset) {
  if (isPreset && GONGWEI_COLORS[name]) return GONGWEI_COLORS[name];
  return '#8b7e6a';
}

// ===== 初始化（首次/数据损坏时） =====
function initGongWeiGroups() {
  var presetNames = Object.keys(GONGWEI_MAP);
  var now = nowISO();
  var groups = presetNames.map(function(name, i) {
    return {
      id: 'gw_preset_' + String(i + 1).padStart(2, '0'),
      name: name, labels: GONGWEI_MAP[name],
      isPreset: true, color: GONGWEI_COLORS[name] || '#8b7e6a',
      createdAt: now, updatedAt: now
    };
  });
  gongWeiGroups = groups; persistGroups();
  // v0.25.0：不再在此写入空 trash/selected —— 缺失分支自然返回 []，避免「首启写入空数组→下次读取误判损坏」；
  // 也避免 groups 损坏重建时连带清空用户已有的 trash/selected。
  return groups;
}

// ===== CRUD =====
function addGroup(name, labels) {
  if (!name || name.trim().length === 0) return { ok: false, error: '组名不能为空' };
  if (name.length > 6) return { ok: false, error: '组名不能超过6个字' };
  if (findGroupByName(name)) return { ok: false, error: '该名称已存在' };
  for (var i = 0; i < 8; i++) {
    if (labels[i] && labels[i].length > 12) return { ok: false, error: '标签不能超过12个字' };
  }
  var now = nowISO();
  var group = {
    id: generateGwId(), name: name.trim(),
    labels: labels.map(function(l) { return l.trim(); }),
    isPreset: false, color: '#8b7e6a',
    createdAt: now, updatedAt: now
  };
  gongWeiGroups.push(group); persistGroups();
  return { ok: true, group: group };
}

function updateGroup(id, newName, newLabels) {
  var idx = -1;
  for (var i = 0; i < gongWeiGroups.length; i++) { if (gongWeiGroups[i].id === id) { idx = i; break; } }
  if (idx === -1) return { ok: false, error: '宫位组不存在' };
  var group = gongWeiGroups[idx];
  if (!newName || newName.trim().length === 0) return { ok: false, error: '组名不能为空' };
  if (newName.length > 6) return { ok: false, error: '组名不能超过6个字' };
  var conflict = findGroupByName(newName);
  if (conflict && conflict.id !== id) return { ok: false, error: '该名称已存在' };
  for (var i = 0; i < 8; i++) {
    if (newLabels[i] && newLabels[i].length > 12) return { ok: false, error: '标签不能超过12个字' };
  }
  var oldName = group.name;
  group.name = newName.trim();
  group.labels = newLabels.map(function(l) { return l.trim(); });
  group.isPreset = false;
  group.color = getGroupColor(group.name, false);
  group.updatedAt = nowISO();
  if (oldName !== group.name) {
    var si = selectedGongWei.indexOf(oldName);
    if (si !== -1) selectedGongWei[si] = group.name;
    // v0.20.0 同步常用宫位名称
    var fav = loadFav();
    var fi = -1;
    for (var j = 0; j < fav.length; j++) { if (fav[j] === oldName) { fi = j; break; } }
    if (fi >= 0) { fav[fi] = group.name; persistFav(fav); }
  }
  persistGroups(); persistSelected();
  return { ok: true, group: group };
}

function deleteGroup(id) {
  var idx = -1;
  for (var i = 0; i < gongWeiGroups.length; i++) { if (gongWeiGroups[i].id === id) { idx = i; break; } }
  if (idx === -1) return { ok: false, error: '宫位组不存在' };
  var removed = gongWeiGroups.splice(idx, 1)[0];
  gongWeiTrash.push({ id: removed.id, group: removed, deletedAt: nowISO() });
  selectedGongWei = selectedGongWei.filter(function(n) { return n !== removed.name; });
  // v0.20.0 同步常用宫位：删除组时从 fav 中移除
  var fav = loadFav();
  var cleanedFav = [];
  for (var i = 0; i < fav.length; i++) { if (fav[i] !== removed.name) cleanedFav.push(fav[i]); }
  if (cleanedFav.length !== fav.length) persistFav(cleanedFav);
  persistGroups(); persistTrash(); persistSelected();
  return { ok: true };
}

function restoreFromTrash(id) {
  var idx = -1;
  for (var i = 0; i < gongWeiTrash.length; i++) { if (gongWeiTrash[i].id === id) { idx = i; break; } }
  if (idx === -1) return { ok: false, error: '回收站中不存在' };
  var item = gongWeiTrash.splice(idx, 1)[0];
  if (findGroupByName(item.group.name)) {
    item.group.name = item.group.name + '(恢复)';
    item.group.updatedAt = nowISO();
  }
  gongWeiGroups.push(item.group);
  persistGroups(); persistTrash();
  return { ok: true, group: item.group };
}

function clearTrash() { gongWeiTrash = []; persistTrash(); return { ok: true }; }

function moveGroup(fromIdx, toIdx) {
  if (fromIdx < 0 || fromIdx >= gongWeiGroups.length || toIdx < 0 || toIdx >= gongWeiGroups.length || fromIdx === toIdx) return { ok: false };
  var item = gongWeiGroups.splice(fromIdx, 1)[0];
  gongWeiGroups.splice(toIdx, 0, item);
  persistGroups();
  return { ok: true };
}
function moveUp(idx) { if (idx <= 0) return { ok: false }; return moveGroup(idx, idx - 1); }
function moveDown(idx) { if (idx >= gongWeiGroups.length - 1) return { ok: false }; return moveGroup(idx, idx + 1); }

// ===== 选中状态管理 =====
function toggleSelect(name) {
  var idx = selectedGongWei.indexOf(name);
  if (idx === -1) selectedGongWei.push(name);
  else selectedGongWei.splice(idx, 1);
  persistSelected();
  return selectedGongWei;
}
function selectAll() { selectedGongWei = gongWeiGroups.map(function(g) { return g.name; }); persistSelected(); return selectedGongWei; }
function clearSelection() { selectedGongWei = []; persistSelected(); return selectedGongWei; }
function isSelected(name) { return selectedGongWei.indexOf(name) >= 0; }

// ===== 恢复默认 =====
function resetToDefaults() {
  var presetNames = Object.keys(GONGWEI_MAP);
  var now = nowISO();
  presetNames.forEach(function(name, i) {
    var presetId = 'gw_preset_' + String(i + 1).padStart(2, '0');
    var ti = -1;
    for (var j = 0; j < gongWeiTrash.length; j++) { if (gongWeiTrash[j].id === presetId) { ti = j; break; } }
    if (ti !== -1) {
      var item = gongWeiTrash.splice(ti, 1)[0];
      item.group.name = name; item.group.labels = GONGWEI_MAP[name].slice();
      item.group.isPreset = true; item.group.color = GONGWEI_COLORS[name] || '#8b7e6a';
      item.group.updatedAt = now;
      gongWeiGroups.push(item.group);
      return;
    }
    var gi = -1;
    for (var k = 0; k < gongWeiGroups.length; k++) { if (gongWeiGroups[k].id === presetId) { gi = k; break; } }
    if (gi !== -1) {
      gongWeiGroups[gi].name = name; gongWeiGroups[gi].labels = GONGWEI_MAP[name].slice();
      gongWeiGroups[gi].isPreset = true; gongWeiGroups[gi].color = GONGWEI_COLORS[name] || '#8b7e6a';
      gongWeiGroups[gi].updatedAt = now;
      return;
    }
    gongWeiGroups.push({
      id: presetId, name: name, labels: GONGWEI_MAP[name].slice(),
      isPreset: true, color: GONGWEI_COLORS[name] || '#8b7e6a',
      createdAt: now, updatedAt: now
    });
  });
  persistGroups(); persistTrash();
  // v0.20.0 恢复默认后，将恢复的预置组加入常用（若尚未在常用中）
  var fav = loadFav();
  var changed = false;
  for (var i = 0; i < gongWeiGroups.length; i++) {
    var name = gongWeiGroups[i].name;
    if (fav.indexOf(name) < 0) { fav.push(name); changed = true; }
  }
  if (changed) persistFav(fav);
  return { ok: true };
}

// 全局选中状态（运行时变量，初始化时从 localStorage 恢复）
let selectedGongWei = [];

// ===== v0.36.0 胎年宫位显示开关（运行时变量，initGongWeiData 从 localStorage 恢复） =====
let showTaiNian = false;
function getShowTaiNian() { return showTaiNian; }
function syncTaiNianCheckboxes() {
  var cbs = document.querySelectorAll('#gzShowTaiNian');
  for (var i = 0; i < cbs.length; i++) cbs[i].checked = showTaiNian;
}
function toggleShowTaiNian(checked) {
  showTaiNian = !!checked;
  persistShowTaiNian();
  updateGongWeiTags();
  syncTaiNianCheckboxes();
  // v0.36.1 语义升级：开关控制胎年柱整体显隐（表头/干支/宫位词），零重排切换
  if (window.RENDER && typeof RENDER.applyTaiNianColumn === 'function') RENDER.applyTaiNianColumn();
}

// ===== v0.10.0 宫位多选 — 标签行生成（纯函数） =====
// area: 'main' | 'sanyuan'
// colCount: 5 | 7（普通5列 / 含大运流年7列）
// noRl: 该表已去掉行头列（横排右表 pillar-table），标签行同步不收 rl 格，否则整体左移一列
function buildGongWeiTagRows(area, colCount, noRl) {
  if (!selectedGongWei.length) return [];
  colCount = colCount || 5;
  var rows = [];
  var cols = area === 'main' ? ['nian','yue','ri','shi'] : ['tai','ming','shen'];
  var hasExt = noRl ? colCount >= 6 : colCount >= 7; // 是否有大运/流年扩展列

  var favGroups = getFavGroups();
  for (var i = 0; i < favGroups.length; i++) {
    var gwName = favGroups[i].name;
    if (selectedGongWei.indexOf(gwName) < 0) continue;
    var group = favGroups[i];
    var labels = group.labels;
    var color = group.color || '#8b7e6a';
    var cls = area === 'main' ? 'gz-tags' : 'gz-tags-sy';
    var html = '<tr class="' + cls + '" data-gw-type="' + gwName + '">';
    // rl 列：显示宫位名称，左边框色（横排右表无行头列，宫位名由左表承担）
    if (!noRl) html += '<td class="rl" style="border-left:3px solid ' + color + ';padding-left:5px;">' + gwName + '</td>';
    // 胎年与柱行同序排第一：rl/胎年/胎元/命宫/身宫，依次对齐四柱年/月/日/时列
    if (area === 'sanyuan') {
      html += '<td data-gw="taiNian">' + (showTaiNian ? (labels[GW_INDEX.taiNian] || '') : '') + '</td>';
    }
    for (var j = 0; j < cols.length; j++) {
      var gw = cols[j];
      var idx = GW_INDEX[gw];
      html += '<td data-gw="' + gw + '">' + (labels[idx] || '') + '</td>';
    }
    if (hasExt) {
      html += '<td class="sep"></td><td class="col-ln"></td>';
    }
    if (colCount > (noRl ? 6 : 7)) html += '<td class="col-lm"></td>';
    if (colCount > (noRl ? 7 : 8)) html += '<td class="col-ld"></td>';
    html += '</tr>';
    rows.push(html);
  }
  return rows;
}

// ===== v0.10.0 宫位多选 — 全局标签更新（全量重建） =====
function updateGongWeiTags() {
  // 1. 清除所有现有标签行
  var oldTags = document.querySelectorAll('.gz-tags, .gz-tags-sy');
  for (var i = 0; i < oldTags.length; i++) {
    oldTags[i].parentNode && oldTags[i].parentNode.removeChild(oldTags[i]);
  }
  if (!selectedGongWei.length) {
    updateGzTriggerText();
    if (typeof syncHRowHeights === 'function') syncHRowHeights();
    return;
  }

  // 2. 遍历所有 .chart 表格，在每个表格的每个 tr.hd 之前插入标签行
  var tables = document.querySelectorAll('table.chart');
  for (var t = 0; t < tables.length; t++) {
    var table = tables[t];
    var hdRows = table.querySelectorAll('tr.hd');
    for (var h = 0; h < hdRows.length; h++) {
      var hdRow = hdRows[h];

      // 判断该表格是四柱区还是三垣区
      // 四柱区 hd 的结构: <th class="rl">盘式</th><th>年柱</th>...
      // 三垣区 hd 的结构: <th class="rl">三垣</th>...（横排 sy 表 v0.146.0 起表头也显示「盘式」，靠表类名判断）
      var isSanyuan = false;
      var hdThs = hdRow.querySelectorAll('th');
      if (hdThs.length > 0 && (hdThs[0].textContent === '三垣' || (table.classList && table.classList.contains('sy-table')))) {
        isSanyuan = true;
      }

      // 计算列数（三垣表头混用 th/td 占位，不能用 querySelectorAll('th')）
      var colCount = hdRow.children.length;
      // 横排右表 pillar-table 已在渲染期去掉行头列（render.js RL_CELL_RE），标签行须同步
      var noRl = !!(table.classList && table.classList.contains('pillar-table'));

      // 生成标签行
      var area = isSanyuan ? 'sanyuan' : 'main';
      var tagRows = buildGongWeiTagRows(area, colCount, noRl);
      if (!tagRows.length) continue;

      // 在 hd 行之前插入
      hdRow.insertAdjacentHTML('beforebegin', tagRows.join(''));
    }
  }

  // 3. 更新面板按钮文字
  updateGzTriggerText();
  // 4. 同步 checkbox 状态
  syncGzCheckboxes();
  syncTaiNianCheckboxes();
  // 标签行是新插入的，需再走一遍胎年列移位/显隐
  if (window.RENDER && typeof RENDER.applyTaiNianColumn === 'function') RENDER.applyTaiNianColumn();
  if (typeof syncHRowHeights === 'function') syncHRowHeights();
}

// 更新面板按钮文字（v0.38.0 起支持多实例：主页面 + 盘面对比工具栏各一份）
function updateGzTriggerText() {
  var triggers = document.querySelectorAll('.gz-trigger');
  for (var t = 0; t < triggers.length; t++) {
    var trigger = triggers[t];
    var count = selectedGongWei.length;
    var countSpan = trigger.querySelector('.gz-count');
    if (countSpan) {
      countSpan.textContent = ' ' + count;
    }
  }
}

// 同步 popover checkbox 状态（.gz-tn-opt 是胎年显示开关，由 syncTaiNianCheckboxes 单独同步）
// v0.38.0 起扫所有 .gz-popover 实例（主页面 + 盘面对比工具栏）
function syncGzCheckboxes() {
  var cbs = document.querySelectorAll('.gz-popover .gz-cb-item:not(.gz-tn-opt) input[type="checkbox"]');
  for (var i = 0; i < cbs.length; i++) {
    var val = cbs[i].value;
    cbs[i].checked = selectedGongWei.indexOf(val) >= 0;
    var label = cbs[i].parentElement;
    if (cbs[i].checked) {
      label.classList.add('checked');
    } else {
      label.classList.remove('checked');
    }
  }
}

// ===== v0.13.2 重建 popover 勾选网格（排序后顺序联动；v0.38.0 起重建全部实例）=====
function rebuildGzCbGrid() {
  var grids = document.querySelectorAll('.gz-popover .gz-cb-grid');
  if (!grids.length) return;
  var favGroups = getFavGroups();
  var items = '';
  if (favGroups.length === 0) {
    items = '<div style="text-align:center;color:var(--c-gray);padding:16px 0;font-size:12px;grid-column:1/-1;">暂无常用宫位，点击 ⚙ 宫位设置添加</div>';
  } else {
    for (var i = 0; i < favGroups.length; i++) {
      var grp = favGroups[i];
      var checked = selectedGongWei.indexOf(grp.name) >= 0 ? ' checked' : '';
      items += '<label class="gz-cb-item' + (checked ? ' checked' : '') + '"><input type="checkbox" value="' + grp.name + '" onchange="GONGWEI.toggleGongWei(\'' + grp.name + '\', this.checked)"' + checked + '><span>' + grp.name + '宫位</span></label>';
    }
  }
  for (var gi = 0; gi < grids.length; gi++) grids[gi].innerHTML = items;
}

// ===== v0.10.0/v0.13.0 宫位多选 — Popover 面板生成 =====
function renderGongWeiPanel() {
  var favGroups = getFavGroups();
  var cbItems = '';
  if (favGroups.length === 0) {
    cbItems = '<div style="text-align:center;color:var(--c-gray);padding:16px 0;font-size:12px;">暂无常用宫位，点击 ⚙ 宫位设置添加</div>';
  } else {
    for (var i = 0; i < favGroups.length; i++) {
      var group = favGroups[i];
      cbItems += '<label class="gz-cb-item"><input type="checkbox" value="' + group.name + '" onchange="GONGWEI.toggleGongWei(\'' + group.name + '\', this.checked)"><span>' + group.name + '宫位</span></label>';
    }
  }
  return '<div class="gz-panel-wrapper">'
    + '<button class="btn-simple gz-trigger" id="gz-trigger" onclick="GONGWEI.toggleGzPopover(event)">宫位<span class="gz-count"> ' + selectedGongWei.length + '</span> ▾</button>'
    + '<div class="gz-popover" id="gz-popover">'
    + '<div class="gz-cb-grid">' + cbItems + '</div>'
    + '<div class="gz-popover-actions">'
    + '<button onclick="GONGWEI.selectAllGongWei()">全选</button>'
    + '<button onclick="GONGWEI.clearAllGongWei()">清空</button>'
    + '<button class="gz-settings-btn" onclick="GONGWEI.closeGzPopover();GONGWEI.openGzSettings();">⚙ 宫位设置</button>'
    + '</div>'
    + '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--c-line);">'
    + '<label class="gz-cb-item gz-tn-opt" style="margin:0;"><input type="checkbox" id="gzShowTaiNian" onchange="GONGWEI.toggleShowTaiNian(this.checked)"' + (showTaiNian ? ' checked' : '') + '><span>显示胎年</span></label>'
    + '<span style="margin-left:8px;font-size:11px;color:var(--c-gray);">勾选显示胎年柱 · 默认隐藏</span>'
    + '</div>'
    + '</div></div>';
}

// ===== v0.10.0/v0.13.0 宫位多选 — 交互函数 =====
function toggleGongWei(name, checked) {
  var idx = selectedGongWei.indexOf(name);
  if (checked && idx < 0) {
    selectedGongWei.push(name);
  } else if (!checked && idx >= 0) {
    selectedGongWei.splice(idx, 1);
  }
  persistSelected();
  updateGongWeiTags();
}

function selectAllGongWei() {
  var favGroups = getFavGroups();
  selectedGongWei = [];
  for (var i = 0; i < favGroups.length; i++) { selectedGongWei.push(favGroups[i].name); }
  persistSelected();
  updateGongWeiTags();
  closeGzPopover();
}

function clearAllGongWei() {
  selectedGongWei = [];
  persistSelected();
  updateGongWeiTags();
  closeGzPopover();
}

function toggleGzPopover(e) {
  if (e) e.stopPropagation();
  // v0.38.0 就近定位：对比页有自己的 popover 实例，按触发按钮所在 wrapper 打开
  var wrapper = (e && e.target && e.target.closest) ? e.target.closest('.gz-panel-wrapper') : null;
  var popover = wrapper ? wrapper.querySelector('.gz-popover') : document.getElementById('gz-popover');
  if (!popover) return;
  // v0.60.2 互斥：打开宫位面板前显式关十神面板（两按钮 onclick 均 stopPropagation，委托收不到）
  if (!popover.classList.contains('open') && window.SSH && typeof SSH.closePanel === 'function') {
    SSH.closePanel();
  }
  // 每次打开前同步 checkbox（数据可能已在设置面板中变化）
  syncGzCheckboxes();
  popover.classList.toggle('open');
}

function closeGzPopover() {
  var popovers = document.querySelectorAll('.gz-popover');
  for (var i = 0; i < popovers.length; i++) popovers[i].classList.remove('open');
}

// 全局事件委托：popover 外部点击关闭（v0.60.2 逐 popover 判断：querySelector('.gz-panel-wrapper') 只取
// DOM 序首个 wrapper，十神 wrapper 在前时会把十神按钮点击误判为「内部点击」导致宫位漏关）
document.addEventListener('click', function(e) {
  var popovers = document.querySelectorAll('.gz-popover');
  for (var i = 0; i < popovers.length; i++) {
    if (!popovers[i].classList.contains('open')) continue;
    var w = popovers[i].closest('.gz-panel-wrapper');
    if (w && !w.contains(e.target)) popovers[i].classList.remove('open');
  }
  // 分气 popover 外部点击关闭
  var tpWrapper = document.querySelector('#tp-popover');
  if (tpWrapper) {
    var tpPanel = tpWrapper.closest('.gz-panel-wrapper');
    if (tpPanel && !tpPanel.contains(e.target)) {
      closeTpPopover();
    }
  }
});

// ===== v0.13.0 宫位设置面板渲染 =====
var gzSettingsView = 'all'; // 'all' | 'fav' | 'trash'
var gzEditingId = null;     // 正在编辑的宫位组 id，null=新增

function openGzSettings() {
  gzSettingsView = 'all';
  document.getElementById('gzSettingsTrashView').style.display = 'none';
  document.getElementById('gzSettingsListView').style.display = '';
  document.getElementById('gzSettingsOverlay').classList.add('show');
  // 激活全部宫位 tab
  var tabAll = document.getElementById('gzTabAll');
  var tabFav = document.getElementById('gzTabFav');
  if (tabAll) tabAll.classList.add('active');
  if (tabFav) tabFav.classList.remove('active');
  // 重置 footer 和 actions 可见性
  var actionsAll = document.getElementById('gzSettingsActionsAll');
  var footerAll = document.getElementById('gzFooterAll');
  var footerFav = document.getElementById('gzFooterFav');
  if (actionsAll) actionsAll.style.display = '';
  if (footerAll) footerAll.style.display = '';
  if (footerFav) footerFav.style.display = 'none';
  renderGzSettingsAll();
}

function closeGzSettings() {
  document.getElementById('gzSettingsOverlay').classList.remove('show');
  // 关闭后刷新 popover 面板（重建 cb-grid）和标签行
  rebuildGzCbGrid();
  updateGongWeiTags();
}

// ===== v0.20.0 设置页双 tab 渲染 =====
function switchGzTab(tab) {
  gzSettingsView = tab;
  var tabAll = document.getElementById('gzTabAll');
  var tabFav = document.getElementById('gzTabFav');
  if (tabAll) tabAll.classList.toggle('active', tab === 'all');
  if (tabFav) tabFav.classList.toggle('active', tab === 'fav');
  document.getElementById('gzSettingsTrashView').style.display = 'none';
  document.getElementById('gzSettingsListView').style.display = '';
  // 切换 footer 和 actions
  var actionsAll = document.getElementById('gzSettingsActionsAll');
  var footerAll = document.getElementById('gzFooterAll');
  var footerFav = document.getElementById('gzFooterFav');
  if (actionsAll) actionsAll.style.display = tab === 'all' ? '' : 'none';
  if (footerAll) footerAll.style.display = tab === 'all' ? '' : 'none';
  if (footerFav) footerFav.style.display = tab === 'fav' ? '' : 'none';
  if (tab === 'all') renderGzSettingsAll();
  else if (tab === 'fav') renderGzSettingsFav();
}

function renderGzSettingsAll() {
  var list = document.getElementById('gzSettingsList');
  var countEl = document.getElementById('gzTrashCount');
  countEl.textContent = gongWeiTrash.length > 0 ? '(' + gongWeiTrash.length + ')' : '';

  if (gongWeiGroups.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:var(--c-gray);padding:30px 0;font-family:var(--font-display);font-size:15px;">暂无宫位组，点击「新增」创建</div>';
    return;
  }

  var html = '';
  for (var i = 0; i < gongWeiGroups.length; i++) {
    var g = gongWeiGroups[i];
    var fav = isFav(g.name);
    var starHtml = '<span class="gz-star' + (fav ? ' on' : ' off') + '" onclick="GONGWEI.toggleFav(\'' + g.name.replace(/'/g, "\\'") + '\')" title="' + (fav ? '取消常用' : '加入常用') + '">' + (fav ? '★' : '☆') + '</span>';
    var preview = g.labels.join('·');
    if (preview.length > 40) preview = preview.substr(0, 40) + '…';
    var upDisabled = i === 0 ? ' disabled' : '';
    var downDisabled = i === gongWeiGroups.length - 1 ? ' disabled' : '';

    html += '<div class="gz-set-item" draggable="true" data-idx="' + i + '"'
      + ' ondragstart="GONGWEI.gzDragStart(event,' + i + ')"'
      + ' ondragover="GONGWEI.gzDragOver(event)"'
      + ' ondragleave="GONGWEI.gzDragLeave(event)"'
      + ' ondrop="GONGWEI.gzDrop(event,' + i + ')"'
      + ' ondragend="GONGWEI.gzDragEnd(event)">'
      + starHtml
      + '<span class="gz-drag-handle" title="拖拽排序">⠿</span>'
      + '<div class="gz-set-info">'
      + '<div class="gz-set-name">' + g.name + (g.isPreset ? '<span class="gz-preset-tag">预置</span>' : '') + '</div>'
      + '<div class="gz-set-preview">' + preview + '</div>'
      + '</div>'
      + '<div class="gz-set-actions">'
      + '<button onclick="GONGWEI.openGzEdit(\'' + g.id + '\')" title="编辑">✎</button>'
      + '<button onclick="GONGWEI.confirmDeleteGroup(\'' + g.id + '\',\'' + g.name + '\')" title="删除">🗑</button>'
      + '<button onclick="GONGWEI.moveUp(' + i + ');GONGWEI.renderGzSettingsAll();GONGWEI.updateGongWeiTags();"' + upDisabled + ' title="上移">↑</button>'
      + '<button onclick="GONGWEI.moveDown(' + i + ');GONGWEI.renderGzSettingsAll();GONGWEI.updateGongWeiTags();"' + downDisabled + ' title="下移">↓</button>'
      + '</div></div>';
  }
  list.innerHTML = html;
}

function renderGzSettingsFav() {
  var list = document.getElementById('gzSettingsList');
  var fav = loadFav();
  var countEl = document.getElementById('gzTrashCount');
  countEl.textContent = gongWeiTrash.length > 0 ? '(' + gongWeiTrash.length + ')' : '';

  if (fav.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:var(--c-gray);padding:30px 0;font-family:var(--font-display);font-size:15px;">暂无常用宫位<br><span style="font-size:13px;">请在「全部宫位」中标记 ☆</span></div>';
    return;
  }

  var html = '';
  for (var i = 0; i < fav.length; i++) {
    var g = findGroupByName(fav[i]);
    if (!g) continue;
    var checked = selectedGongWei.indexOf(g.name) >= 0 ? ' checked' : '';
    var preview = g.labels.join('·');
    if (preview.length > 40) preview = preview.substr(0, 40) + '…';
    var upDisabled = i === 0 ? ' disabled' : '';
    var downDisabled = i === fav.length - 1 ? ' disabled' : '';

    html += '<div class="gz-set-item gz-fav-item" draggable="true" data-idx="' + i + '"'
      + ' ondragstart="GONGWEI.favDragStart(event,' + i + ')"'
      + ' ondragover="GONGWEI.favDragOver(event)"'
      + ' ondragleave="GONGWEI.favDragLeave(event)"'
      + ' ondrop="GONGWEI.favDrop(event,' + i + ')"'
      + ' ondragend="GONGWEI.favDragEnd(event)">'
      + '<label class="gz-fav-cb' + (checked ? ' checked' : '') + '" style="display:flex;align-items:center;gap:4px;cursor:pointer;flex-shrink:0;"><input type="checkbox" value="' + g.name + '" onchange="GONGWEI.toggleGongWei(\'' + g.name + '\', this.checked)"' + checked + '></label>'
      + '<span class="gz-drag-handle" title="拖拽排序">⠿</span>'
      + '<div class="gz-set-info">'
      + '<div class="gz-set-name">' + g.name + (g.isPreset ? '<span class="gz-preset-tag">预置</span>' : '') + '</div>'
      + '<div class="gz-set-preview">' + preview + '</div>'
      + '</div>'
      + '<div class="gz-set-actions">'
      + '<button onclick="GONGWEI.moveFavUp(' + i + ')"' + upDisabled + ' title="上移">↑</button>'
      + '<button onclick="GONGWEI.moveFavDown(' + i + ')"' + downDisabled + ' title="下移">↓</button>'
      + '<button onclick="GONGWEI.removeFromFav(\'' + g.name.replace(/'/g, "\\'") + '\')" title="从常用移除" style="color:var(--c-red);">✕</button>'
      + '</div></div>';
  }
  list.innerHTML = html;
}

// ===== v0.20.0 常用宫位操作 =====
function toggleFav(name) {
  var fav = loadFav();
  var idx = -1;
  for (var i = 0; i < fav.length; i++) { if (fav[i] === name) { idx = i; break; } }
  if (idx >= 0) {
    // 取消常用：从 fav 移除 + 级联清理 selected
    fav.splice(idx, 1);
    var si = selectedGongWei.indexOf(name);
    if (si >= 0) selectedGongWei.splice(si, 1);
  } else {
    // 加入常用：追加到末尾
    fav.push(name);
  }
  persistFav(fav);
  persistSelected();
  if (gzSettingsView === 'all') renderGzSettingsAll();
  else if (gzSettingsView === 'fav') renderGzSettingsFav();
  updateGongWeiTags();
}

function removeFromFav(name) {
  var fav = loadFav();
  var idx = -1;
  for (var i = 0; i < fav.length; i++) { if (fav[i] === name) { idx = i; break; } }
  if (idx >= 0) fav.splice(idx, 1);
  // 级联清理 selected
  var si = selectedGongWei.indexOf(name);
  if (si >= 0) selectedGongWei.splice(si, 1);
  persistFav(fav);
  persistSelected();
  renderGzSettingsFav();
  updateGongWeiTags();
}

function moveFavUp(idx) {
  if (idx <= 0) return;
  var fav = loadFav();
  var item = fav.splice(idx, 1)[0];
  fav.splice(idx - 1, 0, item);
  persistFav(fav);
  renderGzSettingsFav();
  updateGongWeiTags();
}

function moveFavDown(idx) {
  var fav = loadFav();
  if (idx >= fav.length - 1) return;
  var item = fav.splice(idx, 1)[0];
  fav.splice(idx + 1, 0, item);
  persistFav(fav);
  renderGzSettingsFav();
  updateGongWeiTags();
}

function moveFav(fromIdx, toIdx) {
  var fav = loadFav();
  if (fromIdx < 0 || fromIdx >= fav.length || toIdx < 0 || toIdx >= fav.length || fromIdx === toIdx) return;
  var item = fav.splice(fromIdx, 1)[0];
  fav.splice(toIdx, 0, item);
  persistFav(fav);
  renderGzSettingsFav();
  updateGongWeiTags();
}

function resetFavOrder() {
  var fav = loadFav();
  // 按 gongWeiGroups 顺序重排 fav
  var ordered = [];
  for (var i = 0; i < gongWeiGroups.length; i++) {
    var name = gongWeiGroups[i].name;
    if (fav.indexOf(name) >= 0) ordered.push(name);
  }
  persistFav(ordered);
  renderGzSettingsFav();
  updateGongWeiTags();
}

// v0.20.0 常用宫位拖拽排序
function favDragStart(e, idx) {
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', String(idx));
  e.dataTransfer.setData('type', 'fav');
  e.target.classList.add('dragging');
}
function favDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  var item = e.target.closest('.gz-set-item');
  if (item) item.classList.add('drag-over');
}
function favDragLeave(e) {
  var item = e.target.closest('.gz-set-item');
  if (item) item.classList.remove('drag-over');
}
function favDrop(e, toIdx) {
  e.preventDefault();
  var fromIdx = parseInt(e.dataTransfer.getData('text/plain'));
  var type = e.dataTransfer.getData('type');
  if (type !== 'fav' || isNaN(fromIdx) || fromIdx === toIdx) return;
  moveFav(fromIdx, toIdx);
}
function favDragEnd(e) {
  e.target.classList.remove('dragging');
  var items = document.querySelectorAll('.gz-set-item');
  for (var i = 0; i < items.length; i++) items[i].classList.remove('drag-over');
}

function renderGzSettingsList() {
  // v0.20.0 向后兼容别名：根据当前视图调用对应渲染
  if (gzSettingsView === 'all') renderGzSettingsAll();
  else if (gzSettingsView === 'fav') renderGzSettingsFav();
}

// ===== v0.13.0 拖拽排序 =====
function gzDragStart(e, idx) {
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', String(idx));
  e.target.classList.add('dragging');
}
function gzDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  var item = e.target.closest('.gz-set-item');
  if (item) item.classList.add('drag-over');
}
function gzDragLeave(e) {
  var item = e.target.closest('.gz-set-item');
  if (item) item.classList.remove('drag-over');
}
function gzDrop(e, toIdx) {
  e.preventDefault();
  var fromIdx = parseInt(e.dataTransfer.getData('text/plain'));
  if (isNaN(fromIdx) || fromIdx === toIdx) return;
  moveGroup(fromIdx, toIdx);
  renderGzSettingsAll();
  updateGongWeiTags();
}
function gzDragEnd(e) {
  e.target.classList.remove('dragging');
  var items = document.querySelectorAll('.gz-set-item');
  for (var i = 0; i < items.length; i++) items[i].classList.remove('drag-over');
}

// ===== v0.13.0 删除确认 =====
function confirmDeleteGroup(id, name) {
  if (!confirm('确定删除「' + name + '宫位」？\n删除后可从回收站恢复。')) return;
  deleteGroup(id);
  if (gzSettingsView === 'all') renderGzSettingsAll();
  else if (gzSettingsView === 'fav') renderGzSettingsFav();
  updateGongWeiTags();
}

// ===== v0.13.0 编辑弹窗 =====
function openGzEdit(id) {
  gzEditingId = id || null;
  var titleEl = document.getElementById('gzEditTitle');
  var nameEl = document.getElementById('gzEditName');
  var errEl = document.getElementById('gzEditNameErr');
  errEl.style.display = 'none';
  errEl.textContent = '';

  if (id) {
    var group = null;
    for (var i = 0; i < gongWeiGroups.length; i++) {
      if (gongWeiGroups[i].id === id) { group = gongWeiGroups[i]; break; }
    }
    if (!group) return;
    titleEl.textContent = '编辑「' + group.name + '宫位」';
    nameEl.value = group.name;
    for (var j = 0; j < 8; j++) {
      document.getElementById('gzEditL' + j).value = group.labels[j] || '';
    }
  } else {
    titleEl.textContent = '新增宫位组';
    nameEl.value = '';
    for (var k = 0; k < 8; k++) {
      document.getElementById('gzEditL' + k).value = '';
    }
  }
  checkGzEditValid();
  document.getElementById('gzEditOverlay').classList.add('show');
  setTimeout(function() { nameEl.focus(); }, 100);
}

function closeGzEdit() {
  document.getElementById('gzEditOverlay').classList.remove('show');
  gzEditingId = null;
}

function checkCloseGzEdit() {
  // 简单策略：直接关闭（未保存的内容丢失提示由 product 保持一致）
  closeGzEdit();
}

function checkGzEditValid() {
  var btn = document.getElementById('gzEditSaveBtn');
  var name = document.getElementById('gzEditName').value.trim();
  btn.disabled = name.length === 0;
}

// 监听输入变化以启用/禁用保存按钮
(function() {
  var inputs = [document.getElementById('gzEditName')];
  for (var i = 0; i < 8; i++) inputs.push(document.getElementById('gzEditL' + i));
  for (var j = 0; j < inputs.length; j++) {
    inputs[j].addEventListener('input', checkGzEditValid);
  }
})();

function saveGzEdit() {
  var name = document.getElementById('gzEditName').value.trim();
  var labels = [];
  for (var i = 0; i < 8; i++) {
    labels.push(document.getElementById('gzEditL' + i).value.trim());
  }

  var result;
  if (gzEditingId) {
    result = updateGroup(gzEditingId, name, labels);
  } else {
    result = addGroup(name, labels);
  }

  if (!result.ok) {
    var errEl = document.getElementById('gzEditNameErr');
    errEl.textContent = result.error;
    errEl.style.display = 'block';
    return;
  }

  closeGzEdit();
  if (gzSettingsView === 'all') renderGzSettingsAll();
  else if (gzSettingsView === 'fav') renderGzSettingsFav();
  updateGongWeiTags();
}

// ===== v0.13.0 回收站面板 =====
function openGzTrash() {
  gzSettingsView = 'trash';
  document.getElementById('gzSettingsListView').style.display = 'none';
  document.getElementById('gzSettingsTrashView').style.display = 'flex';
  renderGzTrashList();
}

function backToGzList() {
  gzSettingsView = 'all';
  document.getElementById('gzSettingsTrashView').style.display = 'none';
  document.getElementById('gzSettingsListView').style.display = '';
  // 恢复 tab 激活态
  var tabAll = document.getElementById('gzTabAll');
  var tabFav = document.getElementById('gzTabFav');
  if (tabAll) tabAll.classList.add('active');
  if (tabFav) tabFav.classList.remove('active');
  // 恢复 footer 和 actions
  var actionsAll = document.getElementById('gzSettingsActionsAll');
  var footerAll = document.getElementById('gzFooterAll');
  var footerFav = document.getElementById('gzFooterFav');
  if (actionsAll) actionsAll.style.display = '';
  if (footerAll) footerAll.style.display = '';
  if (footerFav) footerFav.style.display = 'none';
  renderGzSettingsAll();
}

function renderGzTrashList() {
  var list = document.getElementById('gzTrashList');
  if (gongWeiTrash.length === 0) {
    list.innerHTML = '<div class="gz-trash-empty">回收站为空</div>';
    return;
  }
  var html = '';
  for (var i = 0; i < gongWeiTrash.length; i++) {
    var t = gongWeiTrash[i];
    var g = t.group;
    var preview = g.labels.join('·');
    if (preview.length > 40) preview = preview.substr(0, 40) + '…';
    var dt = new Date(t.deletedAt);
    var timeStr = dt.getFullYear() + '-' + String(dt.getMonth()+1).padStart(2,'0') + '-'
      + String(dt.getDate()).padStart(2,'0') + ' ' + String(dt.getHours()).padStart(2,'0')
      + ':' + String(dt.getMinutes()).padStart(2,'0');

    html += '<div class="gz-trash-item">'
      + '<div class="gz-trash-info">'
      + '<div class="gz-trash-name">' + g.name + '宫位</div>'
      + '<div class="gz-trash-preview">' + preview + '</div>'
      + '<div class="gz-trash-time">删除于 ' + timeStr + '</div>'
      + '</div>'
      + '<div class="gz-trash-actions">'
      + '<button onclick="GONGWEI.restoreFromTrash(\'' + t.id + '\');GONGWEI.renderGzTrashList();GONGWEI.renderGzSettingsAll();GONGWEI.updateGongWeiTags();">恢复</button>'
      + '</div></div>';
  }
  list.innerHTML = html;
}

function emptyGzTrash() {
  if (!confirm('确定清空回收站？此操作不可恢复。')) return;
  clearTrash();
  renderGzTrashList();
  if (gzSettingsView === 'all') renderGzSettingsAll();
  else if (gzSettingsView === 'fav') renderGzSettingsFav();
}

// ===== v0.13.0 恢复默认 =====
function resetGongWeiDefaults() {
  if (!confirm('将恢复 14 种预置宫位组的原始名称和标签。\n您自定义的宫位组不受影响。\n确定继续？')) return;
  resetToDefaults();
  if (gzSettingsView === 'all') renderGzSettingsAll();
  else if (gzSettingsView === 'fav') renderGzSettingsFav();
  updateGongWeiTags();
}

// ===== 分气多选面板 =====
function renderTwinPillarPanel() {
  var pillarLabels = { nian:'年', yue:'月', ri:'日', shi:'时', tai:'胎', shen:'身', ming:'命' };
  var row1 = ['nian','yue','ri','shi'];
  var row2 = ['','tai','ming','shen'];
  function buildRow(keys) {
    var items = '';
    for (var i = 0; i < keys.length; i++) {
      if (keys[i] === '') {
        items += '<span></span>';
        continue;
      }
      var p = keys[i];
      var checked = twinPillars.indexOf(p) >= 0 ? ' checked' : '';
      items += '<label class="gz-cb-item"><input type="checkbox" value="' + p + '"' + checked + ' onchange="GONGWEI.onTwinPillarChange()"><span>' + pillarLabels[p] + '</span></label>';
    }
    return items;
  }
  var row1Html = buildRow(row1);
  var row2Html = buildRow(row2);
  return '<div class="gz-panel-wrapper">'
    + '<button class="btn-simple tp-trigger" onclick="GONGWEI.toggleTpPopover(event)">分气<span class="gz-count"></span> ▾</button>'
    + '<div class="gz-popover" id="tp-popover">'
    + '<div class="tp-cb-grid" style="display:grid;grid-template-columns:repeat(4, 1fr);gap:4px 16px;">' + row1Html + row2Html + '</div>'
    + '<div class="gz-popover-actions">'
    + '<button onclick="GONGWEI.selectAllTwinPillars()">全选</button>'
    + '<button onclick="GONGWEI.clearAllTwinPillars()">清空</button>'
    + '</div></div></div>';
}

function onTwinPillarChange() {
  var cbs = document.querySelectorAll('#tp-popover input[type=checkbox]');
  twinPillars.length = 0;
  for (var i = 0; i < cbs.length; i++) {
    if (cbs[i].checked) twinPillars.push(cbs[i].value);
  }
  var twinType = window._twinType;
  if (twinType === 'longfeng') {
    var d1 = window._paipanData, d2 = window._paipanData2;
    if (d1 && d2) RENDER.renderLongFengCardsHtml(d1, d2, 'output');
  } else if (twinType === 'same') {
    var d = window._paipanData;
    if (d) RENDER.renderTwinCardsHtml(d, 'output');
  }
  GONGWEI.updateGongWeiTags();
}

function toggleTpPopover(e) {
  if (e) e.stopPropagation();
  var popover = document.getElementById('tp-popover');
  if (!popover) return;
  popover.classList.toggle('open');
}

function closeTpPopover() {
  var popover = document.getElementById('tp-popover');
  if (popover) popover.classList.remove('open');
}

function selectAllTwinPillars() {
  var cbs = document.querySelectorAll('#tp-popover input[type=checkbox]');
  for (var i = 0; i < cbs.length; i++) cbs[i].checked = true;
  onTwinPillarChange();
  closeTpPopover();
}

function clearAllTwinPillars() {
  var cbs = document.querySelectorAll('#tp-popover input[type=checkbox]');
  for (var i = 0; i < cbs.length; i++) cbs[i].checked = false;
  onTwinPillarChange();
  closeTpPopover();
}
// ===== v0.25.0 宫位配置保护 — schema 版本管理 =====
function ensureSchemaVersion() {
  var cur = null;
  try { cur = localStorage.getItem('bz_gongwei_schema_version'); } catch (e) {}
  if (!cur) {
    try { localStorage.setItem('bz_gongwei_schema_version', String(GONGWEI_SCHEMA_VERSION)); } catch (e) {}
    return GONGWEI_SCHEMA_VERSION;
  }
  var v = parseInt(cur, 10) || 1;
  if (v < GONGWEI_SCHEMA_VERSION) return migrateGongweiSchema(v);
  return v;
}
// 未来 schema 升级：读旧版本号 → 按版本执行 merge（补齐新默认字段、保留用户自定义），禁止整体覆盖
function migrateGongweiSchema(fromVersion) {
  // v0.26+ 若宫位结构变更：switch(fromVersion){ case 1: /* merge 规则 */ break; }
  try { localStorage.setItem('bz_gongwei_schema_version', String(GONGWEI_SCHEMA_VERSION)); } catch (e) {}
  return GONGWEI_SCHEMA_VERSION;
}

// ===== v0.25.0 宫位配置保护 — 导出/导入 =====
function gzPad2(n) { return String(n).padStart(2, '0'); }
function buildExportPayload() {
  var d = new Date();
  return {
    schemaVersion: GONGWEI_SCHEMA_VERSION,
    exportedAt: d.toISOString(),
    exportedAtLocal: d.getFullYear() + '-' + gzPad2(d.getMonth() + 1) + '-' + gzPad2(d.getDate()) + ' ' + gzPad2(d.getHours()) + ':' + gzPad2(d.getMinutes()) + ':' + gzPad2(d.getSeconds()),
    groups: loadGroups(),
    trash: loadTrash(),
    selected: loadSelected(),
    fav: loadFav()
  };
}
function exportConfig() {
  var payload = buildExportPayload();
  var d = new Date();
  var name = 'gongwei-config_' + d.getFullYear() + gzPad2(d.getMonth() + 1) + gzPad2(d.getDate()) + '_' + gzPad2(d.getHours()) + gzPad2(d.getMinutes()) + gzPad2(d.getSeconds()) + '.json';
  var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
  return { ok: true, filename: name };
}
function validateImportPayload(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { ok: false, error: '文件不是有效的宫位配置 JSON' };
  if (typeof obj.schemaVersion !== 'number' || isNaN(obj.schemaVersion)) return { ok: false, error: '文件不是有效的宫位配置 JSON' };
  if (obj.schemaVersion > GONGWEI_SCHEMA_VERSION) return { ok: false, error: '版本不兼容（文件 v' + obj.schemaVersion + ' > 当前 v' + GONGWEI_SCHEMA_VERSION + '）' };
  if (!Array.isArray(obj.groups)) return { ok: false, error: '数据结构不完整（缺少宫位分组数据）' };
  if (obj.trash !== undefined && !Array.isArray(obj.trash)) return { ok: false, error: '数据结构不完整（回收站数据格式错误）' };
  if (obj.selected !== undefined && !Array.isArray(obj.selected)) return { ok: false, error: '数据结构不完整（勾选数据格式错误）' };
  if (obj.fav !== undefined && !Array.isArray(obj.fav)) return { ok: false, error: '数据结构不完整（常用宫位数据格式错误）' };
  return { ok: true };
}
function applyImportPayload(obj) {
  var v = validateImportPayload(obj);
  if (!v.ok) return v; // 校验失败绝不产生 backup 键
  var keys = ['groups', 'trash', 'selected', 'fav'];
  var lsKeys = { groups: 'bz_gongwei_groups', trash: 'bz_gongwei_trash', selected: 'bz_gongwei_selected', fav: 'bz_gongwei_fav' };
  var ts = Date.now();
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i], lk = lsKeys[k];
    var raw = null;
    try { raw = localStorage.getItem(lk); } catch (e) {}
    if (raw !== null) {
      try { localStorage.setItem(lk + '_backup_' + ts, raw); } catch (e) {}
    }
    try { localStorage.setItem(lk, JSON.stringify(obj[k] || [])); } catch (e) {}
  }
  try { localStorage.setItem('bz_gongwei_schema_version', String(GONGWEI_SCHEMA_VERSION)); } catch (e) {}
  // 刷新内存态与 UI
  refreshGongWeiState();
  return { ok: true };
}
// 从 localStorage 重新载入内存态并刷新宫位 UI（导入后 / 云端拉取后复用）
function refreshGongWeiState() {
  gongWeiGroups = loadGroups();
  gongWeiTrash = loadTrash();
  selectedGongWei = loadSelected();
  renderGzSettingsAll();
  rebuildGzCbGrid();
  updateGongWeiTags();
}
function importConfig() {
  var input = document.getElementById('gzFileImport');
  if (input) input.click();
}
function handleImportFile(event) {
  var file = event.target && event.target.files && event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function() {
    var text = reader.result;
    var obj = null;
    try { obj = JSON.parse(text); } catch (e) { obj = null; }
    if (!obj || typeof obj !== 'object') {
      if (!gzIsTestMode()) alert('文件不是有效的宫位配置 JSON');
      return;
    }
    var v = validateImportPayload(obj);
    if (!v.ok) {
      if (!gzIsTestMode()) alert(v.error);
      return;
    }
    var r = applyImportPayload(obj);
    if (r.ok) {
      if (!gzIsTestMode()) alert('宫位配置已导入');
    } else if (!gzIsTestMode()) {
      alert(r.error);
    }
    if (event.target) event.target.value = '';
  };
  reader.readAsText(file);
}

// ===== v0.13.0 宫位数据初始化 =====
(function initGongWeiData() {
  ensureSchemaVersion();
  gongWeiGroups = loadGroups();
  gongWeiTrash = loadTrash();
  selectedGongWei = loadSelected();
  showTaiNian = loadShowTaiNian();
  // 清理无效选中（已删除的宫位组名称）
  selectedGongWei = selectedGongWei.filter(function(name) {
    for (var i = 0; i < gongWeiGroups.length; i++) {
      if (gongWeiGroups[i].name === name) return true;
    }
    return false;
  });
  persistSelected();
  // v0.20.0 旧用户迁移：首次加载时初始化常用宫位
  if (!localStorage.getItem('bz_gongwei_fav')) {
    var fav = [];
    for (var i = 0; i < gongWeiGroups.length; i++) {
      fav.push(gongWeiGroups[i].name);
    }
    persistFav(fav);
  }
  // 清洗：确保 fav 中的名称在 groups 中都存在
  var fav = loadFav();
  var cleaned = [];
  for (var i = 0; i < fav.length; i++) {
    if (findGroupByName(fav[i])) cleaned.push(fav[i]);
  }
  if (cleaned.length !== fav.length) persistFav(cleaned);
})();


  // ===== 挂载到全局命名空间 =====
  window.GONGWEI = {
    loadGroups: loadGroups,
    loadTrash: loadTrash,
    loadSelected: loadSelected,
    persistGroups: persistGroups,
    persistTrash: persistTrash,
    persistSelected: persistSelected,
    // v0.36.0 胎年宫位显示开关
    loadShowTaiNian: loadShowTaiNian,
    getShowTaiNian: getShowTaiNian,
    toggleShowTaiNian: toggleShowTaiNian,
    syncTaiNianCheckboxes: syncTaiNianCheckboxes,
    // v0.20.0 常用宫位
    loadFav: loadFav,
    persistFav: persistFav,
    isFav: isFav,
    getFavGroups: getFavGroups,
    toggleFav: toggleFav,
    removeFromFav: removeFromFav,
    moveFavUp: moveFavUp,
    moveFavDown: moveFavDown,
    moveFav: moveFav,
    resetFavOrder: resetFavOrder,
    favDragStart: favDragStart,
    favDragOver: favDragOver,
    favDragLeave: favDragLeave,
    favDrop: favDrop,
    favDragEnd: favDragEnd,
    switchGzTab: switchGzTab,
    renderGzSettingsAll: renderGzSettingsAll,
    renderGzSettingsFav: renderGzSettingsFav,
    // ----
    nowISO: nowISO,
    generateGwId: generateGwId,
    findGroupByName: findGroupByName,
    getGroupColor: getGroupColor,
    initGongWeiGroups: initGongWeiGroups,
    // v0.25.0 宫位配置保护
    GONGWEI_SCHEMA_VERSION: GONGWEI_SCHEMA_VERSION,
    ensureSchemaVersion: ensureSchemaVersion,
    migrateGongweiSchema: migrateGongweiSchema,
    buildExportPayload: buildExportPayload,
    exportConfig: exportConfig,
    validateImportPayload: validateImportPayload,
    applyImportPayload: applyImportPayload,
    refreshGongWeiState: refreshGongWeiState,
    importConfig: importConfig,
    handleImportFile: handleImportFile,
    addGroup: addGroup,
    updateGroup: updateGroup,
    deleteGroup: deleteGroup,
    restoreFromTrash: restoreFromTrash,
    clearTrash: clearTrash,
    moveGroup: moveGroup,
    moveUp: moveUp,
    moveDown: moveDown,
    toggleSelect: toggleSelect,
    selectAll: selectAll,
    clearSelection: clearSelection,
    isSelected: isSelected,
    resetToDefaults: resetToDefaults,
    buildGongWeiTagRows: buildGongWeiTagRows,
    updateGongWeiTags: updateGongWeiTags,
    updateGzTriggerText: updateGzTriggerText,
    syncGzCheckboxes: syncGzCheckboxes,
    rebuildGzCbGrid: rebuildGzCbGrid,
    renderGongWeiPanel: renderGongWeiPanel,
    toggleGongWei: toggleGongWei,
    selectAllGongWei: selectAllGongWei,
    clearAllGongWei: clearAllGongWei,
    toggleGzPopover: toggleGzPopover,
    closeGzPopover: closeGzPopover,
    openGzSettings: openGzSettings,
    closeGzSettings: closeGzSettings,
    renderGzSettingsList: renderGzSettingsList,
    gzDragStart: gzDragStart,
    gzDragOver: gzDragOver,
    gzDragLeave: gzDragLeave,
    gzDrop: gzDrop,
    gzDragEnd: gzDragEnd,
    confirmDeleteGroup: confirmDeleteGroup,
    openGzEdit: openGzEdit,
    closeGzEdit: closeGzEdit,
    checkCloseGzEdit: checkCloseGzEdit,
    checkGzEditValid: checkGzEditValid,
    saveGzEdit: saveGzEdit,
    openGzTrash: openGzTrash,
    backToGzList: backToGzList,
    renderGzTrashList: renderGzTrashList,
    emptyGzTrash: emptyGzTrash,
    resetGongWeiDefaults: resetGongWeiDefaults,
    renderTwinPillarPanel: renderTwinPillarPanel,
    onTwinPillarChange: onTwinPillarChange,
    toggleTpPopover: toggleTpPopover,
    closeTpPopover: closeTpPopover,
    selectAllTwinPillars: selectAllTwinPillars,
    clearAllTwinPillars: clearAllTwinPillars,
    selectedGongWei: selectedGongWei,
    gongWeiGroups: gongWeiGroups,
    gongWeiTrash: gongWeiTrash,
  };
})();
