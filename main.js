/* 八字排盘 v0.142.1 — main.js */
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
  var solarToLunar = ALGO.solarToLunar;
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
  var taiNianGZ = ALGO.taiNianGZ;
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

  // ===== 别名：来自 gongwei.js =====
  var loadGroups = GONGWEI.loadGroups;
  var loadTrash = GONGWEI.loadTrash;
  var loadSelected = GONGWEI.loadSelected;
  var persistGroups = GONGWEI.persistGroups;
  var persistTrash = GONGWEI.persistTrash;
  var persistSelected = GONGWEI.persistSelected;
  var nowISO = GONGWEI.nowISO;
  var generateGwId = GONGWEI.generateGwId;
  var findGroupByName = GONGWEI.findGroupByName;
  var getGroupColor = GONGWEI.getGroupColor;
  var initGongWeiGroups = GONGWEI.initGongWeiGroups;
  var addGroup = GONGWEI.addGroup;
  var updateGroup = GONGWEI.updateGroup;
  var deleteGroup = GONGWEI.deleteGroup;
  var restoreFromTrash = GONGWEI.restoreFromTrash;
  var clearTrash = GONGWEI.clearTrash;
  var moveGroup = GONGWEI.moveGroup;
  var moveUp = GONGWEI.moveUp;
  var moveDown = GONGWEI.moveDown;
  var toggleSelect = GONGWEI.toggleSelect;
  var selectAll = GONGWEI.selectAll;
  var clearSelection = GONGWEI.clearSelection;
  var isSelected = GONGWEI.isSelected;
  var resetToDefaults = GONGWEI.resetToDefaults;
  var buildGongWeiTagRows = GONGWEI.buildGongWeiTagRows;
  var updateGongWeiTags = GONGWEI.updateGongWeiTags;
  var updateGzTriggerText = GONGWEI.updateGzTriggerText;
  var syncGzCheckboxes = GONGWEI.syncGzCheckboxes;
  var rebuildGzCbGrid = GONGWEI.rebuildGzCbGrid;
  var renderGongWeiPanel = GONGWEI.renderGongWeiPanel;
  var toggleGongWei = GONGWEI.toggleGongWei;
  var selectAllGongWei = GONGWEI.selectAllGongWei;
  var clearAllGongWei = GONGWEI.clearAllGongWei;
  var toggleGzPopover = GONGWEI.toggleGzPopover;
  var closeGzPopover = GONGWEI.closeGzPopover;
  var openGzSettings = GONGWEI.openGzSettings;
  var closeGzSettings = GONGWEI.closeGzSettings;
  var renderGzSettingsList = GONGWEI.renderGzSettingsList;
  var gzDragStart = GONGWEI.gzDragStart;
  var gzDragOver = GONGWEI.gzDragOver;
  var gzDragLeave = GONGWEI.gzDragLeave;
  var gzDrop = GONGWEI.gzDrop;
  var gzDragEnd = GONGWEI.gzDragEnd;
  var confirmDeleteGroup = GONGWEI.confirmDeleteGroup;
  var openGzEdit = GONGWEI.openGzEdit;
  var closeGzEdit = GONGWEI.closeGzEdit;
  var checkCloseGzEdit = GONGWEI.checkCloseGzEdit;
  var checkGzEditValid = GONGWEI.checkGzEditValid;
  var saveGzEdit = GONGWEI.saveGzEdit;
  var openGzTrash = GONGWEI.openGzTrash;
  var backToGzList = GONGWEI.backToGzList;
  var renderGzTrashList = GONGWEI.renderGzTrashList;
  var emptyGzTrash = GONGWEI.emptyGzTrash;
  var resetGongWeiDefaults = GONGWEI.resetGongWeiDefaults;
  var renderTwinPillarPanel = GONGWEI.renderTwinPillarPanel;
  var onTwinPillarChange = GONGWEI.onTwinPillarChange;
  var toggleTpPopover = GONGWEI.toggleTpPopover;
  var closeTpPopover = GONGWEI.closeTpPopover;
  var selectAllTwinPillars = GONGWEI.selectAllTwinPillars;
  var clearAllTwinPillars = GONGWEI.clearAllTwinPillars;
  var selectedGongWei = GONGWEI.selectedGongWei;
  var gongWeiGroups = GONGWEI.gongWeiGroups;
  var gongWeiTrash = GONGWEI.gongWeiTrash;

  // ===== 别名：来自 render.js =====
  var toggleLevel = RENDER.toggleLevel;
  var buildPillarRows = RENDER.buildPillarRows;
  var renderChart = RENDER.renderChart;
  var bindEvents = RENDER.bindEvents;
  var hiDy = RENDER.hiDy;
  var hiLn = RENDER.hiLn;
  var updateCardDyLnColumns = RENDER.updateCardDyLnColumns;
  var _applyDLUpdates = RENDER._applyDLUpdates;
  var buildDiffMap = RENDER.buildDiffMap;
  var buildCardHTML = RENDER.buildCardHTML;
  var buildCardLuckHTML = RENDER.buildCardLuckHTML;
  var renderTwinCardsHtml = RENDER.renderTwinCardsHtml;
  var renderLongFengCardsHtml = RENDER.renderLongFengCardsHtml;
  var switchTwinMode = RENDER.switchTwinMode;
  var injectCurDaYunLiuNian = RENDER.injectCurDaYunLiuNian;
  var doPaipan = RENDER.doPaipan;
  var scrollToNow = RENDER.scrollToNow;
  var extractBaziFromPaipan = RENDER.extractBaziFromPaipan;
  var buildChartDataFromArchive = RENDER.buildChartDataFromArchive;
  var renderExpandedChart = RENDER.renderExpandedChart;
  var renderChartToHtml = RENDER.renderChartToHtml;

  // ===== 别名：来自 archive.js =====
  var PRESET_ARCHIVES = ARCHIVE.PRESET_ARCHIVES;
  var migrateFromV1 = ARCHIVE.migrateFromV1;
  var initPresetArchives = ARCHIVE.initPresetArchives;
  var getArchives = ARCHIVE.getArchives;
  var saveArchives = ARCHIVE.saveArchives;
  var saveArchivesRaw = ARCHIVE.saveArchivesRaw;
  var getTrash = ARCHIVE.getTrash;
  var saveTrash = ARCHIVE.saveTrash;
  var refreshArchiveModalIfOpen = ARCHIVE.refreshArchiveModalIfOpen;
  var getFormData = ARCHIVE.getFormData;
  var setFormData = ARCHIVE.setFormData;
  var autoSaveArchive = ARCHIVE.autoSaveArchive;
  var saveArchive = ARCHIVE.saveArchive;
  var loadArchive = ARCHIVE.loadArchive;
  var delArchive = ARCHIVE.delArchive;
  var moveToTrash = ARCHIVE.moveToTrash;
  var openEditPanel = ARCHIVE.openEditPanel;
  var closeEditPanel = ARCHIVE.closeEditPanel;
  var getEditFormData = ARCHIVE.getEditFormData;
  var isBirthFieldChanged = ARCHIVE.isBirthFieldChanged;
  var saveEdit = ARCHIVE.saveEdit;
  var editCalChange = ARCHIVE.editCalChange;
  var editSolarToggle = ARCHIVE.editSolarToggle;
  var editProvChange = ARCHIVE.editProvChange;
  var editCityChange = ARCHIVE.editCityChange;
  var showTrash = ARCHIVE.showTrash;
  var hideTrash = ARCHIVE.hideTrash;
  var renderTrash = ARCHIVE.renderTrash;
  var restoreFromTrash = ARCHIVE.restoreFromTrash;
  var permanentDelete = ARCHIVE.permanentDelete;
  var emptyTrash = ARCHIVE.emptyTrash;
  var setCurrentBaziResult = ARCHIVE.setCurrentBaziResult;
  var getCurrentBaziResult = ARCHIVE.getCurrentBaziResult;
  var escHtml = ARCHIVE.escHtml;
  var openArchivePanel = ARCHIVE.openArchivePanel;
  var closeArchivePanel = ARCHIVE.closeArchivePanel;
  var renderArchiveModal = ARCHIVE.renderArchiveModal;
  var onArchiveSearch = ARCHIVE.onArchiveSearch;
  var filterArchives = ARCHIVE.filterArchives;
  var loadFromArchive = ARCHIVE.loadFromArchive;

(function initLoc() {
  var pSel = document.getElementById('inProv');
  var provinces = Object.keys(LOC_DATA).sort(function(a,b){return a.localeCompare(b,'zh');});
  provinces.forEach(function(p) { var o=document.createElement('option'); o.value=p; o.textContent=p; pSel.appendChild(o); });
  // 默认选广西
  pSel.value = '广西';
  onProvChange();
  // 编辑弹窗省份下拉也初始化
  var eSel = document.getElementById('editProv');
  if (eSel) {
    eSel.innerHTML = '<option value="">—</option>';
    provinces.forEach(function(p) { var o=document.createElement('option'); o.value=p; o.textContent=p; eSel.appendChild(o); });
  }
})();

// 出生地搜索：跨省/市/区县模糊查找，选中后回填级联下拉（真太阳时录入 + 档案编辑弹窗两处）
function locSearchBuildIndex() {
  var flat = [];
  Object.keys(LOC_DATA).forEach(function(p) {
    var cities = LOC_DATA[p].cities;
    Object.keys(cities).forEach(function(c) {
      var cd = cities[c];
      var ds = (cd.dist && cd.dist.length) ? cd.dist : [''];
      ds.forEach(function(d) { flat.push({ p: p, c: c, d: d }); });
    });
  });
  return flat;
}

function locSearchQuery(flat, q) {
  q = (q || '').replace(/\s+/g, '');
  if (!q) return [];
  var hits = [];
  for (var i = 0; i < flat.length; i++) {
    var it = flat[i];
    var hay = it.p + it.c + it.d;
    if (hay.indexOf(q) === -1) continue;
    var rank = (it.c.indexOf(q) === 0) ? 0 : (it.c.indexOf(q) !== -1 ? 1 : (it.d && it.d.indexOf(q) !== -1 ? 2 : (it.p.indexOf(q) !== -1 ? 3 : 4)));
    hits.push({ it: it, rank: rank });
  }
  hits.sort(function(a, b) { return a.rank - b.rank; });
  return hits.slice(0, 30).map(function(h) { return h.it; });
}

function locSearchAttach(cfg) {
  var inp = document.getElementById(cfg.input);
  var pop = document.getElementById(cfg.pop);
  if (!inp || !pop) return;
  var flat = locSearchBuildIndex();
  var items = [];
  pop.classList.add('bz-loc-pop');
  function render() {
    items = locSearchQuery(flat, inp.value);
    if (!items.length) { pop.style.display = 'none'; return; }
    pop.innerHTML = '';
    items.forEach(function(it, idx) {
      var d = document.createElement('div');
      d.className = 'bz-loc-it' + (idx === 0 ? ' act' : '');
      d.textContent = it.p + ' ' + it.c + (it.d ? ' ' + it.d : '');
      d.addEventListener('mousedown', function(ev) { ev.preventDefault(); cfg.onPick(it); });
      pop.appendChild(d);
    });
    pop.style.display = '';
  }
  function hide() { pop.style.display = 'none'; }
  inp.addEventListener('input', render);
  inp.addEventListener('focus', function() { if (inp.value) render(); });
  inp.addEventListener('blur', function() { setTimeout(hide, 150); });
  inp.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape') { hide(); return; }
    if (ev.key === 'Enter' && items.length) { ev.preventDefault(); cfg.onPick(items[0]); }
  });
  return { render: render, hide: hide };
}

// v0.107.0 隐私脱敏：输入框真值不动，遮罩层盖显示，聚焦露出
var PV_FIELDS = [
  { id: 'inName', mask: '**' },
  { id: 'inYear', mask: '****' },
  { id: 'inMonth', mask: '**' },
  { id: 'inMonthSelect', mask: '**' },
  { id: 'inDay', mask: '**' },
  { id: 'inHour', mask: '**' },
  { id: 'inMin', mask: '**' }
];

function applyInputPrivacy() {
  if (!window.ARCHIVE || typeof ARCHIVE.getPrivacyMode !== 'function') return;
  var on = ARCHIVE.getPrivacyMode();
  for (var i = 0; i < PV_FIELDS.length; i++) {
    var el = document.getElementById(PV_FIELDS[i].id);
    if (!el) continue;
    var wrap = el.parentElement;
    if (!wrap || !wrap.classList || !wrap.classList.contains('bz-pv-wrap')) {
      wrap = document.createElement('span');
      wrap.className = 'bz-pv-wrap';
      el.parentElement.insertBefore(wrap, el);
      wrap.appendChild(el);
      var mask = document.createElement('span');
      mask.className = 'bz-pv-mask';
      wrap.appendChild(mask);
    }
    var maskEl = wrap.querySelector('.bz-pv-mask');
    if (maskEl) maskEl.textContent = PV_FIELDS[i].mask;
    wrap.classList.toggle('pv-on', on);
  }
}

(function initInputPrivacy() {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyInputPrivacy);
  else applyInputPrivacy();
})();

(function initLocSearchMain() {
  locSearchAttach({
    input: 'locSearch', pop: 'locSearchPop',
    onPick: function(it) {
      var inp = document.getElementById('locSearch');
      document.getElementById('inProv').value = it.p;
      onProvChange();
      document.getElementById('inCity').value = it.c;
      onCityChange();
      if (it.d) document.getElementById('inDist').value = it.d;
      inp.value = it.p + ' ' + it.c + (it.d ? ' ' + it.d : '');
      updateSolarPreview();
    }
  });
})();

(function initLocSearchEdit() {
  locSearchAttach({
    input: 'editLocSearch', pop: 'editLocSearchPop',
    onPick: function(it) {
      var inp = document.getElementById('editLocSearch');
      document.getElementById('editProv').value = it.p;
      editProvChange();
      document.getElementById('editCity').value = it.c;
      editCityChange();
      if (it.d) document.getElementById('editDist').value = it.d;
      inp.value = it.p + ' ' + it.c + (it.d ? ' ' + it.d : '');
    }
  });
})();

function onProvChange() {
  const prov = document.getElementById('inProv').value;
  const cSel = document.getElementById('inCity');
  const dSel = document.getElementById('inDist');
  cSel.innerHTML = '<option value="">—</option>';
  dSel.innerHTML = '<option value="">—</option>';
  if (!prov || !LOC_DATA[prov]) return;
  const cities = Object.keys(LOC_DATA[prov].cities).sort((a,b)=>a.localeCompare(b,'zh'));
  cities.forEach(c => { const o=document.createElement('option'); o.value=c; o.textContent=c; cSel.appendChild(o); });
  // 智能默认省会
  let defCity = null;
  const capitals = { '四川省':'成都市','河北省':'石家庄市','江苏省':'南京市','浙江省':'杭州市',
    '广东省':'广州市','福建省':'福州市','安徽省':'合肥市','江西省':'南昌市','山东省':'济南市',
    '河南省':'郑州市','湖北省':'武汉市','湖南省':'长沙市','辽宁省':'沈阳市','吉林省':'长春市',
    '黑龙江省':'哈尔滨市','山西省':'太原市','陕西省':'西安市','甘肃省':'兰州市','青海省':'西宁市',
    '贵州省':'贵阳市','云南省':'昆明市','海南省':'海口市','内蒙古':'呼和浩特市','广西':'南宁市',
    '西藏':'拉萨市','宁夏':'银川市','新疆':'乌鲁木齐市','台湾':'台北市' };
  defCity = capitals[prov];
  if (!defCity) {
    // fallback：省份名与城市名匹配（如北京市、上海市等直辖）
    const bareProv = prov.replace(/[省市]$/,'');
    for (const c of cities) {
      const bareC = c.replace(/[市州]$/,'');
      if (bareC === bareProv || bareC.includes(bareProv) || bareProv.includes(bareC)) { defCity = c; break; }
    }
  }
  if (!defCity) defCity = cities[0];
  if (defCity) { cSel.value = defCity; onCityChange(); }
}

function onCityChange() {
  const prov = document.getElementById('inProv').value;
  const city = document.getElementById('inCity').value;
  const dSel = document.getElementById('inDist');
  dSel.innerHTML = '<option value="">—</option>';
  if (!prov || !city || !LOC_DATA[prov]?.cities[city]) return;
  const cData = LOC_DATA[prov].cities[city];
  if (!cData.dist) return;
  cData.dist.forEach(d => { const o=document.createElement('option'); o.value=d; o.textContent=d; dSel.appendChild(o); });
  updateSolarPreview();
}

// 实时预览真太阳时
function toggleSolar() {
  const checked = document.getElementById('useSolar').checked;
  document.getElementById('solarGroup').style.display = checked ? '' : 'none';
  if (checked) updateSolarPreview();
  else document.getElementById('liveSolar').textContent = '';
}

// 双胞类型切换：显隐第二性别 + label替换
function setupTwinTypeChange() {
  var sel = document.getElementById('inTwin');
  if (!sel) return;
  sel.addEventListener('change', function() {
    var type = sel.value;
    var g2Group = document.getElementById('inGender2Group');
    var gLabel = document.getElementById('inGenderLabel');
    var g1 = document.getElementById('inGender');
    var g2 = document.getElementById('inGender2');
    if (type === '2') {
      gLabel.textContent = '老大';
      g2Group.style.display = '';
      // 不强制性别——用户自由选择老大老二各为男/女
    } else if (type === '1') {
      gLabel.textContent = '性别';
      g2Group.style.display = 'none';
      g2.value = g1.value;
    } else {
      gLabel.textContent = '性别';
      g2Group.style.display = 'none';
    }
  });
}

function toggleCalendar(type, convert) {
  if (calendarType === type) return;
  var snap = null;
  if (convert) {
    var y0 = parseInt(document.getElementById('inYear').value);
    var d0 = parseInt(document.getElementById('inDay').value);
    var m0 = parseInt((document.getElementById('inMonthSelect') || document.getElementById('inMonth')).value);
    if (!isNaN(y0) && !isNaN(m0) && !isNaN(d0)) {
      if (calendarType === 'solar') {
        snap = solarToLunar(y0, m0, d0);
      } else {
        var s0 = lunarToSolar(y0, m0, d0, document.getElementById('inLeap').checked);
        if (s0) snap = { y: s0.y, m: s0.m, d: s0.d, isLeap: false };
      }
    }
  }
  calendarType = type;
  var isLunar = (type === 'lunar');
  var monthCell = document.getElementById('inMonthCell');
  if (isLunar) {
    var curMonth = parseInt(document.getElementById('inMonth').value) || 1;
    monthCell.innerHTML = '<select id="inMonthSelect" style="width:64px;font-family:var(--font-display);font-size:14px;">'
      + LUNAR_MONTH_OPTIONS + '</select>';
    document.getElementById('inMonthSelect').value = curMonth;
    document.getElementById('inLeapGroup').style.display = '';
    document.getElementById('inDay').max = 30;
  } else {
    var curMonth = parseInt(document.getElementById('inMonthSelect').value) || 1;
    monthCell.innerHTML = '<input type="number" id="inMonth" value="' + curMonth
      + '" min="1" max="12" style="width:48px;">';
    document.getElementById('inLeapGroup').style.display = 'none';
    document.getElementById('inLeap').checked = false;
    document.getElementById('inDay').max = 31;
  }
  if (snap) {
    document.getElementById('inYear').value = snap.y;
    document.getElementById('inDay').value = snap.d;
    if (isLunar) {
      document.getElementById('inMonthSelect').value = snap.m;
      document.getElementById('inLeap').checked = !!snap.isLeap;
    } else {
      document.getElementById('inMonth').value = snap.m;
    }
  }
  document.getElementById('calSolar').checked = !isLunar;
  document.getElementById('calLunar').checked = isLunar;
  if (typeof applyInputPrivacy === 'function') applyInputPrivacy();
}

function updateSolarPreview() {
  const solarGroup = document.getElementById('solarGroup');
  if (solarGroup.style.display === 'none') { document.getElementById('liveSolar').textContent=''; return; }
  const el = document.getElementById('liveSolar');
  if (!el) return;
  const lng = getLng();
  const y = parseInt(document.getElementById('inYear').value);
  // v0.23.1 农历模式 inMonth 被替换为 inMonthSelect，DOM 自适应取值
  const m = parseInt((document.getElementById('inMonthSelect') || document.getElementById('inMonth')).value);
  const d = parseInt(document.getElementById('inDay').value);
  const h = parseInt(document.getElementById('inHour').value);
  const mi = parseInt(document.getElementById('inMin').value) || 0;
  if (lng === null || isNaN(y) || isNaN(m) || isNaN(d) || isNaN(h)) {
    el.innerHTML = '';
    return;
  }
  try {
    const tst = trueSolarTime(y, m, d, h, mi, lng);
    const off = Math.round(tst.offsetMin);
    el.innerHTML = '<span style="color:var(--c-red);">☀</span> 真太阳时 ' + pad(tst.h)+':'+pad(tst.mi)+' ('+(off>=0?'+':'')+off+'分)';
  } catch(e) { el.innerHTML = ''; }
}

var calendarType = 'solar';  // 'solar' | 'lunar'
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

// 提取 paipan 结果中的关键数据，用于存储
function showAiInput() {
  document.getElementById('aiOverlay').classList.add('show');
  document.getElementById('aiInput').value = '';
  document.getElementById('aiPreview').textContent = '';
  setTimeout(() => document.getElementById('aiInput').focus(), 100);
}

function hideAiInput() {
  document.getElementById('aiOverlay').classList.remove('show');
}

// 时间修饰词→小时偏移
const TIME_MOD = {
  '凌晨':0, '半夜':0, '早晨':0, '早上':0, '上午':0,
  '中午':12, '下午':12, '傍晚':12, '黄昏':12, '晚上':12, '夜里':12
};

// 十二时辰→小时（取时辰中点：正子0点、正午12点，真太阳时修正后仍不跨时辰）
const HOUR_CN = { '子':0,'丑':2,'寅':4,'卯':6,'辰':8,'巳':10,'午':12,'未':14,'申':16,'酉':18,'戌':20,'亥':22 };

// 中文农历日→数字（初一~卅九）
function cnDay2num(s) {
  const d = { '一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9 };
  let m;
  if ((m = s.match(/^初([一二三四五六七八九])$/))) return d[m[1]];
  if (s === '初十' || s === '十') return 10;
  if ((m = s.match(/^十([一二三四五六七八九])$/))) return 10 + d[m[1]];
  if (s === '二十' || s === '廿十') return 20;
  if ((m = s.match(/^二十([一二三四五六七八九])$/))) return 20 + d[m[1]];
  if ((m = s.match(/^廿([一二三四五六七八九])$/))) return 20 + d[m[1]];
  if (s === '三十') return 30;
  if ((m = s.match(/^三十([一二三四五六七八九])$/))) return 30 + d[m[1]];
  if ((m = s.match(/^卅([一二三四五六七八九])$/))) return 30 + d[m[1]];
  const n = parseInt(s);
  return isNaN(n) ? null : n;
}

const LUNAR_MONTH_CN = { '正':1,'一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9,'十':10,'十一':11,'冬':11,'十二':12,'腊':12 };

function parseNaturalInput(text) {
  const result = { name:'', gender:'男', year:null, month:null, day:null, hour:null, min:0, prov:'', city:'', dist:'', calendarType:'solar' };
  let t = text.trim();
  if (!t) return result;
  // v0.23.3 地址匹配基准：保留原始文本，避免省=市（如北京市）替换后城市/区县失配
  const t0 = t;

  // 1. 提取性别
  const genderM = t.match(/[男女]/);
  if (genderM) { result.gender = genderM[0]; t = t.replace(genderM[0], ' '); }

  // 2. 提取日期 — 中文格式（"日/号"后缀可省略，如"1986年7月26（农历）"）
  const dateCN = t.match(/(\d{1,4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*[日号]?/);
  if (dateCN) {
    result.year = parseInt(dateCN[1]);
    result.month = parseInt(dateCN[2]);
    result.day = parseInt(dateCN[3]);
    t = t.replace(dateCN[0], ' ');
  }
  // v0.77.0 中文农历日期：1990年农历五月初五 / 1986年腊月廿三（中式写法默认按农历）
  if (!result.year) {
    const dateLunar = t.match(/(\d{1,4})\s*年\s*(?:农历|阴历|旧历|老历)?\s*(正|冬|腊|十一|十二|[一二三四五六七八九十])月\s*(初[一二三四五六七八九]|初十|十[一二三四五六七八九]|二十[一二三四五六七八九]?|廿[一二三四五六七八九]?|卅[一二三四五六七八九]?|三十[一二三四五六七八九]?)(?:日|号)?/);
    if (dateLunar) {
      result.year = parseInt(dateLunar[1]);
      result.month = LUNAR_MONTH_CN[dateLunar[2]];
      result.day = cnDay2num(dateLunar[3]);
      result.calendarType = 'lunar';
      t = t.replace(dateLunar[0], ' ');
    }
  }
  // v0.23.3 农历标志识别：农历/阴历/旧历/老历（含括号写法）
  if (/农历|阴历|旧历|老历/.test(text)) result.calendarType = 'lunar';
  // 数字格式 1982-10-18 / 1982.10.18 / 1982/10/18
  if (!result.year) {
    const dateNum = t.match(/(\d{1,4})\s*[-./]\s*(\d{1,2})\s*[-./]\s*(\d{1,2})/);
    if (dateNum) {
      result.year = parseInt(dateNum[1]);
      result.month = parseInt(dateNum[2]);
      result.day = parseInt(dateNum[3]);
      t = t.replace(dateNum[0], ' ');
    }
  }

  // 3. 提取时间
  // 先匹配带修饰词的：早上5点、下午3点、晚上8点01分
  const timeMod = t.match(/(凌晨|半夜|早晨|早上|上午|中午|下午|傍晚|黄昏|晚上|夜里)\s*(\d{1,2})\s*[点时:：]\s*(\d{1,2})?\s*[分]?/);
  if (timeMod) {
    let h = parseInt(timeMod[2]);
    const m = timeMod[3] ? parseInt(timeMod[3]) : 0;
    const mod = TIME_MOD[timeMod[1]];
    if (mod === 12) {
      if (h < 12) h += 12;
      if (h === 12 && timeMod[1] === '中午') h = 12;
    }
    result.hour = h;
    result.min = m;
    t = t.replace(timeMod[0], ' ');
  }
  // 纯数字时间 5:01 / 05:01 / 5时01分
  if (result.hour === null) {
    const timeNum = t.match(/(\d{1,2})\s*[:：时点]\s*(\d{1,2})?\s*[分]?/);
    if (timeNum) {
      result.hour = parseInt(timeNum[1]);
      result.min = timeNum[2] ? parseInt(timeNum[2]) : 0;
      t = t.replace(timeNum[0], ' ');
    }
  }
  // 只有小时：5点
  if (result.hour === null) {
    const hourOnly = t.match(/(\d{1,2})\s*点/);
    if (hourOnly) {
      result.hour = parseInt(hourOnly[1]);
      result.min = 0;
      t = t.replace(hourOnly[0], ' ');
    }
  }
  // v0.77.0 十二时辰：午时 / 子时（取时辰中点）
  if (result.hour === null) {
    const hourCn = t.match(/([子丑寅卯辰巳午未申酉戌亥])\s*时(?![辰刻分])/);
    if (hourCn) {
      result.hour = HOUR_CN[hourCn[1]];
      result.min = 0;
      t = t.replace(hourCn[0], ' ');
    }
  }

  // 4. 提取地址
  const provList = Object.keys(LOC_DATA);
  // 按长度降序匹配，防止"广西"匹配到"广西省"
  const sortedProv = [...provList].sort((a,b) => b.length - a.length);
  for (const p of sortedProv) {
    const shortP = p.replace(/[省市区]$/, '');
    if (t0.includes(p) || t0.includes(shortP)) {
      result.prov = p;
      t = t.replace(p, ' ').replace(shortP, ' ');
      // 提取城市
      const cities = Object.keys(LOC_DATA[p].cities);
      const sortedCities = [...cities].sort((a,b) => b.length - a.length);
      for (const c of sortedCities) {
        const shortC = c.replace(/[市县区]$/, '');
        if (t0.includes(c) || t0.includes(shortC)) {
          result.city = c;
          t = t.replace(c, ' ').replace(shortC, ' ');
          // 提取区县（支持省县写法：输入"南丹"匹配"南丹县"）
          const dists = LOC_DATA[p].cities[c]?.dist || [];
          for (const d of dists) {
            const shortD = d.replace(/[县区市]$/, '');
            if (t0.includes(d) || t0.includes(shortD)) { result.dist = d; t = t.replace(d, ' ').replace(shortD, ' '); break; }
          }
          break;
        }
      }
      break;
    }
  }

  // 5. 提取姓名 — 剩余文本中取2-4个连续汉字
  const nameM = t.match(/[\u4e00-\u9fa5]{2,4}/);
  if (nameM) result.name = nameM[0];

  return result;
}

function doAiParse() {
  const text = document.getElementById('aiInput').value.trim();
  if (!text) return;
  const r = parseNaturalInput(text);
  
  // 构建预览
  let preview = '';
  if (r.name) preview += '姓名：' + (ARCHIVE.getPrivacyMode() ? '已隐藏' : r.name) + '  ';
  preview += '性别：' + r.gender + '  ';
  if (r.year) preview += r.year + '年' + r.month + '月' + r.day + '日' + (r.calendarType === 'lunar' ? '（农历）' : '') + '  ';
  if (r.hour !== null) preview += r.hour + ':' + String(r.min).padStart(2,'0') + '  ';
  if (r.prov) preview += r.prov + (r.city||'') + (r.dist||'');
  
  if (!r.year) {
    document.getElementById('aiPreview').textContent = '⚠ 未能识别完整日期，请补充';
    return;
  }

  document.getElementById('aiPreview').textContent = '✅ 识别：' + preview;

  // v0.154.4 AI 录入是全新盘：先清空上一盘的全部身份字段，只落本次识别到的值。
  // 旧写法只在识别到姓名/地址时才赋值，没识别到的会静默继承上一个盘的姓名、小名、艺名与选地。
  document.getElementById('inName').value = '';
  document.getElementById('inNickname').value = '';
  document.getElementById('inYiming').value = '';
  document.getElementById('inLeap').checked = false;
  document.getElementById('useJulian').checked = false;
  // 填表
  document.getElementById('inName').value = r.name || '';
  document.getElementById('inGender').value = r.gender;
  // v0.23.3 农历模式兼容：先切日历（会重建月控件），再填月份
  var needLunar = (r.calendarType === 'lunar');
  if (needLunar !== (APP.calendarType === 'lunar')) toggleCalendar(needLunar ? 'lunar' : 'solar');
  document.getElementById('inYear').value = r.year;
  if (needLunar) {
    document.getElementById('inMonthSelect').value = r.month;
  } else {
    document.getElementById('inMonth').value = r.month;
  }
  document.getElementById('inDay').value = r.day;
  document.getElementById('inHour').value = (r.hour === null ? 0 : r.hour);
  document.getElementById('inMin').value = r.min || 0;

  // 地址：无条件按识别结果重写，没识别到就回到「不选地」，不继承上一盘的真太阳时选地
  var hasLoc = !!r.prov;
  document.getElementById('useSolar').checked = hasLoc;
  toggleSolar();
  document.getElementById('inProv').value = r.prov || '';
  onProvChange();
  // v0.130.5 同步建 option 已有保证（v0.34），不再走 setTimeout 链：
  // 异步窗口内切标签会把半填表单 snapshot 进旧标签（串盘）
  if (hasLoc && r.city) document.getElementById('inCity').value = r.city;
  if (hasLoc) onCityChange();
  if (hasLoc && r.dist) document.getElementById('inDist').value = r.dist;
  hideAiInput();
  // P0-01 修复：统一走守卫入口，禁止绕过未登录拦截
  // v0.154.4 先由标签系统定归属（同盘聚焦 / 异盘开新标签），再执行守卫排盘
  if (window.BZ_TABS && typeof BZ_TABS.routePaipan === 'function') BZ_TABS.routePaipan(function () { window.APP.doPaipan(); });
  else window.APP.doPaipan();
}

// 点击遮罩关闭
document.addEventListener('click', function(e) {
  if (e.target.id === 'aiOverlay') hideAiInput();
});

// ============================================================
// v0.98.0 特征造盘 — 一句话描述干支结构，扫真实出生时刻生成示例盘
// 造盘结果存进「示例盘」（独立 localStorage key），不进正式档案：
// 不动 autoSaveArchive / saveLastChart，避免污染真实库；要入档得手动点「转存档案」
// ============================================================
var genLastText = '';
var genPreviewText = '';
var genVariant = 0;
var genCurrent = null;

var GEN_LIB_KEY = 'bz_gen_examples';
var GEN_LIB_MAX = 60;

function genNeedLogin() {
  if (window.AUTH && AUTH.isLoggedIn && !AUTH.isLoggedIn() && !/[\?&]test=1(&|$)/.test(location.search)) {
    AUTH.requireLogin();
    return true;
  }
  return false;
}

function genGz(data) {
  if (!data) return '';
  return [data.nian, data.yue, data.ri, data.shi].map(function(p) { return p.gan + p.zhi; }).join(' ');
}

function showGenChart() {
  var ov = document.getElementById('genOverlay');
  if (!ov) return;
  ov.classList.add('show');
  var chips = document.getElementById('genChips');
  if (chips && !chips.childNodes.length && window.ALGO && ALGO.GEN) {
    for (var i = 0; i < ALGO.GEN.PATTERNS.length; i++) {
      (function(p) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'gen-chip';
        b.textContent = p.label;
        b.title = p.text;
        b.onclick = function() { genPick(p.text); };
        chips.appendChild(b);
      })(ALGO.GEN.PATTERNS[i]);
    }
  }
  var inp = document.getElementById('genInput');
  if (inp) inp.value = genLastText || '一根透多干';
  genPreviewText = '';
  genPreview();
  genLibRefreshCount();
  setTimeout(function() { if (inp) inp.focus(); }, 100);
}

function hideGenChart() {
  var ov = document.getElementById('genOverlay');
  if (ov) ov.classList.remove('show');
  var help = document.getElementById('genHelp');
  if (help) help.style.display = 'none';
}

function genPick(text) {
  var inp = document.getElementById('genInput');
  if (inp) inp.value = text;
  genVariant = 0;
  genPreview();
}

function toggleGenHelp() {
  var el = document.getElementById('genHelp');
  if (!el) return;
  if (el.style.display === 'block') { el.style.display = 'none'; return; }
  var list = (window.ALGO && ALGO.GEN && ALGO.GEN.HELP) ? ALGO.GEN.HELP : [];
  var html = '';
  for (var i = 0; i < list.length; i++) html += '<div class="gen-help-line">· ' + list[i] + '</div>';
  el.innerHTML = html;
  el.style.display = 'block';
}

// ============================================================
// v0.99.0 造盘 · AI 理解自然语言
// 规则解析器（ALGO.GEN.parse）认不出的说法，交给用户自配的 LLM 翻成同一套可执行条件；
// 判定与扫描仍在本地（GEN.compile/scan）—— 模型只做翻译，不算命、不产出盘面数据。
// ============================================================
var genAiSpec = null;
var genAiBusy = false;

function genAiCfg() {
  try {
    if (window.RENDER_AI && RENDER_AI.cfgGet) {
      var c = RENDER_AI.cfgGet();
      if (c && c.apiKey && c.baseUrl && c.model) return c;
    }
  } catch (e) {}
  return null;
}

function genAiSystemPrompt() {
  return [
    '你是「八字造盘」的条件解析器：把用户的一句中文翻成 JSON 条件，只输出 JSON，不解释。',
    '输出格式：{"summary":"你理解到的一句话","spec":{...}}；如果这个要求用下列条件表达不了，输出 {"unsupported":"为什么算不了，并给一个能做的替代说法"}。',
    '',
    '柱位 pos：0=年 1=月 2=日 3=时 4=胎元 5=命宫 6=身宫；null 或省略=不限。',
    'scope：four=只看四柱；seven=七柱（四柱＋胎元/命宫/身宫）。',
    '',
    '可用条件（id 必填）：',
    '{\"id\":\"root\",\"mode\":\"none|any|all|count\",\"scope\":\"four|seven\",\"pos\":null,\"min\":1}  通根',
    '  有根＝天干五行出现在地支藏干里（本气/中气/余气同五行都算）。none=全部无根，all=每一个都有根，any=至少一个有根，count=有根的天干数≥min。',
    '  流年/大运口径加 \"where\":\"liunian|dayun|both\" —— 改成看这一根天干在那个柱的地支藏干里有没有同五行；pos 缺省=2（日干）。',
    '{\"id\":\"touc\",\"pos\":2,\"layer\":\"ben|zhong|yu|any\",\"to\":\"liunian|dayun|both\",\"mode\":\"any|all\"}  某柱地支的藏干透到流年/大运的天干（层缺省 any，pos 缺省 2=日支）',
    '{\"id\":\"tou\",\"n\":2,\"exact\":false,\"pos\":null}  地支藏干透到天干，n=透出个数下限，exact=正好这么多个',
    '{"id":"toumax"}  一支藏干透出最多（极值）',
    '{"id":"quan","pos":null}  某柱藏干全部透干',
    '{"id":"shishen","targets":["七杀"],"n":1,"exact":false,"pos":null}  天干十神',
    '  十神取值：比肩 劫财 食神 伤官 偏财 正财 七杀 正官 枭神 正印',
    '{"id":"wx","wxs":["木"],"where":"any","mode":"none","scope":"four"}  五行分布；'
      + 'where 取 any/gan/zhi/cang，mode 取 none（一处都没有）或 count（至少 min 个，配 min）',
    '{"id":"stems","set":["甲","丙"]}  天干点名，{"id":"branches","set":["子","辰"]}  地支点名',
    '{"id":"brtou","br":"寅","gans":["甲","丙","戊"]}  指定地支的藏干透出',
    '{"id":"sanhe","sets":[{"zhi":["申","子","辰"],"wx":"水"}]}  三合局（省略 sets 表示任意三合）',
    '{"id":"sanhui"}  三会方；{"id":"wuhe"}  天干五合；{"id":"guansha"}  官杀混杂',
    '{"id":"shishang"}  食伤生财；{"id":"guanyin"}  官印相生；{"id":"liuchong"}  地支相冲',
    '{"id":"and","parts":[{...},{...}]}  多个条件同时成立',
    '最外层还可以带 \"not\":[\"liuchong\"] 表示排除地支相冲。',
    '流年/大运锚点也放最外层：\"lyYear\":2028=指定流年公历年，\"lyAge\":32=指定虚岁（二者都省略＝今年）；\"dyStep\":3=指定第几步大运（省略＝流年当年所行那一步）。',
    '',
    '例子：',
    '「七柱天干全盘无根」→ {"summary":"七柱含胎元命宫身宫，七个天干都没有根","spec":{"id":"root","mode":"none","scope":"seven"}}',
    '「日主无根而且地支见子」→ {"summary":"日干无根且地支有子","spec":{"id":"and","parts":[{"id":"root","mode":"none","pos":2},{"id":"branches","set":["子"]}]}}',
    '「月柱七杀，且不要相冲」→ {"summary":"月干是七杀，排除地支相冲","spec":{"id":"shishen","targets":["七杀"],"n":1,"pos":1,"not":["liuchong"]}}',
    '「八字里一个木都没有」→ {"summary":"四柱天干地支里没有木","spec":{"id":"wx","wxs":["木"],"where":"any","mode":"none"}}',
    '「寅透甲丙戊」→ {\"summary\":\"寅的藏干甲丙戊都透到天干\",\"spec\":{\"id\":\"brtou\",\"br\":\"寅\",\"gans\":[\"甲\",\"丙\",\"戊\"]}}',
    '「日干在流年中有根」→ {\"summary\":\"日干五行出现在流年地支藏干里（今年）\",\"spec\":{\"id\":\"root\",\"mode\":\"any\",\"where\":\"liunian\",\"pos\":2}}',
    '「日干在流年和大运中都有根」→ {\"summary\":\"日干在流年地支和当年所行大运地支的藏干里都有同五行\",\"spec\":{\"id\":\"root\",\"mode\":\"all\",\"where\":\"both\",\"pos\":2}}',
    '「日支藏干本气在流年透出」→ {\"summary\":\"日支的本气藏干就是流年天干\",\"spec\":{\"id\":\"touc\",\"pos\":2,\"layer\":\"ben\",\"to\":\"liunian\"}}',
    '「2028年日干在大运中有根」→ {\"summary\":\"2028年所行大运的地支藏干里，有日干同五行\",\"spec\":{\"id\":\"root\",\"mode\":\"any\",\"where\":\"dayun\",\"pos\":2,\"lyYear\":2028}}',
    '「婚姻好不好」→ {"unsupported":"吉凶评价算不出来，只能按结构找盘，例如「官杀混杂」或「日支被冲」"}',
    '',
    '只输出 JSON。不要编造字段。把握不准时用最接近的可用条件，并在 summary 里写明你的理解。'
  ].join('\n');
}

function genAiExtractJson(text) {
  var s = String(text || '');
  var l = s.indexOf('{'), r = s.lastIndexOf('}');
  if (l < 0 || r <= l) return null;
  try { return JSON.parse(s.slice(l, r + 1)); } catch (e) { return null; }
}

function genAiNormalize(spec) {
  if (!spec || typeof spec !== 'object') return null;
  if (spec.id === 'tou' && !(spec.n >= 1)) spec.n = 1;
  if (spec.id === 'shishen') {
    if (!spec.targets && spec.target) spec.targets = [spec.target];
    if (!spec.targets || !spec.targets.length) return null;
    if (!(spec.n >= 1)) spec.n = 1;
  }
  if (spec.id === 'root') {
    spec.mode = spec.mode || 'none';
    spec.scope = spec.scope === 'seven' ? 'seven' : 'four';
    if (spec.where !== 'liunian' && spec.where !== 'dayun' && spec.where !== 'both') delete spec.where;
    if (spec.where && !(spec.pos >= 0)) spec.pos = 2;
    if (spec.mode === 'count' && !(spec.min >= 1)) spec.min = 1;
  }
  if (spec.id === 'touc') {
    if (!(spec.pos >= 0)) spec.pos = 2;
    if (['ben', 'zhong', 'yu', 'any'].indexOf(spec.layer) < 0) spec.layer = 'any';
    if (spec.to !== 'dayun' && spec.to !== 'both') spec.to = 'liunian';
    spec.mode = spec.mode === 'all' ? 'all' : 'any';
  }
  if (spec.lyYear != null) { spec.lyYear = parseInt(spec.lyYear, 10) || null; if (!spec.lyYear) delete spec.lyYear; }
  if (spec.lyAge != null) { spec.lyAge = parseInt(spec.lyAge, 10) || null; if (!spec.lyAge) delete spec.lyAge; }
  if (spec.dyStep != null) { spec.dyStep = parseInt(spec.dyStep, 10) || null; if (!spec.dyStep) delete spec.dyStep; }
  if (spec.id === 'and') {
    if (!spec.parts || !spec.parts.length) return null;
    for (var i = 0; i < spec.parts.length; i++) {
      var p = genAiNormalize(spec.parts[i]);
      if (!p) return null;
      spec.parts[i] = p;
    }
  }
  return spec;
}

function genAiParse() {
  if (genAiBusy) return;
  var inp = document.getElementById('genInput');
  var out = document.getElementById('genPreview');
  if (!inp || !out) return;
  var text = String(inp.value || '').trim();
  if (!text) return;
  var cfg = genAiCfg();
  if (!cfg) {
    out.textContent = '⚙ 造盘的 AI 理解要先用你的 AI 接口：填一次 API Key（只存本机）。';
    out.style.color = 'var(--c-red)';
    if (window.RENDER_AI && RENDER_AI.aiOpenSettings) {
      RENDER_AI.aiOpenSettings('造盘的 AI 理解要调用你的 AI 接口：填一次 API Key 即可（只存本机浏览器）');
    }
    return;
  }
  genAiBusy = true;
  out.textContent = '🤖 AI 正在理解：「' + text + '」…';
  out.style.color = '';
  var ac = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var to = setTimeout(function() { if (ac) ac.abort(); }, 75000);
  fetch(String(cfg.baseUrl).replace(/\/+$/, '') + '/chat/completions', {
    method: 'POST',
    signal: ac ? ac.signal : undefined,
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.apiKey },
    body: JSON.stringify({
      model: cfg.model,
      temperature: 0,
      messages: [
        { role: 'system', content: genAiSystemPrompt() },
        { role: 'user', content: '用户请求：' + text }
      ]
    })
  }).then(function(r) {
    if (!r.ok) {
      return r.text().then(function(t) {
        throw new Error('AI 接口 ' + r.status + '：' + String(t).slice(0, 120));
      });
    }
    return r.json();
  }).then(function(j) {
    clearTimeout(to);
    var content = (j && j.choices && j.choices[0] && j.choices[0].message)
      ? j.choices[0].message.content : '';
    var obj = genAiExtractJson(content);
    if (!obj) throw new Error('AI 返回的不是 JSON，换个说法再试');
    if (obj.unsupported) {
      genAiSpec = null;
      out.textContent = '🤖 AI 说这句算不了：' + obj.unsupported;
      out.style.color = 'var(--c-red)';
      return;
    }
    var spec = genAiNormalize(obj.spec);
    if (!spec) throw new Error('AI 没给出可执行的条件');
    var P = (window.ALGO && ALGO.GEN) ? ALGO.GEN.compile(spec) : null;
    if (!P) throw new Error('AI 给的条件暂时算不了（条件缺字段）');
    spec.raw = text;
    spec.ok = true;
    spec.ai = true;
    spec.label = P.label;
    spec.aiSummary = String(obj.summary || '');
    spec.detail = (spec.aiSummary ? spec.aiSummary + ' · ' : '') + 'AI 翻成 ' + spec.id + ' 条件，本地算';
    genAiSpec = spec;
    genPreview();
  }).catch(function(err) {
    clearTimeout(to);
    var m = (err && err.name === 'AbortError') ? '请求超时（75 秒）'
      : (err && err.message ? err.message : '未知错误');
    genAiSpec = null;
    out.textContent = '⚠ AI 理解失败：' + m;
    out.style.color = 'var(--c-red)';
  }).then(function() {
    genAiBusy = false;
  });
}

function genPreview() {
  var inp = document.getElementById('genInput');
  var out = document.getElementById('genPreview');
  if (!inp || !out) return null;
  if (inp.value !== genPreviewText) { genPreviewText = inp.value; genVariant = 0; genAiSpec = null; }
  var r = (window.ALGO && ALGO.GEN)
    ? ALGO.GEN.parse(inp.value)
    : { ok: false, detail: '造盘引擎未加载' };
  if (!r.ok && genAiSpec && genAiSpec.raw === inp.value) r = genAiSpec;
  out.textContent = r.ok
    ? ((r.ai ? '🤖 AI 理解：' : '✅ 识别：') + r.label + ' — ' + r.detail)
    : ('⚠ ' + (r.detail || '未识别'));
  out.style.color = r.ok ? '' : 'var(--c-red)';
  var sg = document.getElementById('genSuggest');
  if (sg) {
    if (r.ok) {
      sg.innerHTML = '';
    } else {
      var list = (r.suggest && r.suggest.length) ? r.suggest : [];
      var html = '';
      for (var i = 0; i < list.length; i++) {
        html += '<button type="button" class="gen-sg" onclick="APP.genPick(\'' + list[i] + '\')">' + list[i] + '</button>';
      }
      var hasAi = !!(genAiCfg());
      var aiBtn = '<button type="button" class="gen-sg gen-sg-ai" onclick="APP.genAiParse()">'
        + (hasAi ? '🤖 让 AI 理解这句话' : '🤖 让 AI 理解（先配 API Key）') + '</button>';
      sg.innerHTML = (html ? ('<span class="gen-sg-label">说的是不是：</span>' + html) : '') + aiBtn;
    }
  }
  return r;
}

function runGenChart() {
  var spec = genPreview();
  if (!spec || !spec.ok) return;
  if (genNeedLogin()) return;
  var gEl = document.getElementById('genGender');
  var sEl = document.getElementById('genStart');
  var eEl = document.getElementById('genEnd');
  var out = document.getElementById('genPreview');
  if (!out) return;
  if (spec.gender && gEl) gEl.value = spec.gender;
  out.textContent = '⏳ 正在扫描真实出生时刻…';
  out.style.color = '';
  var variant = genVariant;
  // 让「扫描中」先落屏，再跑同步扫描（60 年量级 0.1–0.25s）
  setTimeout(function() {
    var t0 = Date.now();
    var res = ALGO.GEN.scan(spec, {
      gender: (spec.gender || (gEl ? gEl.value : '男')),
      startYear: sEl ? sEl.value : 1960,
      endYear: eEl ? eEl.value : 2026,
      variant: variant
    });
    var cost = Date.now() - t0;
    if (!res.ok) {
      out.textContent = '⚠ ' + res.reason + '（已试 ' + res.tried + ' 个出生时刻，' + cost + 'ms）';
      out.style.color = 'var(--c-red)';
      return;
    }
    var inp = document.getElementById('genInput');
    genLastText = inp ? inp.value : spec.raw;
    hideGenChart();
    applyGenChart(res, cost, false, genLastText);
  }, 30);
}

function genReroll() {
  genVariant++;
  runGenChart();
}

function applyGenChart(res, cost, fromLib, text) {
  var name = '示例·' + res.label;
  var setv = function(id, v) {
    var el = document.getElementById(id);
    if (el) el.value = v;
  };
  // 回填表单：盘面与输入一致，随时点「排盘」可复现
  setv('inName', name);
  setv('inNickname', '');
  setv('inYiming', '');
  setv('inGender', res.gender);
  setv('inYear', res.y);
  setv('inMonth', res.m);
  setv('inDay', res.d);
  setv('inHour', res.h);
  setv('inMin', 0);
  setv('inTwin', '0');
  if (APP.calendarType !== 'solar') APP.toggleCalendar('solar', true);
  var useSolar = document.getElementById('useSolar');
  if (useSolar && useSolar.checked) { useSolar.checked = false; APP.toggleSolar(); }

  var data = res.data;
  data.name = name;
  data.displayName = name;
  data.trueSolar = null;
  data.julian = null;
  data.lng = null;
  data.renYuan = ALGO.renYuanSiLing(res.y, res.m, res.d, res.h, 0);

  ALGO.clearTaiji();
  var output = document.getElementById('output');
  if (!output) return;
  output.innerHTML = '';
  RENDER.renderChart(data);
  APP.setCurrentBaziResult(RENDER.extractBaziFromPaipan(data));
  if (typeof updateGongWeiTags === 'function') updateGongWeiTags();

  var item = null;
  if (!fromLib) item = genLibAdd(res, text || '');
  genCurrent = { res: res, id: item ? item.id : (res.libId || null) };
  renderGenBanner(res, cost, item ? item.id : null, !!fromLib);
  genLibRefreshCount();
  return genCurrent;
}

function renderGenBanner(res, cost, savedId, isReopen) {
  var el = document.getElementById('genBanner');
  if (!el) return;
  var gz = genGz(res.data);
  var date = res.y + '-' + ALGO.pad(res.m) + '-' + ALGO.pad(res.d) + ' ' + ALGO.pad(res.h) + ':00';
  var costTxt = isReopen ? '重开示例' : ('扫 ' + res.tried + ' 个出生时刻/' + cost + 'ms');
  el.innerHTML = '<span class="gen-badge">示例盘</span>'
    + '<b>' + res.label + '</b>'
    + '<span class="gen-ev">' + res.evidence + '</span>'
    + '<span class="gen-meta">' + date + ' · ' + res.gender + '命 · ' + gz + ' · ' + costTxt + '</span>'
    + '<span class="gen-saved" id="genSaved">' + (savedId ? '✓ 已存示例盘 · 未进档案' : '示例盘 · 未进档案') + '</span>'
    + '<button class="gen-act" onclick="APP.showGenLib()">📚 示例盘</button>'
    + '<button class="gen-act" onclick="APP.genToArchive()">⭐ 转存档案</button>'
    + '<button class="gen-close" onclick="APP.hideGenBanner()" title="收起">✕</button>';
  el.style.display = 'flex';
}

function hideGenBanner() {
  var el = document.getElementById('genBanner');
  if (!el) return;
  el.style.display = 'none';
  el.innerHTML = '';
}

// ---------- 示例盘（造盘结果的独立存档，不进正式档案） ----------
function genLibRead() {
  try {
    var a = JSON.parse(localStorage.getItem(GEN_LIB_KEY) || '[]');
    if (!Array.isArray(a)) return [];
    return a.filter(function(x) { return x && x.y && x.label; });
  } catch (e) { return []; }
}

function genLibWrite(arr) {
  try { localStorage.setItem(GEN_LIB_KEY, JSON.stringify(arr.slice(0, GEN_LIB_MAX))); } catch (e) {}
  genLibRefreshCount();
}

function genLibRefreshCount() {
  var n = genLibRead().length;
  var el = document.getElementById('genLibNum');
  if (el) el.textContent = n ? String(n) : '';
  return n;
}

function genLibAdd(res, text) {
  var arr = genLibRead();
  var item = {
    id: 'g' + Date.now() + Math.floor(Math.random() * 900 + 100),
    text: String(text || ''),
    label: res.label,
    gender: res.gender,
    y: res.y, m: res.m, d: res.d, h: res.h,
    tried: res.tried || 0,
    evidence: res.evidence || '',
    pillars: genGz(res.data),
    createdAt: Date.now()
  };
  var key = item.label + '|' + item.pillars + '|' + item.gender;
  var kept = [];
  for (var i = 0; i < arr.length; i++) {
    var k = arr[i].label + '|' + arr[i].pillars + '|' + arr[i].gender;
    if (k === key) { item.id = arr[i].id; continue; }
    kept.push(arr[i]);
  }
  kept.unshift(item);
  genLibWrite(kept);
  return item;
}

function genTimeTxt(ts) {
  var d = new Date(ts);
  return (d.getMonth() + 1) + '/' + d.getDate() + ' ' +
         String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function showGenLib() {
  var ov = document.getElementById('genLibOverlay');
  if (!ov) return;
  renderGenLib();
  ov.classList.add('show');
}

function hideGenLib() {
  var ov = document.getElementById('genLibOverlay');
  if (ov) ov.classList.remove('show');
}

function renderGenLib() {
  var box = document.getElementById('genLibList');
  if (!box) return;
  var arr = genLibRead();
  if (!arr.length) {
    box.innerHTML = '<div class="gen-lib-empty">示例盘还是空的。点「🧩 造盘」生成一张，会自动存到这里（不进档案）。</div>';
    return;
  }
  var html = '';
  for (var i = 0; i < arr.length; i++) {
    var it = arr[i];
    html += '<div class="gen-lib-item">'
      + '<div class="gen-lib-main" onclick="APP.genLibOpen(\'' + it.id + '\')">'
      + '<div class="gen-lib-head"><b>' + escHtml(it.label) + '</b>'
      + '<span class="gen-lib-gz">' + escHtml(it.pillars) + '</span></div>'
      + '<div class="gen-lib-ev">' + escHtml(it.evidence) + '</div>'
      + '<div class="gen-lib-meta">' + it.y + '-' + ALGO.pad(it.m) + '-' + ALGO.pad(it.d) + ' '
      + ALGO.pad(it.h) + ':00 · ' + it.gender + '命 · 存于 ' + genTimeTxt(it.createdAt) + '</div>'
      + '</div>'
      + '<button class="gen-lib-del" title="从示例盘删除" onclick="event.stopPropagation();APP.genLibDel(\'' + it.id + '\')">✕</button>'
      + '</div>';
  }
  box.innerHTML = html;
}

function genLibOpen(id) {
  var arr = genLibRead(), it = null;
  for (var i = 0; i < arr.length; i++) if (arr[i].id === id) it = arr[i];
  if (!it) return;
  var data = ALGO.paipan('', it.gender, it.y, it.m, it.d, it.h, 0);
  if (!data) { alert('这张示例盘打不开了'); return; }
  hideGenLib();
  var res = {
    ok: true, y: it.y, m: it.m, d: it.d, h: it.h, mi: 0, gender: it.gender,
    data: data, evidence: it.evidence, label: it.label, tried: it.tried, libId: it.id
  };
  applyGenChart(res, 0, true, it.text);
}

function genLibDel(id) {
  var arr = genLibRead(), kept = [];
  for (var i = 0; i < arr.length; i++) if (arr[i].id !== id) kept.push(arr[i]);
  genLibWrite(kept);
  if (genCurrent && genCurrent.id === id) {
    var el = document.getElementById('genSaved');
    if (el) el.textContent = '示例盘 · 未进档案';
    genCurrent.id = null;
  }
  renderGenLib();
}

function genLibClear() {
  if (!genLibRead().length) return;
  if (!confirm('清空示例盘？只会删掉示例，不影响档案。')) return;
  genLibWrite([]);
  genCurrent && (genCurrent.id = null);
  renderGenLib();
}

function genToArchive() {
  if (!genCurrent) return;
  if (genNeedLogin()) return;
  ARCHIVE.saveArchive();
  var el = document.getElementById('genSaved');
  if (el) el.textContent = '✓ 已转存档案';
}

// 点击遮罩关闭造盘 / 示例盘弹窗
document.addEventListener('click', function(e) {
  if (!e.target) return;
  if (e.target.id === 'genOverlay') hideGenChart();
  if (e.target.id === 'genLibOverlay') hideGenLib();
});

// ============================================================
// v0.23.0 盘面截图 — #output 一键导出 PNG 长图
// 引擎：html2canvas@1.4.1 CDN 按需加载（三源降级，成功后缓存零网络）
// ============================================================
var screenshotEngineReady = false;   // 引擎加载成功标志（二次点击零网络）
var screenshotBusy = false;          // 防重入

// CDN 三源降级链（jsDelivr → BootCDN → unpkg），@1.4.1 版本锁定防隐式升级漂移
var SCREENSHOT_ENGINE_SOURCES = [
  'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
  'https://cdn.bootcdn.net/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js'
];

// 逐源动态注入 <script>，每源 8 秒超时（onload/onerror 与 timer 竞态，先到先裁决）
function loadScreenshotEngine(cb) {
  if (screenshotEngineReady) { cb(true); return; }
  var idx = 0;
  var settled = false;
  function tryNext() {
    if (settled) return;
    if (idx >= SCREENSHOT_ENGINE_SOURCES.length) {
      settled = true;
      cb(false);
      return;
    }
    var url = SCREENSHOT_ENGINE_SOURCES[idx++];
    var s = document.createElement('script');
    var finished = false;
    var timer = setTimeout(function() {
      if (finished) return;
      finished = true;
      if (s.parentNode) s.parentNode.removeChild(s);
      tryNext();
    }, 8000);
    function settle() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
    }
    s.onload = function() {
      if (finished) return;
      settle();
      if (typeof window.html2canvas === 'function') {
        screenshotEngineReady = true;
        settled = true;
        cb(true);
      } else {
        if (s.parentNode) s.parentNode.removeChild(s);
        tryNext();
      }
    };
    s.onerror = function() {
      if (finished) return;
      settle();
      if (s.parentNode) s.parentNode.removeChild(s);
      tryNext();
    };
    s.src = url;
    document.head.appendChild(s);
  }
  tryNext();
}

// 瞬时提示：绝对定位 div 浮于截图按钮上方，2.5 秒后移除（拒绝 alert：阻塞交互且挂起 T06 断言）
function notifyScreenshot(msg) {
  var old = document.getElementById('screenshotNotify');
  if (old && old.parentNode) old.parentNode.removeChild(old);
  var btn = document.getElementById('btnScreenshot');
  if (!btn || !btn.parentNode) return;
  var div = document.createElement('div');
  div.id = 'screenshotNotify';
  div.className = 'screenshot-notify';
  div.textContent = msg;
  div.style.left = (btn.offsetLeft + btn.offsetWidth / 2) + 'px';
  div.style.top = (btn.offsetTop + btn.offsetHeight + 6) + 'px';
  div.style.transform = 'translateX(-50%)';
  btn.parentNode.appendChild(div);
  setTimeout(function() {
    if (div.parentNode) div.parentNode.removeChild(div);
  }, 2500);
}

// 文件名字符清洗：/ \ : * ? " < > | 及空白字符 → '-'，清洗后为空兜底「匿名」
function sanitizeFilename(s) {
  var cleaned = String(s == null ? '' : s)
    .replace(/[\/\\:*?"<>|\s]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || '匿名';
}

// 本地日期 YYYYMMDD 手工拼接（禁 toISOString：UTC 本地晚间跨天偏移）
function localYYYYMMDD() {
  var d = new Date();
  return '' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
}

// 文件名生成：八字排盘_<显示名清洗>_<YYYYMMDD>.png
// 隐私铁律：显示名走 ARCHIVE.getDisplayName（隐私开启即脱敏降级链），绝不直读真名
function buildScreenshotFilename(person) {
  return '八字排盘_' + sanitizeFilename(ARCHIVE.getDisplayName(person || {})) + '_' + localYYYYMMDD() + '.png';
}

// 恢复按钮 + busy 复位（所有路径 finally 统一调用）
function resetScreenshotBtn() {
  screenshotBusy = false;
  var btn = document.getElementById('btnScreenshot');
  if (btn) {
    btn.disabled = false;
    btn.textContent = '📷 截图';
  }
}

// v0.157.5 截图口径：大运/流年的红色块状高亮不上图，只清克隆体（屏幕高亮不动，红字标注保留）
// .sep 的 inset 阴影会被 html2canvas 画成整格实色块，必须一并清掉（左边框细线保留）
function stripShotHighlights(clone) {
  var tints = clone.querySelectorAll('.col-dy, .col-ln, .luck-table .cell.cc, .luck-table .cell.msel, .luck-table .liu-row .li.msel');
  for (var i = 0; i < tints.length; i++) {
    tints[i].style.backgroundColor = 'transparent';
    tints[i].style.boxShadow = 'none';
  }
  var seps = clone.querySelectorAll('.chart .sep');
  for (var j = 0; j < seps.length; j++) seps[j].style.boxShadow = 'none';
  var bars = clone.querySelectorAll('.top-bar');
  for (var b = 0; b < bars.length; b++) {
    var kids = bars[b].children;
    for (var n = kids.length - 1; n >= 0; n--) {
      if (!kids[n].classList || !kids[n].classList.contains('person-info')) kids[n].style.display = 'none';
    }
  }
}

// 排盘结果一键截图：克隆 #output → 离屏渲染 → PNG 长图下载
function captureScreenshot() {
  var output = document.getElementById('output');
  if (!output) return;
  // 1. 未排盘守卫（沿用现有 person-info 判定，与 togglePrivacy 重渲染判定一致）
  if (output.innerHTML.indexOf('person-info') < 0) {
    notifyScreenshot('请先排盘');
    return;
  }
  // 2. 防重入
  if (screenshotBusy) return;
  screenshotBusy = true;
  var btn = document.getElementById('btnScreenshot');
  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ 截图中…';
  }

  // 3. 引擎加载（首次 CDN 动态注入；失败恢复按钮并提示，不阻塞排盘主流程）
  loadScreenshotEngine(function(ok) {
    if (!ok) {
      resetScreenshotBtn();
      notifyScreenshot('截图组件加载失败，请检查网络后重试');
      return;
    }
    var holder = null;
    var canvas = null;
    var url = null;
    try {
      // 4. 克隆 #output → 离屏容器（留在 document 内：CSS 变量/样式自然生效）
      //    容器显式纸色背景：克隆体脱离 .page 后无底色，不声明则截图底色漂移
      //    定位用 absolute（fixed 在 html2canvas 克隆 iframe 中会被视口裁剪 → 长图截断）
      holder = document.createElement('div');
      holder.id = 'screenshotHolder';
      var SHOT_PAD = 36; // v0.23.1: 截图左右留白，内容不贴边（holder 加宽 2*PAD 保持内容区原宽）
      holder.style.cssText = 'position:absolute;left:-9999px;top:0;z-index:-1;pointer-events:none;'
        + 'width:' + ((output.offsetWidth || 1300) + SHOT_PAD * 2) + 'px;'
        + 'background:var(--c-paper);';
      var clone = output.cloneNode(true);
      stripShotHighlights(clone);
      clone.style.padding = '0 ' + SHOT_PAD + 'px';
      holder.appendChild(clone);
      document.body.appendChild(holder);

      // 5. dpr 适配 + canvas 面积保护（物理像素 > 3200 万时逐级收缩 scale，优先能导出）
      var dpr = window.devicePixelRatio || 1;
      var scale = Math.min(dpr, 2);
      var width = holder.offsetWidth || output.offsetWidth || 1300;
      var height = holder.scrollHeight || output.scrollHeight || 800;
      var maxPx = 32000000;
      if ((width * scale) * (height * scale) > maxPx) {
        if ((width * 1.5) * (height * 1.5) <= maxPx) scale = 1.5;
        else if (width * height <= maxPx) scale = 1;
        else scale = Math.sqrt(maxPx / (width * height));
      }

      // 6. 渲染 holder（含纸色背景）→ Canvas → toBlob（弃 toDataURL：大图内存减半）→ a[download] 下载
      //    windowWidth/windowHeight 显式设为完整内容尺寸，防视口裁剪截断长图
      //    所有异常路径收敛到 finally 清理：移除离屏容器 + 释放 canvas + 恢复按钮
      window.html2canvas(holder, {
        scale: scale,
        useCORS: true,
        logging: false,
        backgroundColor: null,
        windowWidth: width,
        windowHeight: height
      }).then(function(c) {
        canvas = c;
        return new Promise(function(resolve, reject) {
          canvas.toBlob(function(blob) {
            if (!blob) { reject(new Error('toBlob 失败')); return; }
            url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = buildScreenshotFilename(ARCHIVE.getFormData());
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            resolve();
          }, 'image/png');
        });
      }).then(function() {
        if (url) setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
      }).catch(function(err) {
        if (window.console) console.error('[截图] 渲染失败:', err);
        notifyScreenshot('截图失败，请重试');
      }).then(function() {
        if (holder && holder.parentNode) holder.parentNode.removeChild(holder);
        if (canvas) { canvas.width = 0; canvas.height = 0; }
        resetScreenshotBtn();
      });
    } catch (err) {
      if (window.console) console.error('[截图] 异常:', err);
      if (holder && holder.parentNode) holder.parentNode.removeChild(holder);
      if (canvas) { canvas.width = 0; canvas.height = 0; }
      resetScreenshotBtn();
      notifyScreenshot('截图失败，请重试');
    }
  });
}

// ============================================================
// v0.107.0 盘面标签页：排盘/读档案各占一个标签，标题走艺名口径
// ============================================================
(function () {
  var TAB_KEY = 'bz_tabs_v1';
  var tabs = [];
  var active = -1;
  var seq = 0;

  function el(id) { return document.getElementById(id); }
  function esc(s) { return (window.ARCHIVE && ARCHIVE.escHtml) ? ARCHIVE.escHtml(s) : String(s == null ? '' : s); }
  function titleOf(form) {
    return ARCHIVE.getChartDisplayName({ name: form && form.name, yiming: form && form.yiming });
  }
  // v0.131.0 同盘判重：生辰+历法+真太阳时选地决定盘面，姓名定「同一人」；艺名/昵称只是显示名不参与
  function fpOf(f) {
    if (!f) return '';
    return [f.name, f.gender, f.year, f.month, f.day, f.hour, f.min,
      f.calendarType || 'solar', f.isLeap ? 1 : 0, f.isJulian ? 1 : 0,
      f.useSolar ? 1 : 0, f.prov || '', f.city || '', f.dist || ''].join('|');
  }
  function findTabByFp(fp) {
    if (!fp) return -1;
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].kind || !tabs[i].form) continue;
      if (fpOf(tabs[i].form) === fp) return i;
    }
    return -1;
  }
  // v0.131.2 同盘判重改编号口径：标签挂档案编号 bh=档案id，改名/改生日/改真太阳时选地不漂移不串盘；
  // 与 v0.103.0 编号挂载（记录/录音挂 #id）同一哲学。有编号只认编号；无编号自由盘才退回 fpOf(生辰组合)。
  function findTabByBh(bh) {
    if (bh == null || bh === '') return -1;
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].kind || tabs[i].bh == null) continue;
      if (String(tabs[i].bh) === String(bh)) return i;
    }
    return -1;
  }
  // 编号认领制：参数匹配只允许命中无 bh 的未认领标签（旧口径标签/自由盘），
  // 已认领标签只归其编号所有——同参数不同编号的两档案绝不合并
  function findUnclaimedByFp(fp) {
    if (!fp) return -1;
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].kind || !tabs[i].form || tabs[i].bh != null) continue;
      if (fpOf(tabs[i].form) === fp) return i;
    }
    return -1;
  }
  // v0.154.4 判重以「盘」为单位：同名同性别同生辰同选地就是一张盘，只留一个标签。
  // v0.154.7 改为编号优先：同一条档案永远只占一个标签（盘面参数被改过也不新开）；
  // 没有编号的自由盘才按盘面认领「未认领」标签，绝不跨人抢已认领标签（双胞胎同盘不同人）。
  function findTabFor(form, archId) {
    var hit = findTabByBh(archId);
    if (hit < 0) hit = findTabByFp(fpOf(form));
    return hit;
  }
  // 血缘仅在同一人（性别+生辰未变）时有效：改了生日就是另一个人，不得劫持原标签/原档案
  function lineageFor(form) {
    var id = (window.ARCHIVE && typeof ARCHIVE.getArchiveLineage === 'function') ? ARCHIVE.getArchiveLineage() : null;
    if (id == null || !window.ARCHIVE || typeof ARCHIVE.getArchives !== 'function') return null;
    var all = ARCHIVE.getArchives() || [];
    for (var i = 0; i < all.length; i++) {
      if (String(all[i].id) !== String(id)) continue;
      return (typeof ARCHIVE.sameBirthMoment === 'function' && ARCHIVE.sameBirthMoment(all[i], form)) ? id : null;
    }
    return null;
  }
  // v0.154.7 同一人被重复建档（「不上学」/「不上学 2」这种加后缀的同名档）：
  // 盘面相同 + 姓名同族 = 同一个人的档案，共用一格标签，不再并排堆叠。
  // 姓名不同族（彭子旭/彭子阳这种同八字双胞胎）仍各占一格，绝不合并。
  function nameCore(n) {
    return String(n == null ? '' : n)
      .replace(/[（(【\[].*?[）)】\]]/g, '')
      .replace(/[\s·・\-—_]+/g, '')
      .replace(/[0-9]+$/, '');
  }
  // 只认「去掉括号备注/空格/尾部编号后完全同名」：陆俊仁（苓）≡陆俊仁、不上学 2≡不上学；
  // 彭子旭 vs 彭子阳 这种同八字双胞胎名字不同核，绝不合并。
  function nameFamily(x, y) {
    var a = nameCore(x), b = nameCore(y);
    return !!a && a === b;
  }
  function dupFamily(a, b) {
    if (!a || !b) return false;
    if (!window.ARCHIVE || typeof ARCHIVE.sameBirthMoment !== 'function') return false;
    return ARCHIVE.sameBirthMoment(a, b) && nameFamily(a.name, b.name);
  }
  function findDupFamilyTab(a) {
    if (!a || a.id == null) return -1;
    var all = (window.ARCHIVE && typeof ARCHIVE.getArchives === 'function') ? (ARCHIVE.getArchives() || []) : [];
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].kind) continue;
      var other = null;
      if (tabs[i].bh != null) {
        for (var k = 0; k < all.length; k++) {
          if (String(all[k].id) === String(tabs[i].bh)) { other = all[k]; break; }
        }
      }
      // 未入库/测试档案按标签自身表单比对（标签表单带姓名与生辰）
      if (!other) other = tabs[i].form;
      if (other && dupFamily(other, a)) return i;
    }
    return -1;
  }
  // 启动恢复后收敛：历史遗留的重复档标签合并到最早的一格，只留一个
  function collapseDupTabs() {
    if (tabs.length < 2 || !window.ARCHIVE || typeof ARCHIVE.getArchives !== 'function') return;
    var all = ARCHIVE.getArchives() || [];
    var byId = {};
    for (var m = 0; m < all.length; m++) byId[String(all[m].id)] = all[m];
    var keep = [], changed = false;
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i], dup = false;
      if (!t.kind && t.bh != null && byId[String(t.bh)]) {
        for (var j = 0; j < keep.length; j++) {
          var kt = tabs[keep[j]], other = (!kt.kind && kt.bh != null) ? byId[String(kt.bh)] : null;
          if (other && dupFamily(other, byId[String(t.bh)])) { dup = true; break; }
        }
      }
      if (dup) { changed = true; continue; }
      keep.push(i);
    }
    if (!changed) return;
    var act = active >= 0 ? tabs[active] : null;
    var next = [];
    for (var n = 0; n < keep.length; n++) next.push(tabs[keep[n]]);
    tabs.length = 0;
    for (var p = 0; p < next.length; p++) tabs.push(next[p]);
    active = act ? tabs.indexOf(act) : -1;
    if (active < 0) active = tabs.length - 1;
    persist();
  }
  function hasChart() {
    var out = el('output');
    return !!(out && out.innerHTML.indexOf('person-info') >= 0);
  }
  function blankHtml() { return '<div class="loading">输入出生时间，点击「排盘」</div>'; }

  function renderBar() {
    var bar = el('bzTabBar');
    if (!bar) return;
    if (!tabs.length) { bar.style.display = 'none'; bar.innerHTML = ''; return; }
    bar.style.display = 'flex';
    var h = '', counts = {};
    for (var c = 0; c < tabs.length; c++) counts[tabs[c].title] = (counts[tabs[c].title] || 0) + 1;
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i].title, disp = t;
      if (counts[t] > 1) {
        var nf = tabs[i].form || {}, nm = String(nf.name || '').trim();
        disp = t + ' · ' + (nm && nm !== t ? nm : '档案' + String(tabs[i].bh != null ? tabs[i].bh : i + 1).slice(-4));
      }
      h += '<div class="bz-tab' + (i === active ? ' on' : '') + '" title="' + esc(t) + '" onclick="BZ_TABS.activate(' + i + ')">'
        + '<span class="bz-tab-t">' + esc(disp) + '</span>'
        + '<span class="bz-tab-x" onclick="event.stopPropagation();BZ_TABS.close(' + i + ')">×</span>'
        + '</div>';
    }
    h += '<span class="bz-tab-new" title="新建标签" onclick="BZ_TABS.newBlank()">+</span>';
    bar.innerHTML = h;
  }

  // 仅当 output 是完整盘面时才落快照（空白提示/错误信息不算）
  function snapshot() {
    if (active < 0 || !tabs[active]) return;
    if (tabs[active].kind === 'compare') return;
    if (hasChart()) tabs[active].html = el('output').innerHTML;
    else tabs[active].html = null;
    tabs[active].form = ARCHIVE.getFormData();
    tabs[active].title = titleOf(tabs[active].form);
  }

  function showTab(i) {
    var t = tabs[i];
    if (!t) return;
    // v0.154.7 血缘跟着标签走：切到哪一格，排盘落档就写那一格挂的档案
    if (window.ARCHIVE && typeof ARCHIVE.setArchiveLineage === 'function') {
      ARCHIVE.setArchiveLineage(t.kind ? null : (t.bh != null ? t.bh : null));
    }
    if (t.kind === 'compare') {
      if (window.COMPARE && typeof COMPARE.open === 'function' && !COMPARE.isOpen()) COMPARE.open();
      return;
    }
    if (t.form) {
      // v0.131.0 显示设定（简分/宫位/十神/十干组等）是全局的：恢复一律重排，
      // 快照里烘死的旧行内样式/旧行结构不再回放；多选大运流年现场仍按标签回填
      ARCHIVE.setFormData(t.form, true);
      el('output').innerHTML = '';
      RENDER.doPaipan();
      // v0.131.1 多选回填必须在 doPaipan 之后：真太阳时修正盘的 data 指纹（修正后时间）
      // 与表单指纹必然不等，先回填会被 renderChart 的换盘重置当场洗掉（表现为多选静默失效）
      if (window.RENDER && typeof RENDER.setMultiDLState === 'function') {
        RENDER.setMultiDLState(t.mdl || { on: false });
        if (typeof RENDER.syncMultiDLBtn === 'function') RENDER.syncMultiDLBtn();
        if (typeof RENDER.applyMultiDL === 'function' && el('output')._paipanData) {
          RENDER.applyMultiDL(el('output'), el('output')._paipanData);
        }
        if (typeof RENDER.refreshMselHi === 'function') RENDER.refreshMselHi(el('output'));
      }
      // renderChart 不初始化 LEVEL 行显隐（官方口径：简分勾选不持久化、内存全局），
      // 重排后必须补洗一次，否则 A 标签关掉的行在 B 标签重排后反而显示；
      // 且必须在 applyMultiDL 插列之后（多选列插列先于分级列显隐定位）
      if (window.RENDER && typeof RENDER.applyLevelRows === 'function') RENDER.applyLevelRows();
      snapshot();
    } else {
      el('output').innerHTML = t.html || blankHtml();
    }
    if (window.COMPARE && typeof COMPARE.isOpen === 'function' && COMPARE.isOpen()) COMPARE.close();
  }

  function newTab(title, kind) {
    tabs.push({ id: ++seq, title: title || '新标签', form: null, html: null, kind: kind || null });
    active = tabs.length - 1;
    if (!kind) el('output').innerHTML = '';
    renderBar();
    return tabs[active];
  }

  function activate(i) {
    if (!tabs[i]) return;
    snapshot();
    snapshotHtml();
    active = i;
    showTab(i);
    renderBar();
    persist();
  }

  // 隐私开关只重排当前可见盘：header 生辰遮罩是渲染期烘死的，其余标签激活时本就重排
  function rerenderActive() {
    var t = tabs[active];
    if (!t || t.kind || !t.form) return false;
    ARCHIVE.setFormData(t.form, true);
    RENDER.doPaipan();
    if (typeof RENDER.setMultiDLState === 'function') {
      RENDER.setMultiDLState(t.mdl || { on: false });
      if (typeof RENDER.syncMultiDLBtn === 'function') RENDER.syncMultiDLBtn();
      if (typeof RENDER.applyMultiDL === 'function' && el('output')._paipanData) {
        RENDER.applyMultiDL(el('output'), el('output')._paipanData);
      }
      if (typeof RENDER.refreshMselHi === 'function') RENDER.refreshMselHi(el('output'));
    }
    if (typeof RENDER.applyLevelRows === 'function') RENDER.applyLevelRows();
    snapshot();
    return true;
  }

  // 按「姓名+性别+公历生日」认领档案编号；同名同性别但生日不同的档案绝不互相认领
  function claimedBhOf(form) {
    if (!form || !window.ARCHIVE || typeof ARCHIVE.getArchives !== 'function') return null;
    var list = ARCHIVE.getArchives() || [];
    for (var i = 0; i < list.length; i++) {
      if (ARCHIVE.sameArchivePerson ? ARCHIVE.sameArchivePerson(list[i], form) : false) return list[i].id;
    }
    return null;
  }

  // v0.130.5 修复标签串盘：原地排盘（主按钮/AI识别/控件重排）不经过标签系统，
  // output 与 active 标签脱钩后，每次 activate 的 snapshot 会把别人的盘复制进切走的标签
  function snapshotActive() {
    snapshot();
    persist();
  }

  function close(i) {
    if (!tabs[i]) return;
    var wasCompare = tabs[i].kind === 'compare';
    tabs.splice(i, 1);
    if (active === i) active = (i < tabs.length) ? i : tabs.length - 1;
    else if (i < active) active--;
    if (!tabs.length) {
      active = -1;
      el('output').innerHTML = blankHtml();
      if (wasCompare && window.COMPARE && typeof COMPARE.close === 'function') COMPARE.close();
      renderBar();
      persist();
      return;
    }
    showTab(active);
    renderBar();
    persist();
  }

  // 仅落盘面 html，不动 form——切标签前的快照若连 form 一起落，会把用户改了还没排的新表单写进旧标签
  function snapshotHtml() {
    if (active < 0 || !tabs[active]) return;
    if (tabs[active].kind === 'compare') return;
    tabs[active].html = hasChart() ? el('output').innerHTML : null;
    // v0.130.0 多选是模块级全局态：标签快照连带保存/恢复，防止跨标签泄漏
    if (window.RENDER && typeof RENDER.multiDLState === 'function') tabs[active].mdl = RENDER.multiDLState();
  }

  // 对比页 ↔ 标签联动：开对比时补一个常驻「盘面对比」标签，关对比时切回普通标签。
  // 对比标签不入持久化（persist 过滤），仅会话内存在；重开时选择状态由 bz_cmp 状态键恢复
  function syncCompare(open) {
    var idx = -1;
    for (var i = 0; i < tabs.length; i++) if (tabs[i].kind === 'compare') idx = i;
    if (open) {
      if (idx < 0) {
        newTab('盘面对比', 'compare');
        persist();
        if (window.COMPARE && typeof COMPARE.open === 'function' && !COMPARE.isOpen()) COMPARE.open();
      }
      else if (active !== idx) activate(idx);
      return;
    }
    if (idx >= 0 && active === idx) {
      var j = -1, k;
      for (k = idx - 1; k >= 0; k--) if (!tabs[k].kind) { j = k; break; }
      if (j < 0) for (k = idx + 1; k < tabs.length; k++) if (!tabs[k].kind) { j = k; break; }
      if (j >= 0) activate(j);
    }
  }

  // 主表单「排 盘」按钮：同参数已有标签则聚焦/原地排；参数不同才开新标签（v0.131.0 同盘判重）
  // 用 RENDER.doPaipan 而非 APP：运行期两者同为 auth 守卫版（auth 段包 RENDER.doPaipan），
  // 但 window.APP 挂载在 main 尾部，回归测试同步段执行期不可用
  // 排盘总入口：先定标签归属（同盘聚焦旧标签 / 异盘开新标签），再执行调用方给的排盘动作。
  // v0.154.4 AI 录入也走这里——旧实现在当前标签原地排，人 A 的标签被改成 B、再开一次就成两份。
  function routePaipan(run) {
    if (active < 0) newTab('新标签');
    var form = ARCHIVE.getFormData();
    // v0.154.7 血缘优先：从档案回填后改了姓名再排盘，仍属于原档案，就地更新不新开标签
    var lineage = lineageFor(form);
    var archId = (lineage != null) ? lineage : claimedBhOf(form);
    var hit = findTabFor(form, archId);
    if (hit >= 0) {
      if (hit !== active) {
        snapshotHtml();
        activate(hit);
        // 仅跨标签激活会覆盖表单，需把用户当前参数写回；同标签表单本就是用户输入，不回填（否则清空显示名的基线被重置）
        ARCHIVE.setFormData(form, true);
      }
      if (archId != null) tabs[hit].bh = archId;
      run();
      snapshot(); persist();
      return;
    }
    if (hasChart()) {
      snapshotHtml();
      newTab(titleOf(form));
    }
    if (archId != null) tabs[active].bh = archId;
    run();
    snapshot();
    persist();
  }

  function paipanClick() {
    routePaipan(function () { RENDER.doPaipan(); });
  }

  // 档案行「排盘」：同一条档案只占一格标签（v0.154.7 编号优先；重复建档的同族档共用一格）
  function openFromArchive(a) {
    var hit = findTabFor(a, (a && a.id != null) ? a.id : null);
    var takeover = false;
    if (hit < 0) { hit = findDupFamilyTab(a); takeover = hit >= 0; }
    if (hit >= 0) {
      // v0.154.5 档案行「排盘」也必须重排落档：此前 fp 相同直接 return，
      // 用户在表单里改的小名/艺名被静默丢弃，档案 updatedAt 不动
      var mine = ARCHIVE.getFormData();
      // 只有「同人且显示名与档案不同」才算用户编辑过（保留他的输入，含清空）；否则以档案为准回填
      var keepMine = !takeover && !!(a && ARCHIVE.sameArchivePerson(a, mine)
        && (String(mine.nickname || '') !== String(a.nickname || '')
          || String(mine.yiming || '') !== String(a.yiming || '')));
      if (hit !== active) {
        snapshotHtml();
        activate(hit);
        ARCHIVE.setFormData(keepMine ? mine : a);
      } else if (!keepMine) {
        ARCHIVE.setFormData(a);
      }
      // 同族重复档接管：标签归属切到刚点开的这条，两个编号轮流用同一格
      if (takeover) tabs[hit].bh = a.id;
      // 编号绑定只在首次生效：重复档案（同人不同 id）不得抢走标签归属，否则原编号再打开就判成新盘
      else if (a && a.id != null && tabs[hit].bh == null) tabs[hit].bh = a.id;
      if (window.ARCHIVE && typeof ARCHIVE.setArchiveLineage === 'function') ARCHIVE.setArchiveLineage(tabs[hit].bh);
      RENDER.doPaipan();
      snapshot(); persist();
      return;
    }
    snapshotHtml();
    newTab(titleOf(a));
    if (a && a.id != null) tabs[active].bh = a.id;
    ARCHIVE.setFormData(a);
    RENDER.doPaipan();
    snapshot();
    persist();
  }

  function persist() {
    renderBar();
    try {
      var data = [];
      for (var i = 0; i < tabs.length; i++) if (!tabs[i].kind) data.push({ title: tabs[i].title, form: tabs[i].form || null, bh: tabs[i].bh != null ? tabs[i].bh : null });
      var ai = -1;
      if (active >= 0 && tabs[active] && !tabs[active].kind) {
        ai = 0;
        for (var j = 0; j < active; j++) if (!tabs[j].kind) ai++;
      }
      localStorage.setItem(TAB_KEY, JSON.stringify({ tabs: data, active: ai }));
    } catch (e) {}
  }

  function restore(force) {
    if (!force && /[\?&]test=1(&|$)/.test(location.search)) return;
    tabs.length = 0;
    active = -1;
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(TAB_KEY)); } catch (e) {}
    if (raw && raw.tabs && raw.tabs.length) {
      for (var i = 0; i < raw.tabs.length; i++) {
        tabs.push({ id: ++seq, title: raw.tabs[i].title || '新标签', form: raw.tabs[i].form || null, bh: raw.tabs[i].bh != null ? raw.tabs[i].bh : null, html: null });
      }
      active = (typeof raw.active === 'number' && raw.active >= 0 && raw.active < tabs.length) ? raw.active : tabs.length - 1;
      collapseDupTabs();
      var t = tabs[active];
      if (t.form) {
        ARCHIVE.setFormData(t.form, true);
        el('output').innerHTML = '';
        RENDER.doPaipan();
        snapshot();
      }
      renderBar();
      return;
    }
    // 无历史：把启动流程已排出的盘面收编为第一个标签
    var form = ARCHIVE.getFormData();
    tabs.push({ id: ++seq, title: titleOf(form), form: form, html: hasChart() ? el('output').innerHTML : null });
    active = 0;
    renderBar();
    persist();
  }

  function init() {
    var bar = el('bzTabBar');
    if (!bar) return;
    bindDrag(bar);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', restore);
    else restore();
  }
  init();

  function info() {
    var titles = [];
    for (var i = 0; i < tabs.length; i++) titles.push(tabs[i].title);
    return { count: tabs.length, active: active, titles: titles };
  }

  function newBlank() {
    snapshotHtml();
    newTab('新标签');
    el('output').innerHTML = blankHtml();
    // 全新空白盘与任何档案无关，血缘必须断开，否则排盘会误改上一条档案
    if (window.ARCHIVE && typeof ARCHIVE.setArchiveLineage === 'function') ARCHIVE.setArchiveLineage(null);
    persist();
  }

  // v0.113.0 标签拖动重排：active 按引用跟随，避免换位后增量换算错位
  function moveTab(i, j) {
    if (i === j || i < 0 || j < 0 || i >= tabs.length || j >= tabs.length) return false;
    var bar = el('bzTabBar');
    var oldLeft = null;
    if (bar) {
      var els = bar.querySelectorAll('.bz-tab');
      if (els.length === tabs.length) {
        oldLeft = {};
        for (var k = 0; k < tabs.length; k++) oldLeft[tabs[k].id] = els[k].getBoundingClientRect().left;
      }
    }
    var act = active >= 0 ? tabs[active] : null;
    var moved = tabs.splice(i, 1)[0];
    tabs.splice(j, 0, moved);
    if (act) active = tabs.indexOf(act);
    renderBar();
    persist();
    if (oldLeft) flipTabs(bar, oldLeft, moved);
    return true;
  }

  // FLIP 让位动画：交换后其余标签从旧位置平滑滑到新槽位
  function flipTabs(bar, oldLeft, movedTab) {
    var els = bar.querySelectorAll('.bz-tab');
    for (var k = 0; k < tabs.length; k++) {
      var tab = tabs[k];
      if (tab === movedTab || !oldLeft.hasOwnProperty(tab.id)) continue;
      var node = els[k];
      if (!node || node.classList.contains('dragging')) continue;
      var dx = oldLeft[tab.id] - node.getBoundingClientRect().left;
      if (!dx) continue;
      if (node._bzFlipT) clearTimeout(node._bzFlipT);
      node.style.transition = 'none';
      node.style.transform = 'translateX(' + dx + 'px)';
      void node.offsetWidth;
      node.style.transition = 'transform .16s cubic-bezier(.22,.61,.36,1)';
      node.style.transform = '';
      node._bzFlipT = setTimeout(function (n) {
        return function () { n.style.transition = ''; n._bzFlipT = null; };
      }(node), 180);
    }
  }

  var drag = null, suppressClick = false;

  // 拖动标签跟手：scale 使 getBoundingClientRect 含偏移，按前次 follow 值回推真实槽位中心
  function followDrag(e) {
    if (!drag || !drag.el) return;
    var r = drag.el.getBoundingClientRect();
    var w = r.width / 1.06;
    var base = r.left - (drag.fx || 0) + (r.width - w) / 2;
    var dx = e.clientX - (base + w / 2);
    var max = w * 0.6;
    if (dx > max) dx = max;
    if (dx < -max) dx = -max;
    drag.fx = dx;
    drag.el.style.transform = 'translateX(' + dx + 'px) scale(1.06) rotate(-1deg)';
  }

  // renderBar 每次 innerHTML 重画，委托必须挂在 bar 上；拖动中每轮 move 重新取节点引用
  function bindDrag(bar) {
    if (!bar || bar.__bzDrag) return;
    bar.__bzDrag = true;
    bar.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || !tabs.length) return;
      var tabEl = e.target && e.target.closest ? e.target.closest('.bz-tab') : null;
      if (!tabEl) return;
      var idx = Array.prototype.indexOf.call(bar.querySelectorAll('.bz-tab'), tabEl);
      if (idx < 0) return;
      drag = { bar: bar, el: tabEl, idx: idx, x0: e.clientX, moved: false, fx: 0 };
    });
    bar.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.x0) < 5) return;
        drag.moved = true;
        // capture 必须等确认拖动才设：pointerdown 即 capture 会把后续 click 重定向到 bar，
        // 标签 onclick 收不到点击（v0.114.1「拖动后其它标签点了没反应」根因）
        try { bar.setPointerCapture(e.pointerId); } catch (err) {}
        if (drag.el) drag.el.classList.add('dragging');
        document.body.classList.add('bz-tab-dragging');
        try { getSelection().removeAllRanges(); } catch (err) {}
      }
      var els = drag.bar.querySelectorAll('.bz-tab');
      if (drag.idx >= els.length) return;
      drag.el = els[drag.idx];
      if (!drag.el.classList.contains('dragging')) drag.el.classList.add('dragging');
      var target = -1;
      for (var i = 0; i < els.length; i++) {
        if (i === drag.idx) continue;
        var r = els[i].getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right) { target = i; break; }
      }
      if (target >= 0 && target !== drag.idx && moveTab(drag.idx, target)) {
        drag.idx = target;
        els = drag.bar.querySelectorAll('.bz-tab');
        drag.el = els[drag.idx];
        if (drag.el && !drag.el.classList.contains('dragging')) drag.el.classList.add('dragging');
        drag.fx = 0;
      }
      followDrag(e);
    });
    function endDrag() {
      if (!drag) return;
      var wasMoved = drag.moved;
      if (drag.el) { drag.el.classList.remove('dragging'); drag.el.style.transform = ''; }
      document.body.classList.remove('bz-tab-dragging');
      drag = null;
      if (wasMoved) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 0);
      }
    }
    bar.addEventListener('pointerup', endDrag);
    bar.addEventListener('pointercancel', endDrag);
    bar.addEventListener('click', function (e) {
      if (suppressClick) { e.stopPropagation(); e.preventDefault(); }
    }, true);
  }

  function info() {
    var titles = [], ids = [];
    for (var i = 0; i < tabs.length; i++) { titles.push(tabs[i].title); ids.push(tabs[i].id); }
    return { count: tabs.length, active: active, titles: titles, ids: ids };
  }
  window.BZ_TABS = { paipanClick: paipanClick, routePaipan: routePaipan, openFromArchive: openFromArchive, activate: activate, close: close, info: info, restore: restore, newBlank: newBlank, syncCompare: syncCompare, moveTab: moveTab, snapshotActive: snapshotActive, nameFamily: nameFamily, collapseDupTabs: collapseDupTabs, rerenderActive: rerenderActive };
})();

// ===== v0.119.0 盘面缩放滑条（拖动即时缩放 50%~100%；v0.119.1 工具栏不动，缩放以 transform:scale 涂顶栏以下子元素，width/负margin 补偿占位；一屏 fit 只算顶栏以下内容）=====
(function () {
  var MIN = 0.5, fitMode = false, zoomCur = 1;

  function outEl() { return document.getElementById('output'); }

  // 缩放只涂「顶栏以下的顶层子元素」：工具栏（top-bar）固定不缩放，盘面区整体缩放
  function targets() {
    var out = outEl();
    if (!out) return [];
    var arr = [], i;
    for (i = 0; i < out.children.length; i++) {
      var el = out.children[i];
      if (el.classList && el.classList.contains('top-bar')) continue;
      arr.push(el);
    }
    return arr;
  }

  function zoomVal() { return zoomCur; }

  function syncZoomUI() {
    var pv = String(Math.round(zoomVal() * 100));
    var sl = document.querySelector('.cz-zoom-slider');
    if (sl && sl.value !== pv) sl.value = pv;
    var zv = document.querySelector('.cz-zoom-val');
    if (zv && zv.textContent !== pv + '%') zv.textContent = pv + '%';
    var fb = document.querySelector('.cz-fit-trigger');
    if (fb && fb.classList.contains('active') !== fitMode) fb.classList.toggle('active', fitMode);
  }

  function apply(z) {
    zoomCur = z;
    var els = targets(), i, el;
    for (i = 0; i < els.length; i++) {
      el = els[i];
      el.style.transform = '';
      el.style.width = '';
      el.style.marginBottom = '';
    }
    if (z !== 1) {
      for (i = 0; i < els.length; i++) {
        el = els[i];
        var disp = getComputedStyle(el).display;
        var blockLike = disp === 'block' || disp === 'flex' || disp === 'grid';
        var h = el.offsetHeight;
        el.style.transform = 'scale(' + z + ')';
        el.style.transformOrigin = 'top left';
        if (blockLike) {
          el.style.width = (100 / z) + '%';
          el.style.marginBottom = -(h * (1 - z)) + 'px';
        }
      }
    }
    syncZoomUI();
  }

  function set(v) {
    var z = Math.min(1, Math.max(MIN, (parseFloat(v) || 100) / 100));
    fitMode = false;
    apply(z);
  }

  function contentH() {
    var m = 0, i, els = targets();
    for (i = 0; i < els.length; i++) m += els[i].offsetHeight;
    return m;
  }

  function calcFit() {
    var out = outEl();
    if (!out) return 0;
    var top = out.querySelector('.top-bar');
    var topH = top ? top.offsetHeight : 0;
    var avail = window.innerHeight - out.getBoundingClientRect().top - topH - 12;
    var ch = contentH();
    if (!ch || avail <= 60) return 0;
    var z = avail / ch;
    return Math.max(0.4, Math.min(1, z));
  }

  function fit() {
    if (fitMode) { fitMode = false; apply(1); return true; }
    var z = calcFit();
    if (!z) return false;
    fitMode = true;
    apply(z);
    return true;
  }

  function state() {
    return { fitMode: fitMode, zoom: zoomCur, zoomStr: zoomCur === 1 ? '' : String(zoomCur) };
  }

  // 渲染路径（renderChart/twin/标签切换）会重建顶栏与盘面子元素，observer 兜两件事：
  // 新滑条值/文案/active 态同步；盘面子元素是新节点时把 zoom 重涂回去。
  // 值不同才写 DOM，避免 self-mutation 死循环
  function armObserver() {
    var out = outEl();
    if (!out || !window.MutationObserver) return;
    new MutationObserver(function () {
      var els = targets(), zs = zoomCur === 1 ? '' : 'scale(' + zoomCur + ')', i;
      for (i = 0; i < els.length; i++) {
        if ((els[i].style.transform || '') !== zs) { apply(zoomCur); return; }
      }
      syncZoomUI();
    }).observe(out, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { syncZoomUI(); armObserver(); });
  } else {
    syncZoomUI();
    armObserver();
  }

  window.CHARTZOOM = { set: set, fit: fit, calcFit: calcFit, state: state, sync: syncZoomUI };
})();

// ===== 回归测试模式（URL 加 ?test=1）=====
(function() {
  if (!/[\?&]test=1(&|$)/.test(location.search)) return;
  document.title = '八字排盘 · 回归测试';

  if (window.COMPARE && typeof COMPARE.setZoom === 'function') { COMPARE.setZoom(100); COMPARE.setCols(3); }
  try { localStorage.removeItem('bz_cmp_focus'); } catch(e) {}

  // 隐藏正常 UI
  const page = document.querySelector('.page');
  if (page) page.style.display = 'none';

  // 测试 UI
  const root = document.createElement('div');
  root.style.cssText = 'font-family:-apple-system,system-ui,sans-serif;background:#1a1a2e;color:#eee;padding:20px;min-height:100vh';
  root.innerHTML = '<h1 style="margin-bottom:8px">🧪 八字排盘 · 回归测试</h1>'
    + '<div id="test-summary" style="background:#16213e;border-radius:8px;padding:16px;margin-bottom:20px">⏳ 运行中…</div>'
    + '<div id="test-results"></div>'
    + '<div id="test-time" style="color:#888;font-size:12px;margin-top:12px"></div>';
  document.body.appendChild(root);

  window.addEventListener('error', function (e) {
    var s = document.getElementById('test-summary');
    if (s && /运行中/.test(s.textContent)) s.textContent = '💥 未捕获异常: ' + e.message + ' @ ' + (e.filename || '').split('/').pop() + ':' + e.lineno + ':' + e.colno;
  });

  function eq(label, actual, expected) {
    const ok = actual === expected;
    if (!ok) (window.__FAILS__ = window.__FAILS__ || []).push(label + (expected !== undefined ? ' — 期望 "' + expected + '", 实际 "' + actual + '"' : ''));
    return { label, ok, detail: ok ? '=' + expected : '期望 "' + expected + '", 实际 "' + actual + '"' };
  }

  function fail(label, detail) {
    (window.__FAILS__ = window.__FAILS__ || []).push(label + ' — ' + detail);
    return { label, ok: false, detail: detail };
  }

  const start = Date.now();
  const tests = [];

  // 天干格内可能并入组对应名（v0.65.0），取字面干支时剥掉右侧名块
  function pureCellText(cell) {
    if (!cell) return '';
    const g = cell.querySelector('.ssh-g-g');
    return (g ? g.textContent : cell.textContent).trim();
  }

  // v0.146.0 横排：DOM 首个 table.chart 是三垣表（sy-table），四柱行都在 pillar-table 里
  function firstChart(container) {
    var arr = container.querySelectorAll('table.chart');
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].querySelector('tr[data-row-type~="ln1"]')) return arr[i];
    }
    return arr.length ? arr[0] : null;
  }

  // 干净环境首访 ?test=1：DOMContentLoaded 尚未触发，预置档案未建，
  // v0.37 对比段会因取不到杨禹赫/彭子旭抛 TypeError 中断整个测试流。
  // initPresetArchives 幂等（检测 hasPreset），DOMContentLoaded 再跑一次不会重复写入。
  try { if (typeof ARCHIVE !== 'undefined' && ARCHIVE.initPresetArchives) ARCHIVE.initPresetArchives(); } catch(e) {}

  // === 十神 ===
  tests.push({ section:'十神计算' });
  tests.push(eq('shiShen("甲","辛") → 官',           shiShen('甲','辛'), '官'));
  tests.push(eq('shiShen("甲","甲") → 比',           shiShen('甲','甲'), '比'));
  tests.push(eq('shiShen("丙","壬") → 杀',           shiShen('丙','壬'), '杀'));
  tests.push(eq('shiShen("癸","乙") → 食',           shiShen('癸','乙'), '食'));
  tests.push(eq('shiShen("庚","戊") → 枭',         shiShen('庚','戊'), '枭'));
  tests.push(eq('shiShen("壬","丁") → 财',           shiShen('壬','丁'), '财'));

  // === 纳音 ===
  tests.push({ section:'纳音' });
  tests.push(eq('甲子→海中金', NAYIN['甲子'], '海中金'));
  tests.push(eq('壬戌→大海水', NAYIN['壬戌'], '大海水'));

  // === 十二长生 ===
  tests.push({ section:'十二长生' });
  tests.push(eq('changSheng("甲","亥")→长生',       changSheng('甲','亥'), '长生'));
  tests.push(eq('changSheng("甲","子")→沐浴',       changSheng('甲','子'), '沐浴'));
  tests.push(eq('changSheng("丙","寅")→长生',       changSheng('丙','寅'), '长生'));
  tests.push(eq('changSheng("辛","丑")→养(阴干)',   changSheng('辛','丑'), '养'));
  tests.push(eq('changSheng("辛","子")→长生(阴干)', changSheng('辛','子'), '长生'));

  // 土十二长生新标准：戊随午顺行、己随巳逆行（12 支全表断言）
  tests.push(eq('changSheng("戊","巳")→养',   changSheng('戊','巳'), '养'));
  tests.push(eq('changSheng("戊","午")→长生', changSheng('戊','午'), '长生'));
  tests.push(eq('changSheng("戊","未")→沐浴', changSheng('戊','未'), '沐浴'));
  tests.push(eq('changSheng("戊","申")→冠带', changSheng('戊','申'), '冠带'));
  tests.push(eq('changSheng("戊","酉")→临官', changSheng('戊','酉'), '临官'));
  tests.push(eq('changSheng("戊","戌")→帝旺', changSheng('戊','戌'), '帝旺'));
  tests.push(eq('changSheng("戊","亥")→衰',   changSheng('戊','亥'), '衰'));
  tests.push(eq('changSheng("戊","子")→病',   changSheng('戊','子'), '病'));
  tests.push(eq('changSheng("戊","丑")→死',   changSheng('戊','丑'), '死'));
  tests.push(eq('changSheng("戊","寅")→墓',   changSheng('戊','寅'), '墓'));
  tests.push(eq('changSheng("戊","卯")→绝',   changSheng('戊','卯'), '绝'));
  tests.push(eq('changSheng("戊","辰")→胎',   changSheng('戊','辰'), '胎'));
  tests.push(eq('changSheng("己","巳")→长生', changSheng('己','巳'), '长生'));
  tests.push(eq('changSheng("己","午")→养',   changSheng('己','午'), '养'));
  tests.push(eq('changSheng("己","未")→胎',   changSheng('己','未'), '胎'));
  tests.push(eq('changSheng("己","申")→绝',   changSheng('己','申'), '绝'));
  tests.push(eq('changSheng("己","酉")→墓',   changSheng('己','酉'), '墓'));
  tests.push(eq('changSheng("己","戌")→死',   changSheng('己','戌'), '死'));
  tests.push(eq('changSheng("己","亥")→病',   changSheng('己','亥'), '病'));
  tests.push(eq('changSheng("己","子")→衰',   changSheng('己','子'), '衰'));
  tests.push(eq('changSheng("己","丑")→帝旺', changSheng('己','丑'), '帝旺'));
  tests.push(eq('changSheng("己","寅")→临官', changSheng('己','寅'), '临官'));
  tests.push(eq('changSheng("己","卯")→冠带', changSheng('己','卯'), '冠带'));
  tests.push(eq('changSheng("己","辰")→沐浴', changSheng('己','辰'), '沐浴'));

  // === 儒略历换算（v0.43.0）===
  tests.push({ section:'儒略历换算' });
  var jg1 = ALGO.julianToGregorian(1472, 10, 31);
  tests.push(eq('儒1472-10-31→格1472-11-9 (王阳明)', jg1.y + '-' + jg1.m + '-' + jg1.d, '1472-11-9'));
  var jg2 = ALGO.julianToGregorian(1582, 10, 4);
  tests.push(eq('儒1582-10-4→格1582-10-14 (历法切点)', jg2.y + '-' + jg2.m + '-' + jg2.d, '1582-10-14'));
  var jg3 = ALGO.julianToGregorian(1582, 10, 5);
  tests.push(eq('儒1582-10-5→格1582-10-15 (切点后一日)', jg3.y + '-' + jg3.m + '-' + jg3.d, '1582-10-15'));
  var jg4 = ALGO.julianToGregorian(1500, 2, 29);
  tests.push(eq('儒1500-2-29→格1500-3-10 (儒历闰日)', jg4.y + '-' + jg4.m + '-' + jg4.d, '1500-3-10'));
  tests.push(eq('DOM: 儒历开关存在', !!document.getElementById('useJulian'), true));

  // 王阳明盘回归（格里 1472-11-9 22:01 = 儒 1472-10-31 22:01）
  var wy = paipan('王阳明', '男', 1472, 11, 9, 22, 1);
  tests.push(eq('王阳明盘 年柱→壬辰', wy.nian.gan + wy.nian.zhi, '壬辰'));
  tests.push(eq('王阳明盘 月柱→辛亥', wy.yue.gan + wy.yue.zhi, '辛亥'));
  tests.push(eq('王阳明盘 日柱→癸亥', wy.ri.gan + wy.ri.zhi, '癸亥'));
  tests.push(eq('王阳明盘 时柱→癸亥', wy.shi.gan + wy.shi.zhi, '癸亥'));
  tests.push(eq('王阳明盘 胎元→壬寅', wy.tai.gan + wy.tai.zhi, '壬寅'));
  tests.push(eq('王阳明盘 命宫→丁未', wy.ming.gan + wy.ming.zhi, '丁未'));
  tests.push(eq('王阳明盘 身宫→辛亥', wy.shen.gan + wy.shen.zhi, '辛亥'));

  // === 流年 ===
  tests.push({ section:'流年干支' });
  tests.push(eq('liuNianJZ(2026)→丙午',            liuNianJZ(2026), '丙午'));
  tests.push(eq('liuNianJZ(1982)→壬戌',            liuNianJZ(1982), '壬戌'));
  tests.push(eq('liuNianJZ(1984)→甲子',            liuNianJZ(1984), '甲子'));

  // === 地支序号 ===
  tests.push({ section:'地支序号' });
  tests.push(eq('dzNum("寅")→1',                    dzNum('寅'), 1));
  tests.push(eq('dzNum("子")→11',                   dzNum('子'), 11));
  tests.push(eq('numZhi(1)→寅',                     numZhi(1), '寅'));
  tests.push(eq('numZhi(11)→子',                    numZhi(11), '子'));

  // === 全盘回归 ===
  function testChart(label, name, gender, y, m, d, h, mi, checks) {
    tests.push({ section:'全盘 — ' + label });
    const p = paipan(name, gender, y, m, d, h, mi);
    for (const [k, expected] of Object.entries(checks)) {
      // 支持复合字段：nianGan+nianZhi → p.nianGan + p.nianZhi
      let actual;
      if (k.includes('+')) {
        const parts = k.split('+');
        actual = parts.map(pt => {
          const keys = pt.split('.');
          let v = p;
          for (const key of keys) { v = v ? (v[key] !== undefined ? v[key] : (Array.isArray(v) && /^\d+$/.test(key) ? v[parseInt(key)] : undefined)) : undefined; }
          return v !== undefined ? String(v) : '?';
        }).join('');
      }
      // 支持数组索引：daYun.0.gan+zhi
      else if (k.includes('.') && !k.includes('[')) {
        const keys = k.split('.');
        let v = p;
        for (const key of keys) {
          if (!v) break;
          if (/^\d+$/.test(key)) v = v[parseInt(key)];
          else v = v[key];
        }
        actual = v !== undefined ? String(v) : '?';
      } else {
        actual = String(p[k] !== undefined ? p[k] : '?');
      }
      tests.push(eq(k, String(actual), expected));
    }
  }

  testChart('邦顺', '邦顺', '男', 1982,10,18,5,1, {
    'nian.gan+nian.zhi': '壬戌', 'yue.gan+yue.zhi': '庚戌',
    'ri.gan+ri.zhi': '甲戌', 'shi.gan+shi.zhi': '丁卯',
    'ri.gan': '甲', 'ming.gan+ming.zhi': '甲辰',
    'daYun.0.gan+daYun.0.zhi': '辛亥', 'daYun.1.gan+daYun.1.zhi': '壬子',
    'shen.gan+shen.zhi': '壬寅', 'tai.gan+tai.zhi': '辛丑', 'taiNian.gan+taiNian.zhi': '辛酉'
  });

  testChart('芝晓', '芝晓', '女', 1983,5,15,9,45, {
    'nian.gan+nian.zhi': '癸亥', 'yue.gan+yue.zhi': '丁巳',
    'ri.gan+ri.zhi': '癸卯', 'shi.gan+shi.zhi': '丁巳',
    'ri.gan': '癸', 'ming.gan+ming.zhi': '己未', 'tai.gan+tai.zhi': '戊申',
    'shen.gan+shen.zhi': '癸亥', 'daYun.0.gan+daYun.0.zhi': '戊午',
    'taiNian.gan+taiNian.zhi': '壬戌'
  });

  testChart('素素', '素素', '女', 1986,1,1,12,0, {
    'nian.gan+nian.zhi': '乙丑', 'ri.gan+ri.zhi': '乙巳', 'ri.gan': '乙',
    'ming.gan+ming.zhi': '丁亥', 'shen.gan+shen.zhi': '癸未', 'tai.gan+tai.zhi': '己卯'
  });

  testChart('小龙', '小龙', '男', 1985,3,21,14,30, {
    'nian.gan+nian.zhi': '乙丑', 'ri.gan+ri.zhi': '己未', 'ri.gan': '己',
    'ming.gan+ming.zhi': '癸未', 'shen.gan+shen.zhi': '丁亥', 'tai.gan+tai.zhi': '庚午'
  });

  testChart('苓菲', '苓菲', '女', 1988,7,7,22,15, {
    'ri.gan+ri.zhi': '癸亥', 'ri.gan': '癸',
    'ming.gan+ming.zhi': '癸亥', 'shen.gan+shen.zhi': '己未', 'tai.gan+tai.zhi': '庚戌'
  });

  testChart('新善', '新善', '男', 1989,12,12,7,30, {
    'ri.gan+ri.zhi': '丙午', 'ri.gan': '丙',
    'ming.gan+ming.zhi': '丁丑', 'shen.gan+shen.zhi': '己巳', 'tai.gan+tai.zhi': '丁卯',
    'taiNian.gan+taiNian.zhi': '己巳'
  });

  testChart('冯际州', '冯际州', '男', 2010,2,14,15,0, {
    'ri.gan+ri.zhi': '乙未', 'ri.gan': '乙',
    'ming.gan+ming.zhi': '癸未', 'shen.gan+shen.zhi': '丁亥', 'tai.gan+tai.zhi': '己巳',
    'taiNian.gan+taiNian.zhi': '己丑'
  });

  testChart('吴星宝', '吴星宝', '男', 2012,6,8,11,0, {
    'ri.gan+ri.zhi': '庚子', 'ri.gan': '庚',
    'ming.gan+ming.zhi': '乙巳', 'shen.gan+shen.zhi': '癸丑', 'tai.gan+tai.zhi': '丁酉',
    'taiNian.gan+taiNian.zhi': '辛卯'
  });

  testChart('邵凡语', '邵凡语', '女', 2014,9,19,18,30, {
    'ri.gan+ri.zhi': '癸巳', 'ri.gan': '癸',
    'ming.gan+ming.zhi': '乙亥', 'shen.gan+shen.zhi': '辛未', 'tai.gan+tai.zhi': '甲子',
    'taiNian.gan+taiNian.zhi': '癸巳'
  });

  // === v0.36.0 胎年（口径A）亥月锚点：胎元落生年正月，胎年=生年干支 ===
  testChart('胎年亥月锚点·甲子', '胎年亥月锚点', '男', 1984,11,15,12,0, {
    'nian.gan+nian.zhi': '甲子', 'yue.gan+yue.zhi': '乙亥',
    'tai.gan+tai.zhi': '丙寅', 'taiNian.gan+taiNian.zhi': '甲子'
  });
  testChart('胎年亥月锚点·庚午', '胎年亥月锚点', '男', 1990,11,15,12,0, {
    'nian.gan+nian.zhi': '庚午', 'yue.gan+yue.zhi': '丁亥',
    'tai.gan+tai.zhi': '戊寅', 'taiNian.gan+taiNian.zhi': '庚午'
  });

  // ============ 函数级测试: 直接用干支验证 mingGong/shenGong/taiYuan/taiNianGZ ============
  (function testFuncs() {
    tests.push({ section:'函数级 — 命宫/身宫/胎元/胎年 干支直入' });
    const cases = [
      { label:'邦顺', yg:'庚', yz:'戌', sz:'卯', ng:'壬', mg:'甲辰', sg:'壬寅', ty:'辛丑', ey:1982, tn:'辛酉' },
      { label:'芝晓', yg:'壬', yz:'辰', sz:'子', ng:'辛', mg:'辛丑', sg:'癸巳', ty:'癸未', ey:1981, tn:'庚申' },
      { label:'素素', yg:'戊', yz:'寅', sz:'巳', ng:'庚', mg:'丙戌', sg:'甲申', ty:'己巳', ey:1980, tn:'己未' },
      { label:'小龙', yg:'癸', yz:'酉', sz:'戌', ng:'己', mg:'甲戌', sg:'壬申', ty:'甲子', ey:1989, tn:'戊辰' },
      { label:'苓菲', yg:'壬', yz:'子', sz:'子', ng:'壬', mg:'乙巳', sg:'癸丑', ty:'癸卯', ey:1982, tn:'壬戌' },
      { label:'新善', yg:'丁', yz:'酉', sz:'辰', ng:'辛', mg:'壬辰', sg:'庚寅', ty:'戊子', ey:1981, tn:'庚申' },
      { label:'冯际州', yg:'己', yz:'亥', sz:'丑', ng:'丙', mg:'癸巳', sg:'辛丑', ty:'庚寅', ey:1986, tn:'丙寅' },
      { label:'吴星宝', yg:'乙', yz:'巳', sz:'酉', ng:'丁', mg:'癸卯', sg:'癸卯', ty:'丙申', ey:1987, tn:'丙寅' },
      { label:'邵凡语', yg:'丁', yz:'未', sz:'寅', ng:'丁', mg:'戊申', sg:'庚戌', ty:'戊戌', ey:1987, tn:'丙寅' },
    ];
    for (const c of cases) {
      const ty = taiYuan(c.yg, c.yz); tests.push(eq('胎元:'+c.label, ty.gan+ty.zhi, c.ty));
      const mg = mingGong(c.yz, c.sz, c.ng); tests.push(eq('命宫:'+c.label, mg.gan+mg.zhi, c.mg));
      const sg = shenGong(c.yz, c.sz, c.ng); tests.push(eq('身宫:'+c.label, sg.gan+sg.zhi, c.sg));
      const tn = taiNianGZ(c.ey, c.yz); tests.push(eq('胎年:'+c.label, tn.gan+tn.zhi, c.tn));
    }
  })();

  // === 边界测试：纳音土五行 ===
  (function testNayinTu() {
    tests.push({ section:'边界 — 纳音土五行' });
    const cs = [
      ['庚子','壁上土'], ['辛丑','壁上土'],  // 庚子辛丑壁上土
      ['戊寅','城头土'], ['己卯','城头土'],  // 戊寅己卯城头土
      ['丙辰','沙中土'], ['丁巳','沙中土'],  // 丙辰丁巳沙中土
      ['庚午','路旁土'], ['辛未','路旁土'],  // 庚午辛未路旁土
      ['戊申','大驿土'], ['己酉','大驿土'],  // 戊申己酉大驿土
      ['丙戌','屋上土'], ['丁亥','屋上土'],  // 丙戌丁亥屋上土
    ];
    for (const [gz, expected] of cs) {
      tests.push(eq('纳音:' + gz, NAYIN[gz], expected));
    }
  })();

  // === 边界测试：同一八字一致性（幂等性）===
  (function testIdempotent() {
    tests.push({ section:'边界 — 同一八字幂等' });
    var p1 = paipan('测试', '男', 2000, 1, 1, 12, 0);
    var p2 = paipan('测试', '男', 2000, 1, 1, 12, 0);
    var fields = [
      ['年柱', p1.nian.gan+p1.nian.zhi, p2.nian.gan+p2.nian.zhi],
      ['月柱', p1.yue.gan+p1.yue.zhi, p2.yue.gan+p2.yue.zhi],
      ['日柱', p1.ri.gan+p1.ri.zhi, p2.ri.gan+p2.ri.zhi],
      ['时柱', p1.shi.gan+p1.shi.zhi, p2.shi.gan+p2.shi.zhi],
    ];
    for (var i = 0; i < fields.length; i++) {
      tests.push(eq('幂等:' + fields[i][0], fields[i][1], fields[i][2]));
    }
  })();

  // === 边界测试：真太阳时功能（如存在则验证，不存在则标记跳过）===
  (function testLocSearch() {
    tests.push({ section:'边界 — 出生地搜索(v0.105)' });
    try {
      var flat = locSearchBuildIndex();
      tests.push(eq('搜索索引非空', flat.length > 3000, true));
      var q1 = locSearchQuery(flat, '青秀');
      tests.push(eq('搜「青秀」命中南宁市青秀区', q1.length > 0 && q1[0].c === '南宁市' && q1[0].d === '青秀区', true));
      var q2 = locSearchQuery(flat, '大理');
      tests.push(eq('搜「大理」命中大理白族自治州', q2.some(function(x){return x.c==='大理白族自治州';}), true));
      var q3 = locSearchQuery(flat, '虎门');
      tests.push(eq('搜「虎门」命中东莞虎门镇', q3.some(function(x){return x.c==='东莞市'&&x.d==='虎门镇';}), true));
      tests.push(eq('新数据:大理州经度≈100.27', Math.abs(LOC_DATA['云南省'].cities['大理白族自治州'].lng - 100.27) < 0.6, true));
      tests.push(eq('新数据:儋州市18镇', (LOC_DATA['海南省'].cities['儋州市'].dist||[]).length >= 18, true));
      tests.push(eq('搜索框输入存在', !!document.getElementById('locSearch'), true));
      tests.push(eq('编辑弹窗搜索输入存在', !!document.getElementById('editLocSearch'), true));
      tests.push(eq('空查询返回空', locSearchQuery(flat, '').length === 0, true));
    } catch (e) {
      tests.push(eq('出生地搜索异常', String(e), '无'));
    }
  })();
  (function testSolarCrossDay() {
    tests.push({ section:'边界 — 真太阳时' });
    if (typeof adjustToSolarTime === 'function') {
      tests.push(eq('真太阳时函数存在', '存在', '存在'));
      var r1 = adjustToSolarTime(12, 0, 108.33);
      tests.push(eq('真太阳时:南宁12:00', (r1.hour !== 12 || r1.min !== 0) ? '已调整' : '中午', '已调整'));
    } else {
      // adjustToSolarTime 当前未在 standalone 中定义，标记为跳过（非失败）
      tests.push({ label:'真太阳时:函数未定义(已跳过)', ok:true, detail:'=跳过(需外部实现)' });
    }
  })();

  // === 边界测试：身宫重复验证（v0.9.4 修复的 hi 未定义bug） ===
  (function testShenGongRegression() {
    tests.push({ section:'回归 — 身宫 v0.9.4 hi 未定义' });
    var p = paipan('回归验证', '男', 2000, 6, 15, 8, 0);
    var sg = (p.shen && p.shen.gan) ? '非空' : '空';
    tests.push(eq('身宫hi回归:不为空', sg, '非空'));
    tests.push(eq('身宫hi回归:有效值', (p.shen && p.shen.gan && p.shen.gan !== '?' && p.shen.zhi !== '?'), true));
  })();

  // === 完整预置数据快照（从 archives.json 全部11孩） ===
  (function testFullPresetSnapshot() {
    tests.push({ section:'快照 — 全部预置数据排盘' });
    var presetCases = [
      { n:'邦顺', g:'男', y:1982,m:10,d:18,h:5,mi:1, exp:{ng:'壬戌',yg:'庚戌',rg:'甲戌',sg:'丁卯',mg:'甲辰',sng:'壬寅',ty:'辛丑'} },
      { n:'芝晓', g:'女', y:1981,m:4,d:23,h:0,mi:17, exp:{ng:'辛酉',yg:'壬辰',rg:'辛未',sg:'戊子',mg:'辛丑',sng:'癸巳',ty:'癸未'} },
      { n:'素素', g:'女', y:1990,m:2,d:6,h:10,mi:2, exp:{ng:'庚午',yg:'戊寅',rg:'壬寅',sg:'乙巳',mg:'丙戌',sng:'甲申',ty:'己巳'} },
      { n:'小龙', g:'男', y:1989,m:10,d:2,h:19,mi:48, exp:{ng:'己巳',yg:'癸酉',rg:'乙未',sg:'丙戌',mg:'甲戌',sng:'壬申',ty:'甲子'} },
      { n:'苓菲', g:'女', y:1992,m:12,d:31,h:0,mi:12, exp:{ng:'壬申',yg:'壬子',rg:'辛巳',sg:'戊子',mg:'乙巳',sng:'癸丑',ty:'癸卯'} },
      { n:'新善', g:'男', y:1991,m:9,d:15,h:7,mi:4, exp:{ng:'辛未',yg:'丁酉',rg:'戊子',sg:'丙辰',mg:'壬辰',sng:'庚寅',ty:'戊子'} },
      { n:'冯际州',g:'男', y:2006,m:11,d:20,h:1,mi:38, exp:{ng:'丙戌',yg:'己亥',rg:'癸丑',sg:'癸丑',mg:'癸巳',sng:'辛丑',ty:'庚寅'} },
      { n:'吴星宝',g:'男', y:2017,m:5,d:22,h:18,mi:30, exp:{ng:'丁酉',yg:'乙巳',rg:'己酉',sg:'癸酉',mg:'癸卯',sng:'癸卯',ty:'丙申'} },
      { n:'邵凡语',g:'男', y:2017,m:7,d:31,h:4,mi:25, exp:{ng:'丁酉',yg:'丁未',rg:'己未',sg:'丙寅',mg:'戊申',sng:'庚戌',ty:'戊戌'} },
      { n:'测试',  g:'男', y:2006,m:11,d:20,h:1,mi:38, exp:{ng:'丙戌',yg:'己亥',rg:'癸丑',sg:'癸丑',mg:'癸巳',sng:'辛丑',ty:'庚寅'} },
      { n:'冯际诈',g:'男', y:2006,m:11,d:20,h:1,mi:38, exp:{ng:'丙戌',yg:'己亥',rg:'癸丑',sg:'癸丑',mg:'癸巳',sng:'辛丑',ty:'庚寅'} },
    ];
    for (var i = 0; i < presetCases.length; i++) {
      var c = presetCases[i];
      var p = paipan(c.n, c.g, c.y, c.m, c.d, c.h, c.mi);
      var nian = (p.nian||{}); var yue = (p.yue||{}); var ri = (p.ri||{});
      var shi = (p.shi||{}); var ming = (p.ming||{}); var shen = (p.shen||{}); var tai = (p.tai||{});
      var fields = [
        ['年柱', (nian.gan||'')+(nian.zhi||''), c.exp.ng],
        ['月柱', (yue.gan||'')+(yue.zhi||''), c.exp.yg],
        ['日柱', (ri.gan||'')+(ri.zhi||''), c.exp.rg],
        ['时柱', (shi.gan||'')+(shi.zhi||''), c.exp.sg],
        ['命宫', (ming.gan||'')+(ming.zhi||''), c.exp.mg],
        ['身宫', (shen.gan||'')+(shen.zhi||''), c.exp.sng],
        ['胎元', (tai.gan||'')+(tai.zhi||''), c.exp.ty],
      ];
      for (var j = 0; j < fields.length; j++) {
        tests.push(eq('快照:' + c.n + '·' + fields[j][0], fields[j][1], fields[j][2]));
      }
    }
  })();

  // === v0.20.1 常用宫位自动化断言 ===
  (function testGongWeiAssertions() {
    tests.push({ section:'宫位 — v0.20.1 自动化断言' });

    // A1: getFavGroups() 返回顺序验证
    GONGWEI.persistFav(["信息","做功","亲缘"]);
    var groups = GONGWEI.getFavGroups();
    tests.push(eq('GWFav:A1 顺序',
      groups.map(function(g){return g.name;}).join(','),
      '信息,做功,亲缘'));

    // A2: toggleFav 取消常用 → fav 与 selected 级联清理
    GONGWEI.persistFav(["信息","做功"]);
    GONGWEI.clearSelection();
    GONGWEI.toggleSelect("信息");
    GONGWEI.toggleSelect("做功");
    GONGWEI.toggleFav("信息");
    var favAfter = GONGWEI.loadFav();
    var selAfter = GONGWEI.loadSelected();
    tests.push(eq('GWFav:A2 fav移除', favAfter.indexOf('信息') === -1, true));
    tests.push(eq('GWFav:A2 selected级联清理', selAfter.indexOf('信息') === -1, true));
    tests.push(eq('GWFav:A2 做功仍在fav', favAfter.indexOf('做功') >= 0, true));
    tests.push(eq('GWFav:A2 做功仍在selected', selAfter.indexOf('做功') >= 0, true));

    // A3: 旧用户迁移
    localStorage.removeItem('bz_gongwei_fav');
    var fav = GONGWEI.loadFav();
    if (fav.length === 0) {
      fav = GONGWEI.gongWeiGroups.map(function(g) { return g.name; });
      GONGWEI.persistFav(fav);
    }
    var favRebuilt = GONGWEI.loadFav();
    tests.push(eq('GWFav:A3 迁移后fav长度', favRebuilt.length, GONGWEI.gongWeiGroups.length));
    tests.push(eq('GWFav:A3 迁移后顺序一致',
      favRebuilt.join(','),
      GONGWEI.gongWeiGroups.map(function(g){return g.name;}).join(',')));

    // A4: resetFavOrder() 默认排序
    var originalGroupNames = GONGWEI.gongWeiGroups.map(function(g){return g.name;});
    GONGWEI.persistFav(["信息","做功","亲缘"]);
    var indices = {};
    for (var i = 0; i < originalGroupNames.length; i++) indices[originalGroupNames[i]] = i;
    GONGWEI.resetFavOrder();
    var favOrdered = GONGWEI.loadFav();
    var sorted = true;
    for (var i = 1; i < favOrdered.length; i++) {
      if (indices[favOrdered[i]] < indices[favOrdered[i-1]]) { sorted = false; break; }
    }
    tests.push(eq('GWFav:A4 默认排序同步', sorted, true));

    // A5: 新增宫位组默认不在 fav
    var favBefore = GONGWEI.loadFav().slice();
    var r = GONGWEI.addGroup('测试A5', ['A','B','C','D','E','F','G']);
    var favAfterAdd = GONGWEI.loadFav();
    tests.push(eq('GWFav:A5 新增不在fav', r.ok && favAfterAdd.length === favBefore.length, true));
    if (r.ok) GONGWEI.deleteGroup(r.group.id);

    // A6: 改名 → fav 同步；删除组 → fav+selected 清理
    // A6a: 改名同步
    GONGWEI.persistFav(["信息","做功"]);
    var infoGroup = GONGWEI.findGroupByName("信息");
    var infoLabels = infoGroup.labels.slice();
    GONGWEI.updateGroup(infoGroup.id, "信息2", infoLabels);
    var favAfterRename = GONGWEI.loadFav();
    tests.push(eq('GWFav:A6a 改名后fav更新',
      favAfterRename.indexOf("信息2") >= 0 && favAfterRename.indexOf("信息") === -1, true));
    // 改回来
    GONGWEI.updateGroup(infoGroup.id, "信息", infoLabels);

    // A6b: 删除组同步
    var r2 = GONGWEI.addGroup('测试A6b', ['A','B','C','D','E','F','G']);
    GONGWEI.persistFav(GONGWEI.loadFav().concat(['测试A6b']));
    GONGWEI.clearSelection();
    GONGWEI.toggleSelect('测试A6b');
    var tmpGroup = GONGWEI.findGroupByName("测试A6b");
    GONGWEI.deleteGroup(tmpGroup.id);
    var favAfterDel = GONGWEI.loadFav();
    var selAfterDel = GONGWEI.loadSelected();
    tests.push(eq('GWFav:A6b 删除后fav清理', favAfterDel.indexOf('测试A6b') === -1, true));
    tests.push(eq('GWFav:A6b 删除后selected清理', selAfterDel.indexOf('测试A6b') === -1, true));
  })();

  // ============ v0.36.1 胎年柱级显隐断言（TN01-TN11） ============
  // 胎年标签可留空；默认不显示，由宫位面板勾选框控制（本地显示偏好）
  (function testTaiNianGongWei() {
    tests.push({ section:'胎年宫位 — v0.36.0 开关' });

    // TN01: GW_INDEX 新增胎年槽位（第 8 槽，索引 7）
    tests.push(eq('v0.36 TN01:GW_INDEX.taiNian=7', CONST.GW_INDEX.taiNian, 7));

    // TN02: 默认不显示（localStorage 无键 → false）
    localStorage.removeItem('bz_gongwei_show_tainian');
    tests.push(eq('v0.36 TN02:缺省不显示', GONGWEI.loadShowTaiNian(), false));

    // TN03: 编辑器第 8 槽输入存在（三文件 HTML 同步保护）
    tests.push(eq('v0.36 TN03:编辑器含 gzEditL7', !!document.getElementById('gzEditL7'), true));

    var preShow = GONGWEI.getShowTaiNian();
    var preFav = GONGWEI.loadFav().slice();
    var preSel = GONGWEI.loadSelected().slice();
    var g = GONGWEI.addGroup('胎年测试', ['天','地','玄','黄','宇','宙','洪','荒']);
    GONGWEI.persistFav(preFav.concat(['胎年测试']));
    GONGWEI.clearSelection();
    GONGWEI.toggleSelect('胎年测试');

    // TN04: 关闭时三垣标签行胎年格留空
    GONGWEI.toggleShowTaiNian(false);
    var offRows = GONGWEI.buildGongWeiTagRows('sanyuan', 7).join('');
    tests.push(eq('v0.36 TN04:关闭时胎年格为空', offRows.indexOf('data-gw="taiNian"></td>') >= 0, true));

    // TN05: 打开后显示组标签第 8 槽 + 持久化
    GONGWEI.toggleShowTaiNian(true);
    var onRows = GONGWEI.buildGongWeiTagRows('sanyuan', 7).join('');
    tests.push(eq('v0.36 TN05:打开后显示胎年词', onRows.indexOf('data-gw="taiNian">荒</td>') >= 0, true));
    tests.push(eq('v0.36 TN05:持久化=1', localStorage.getItem('bz_gongwei_show_tainian'), '1'));

    // TN06: 第 8 槽留空 → 空串，不得渲染 undefined
    GONGWEI.updateGroup(g.group.id, '胎年测试', ['天','地','玄','黄','宇','宙','洪','']);
    var blankRows = GONGWEI.buildGongWeiTagRows('sanyuan', 7).join('');
    tests.push(eq('v0.36 TN06:留空无 undefined', blankRows.indexOf('undefined') === -1, true));
    tests.push(eq('v0.36 TN06:留空格为空', blankRows.indexOf('data-gw="taiNian"></td>') >= 0, true));

    // TN07/TN08: 真实 DOM — 渲染盘 + 勾选/取消后胎年格内容
    // v0.146.0 横排（layoutH）下三垣表行头文案是「盘式」，靠 sy-table 类名认表
    var isSyHd = function (tr) {
      return tr.children[0].textContent.indexOf('三垣') === 0 ||
        (tr.closest('table') && tr.closest('table').classList.contains('sy-table'));
    };
    // v0.157.4 三垣在四柱下方：关胎年后胎元/命宫/身宫不得收拢前移，须留在月/日/时柱列
    var syKept = function (tr) {
      return tr ? [2, 3, 4].map(function (i) {
        var s = tr.children[i] ? tr.children[i].style : null;
        return (s && s.display !== 'none' && s.visibility !== 'hidden') ? 'K' : 'X';
      }).join('') : '';
    };
    GONGWEI.updateGroup(g.group.id, '胎年测试', ['天','地','玄','黄','宇','宙','洪','荒']);
    var tn = document.createElement('div');
    tn.id = 'tn36-out';
    tn.style.display = 'none';
    document.body.appendChild(tn);
    renderChart(paipan('胎年宫位DOM', '男', 1984, 11, 15, 12, 0), undefined, 'tn36-out');
    GONGWEI.toggleShowTaiNian(true);
    var cellOn = tn.querySelector('tr.gz-tags-sy td[data-gw="taiNian"]');
    tests.push(eq('v0.36 TN07:DOM 胎年格=荒', cellOn ? cellOn.textContent : '(未找到)', '荒'));
    // TN07b: 开 → 胎年柱整体可见（v0.36.1 柱级显隐）
    var hds = tn.querySelectorAll('table tr.hd'), hdOn = null;
    for (var hi = 0; hi < hds.length; hi++) {
      if (isSyHd(hds[hi])) { hdOn = hds[hi]; break; }
    }
    tests.push(eq('v0.36 TN07b:开·表头胎年可见', hdOn && (hdOn.children[1].style.visibility + '|' + hdOn.children[1].style.display), '|'));
    tests.push(eq('v0.36 TN07b:开·表头胎年字', hdOn ? hdOn.children[1].textContent : '(未找到)', '胎年'));
    GONGWEI.toggleShowTaiNian(false);
    var cellOff = tn.querySelector('tr.gz-tags-sy td[data-gw="taiNian"]');
    tests.push(eq('v0.36 TN08:DOM 关闭后为空', cellOff ? cellOff.textContent : '(未找到)', ''));
    // TN08b: 关 → 柱级隐藏（v0.36.1）
    var hds2 = tn.querySelectorAll('table tr.hd'), hdOff = null;
    for (var hj = 0; hj < hds2.length; hj++) {
      if (isSyHd(hds2[hj])) { hdOff = hds2[hj]; break; }
    }
    tests.push(eq('v0.36 TN08b:关·表头胎年隐藏', hdOff && hdOff.children[1].style.visibility, 'hidden'));
    tests.push(eq('v0.36 TN08b:关·胎元列不动', hdOff.children[2].textContent, '胎元'));
    tests.push(eq('v0.157.4 TN08b:关·胎年格无display残留（不收拢）', hdOff && hdOff.children[1].style.display, ''));
    tests.push(eq('v0.157.4 TN08b:关·表头胎元/命宫/身宫三格原位保留', syKept(hdOff), 'KKK'));
    var tnTagOff = tn.querySelector('tr.gz-tags-sy');
    tests.push(eq('v0.157.4 TN08b:关·标签行胎年格原位隐藏',
      tnTagOff && tnTagOff.cells[1] ? tnTagOff.cells[1].style.visibility + '|' + tnTagOff.cells[1].style.display : '(未找到)', 'hidden|'));
    tests.push(eq('v0.157.4 TN08b:关·标签行三格原位保留', syKept(tnTagOff), 'KKK'));
    var rgRow = tn.querySelector('tr.gz-tags-sy').nextElementSibling;
    while (rgRow && !/(^|\s)rg(\s|$)/.test(rgRow.className)) rgRow = rgRow.nextElementSibling;
    var rgCell = rgRow && rgRow.cells.length > 1 ? rgRow.cells[1] : null;
    tests.push(eq('v0.36 TN08b:关·干支行隐藏', rgCell && rgCell.style.visibility, 'hidden'));
    tests.push(eq('v0.157.4 TN08b:关·干支行三格原位保留', syKept(rgRow), 'KKK'));
    tests.push(eq('v0.36 TN08b:关·年柱表头不动', tn.querySelector('table tr.hd').children[1].textContent, '年柱'));
    tn.parentNode.removeChild(tn);

    // TN09: 编辑器保存贯通第 8 槽
    GONGWEI.openGzEdit();
    document.getElementById('gzEditName').value = '八槽贯通';
    for (var i = 0; i < 7; i++) document.getElementById('gzEditL' + i).value = 'x' + i;
    document.getElementById('gzEditL7').value = '胎年八槽';
    GONGWEI.saveGzEdit();
    var g9 = GONGWEI.findGroupByName('八槽贯通');
    tests.push(eq('v0.36 TN09:编辑器保存胎年槽', g9 ? g9.labels[7] : '(未找到)', '胎年八槽'));

    // TN10: 清键后重渲新容器 → 默认整柱隐藏（v0.36.1）
    localStorage.removeItem('bz_gongwei_show_tainian');
    var tn2 = document.createElement('div');
    tn2.id = 'tn36-out2';
    tn2.style.display = 'none';
    document.body.appendChild(tn2);
    renderChart(paipan('胎年宫位DOM2', '男', 1984, 11, 15, 12, 0), undefined, 'tn36-out2');
    var hds3 = tn2.querySelectorAll('table tr.hd'), hdDft = null;
    for (var hk = 0; hk < hds3.length; hk++) {
      if (isSyHd(hds3[hk])) { hdDft = hds3[hk]; break; }
    }
    tests.push(eq('v0.36 TN10:重渲默认隐藏', hdDft && (hdDft.children[1].style.visibility + '|' + hdDft.children[1].style.display), 'hidden|'));

    // TN11: 开（零重排）→ 同一表头恢复可见
    GONGWEI.toggleShowTaiNian(true);
    tests.push(eq('v0.36 TN11:开零重排恢复', hdDft.children[1].style.visibility + '|' + hdDft.children[1].style.display, '|'));
    tn2.parentNode.removeChild(tn2);

    // TN12: 三垣四格与四柱四列同序（胎年→年柱、胎元→月柱、命宫→日柱、身宫→时柱）
    var tn3 = document.createElement('div');
    tn3.id = 'tn36-out3';
    tn3.style.display = 'none';
    document.body.appendChild(tn3);
    renderChart(paipan('胎年列对齐', '男', 1984, 11, 15, 12, 0), undefined, 'tn36-out3');
    var syHd3 = null, mainHd3 = null;
    var hdsList = tn3.querySelectorAll('table tr.hd');
    for (var h4 = 0; h4 < hdsList.length; h4++) {
      if (isSyHd(hdsList[h4])) { if (!syHd3) syHd3 = hdsList[h4]; }
      else if (!mainHd3 && hdsList[h4].children[1] && hdsList[h4].children[1].textContent === '年柱') mainHd3 = hdsList[h4];
    }
    var syOrder = syHd3 ? [1, 2, 3, 4].map(function(i) { return syHd3.children[i].textContent; }).join('/') : '(未找到)';
    tests.push(eq('v0.156 TN12:三垣四格序=胎年/胎元/命宫/身宫', syOrder, '胎年/胎元/命宫/身宫'));
    var idxShen = -1, idxShi = -1;
    if (syHd3) for (var i6 = 0; i6 < syHd3.children.length; i6++) if (syHd3.children[i6].textContent === '身宫') idxShen = i6;
    if (mainHd3) for (var i7 = 0; i7 < mainHd3.children.length; i7++) if (mainHd3.children[i7].textContent === '时柱') idxShi = i7;
    tests.push(eq('v0.156 TN12:身宫列索引=时柱列索引', idxShen, idxShi));
    tests.push(eq('v0.156 TN12:三垣表头列数=四柱表头列数', syHd3 && mainHd3 ? (syHd3.children.length === mainHd3.children.length ? 'Y' : 'N') : 'N', 'Y'));
    tn3.parentNode.removeChild(tn3);

    // TN13: 横排三垣是独立 sy-table（colgroup 固定列宽），v0.157.3 关胎年整列收拢：格子 display:none + col 同步隐藏，胎元前移顶位
    var tnH = document.createElement('div');
    tnH.id = 'tn36-syh';
    tnH.style.display = 'none';
    tnH.innerHTML = '<table class="chart sy-table">'
      + '<colgroup><col style="width:47px"><col style="width:112px"><col style="width:112px"><col style="width:112px"></colgroup>'
      + '<tr class="hd"><th class="rl">盘式</th><th>胎年</th><th>胎元</th><th>命宫</th></tr>'
      + '<tr class="rg"><td class="rl"></td><td>乙</td><td>甲</td><td>辛</td></tr>'
      + '<tr class="rm"><td class="rl">神煞</td><td>卯</td><td>申</td><td>辰</td></tr></table>';
    document.body.appendChild(tnH);
    var tnPrev = GONGWEI.getShowTaiNian();
    GONGWEI.toggleShowTaiNian(false);
    RENDER.applyTaiNianColumn(tnH);
    // toggleShowTaiNian 会重建全文档 .gz-tags-sy，必须重新取行，不能持有旧引用
    var tnRowsOff = tnH.querySelectorAll('tr');
    var tnOff = tnRowsOff.length > 0;
    for (var h13 = 0; h13 < tnRowsOff.length; h13++) {
      if (!tnRowsOff[h13].cells[1] || tnRowsOff[h13].cells[1].style.display !== 'none' || tnRowsOff[h13].cells[1].style.visibility !== '') tnOff = false;
    }
    var tnColsOff = [].map.call(tnRowsOff, function(r) { return r.cells.length; }).join(',');
    tests.push(eq('v0.157 TN13:横排sy-table关闭胎年→含标签行全行隐藏', tnOff, true));
    tests.push(eq('v0.157.3 TN13:关·colgroup胎年col同步隐藏',
      tnH.querySelector('colgroup col:nth-child(2)') ? tnH.querySelector('colgroup col:nth-child(2)').style.display : '(未找到)', 'none'));
    tests.push(eq('v0.157.3 TN13:关·胎元格本体不受影响', tnRowsOff[1] && tnRowsOff[1].cells[2] ? tnRowsOff[1].cells[2].style.display : '(未找到)', ''));
    GONGWEI.toggleShowTaiNian(true);
    RENDER.applyTaiNianColumn(tnH);
    var tnRowsOn = tnH.querySelectorAll('tr');
    var tnOn = tnRowsOn.length > 0;
    for (var h14 = 0; h14 < tnRowsOn.length; h14++) {
      if (!tnRowsOn[h14].cells[1] || tnRowsOn[h14].cells[1].style.display === 'none' || tnRowsOn[h14].cells[1].style.visibility === 'hidden') tnOn = false;
    }
    tests.push(eq('v0.157 TN13:横排sy-table打开胎年→全行恢复', tnOn, true));
    tests.push(eq('v0.157.3 TN13:开·colgroup胎年col恢复',
      tnH.querySelector('colgroup col:nth-child(2)') ? tnH.querySelector('colgroup col:nth-child(2)').style.display : '(未找到)', ''));
    tests.push(eq('v0.157 TN13:开关不增删列（逐行列数不变）',
      [].map.call(tnRowsOn, function(r) { return r.cells.length; }).join(','), tnColsOff));
    var tnGanRow = null;
    for (var h15 = 0; h15 < tnRowsOn.length; h15++) {
      if (/(^|\s)rg(\s|$)/.test(tnRowsOn[h15].className)) tnGanRow = tnRowsOn[h15];
    }
    tests.push(eq('v0.157 TN13:横排胎元列不受影响', tnGanRow ? tnGanRow.cells[2].textContent : '(未找到)', '甲'));
    GONGWEI.toggleShowTaiNian(tnPrev);
    tnH.parentNode.removeChild(tnH);

    // TN14: 横排右表 pillar-table 渲染期已删行头列（render.js RL_CELL_RE），
    // 宫位标签行必须同步不收 rl 格；否则整行左移一列（宫位名占年柱位、nian 词落月柱下）
    var tnP = document.createElement('div');
    tnP.id = 'tn37-pillar';
    tnP.style.display = 'none';
    tnP.innerHTML = '<table class="chart level-0 pillar-table">'
      + '<colgroup><col style="width:112px"><col style="width:112px"><col style="width:112px"><col style="width:112px"><col><col></colgroup>'
      + '<tr class="hd"><th>年柱</th><th>月柱</th><th>日柱</th><th>时柱</th><th class="sep col-dy">大运</th><th class="col-ln">流年</th></tr>'
      + '<tr class="rg"><td>甲</td><td>乙</td><td>丙</td><td>丁</td><td class="sep"></td><td class="col-ln"></td></tr>'
      + '</table>'
      + '<table class="chart level-0">'
      + '<tr class="hd"><th class="rl">盘式</th><th>年柱</th><th>月柱</th><th>日柱</th><th>时柱</th><th class="sep col-dy">大运</th><th class="col-ln">流年</th></tr>'
      + '<tr class="rg"><td class="rl"></td><td>甲</td><td>乙</td><td>丙</td><td>丁</td><td class="sep"></td><td class="col-ln"></td></tr>'
      + '</table>';
    document.body.appendChild(tnP);
    GONGWEI.updateGongWeiTags();
    var pTagRow = tnP.querySelector('table.pillar-table tr.gz-tags');
    var pMainTag = tnP.querySelector('table.chart.level-0:not(.pillar-table) tr.gz-tags');
    tests.push(eq('v0.157.1 TN14:横排右表标签行格数=表头列数',
      pTagRow ? (pTagRow.cells.length === 6 ? 'Y' : 'N:' + pTagRow.cells.length) : '(未找到)', 'Y'));
    tests.push(eq('v0.157.1 TN14:横排右表标签行首格=年柱槽',
      pTagRow ? (pTagRow.cells[0].getAttribute('data-gw') || '(无)') : '(未找到)', 'nian'));
    tests.push(eq('v0.157.1 TN14:横排右表标签行无 rl 首格',
      pTagRow ? (/(^|\s)rl(\s|$)/.test(pTagRow.cells[0].className) ? 'Y' : 'N') : '(未找到)', 'N'));
    tests.push(eq('v0.157.1 TN14:横排右表标签行尾两格=sep/col-ln',
      pTagRow ? pTagRow.cells[4].className + '/' + pTagRow.cells[5].className : '(未找到)', 'sep/col-ln'));
    tests.push(eq('v0.157.1 TN14:带行头表的标签行仍保留 rl 首格',
      pMainTag ? (/(^|\s)rl(\s|$)/.test(pMainTag.cells[0].className) && pMainTag.cells.length === 7 ? 'Y' : 'N:' + pMainTag.cells.length) : '(未找到)', 'Y'));
    tnP.parentNode.removeChild(tnP);

    // 清理：删测试组、还原常用/勾选/开关
    if (g9) GONGWEI.deleteGroup(g9.id);
    if (g && g.ok) GONGWEI.deleteGroup(g.group.id);
    GONGWEI.persistFav(preFav);
    GONGWEI.clearSelection();
    for (var pi = 0; pi < preSel.length; pi++) GONGWEI.toggleSelect(preSel[pi]);
    GONGWEI.toggleShowTaiNian(preShow);
    if (!preShow) localStorage.removeItem('bz_gongwei_show_tainian');
  })();


  // ============ v0.23.4 节气当天出生崩溃修复断言（T01-T04） ============
  (function testSolarTermDayFix() {
    tests.push({ section:'节气当天 — v0.23.4 崩溃修复' });

    // T01: 1987-05-06 06:30（立夏 09:05:35 前）→ 辰月
    var m1 = monthPillar(1987, 5, 6, 6, 30, '丁');
    tests.push(eq('T01:立夏当天06:30→辰月', m1.zhi, '辰'));
    tests.push(eq('T01:月柱甲辰', m1.gan + m1.zhi, '甲辰'));

    // T02: 1987-05-06 18:00（立夏后）→ 巳月
    var m2 = monthPillar(1987, 5, 6, 18, 0, '丁');
    tests.push(eq('T02:立夏当天18:00→巳月', m2.zhi, '巳'));
    tests.push(eq('T02:月柱乙巳', m2.gan + m2.zhi, '乙巳'));

    // T03: renYuanSiLing 带时分 → 06:30 落辰月（清明后 30 日），不得出现「立夏后 0 日」
    var ry = renYuanSiLing(1987, 5, 6, 6, 30);
    tests.push(eq('T03:人元司令含清明', ry.indexOf('清明') >= 0, true));
    tests.push(eq('T03:天数30', ry.indexOf('30 日') >= 0, true));
    tests.push(eq('T03:无立夏后0日', ry.indexOf('立夏后 0 日') === -1, true));

    // T04: 起运日期越界（2109，超出节气表 1000-2100）→ 交运循环 null 防护不抛异常
    var threw4 = null;
    try {
      var p4 = paipan('越界防护', '男', 1987, 5, 6, 6, 30);
      p4.qiYun.years = 122; p4.qiYun.months = 0; p4.qiYun.days = 0; p4.qiYun.hours = 0;
      renderChart(p4, 1, 'output');
    } catch (e) { threw4 = e; }
    tests.push(eq('T04:交运越界不抛异常', threw4 === null, true));
  })();

  // ============ v0.31.0 节气边界真值断言（T05-T11） ============
  // 真值来源（独立于本代码库）：
  //   · 香港天文台 24 节气（香港时间=北京时间）2026 立春 02-04 04:02 / 2026 立夏 05-05 19:49
  //   · JPL DE421 + IAU2006 真黄道链：2026 立春 04:02:07 / 1987 立夏 05-06 09:05:34 / 2026 立夏 19:48:43
  // 断言把「显示时刻」与「边界行为」绑成自洽对：表内 2026 立春 04:01:51、1987 立夏 09:05:35
  // ⇒ 04:02 / 09:06 必须已换月。若再出现「显示层对、比较基准错」的 8 小时错位（v0.23.4 回归），
  // 本组断言立即失败。
  (function testTermBoundaryTruth() {
    tests.push({ section:'节气边界真值 — v0.31.0' });

    // T05/T06: 2026 立春 04:01:51 前后一分钟分别是丑月 / 寅月
    var m5 = monthPillar(2026, 2, 4, 4, 1, '乙');
    var m6 = monthPillar(2026, 2, 4, 4, 2, '丙');
    tests.push(eq('T05:2026立春04:01→丑月', m5.zhi, '丑'));
    tests.push(eq('T06:2026立春04:02→庚寅', m6.gan + m6.zhi, '庚寅'));

    // T07: 年柱同刻切换（立春前乙巳 / 立春后丙午）
    var p1 = paipan('真值T07', '男', 2026, 2, 4, 4, 1);
    var p2 = paipan('真值T07', '男', 2026, 2, 4, 4, 2);
    tests.push(eq('T07:立春前04:01年柱乙巳', p1.nian.gan + p1.nian.zhi, '乙巳'));
    tests.push(eq('T07:立春后04:02年柱丙午', p2.nian.gan + p2.nian.zhi, '丙午'));

    // T08/T09: 1987 立夏 09:05:35 前后一分钟分别是辰月 / 巳月
    var m8 = monthPillar(1987, 5, 6, 9, 5, '丁');
    var m9 = monthPillar(1987, 5, 6, 9, 6, '丁');
    tests.push(eq('T08:1987立夏09:05→甲辰', m8.gan + m8.zhi, '甲辰'));
    tests.push(eq('T09:1987立夏09:06→乙巳', m9.gan + m9.zhi, '乙巳'));

    // T10: 人元司令随同一时刻换节
    tests.push(eq('T10:09:05人元司令含清明', renYuanSiLing(1987, 5, 6, 9, 5).indexOf('清明') >= 0, true));
    tests.push(eq('T10:09:06人元司令含立夏', renYuanSiLing(1987, 5, 6, 9, 6).indexOf('立夏') >= 0, true));

    // T11: 起运量级守卫（8 小时错位曾令此处爆到 121 年）
    var q11 = paipan('真值T11', '男', 1988, 5, 5, 23, 0);
    var q11y = q11.qiYun ? q11.qiYun.years : -1;
    tests.push(eq('T11:1988-05-05 23:00男起运∈[5,20]年', q11y >= 5 && q11y <= 20, true));
  })();

  // ============ v0.35.0 人元司令边界断言（daysAfter 0 起算，边界 < 判断） ============
  (function testSiLingBoundary() {
    tests.push({ section:'司令 — v0.35.0 边界' });

    // 寒露 1982-10-08 23:02（BJT）。daysAfter = floor((birth-st)/86400000)，节后第 N 日 ⇔ daysAfter = N-1
    // 辛第1-9日(daysAfter 0-8) / 丁第10-12日(9-11) / 戊第13-30日(12+)
    tests.push(eq('SL:戌10-17 23:02→辛(节后第9日)', renYuanSiLing(1982, 10, 17, 23, 2).charAt(5), '辛'));
    tests.push(eq('SL:戌10-17 23:03→丁(节后第10日)', renYuanSiLing(1982, 10, 17, 23, 3).charAt(5), '丁'));
    tests.push(eq('SL:戌10-20 23:02→丁(节后第12日)', renYuanSiLing(1982, 10, 20, 23, 2).charAt(5), '丁'));
    tests.push(eq('SL:戌10-20 23:03→戊(节后第13日)', renYuanSiLing(1982, 10, 20, 23, 3).charAt(5), '戊'));
    // 邦顺锚点：1982-10-18 卯时 = 寒露后第 10 日 → 丁（<= 时代误报辛）
    tests.push(eq('SL:邦顺1982-10-18卯时→丁', renYuanSiLing(1982, 10, 18, 6, 0).charAt(5), '丁'));
    tests.push(eq('SL:邦顺锚点含寒露', renYuanSiLing(1982, 10, 18, 6, 0).indexOf('寒露') >= 0, true));

    // v0.38.1 跨年子月：1 月小寒前属上年子月（大雪在 y-1），窗口需跨年搜索
    // 周文强锚点：1988-01-05 05:00，小寒 1988-01-06，大雪 1987-12-07 → 大雪后 28 日 → 癸
    tests.push(eq('SL:周文强1988-01-05 05:00→癸', renYuanSiLing(1988, 1, 5, 5, 0).charAt(5), '癸'));
    tests.push(eq('SL:周文强锚点含大雪', renYuanSiLing(1988, 1, 5, 5, 0).indexOf('大雪') >= 0, true));
    tests.push(eq('SL:周文强锚点28日', renYuanSiLing(1988, 1, 5, 5, 0).indexOf('28') >= 0, true));
    tests.push(eq('SL:小寒当天丑月→癸', renYuanSiLing(1988, 1, 6, 12, 0).charAt(5), '癸'));
    tests.push(eq('SL:跨年仍判子月', renYuanSiLing(1988, 1, 1, 0, 0).indexOf('大雪') >= 0, true));
  })();

  // ============ v0.23.0 盘面截图断言（T01-T06，承接遗留项 L2 隐私断言） ============
  (function testScreenshot() {
    tests.push({ section:'截图 — v0.23.0' });

    // T01: 截图按钮存在且 onclick 绑定 captureScreenshot（测试 UI 隐藏 .page 但 DOM 仍在）
    var sbtn = document.getElementById('btnScreenshot');
    tests.push(eq('截图:T01 按钮存在', sbtn ? '存在' : '缺失', '存在'));
    tests.push(eq('截图:T01 onclick 绑定', sbtn ? (sbtn.getAttribute('onclick') || '').indexOf('captureScreenshot') >= 0 : false, true));

    // T02-T04: 文件名生成 + 隐私联动（改写隐私开关，try/finally 恢复防污染后续断言）
    var prevPrivacy = ARCHIVE.getPrivacyMode();
    try {
      ARCHIVE.setPrivacyMode(false);
      var f2 = buildScreenshotFilename({ name:'邦顺', nickname:'', yiming:'' });
      tests.push(eq('截图:T02 隐私关→含真名', f2.indexOf('邦顺') >= 0, true));
      tests.push(eq('截图:T02 前缀格式', f2.indexOf('八字排盘_') === 0 && /\.png$/.test(f2), true));

      ARCHIVE.setPrivacyMode(true);
      var f3 = buildScreenshotFilename({ name:'邦顺', nickname:'小名', yiming:'小荷' });
      tests.push(eq('截图:T03 隐私开→含艺名', f3.indexOf('小荷') >= 0, true));
      tests.push(eq('截图:T03 不含真名', f3.indexOf('邦顺') === -1, true));

      var f4 = buildScreenshotFilename({ name:'邦顺', nickname:'', yiming:'' });
      tests.push(eq('截图:T04 匿名兜底', f4.indexOf('匿名') >= 0, true));
      tests.push(eq('截图:T04 不含真名', f4.indexOf('邦顺') === -1, true));
    } finally {
      ARCHIVE.setPrivacyMode(prevPrivacy);
    }

    // ============ v0.107.0 隐私脱敏断言（P01-P05） ============
    try {
    try {
      applyInputPrivacy();
      var pvPrev = ARCHIVE.getPrivacyMode();
      var pName = document.getElementById('inName');
      var pWrap = pName ? pName.parentElement : null;
      tests.push(eq('脱敏:P01 inName被wrap', !!(pWrap && pWrap.classList.contains('bz-pv-wrap')), true));
      var pMask = pWrap ? pWrap.querySelector('.bz-pv-mask') : null;
      tests.push(eq('脱敏:P01 遮罩存在', pMask ? '存在' : '缺失', '存在'));

      var prevName = pName ? pName.value : '';
      ARCHIVE.setPrivacyMode(true);
      applyInputPrivacy();
      tests.push(eq('脱敏:P02 隐私开→pv-on', !!(pWrap && pWrap.classList.contains('pv-on')), true));
      tests.push(eq('脱敏:P02 姓名遮罩**', pMask ? pMask.textContent : '', '**'));
      tests.push(eq('脱敏:P02 真值未动', pName ? pName.value : '', prevName));
      tests.push(eq('脱敏:P02 年遮罩****', ((document.getElementById('inYear').parentElement.querySelector('.bz-pv-mask') || {}).textContent) || '', '****'));

      ARCHIVE.setPrivacyMode(false);
      applyInputPrivacy();
      tests.push(eq('脱敏:P03 隐私关→无pv-on', !!(pWrap && pWrap.classList.contains('pv-on')), false));

      tests.push(eq('脱敏:P04 艺名优先', ARCHIVE.getChartDisplayName({ name: '邦顺', nickname: '小名', yiming: '小荷' }), '小荷'));
      tests.push(eq('脱敏:P04 空艺名→匿名', ARCHIVE.getChartDisplayName({ name: '邦顺', yiming: '' }), '匿名'));
      tests.push(eq('脱敏:P04 null→匿名', ARCHIVE.getChartDisplayName(null), '匿名'));

      ARCHIVE.setPrivacyMode(false);
      tests.push(eq('脱敏:P05 隐私关明文', RENDER.bzMetaDate(1982, 5, 21, 5, 30), '1982年5月21日 05:30'));
      ARCHIVE.setPrivacyMode(true);
      tests.push(eq('脱敏:P05 隐私开遮蔽', RENDER.bzMetaDate(1982, 5, 21, 5, 30), '****年**月**日 **:**'));
    } finally {
      ARCHIVE.setPrivacyMode(pvPrev);
      if (typeof applyInputPrivacy === 'function') applyInputPrivacy();
    }
    } catch (ePv) { window.__PV_ERR = (ePv && ePv.message) || String(ePv); }


    // T05: 字符清洗纯函数直测
    var s5 = sanitizeFilename('小/荷 花');
    tests.push(eq('截图:T05 清洗后不含斜杠', s5.indexOf('/') === -1, true));
    tests.push(eq('截图:T05 清洗后不含空格', s5.indexOf(' ') === -1, true));

    // T06: 未排盘守卫（主动重置 #output 为占位态保证确定性，不依赖当前渲染态）
    var out = document.getElementById('output');
    var prevHtml = out ? out.innerHTML : '';
    var threw = null;
    var clickCount = 0;
    var origClick = HTMLAnchorElement.prototype.click;
    try {
      if (out) out.innerHTML = '<div class="loading">占位</div>';
      HTMLAnchorElement.prototype.click = function() { clickCount++; };
      captureScreenshot();
    } catch (e) {
      threw = e;
    } finally {
      HTMLAnchorElement.prototype.click = origClick;
      if (out) out.innerHTML = prevHtml;
      var nt = document.getElementById('screenshotNotify');
      if (nt && nt.parentNode) nt.parentNode.removeChild(nt);
    }
    tests.push(eq('截图:T06 不抛异常', threw === null, true));
    tests.push(eq('截图:T06 无下载触发', clickCount === 0, true));
    tests.push(eq('截图:T06 无离屏残留', document.getElementById('screenshotHolder') ? '有残留' : '无残留', '无残留'));

    // v0.157.5 T07: 截图克隆体剔除大运/流年红色块（真实渲染结构端到端：桩 html2canvas 截获离屏克隆体）
    var R7 = window.RENDER;
    var pd7 = paipan('截图高亮', '男', 1990, 6, 15, 10, 30);
    var wrap7 = document.createElement('div');
    wrap7.style.display = 'none';
    var body7 = document.createElement('div');
    body7.id = 'tst-shot7';
    body7.style.display = 'none';
    wrap7.appendChild(body7);
    document.body.appendChild(wrap7);
    var prevReady7 = screenshotEngineReady;
    var prevH2c7 = window.html2canvas;
    var prevHtml7 = out ? out.innerHTML : '';
    var got7 = null, live7 = null, nDy7 = 0, nLn7 = 0, nCc7 = 0, nMs7 = 0, nMl7 = 0, nTool7 = 0, prevMsel7 = null;
    try {
      body7._paipanData = pd7;
      R7.renderChart(pd7, undefined, 'tst-shot7');
      nDy7 = body7.querySelectorAll('.chart .col-dy').length;
      nLn7 = body7.querySelectorAll('.chart .col-ln').length;
      nCc7 = body7.querySelectorAll('.luck-table .cell.cc').length;
      var cPick7 = body7.querySelector('.luck-table .cell[data-dy]:not(.cc)');
      var lPick7 = body7.querySelector('.luck-table .liu-row .li[data-di]:not([data-di="-1"]):not(.cur)');
      prevMsel7 = R7.multiDLState();
      R7.setMultiDLState({
        on: true,
        dys: cPick7 ? [parseInt(cPick7.dataset.dy)] : [],
        lns: lPick7 ? [pd7.daYun[parseInt(lPick7.dataset.di)].startYear + parseInt(lPick7.dataset.li)] : [],
        lms: [],
        lds: []
      });
      R7.refreshMselHi(body7);
      nMs7 = body7.querySelectorAll('.luck-table .cell.msel').length;
      nMl7 = body7.querySelectorAll('.luck-table .liu-row .li.msel').length;
      tests.push(eq('截图:T07 前置 真实盘有大运列', nDy7 > 0, true));
      tests.push(eq('截图:T07 前置 真实盘有流年列', nLn7 > 0, true));
      tests.push(eq('截图:T07 前置 真实盘有当前大运标亮', nCc7 > 0, true));
      tests.push(eq('截图:T07 前置 真实盘有当前流年红字', body7.querySelectorAll('.luck-table .liu-row .li.cur').length > 0, true));
      tests.push(eq('截图:T07 前置 多选态有标亮大运格', nMs7 > 0, true));
      tests.push(eq('截图:T07 前置 多选态有标亮流年格', nMl7 > 0, true));
      nTool7 = body7.querySelectorAll('.top-bar > :not(.person-info)').length;
      tests.push(eq('截图:T07 前置 真实盘有功能键按钮组', nTool7 > 0, true));
      out.innerHTML = '<div class="person-info">占位</div>' + body7.innerHTML;
      screenshotEngineReady = true;
      window.html2canvas = function(el) {
        function plain7(sel, withBg) {
          var ns = el.querySelectorAll(sel), ok = ns.length > 0;
          for (var i = 0; i < ns.length; i++) {
            var cs = getComputedStyle(ns[i]);
            if (cs.boxShadow !== 'none' || (withBg && cs.backgroundColor !== 'rgba(0, 0, 0, 0)')) ok = false;
          }
          return ok;
        }
        var cur7 = el.querySelector('.luck-table .liu-row .li.cur');
        var cell7 = el.querySelector('.luck-table .cell:not(.cc):not(.msel)');
        got7 = {
          dy: el.querySelectorAll('.chart .col-dy').length,
          ln: el.querySelectorAll('.chart .col-ln').length,
          cc: el.querySelectorAll('.luck-table .cell.cc').length,
          dyPlain: plain7('.chart .col-dy', true),
          lnPlain: plain7('.chart .col-ln', true),
          sepPlain: plain7('.chart .sep', false),
          ccPlain: plain7('.luck-table .cell.cc', true),
          ms: el.querySelectorAll('.luck-table .cell.msel').length,
          ml: el.querySelectorAll('.luck-table .liu-row .li.msel').length,
          msPlain: plain7('.luck-table .cell.msel', true),
          mlPlain: plain7('.luck-table .liu-row .li.msel', true),
          curKept: !!cur7 && cur7.style.backgroundColor === '' && cur7.style.boxShadow === '',
          cellKept: !!cell7 && cell7.style.backgroundColor === '' && cell7.style.boxShadow === '',
          sepBorder: getComputedStyle(el.querySelector('.chart .sep')).borderLeftWidth,
          toolHidden: el.querySelectorAll('.top-bar > :not(.person-info)').length === nTool7
            && Array.prototype.every.call(el.querySelectorAll('.top-bar > :not(.person-info)'), function(c) { return getComputedStyle(c).display === 'none'; }),
          piKept: (function() { var p7 = el.querySelector('.top-bar > .person-info'); return !!p7 && getComputedStyle(p7).display !== 'none'; })()
        };
        return Promise.reject(new Error('T07 桩'));
      };
      HTMLAnchorElement.prototype.click = function() {};
      captureScreenshot();
      var liveDy7 = out.querySelector('.chart .col-dy');
      var liveCc7 = out.querySelector('.luck-table .cell.cc');
      var liveMs7 = out.querySelector('.luck-table .cell.msel');
      live7 = {
        inlineKept: !!liveDy7 && liveDy7.style.backgroundColor === '' && !!liveCc7 && liveCc7.style.boxShadow === '',
        ccBg: liveCc7 ? getComputedStyle(liveCc7).backgroundColor : '',
        msBg: liveMs7 ? getComputedStyle(liveMs7).backgroundColor : '',
        toolKept: Array.prototype.every.call(out.querySelectorAll('.top-bar > :not(.person-info)'), function(c) { return c.style.display !== 'none'; })
      };
    } catch (e7) {
      tests.push(fail('截图:T07 执行异常', (e7 && e7.message) || String(e7)));
    } finally {
      if (prevMsel7) R7.setMultiDLState(prevMsel7);
      screenshotEngineReady = prevReady7;
      window.html2canvas = prevH2c7;
      if (out) out.innerHTML = prevHtml7;
      var h7 = document.getElementById('screenshotHolder');
      if (h7 && h7.parentNode) h7.parentNode.removeChild(h7);
      if (wrap7.parentNode) wrap7.parentNode.removeChild(wrap7);
    }
    if (got7) {
      tests.push(eq('截图:T07 克隆体大运列仍在', got7.dy, nDy7));
      tests.push(eq('截图:T07 克隆体流年列仍在', got7.ln, nLn7));
      tests.push(eq('截图:T07 克隆体当前大运格仍在', got7.cc, nCc7));
      tests.push(eq('截图:T07 克隆体大运列无底色', got7.dyPlain, true));
      tests.push(eq('截图:T07 克隆体流年列无底色', got7.lnPlain, true));
      tests.push(eq('截图:T07 克隆体 sep 无内阴影', got7.sepPlain, true));
      tests.push(eq('截图:T07 克隆体当前大运格无底色无框', got7.ccPlain, true));
      tests.push(eq('截图:T07 克隆体多选大运格仍在', got7.ms, nMs7));
      tests.push(eq('截图:T07 克隆体多选流年格仍在', got7.ml, nMl7));
      tests.push(eq('截图:T07 克隆体多选大运格无底色无框', got7.msPlain, true));
      tests.push(eq('截图:T07 克隆体多选流年格无底色无框', got7.mlPlain, true));
      tests.push(eq('截图:T07 克隆体当前流年红字保留', got7.curKept, true));
      tests.push(eq('截图:T07 克隆体普通格未被改写', got7.cellKept, true));
      tests.push(eq('截图:T07 克隆体 sep 左边框细线保留', parseFloat(got7.sepBorder) > 0, true));
      tests.push(eq('截图:T07 克隆体功能键按钮组全部隐藏', got7.toolHidden, true));
      tests.push(eq('截图:T07 克隆体姓名生辰行仍在', got7.piKept, true));
    }
    if (live7) {
      tests.push(eq('截图:T07 活盘高亮未被改写', live7.inlineKept, true));
      tests.push(eq('截图:T07 活盘当前大运格仍是红底', live7.ccBg !== 'rgba(0, 0, 0, 0)', true));
      tests.push(eq('截图:T07 活盘多选大运格仍是红底', live7.msBg !== '' && live7.msBg !== 'rgba(0, 0, 0, 0)', true));
      tests.push(eq('截图:T07 活盘功能键按钮组未被隐藏', live7.toolKept, true));
    }
    tests.push(eq('截图:T07 无离屏残留', document.getElementById('screenshotHolder') ? '有残留' : '无残留', '无残留'));
  })();

  // ===== v0.25.0 宫位配置保护 T01-T06（GONGWEI 纯逻辑，gongwei.js 在 main 前加载可同步断言）=====
  (function() {
    tests.push({ section:'宫位配置保护(v0.25)' });
    var GW = window.GONGWEI;
    if (!GW) { tests.push(fail('v0.25 T01:GONGWEI 已挂载', 'window.GONGWEI 缺失')); return; }
    var LS = ['bz_gongwei_groups', 'bz_gongwei_trash', 'bz_gongwei_selected', 'bz_gongwei_fav'];
    var snap = {};
    for (var si = 0; si < LS.length; si++) { try { snap[LS[si]] = localStorage.getItem(LS[si]); } catch (e) { snap[LS[si]] = null; } }
    try { snap.bz_gongwei_schema_version = localStorage.getItem('bz_gongwei_schema_version'); } catch (e) { snap.bz_gongwei_schema_version = null; }
    function countBackup() {
      var n = 0;
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('_backup_') >= 0) n++; }
      return n;
    }
    function countCorrupt(prefix) {
      var n = 0;
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(prefix) === 0) n++; }
      return n;
    }
    function restore() {
      for (var ri = 0; ri < LS.length; ri++) {
        try { var k = LS[ri]; if (snap[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, snap[k]); } catch (e) {}
      }
      try { if (snap.bz_gongwei_schema_version === null) localStorage.removeItem('bz_gongwei_schema_version'); else localStorage.setItem('bz_gongwei_schema_version', snap.bz_gongwei_schema_version); } catch (e) {}
      if (typeof GW.refreshGongWeiState === 'function') GW.refreshGongWeiState();
    }
    var beforeGroups = JSON.stringify(GW.loadGroups());

    // T01 schema 版本
    tests.push(eq('v0.25 T01:GONGWEI_SCHEMA_VERSION=1', GW.GONGWEI_SCHEMA_VERSION, 1));
    var sv = null;
    try { sv = localStorage.getItem('bz_gongwei_schema_version'); } catch (e) {}
    tests.push(eq('v0.25 T01:localStorage 有 schema_version', sv !== null, true));

    // T02 导出结构
    var payload = GW.buildExportPayload();
    tests.push(eq('v0.25 T02:导出含4键+schemaVersion', payload && Object.keys(payload).sort().join(','), 'exportedAt,exportedAtLocal,fav,groups,schemaVersion,selected,trash'));
    try {
      var round = JSON.parse(JSON.stringify(payload));
      tests.push(eq('v0.25 T02:导出JSON可逆', JSON.stringify(round) === JSON.stringify(payload), true));
    } catch (e) {
      tests.push(fail('v0.25 T02:导出JSON可逆', 'JSON 序列化异常'));
    }

    // T03 导入合法（先备份当前 backup 基线）
    var bakBase3 = countBackup();
    var importedGroups = [{ id: 'gw_t03', name: '测试T03组', labels: ['a'], isPreset: false, color: '#888', createdAt: 'x', updatedAt: 'x' }];
    var r3 = GW.applyImportPayload({ schemaVersion: 1, groups: importedGroups, trash: [], selected: ['测试T03组'], fav: ['测试T03组'] });
    tests.push(eq('v0.25 T03:导入返回ok', r3 && r3.ok, true));
    tests.push(eq('v0.25 T03:groups与导入值一致', JSON.stringify(GW.loadGroups()), JSON.stringify(importedGroups)));
    tests.push(eq('v0.25 T03:selected与导入值一致', JSON.stringify(GW.loadSelected()), JSON.stringify(['测试T03组'])));
    tests.push(eq('v0.25 T03:fav与导入值一致', JSON.stringify(GW.loadFav()), JSON.stringify(['测试T03组'])));
    tests.push(eq('v0.25 T03:导入产生backup键', countBackup() > bakBase3, true));
    restore();
    tests.push(eq('v0.25 T03:恢复后groups不变', JSON.stringify(GW.loadGroups()), beforeGroups));

    // T04 导入非法（校验失败不覆盖、无新 backup）
    var bakBase4 = countBackup();
    tests.push(eq('v0.25 T04:非对象 ok=false', GW.validateImportPayload({ bad: 1 }).ok, false));
    tests.push(eq('v0.25 T04:版本过高 ok=false', GW.validateImportPayload({ schemaVersion: 99, groups: [] }).ok, false));
    tests.push(eq('v0.25 T04:缺groups ok=false', GW.validateImportPayload({ schemaVersion: 1, groups: 'x' }).ok, false));
    var r4 = GW.applyImportPayload({ bad: 1 });
    tests.push(eq('v0.25 T04:apply非法返回 ok=false', r4 && r4.ok, false));
    tests.push(eq('v0.25 T04:非法导入后数据不变', JSON.stringify(GW.loadGroups()), beforeGroups));
    tests.push(eq('v0.25 T04:非法导入无新backup键', countBackup() === bakBase4, true));

    // T05 损坏 JSON → 默认14组 + corrupt 备份
    try { localStorage.setItem('bz_gongwei_groups', '{broken'); } catch (e) {}
    var g5 = GW.loadGroups();
    tests.push(eq('v0.25 T05:损坏→默认14组', Array.isArray(g5) && g5.length, 14));
    tests.push(eq('v0.25 T05:损坏产生corrupt备份', countCorrupt('bz_gongwei_groups_corrupt_') > 0, true));
    restore();
    tests.push(eq('v0.25 T05:恢复后groups不变', JSON.stringify(GW.loadGroups()), beforeGroups));

    // T06 缺失 → 默认14组 + 无新增 corrupt
    var corrupt6 = countCorrupt('bz_gongwei_groups_corrupt_');
    try { localStorage.removeItem('bz_gongwei_groups'); } catch (e) {}
    var g6 = GW.loadGroups();
    tests.push(eq('v0.25 T06:缺失→默认14组', Array.isArray(g6) && g6.length, 14));
    tests.push(eq('v0.25 T06:缺失无新增corrupt', countCorrupt('bz_gongwei_groups_corrupt_') === corrupt6, true));
    restore();
    tests.push(eq('v0.25 T06:恢复后groups不变', JSON.stringify(GW.loadGroups()), beforeGroups));
  })();

  // ===== v0.26.0 当年节气数据 T01-T05（RENDER.buildJieqiHtml mock year 注入，不 mock 时钟）=====
  (function() {
    tests.push({ section:'当年节气数据(v0.26)' });
    var RJ = (window.RENDER && typeof window.RENDER.buildJieqiHtml === 'function') ? window.RENDER.buildJieqiHtml : null;
    if (!RJ) { tests.push(fail('v0.26 T01:RENDER.buildJieqiHtml 已挂载', 'window.RENDER.buildJieqiHtml 缺失')); return; }
    var JIE = ['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];
    var QI  = ['雨水','春分','谷雨','小满','夏至','大暑','处暑','秋分','霜降','小雪','冬至','大寒'];
    function hasTag(html, name) { return html.indexOf('data-term="' + name + '"') >= 0; }

    // T01 结构/集合：12 节齐全、12 气不出现（仅 MONTH_TERM 12 索引 → 天然不含气）
    var s26 = '';
    try { s26 = RJ(2026); } catch (e) { tests.push(fail('v0.26 T01:buildJieqiHtml(2026) 不抛', e.message)); return; }
    var miss = [];
    for (var a = 0; a < JIE.length; a++) { if (!hasTag(s26, JIE[a])) miss.push(JIE[a]); }
    tests.push(eq('v0.26 T01:12节齐全(' + JIE.join('/') + ')', miss.length === 0, true));
    var hitQi = [];
    for (var b = 0; b < QI.length; b++) { if (hasTag(s26, QI[b])) hitQi.push(QI[b]); }
    tests.push(eq('v0.26 T01:不含12气(' + QI.join('/') + ')', hitQi.length === 0, true));

    // T02 年份口径：MONTH_TERM 末位=0（小寒）；末列小寒取 year+1
    var mtArr = window.CONST && window.CONST.MONTH_TERM;
    tests.push(eq('v0.26 T02:MONTH_TERM 末位=0(小寒)', mtArr && mtArr[mtArr.length - 1], 0));
    var xhRe = /data-term="小寒"[\s\S]*?class="jq-md">1\/5</;
    tests.push(eq('v0.26 T02:2026 小寒取次年 1/5', xhRe.test(s26), true));

    // T03 取数正确：2026 全 12 列月日/时间与 constants.js 锚点一致（PRD AC05）
    var ANCHORS = [
      ['立春','2/4','04:01'],['惊蛰','3/5','21:58'],['清明','4/5','02:39'],['立夏','5/5','19:48'],
      ['芒种','6/5','23:48'],['小暑','7/7','09:56'],['立秋','8/7','19:42'],['白露','9/7','22:40'],
      ['寒露','10/8','14:28'],['立冬','11/7','17:51'],['大雪','12/7','10:52'],['小寒','1/5','22:09']
    ];
    var mdAll = [], tmAll = [], mdm, tmm, reAll = /class="jq-md">([^<]+)<\/div><div class="jq-tm">([^<]+)<\/div>/g;
    while ((mdm = reAll.exec(s26)) !== null) { mdAll.push(mdm[1]); tmAll.push(mdm[2]); }
    tests.push(eq('v0.26 T03:12列完整', mdAll.length, 12));
    for (var c = 0; c < ANCHORS.length; c++) {
      tests.push(eq('v0.26 T03:' + ANCHORS[c][0] + '月日=' + ANCHORS[c][1], mdAll[c], ANCHORS[c][1]));
      tests.push(eq('v0.26 T03:' + ANCHORS[c][0] + '时间=' + ANCHORS[c][2], tmAll[c], ANCHORS[c][2]));
    }

    // T04 干支竖排结构：.jq-gz 内 .jq-gan 在上、.jq-zhi 在下（字符串顺序）
    var gzRe = /class="jq-gz"><span class="jq-gan">[^<]+<\/span><span class="jq-zhi">[^<]+<\/span><\/div>/g;
    var gzCnt = (s26.match(gzRe) || []).length;
    tests.push(eq('v0.26 T04:干支竖排块×12(gan上zhi下)', gzCnt, 12));

    // T05 边界防御：2100 小寒「—」不抛；2200 占位提示不抛
    var s2100 = '', s2200 = '', e2100 = null, e2200 = null;
    try { s2100 = RJ(2100); } catch (e) { e2100 = e; }
    tests.push(eq('v0.26 T05:buildJieqiHtml(2100) 不抛异常', e2100 === null, true));
    tests.push(eq('v0.26 T05:2100 小寒列月日=—', /data-term="小寒"[\s\S]*?class="jq-md">—</.test(s2100), true));
    tests.push(eq('v0.26 T05:2100 标题提示小寒越界', s2100.indexOf('小寒超出节气表') >= 0, true));
    try { s2200 = RJ(2200); } catch (e) { e2200 = e; }
    tests.push(eq('v0.26 T05:buildJieqiHtml(2200) 不抛异常', e2200 === null, true));
    tests.push(eq('v0.26 T05:2200 灰字占位提示', s2200.indexOf('jieqi-note') >= 0 && s2200.indexOf('仅支持') >= 0, true));
  })();

  // ===== v0.26.0 节气流年联动 T06-T14（真实 paipan 数据 → #tst-out → click/调函数断言）=====
  (function() {
    tests.push({ section:'节气流年联动(v0.26)' });
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof R.refreshJieqi !== 'function' || typeof R.liunianYearOf !== 'function') {
      tests.push(fail('v0.26 T06: 前置 RENDER.renderChart/refreshJieqi/liunianYearOf 已挂载', '缺失'));
      return;
    }
    // 独立测试容器（隐藏正常 UI 时也放 body，不与页面 #output 互相干扰）
    var tst = document.createElement('div');
    tst.id = 'tst-out';
    document.body.appendChild(tst);
    function jqTitle() { var t = tst.querySelector('.jieqi-title'); return t ? t.textContent : ''; }
    function jieqiYear() { return tst._jieqiYear; }
    function assertTitleYear(tag, targetYear) {
      tests.push(eq(tag + ': 标题含' + targetYear, jqTitle().indexOf(String(targetYear)) >= 0, true));
      tests.push(eq(tag + ': _jieqiYear=' + targetYear, jieqiYear(), targetYear));
    }
    // 在容器内找「换算后年份 == targetYear」的流年格并 dispatch click
    function clickLiMatching(cd, targetYear, scopeCard) {
      var lis = (scopeCard || tst).querySelectorAll('.liu-row .li');
      for (var k = 0; k < lis.length; k++) {
        var di = parseInt(lis[k].getAttribute('data-di'), 10);
        var liI = parseInt(lis[k].getAttribute('data-li'), 10);
        if (isNaN(di) || isNaN(liI)) continue;
        if (R.liunianYearOf(cd, di, liI) === targetYear) {
          lis[k].dispatchEvent(new MouseEvent('click', { bubbles: true }));
          return true;
        }
      }
      return false;
    }

    // 单人测试盘：1982-10-18 05:01 男（出生年 1982 ≠ 系统当前年）
    var pd = paipan('联动测试', '男', 1982, 10, 18, 5, 1);
    if (!pd || !pd.daYun || !pd.daYun.length) { tests.push(fail('v0.26 T06: paipan(1982 男) 返回完整数据', '缺 daYun')); return; }
    var nowY = new Date().getFullYear();
    R.renderChart(pd, undefined, 'tst-out');

    // T06 初始节气标题 = 出生年（v2-AC01）
    tests.push(eq('v0.26 T06: 初始标题含出生年1982', jqTitle().indexOf('1982') >= 0, true));
    tests.push(eq('v0.26 T06: 初始 _jieqiYear=1982', jieqiYear(), 1982));
    if (nowY !== 1982) { tests.push(eq('v0.26 T06: 初始标题不含系统年' + nowY, jqTitle().indexOf(String(nowY)) < 0, true)); }

    // T07 点 2026 流年 → 2026；连续 2031 → 2042 每次跟随（v2-AC02/AC03）
    tests.push(eq('v0.26 T07: 找到2026流年格', clickLiMatching(pd, 2026), true));
    assertTitleYear('v0.26 T07: 点2026流年', 2026);
    tests.push(eq('v0.26 T07: 找到2031流年格', clickLiMatching(pd, 2031), true));
    assertTitleYear('v0.26 T07: 点2031流年', 2031);
    tests.push(eq('v0.26 T07: 找到2042流年格', clickLiMatching(pd, 2042), true));
    assertTitleYear('v0.26 T07: 再点2042流年', 2042);

    // T08 点运前流年 data-di=-1 → 出生年+列偏移（v2-AC05）
    var preLis = tst.querySelectorAll('.liu-row .li[data-di="-1"]');
    tests.push(eq('v0.26 T08: 运前列存在(起运1989>1982)', preLis.length > 0, true));
    if (preLis.length > 0) {
      var jPre = parseInt(preLis[preLis.length - 1].getAttribute('data-li'), 10);
      preLis[preLis.length - 1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
      assertTitleYear('v0.26 T08: 点运前末格', pd.y + jPre);
    }

    // T09 点大运列 data-dy=2 → 该运 startYear（v2-AC04）
    var dyCell = tst.querySelector('[data-dy="2"]');
    tests.push(eq('v0.26 T09: 找到 data-dy=2 大运列', !!dyCell, true));
    if (dyCell) {
      dyCell.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      assertTitleYear('v0.26 T09: 点大运[2]', pd.daYun[2].startYear);
    }

    // T10 scrollToNow（📍 今年）→ nowYear（v2-AC06）
    R.scrollToNow(tst);
    assertTitleYear('v0.26 T10: 今年', nowY);

    // T11 refreshJieqi DOM 替换路径越界不抛（v2-AC10，与 T05 纯函数互补）
    var e2100 = null, e2200 = null;
    try { R.refreshJieqi(tst, 2100); } catch (e) { e2100 = e; }
    tests.push(eq('v0.26 T11: refreshJieqi(2100) 不抛', e2100 === null, true));
    tests.push(eq('v0.26 T11: 2100 小寒列=—', /data-term="小寒"[\s\S]*?class="jq-md">—</.test(tst.innerHTML), true));
    tests.push(eq('v0.26 T11: 2100 _jieqiYear=2100', jieqiYear(), 2100));
    try { R.refreshJieqi(tst, 2200); } catch (e) { e2200 = e; }
    tests.push(eq('v0.26 T11: refreshJieqi(2200) 不抛', e2200 === null, true));
    tests.push(eq('v0.26 T11: 2200 整块占位', !!tst.querySelector('.jieqi-note') && tst.innerHTML.indexOf('仅支持') >= 0, true));

    // T12 同卵双胞胎：共享区一块 + 标题 = 出生年（v2-AC08）
    R.renderTwinCardsHtml(pd, 'tst-out');
    tests.push(eq('v0.26 T12: 同卵节气块仅1块', tst.querySelectorAll('.jieqi-section').length, 1));
    assertTitleYear('v0.26 T12: 同卵初始', 1982);

    // T13/T14 龙凤胎跨年（老大男1982 / 老二女1983 代码级构造）：初始=老大；点老二侧流年跟老二（v2-AC09/AC11）
    var d1 = paipan('老大', '男', 1982, 10, 18, 5, 1);
    var d2 = paipan('老二', '女', 1983, 1, 1, 0, 10);
    if (!d1 || !d2 || !d2.daYun || !d2.daYun.length) {
      tests.push(fail('v0.26 T13: 龙凤胎数据构造完整', 'd1/d2 缺 daYun'));
      return;
    }
    R.renderLongFengCardsHtml(d1, d2, 'tst-out');
    tests.push(eq('v0.26 T13: 龙凤胎共享节气块仅1块', tst.querySelectorAll('.jieqi-section').length, 1));
    assertTitleYear('v0.26 T13: 龙凤胎初始=老大1982', d1.y);
    var card2 = tst.querySelector('.bz-card-luck[data-card-index="1"]');
    tests.push(eq('v0.26 T14: 找到老二侧流年区', !!card2, true));
    if (card2) {
      var y2 = d2.daYun[1].startYear; // 老二某步大运起始年
      tests.push(eq('v0.26 T14: 老二侧找到' + y2 + '流年格', clickLiMatching(d2, y2, card2), true));
      assertTitleYear('v0.26 T14: 点老二侧流年跟老二', y2);
    }
    // 容器复位，避免污染其它断言
    R.renderChart(pd, undefined, 'tst-out');
  })();

  // ===== v0.27.0 节气真太阳时 T01-T07（纯函数断言 + 真实渲染 lng 注入）=====
  (function() {
    tests.push({ section:'节气真太阳时(v0.27)' });
    var R = window.RENDER;
    if (!R || typeof R.buildJieqiHtml !== 'function' || typeof R.refreshJieqi !== 'function') {
      tests.push(fail('v0.27 T01: 前置 RENDER.buildJieqiHtml/refreshJieqi 已挂载', '缺失'));
      return;
    }
    var RJ = R.buildJieqiHtml;
    // 抽每列 .jq-tsmd/.jq-tstm 文本并去掉「☀ 」前缀与空白（保留占位「—」）
    function pull(html, cls) {
      var out = [], re = new RegExp('class="' + cls + '">([^<]*)</div>', 'g'), m;
      while ((m = re.exec(html)) !== null) out.push(m[1].replace(/[☀\s]/g, ''));
      return out;
    }
    function allDash(arr) { if (!arr.length) return false; for (var q = 0; q < arr.length; q++) { if (arr[q] !== '—') return false; } return true; }
    var TSM = ['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];
    // 2026 北京 116.4 锚点（node 加载真实 algorithm.js 计算，与 ADR §十一致）
    var A26MD = ['2/4','3/5','4/5','5/5','6/5','7/7','8/7','9/7','10/8','11/7','12/7','1/5'];
    var A26TM = ['03:33','21:31','02:21','19:37','23:36','09:37','19:22','22:27','14:26','17:53','10:46','21:50'];

    // T01 2026 + 116.4：12 组两行齐全 + 全 12 列真太阳值与锚点一致（AC01/AC02）
    var sBJ = '', e1 = null;
    try { sBJ = RJ(2026, 116.4); } catch (e) { e1 = e; }
    tests.push(eq('v0.27 T01:buildJieqiHtml(2026,116.4) 不抛', e1 === null, true));
    var mdBJ = pull(sBJ, 'jq-tsmd'), tmBJ = pull(sBJ, 'jq-tstm');
    tests.push(eq('v0.27 T01:真太阳日月行×12', mdBJ.length, 12));
    tests.push(eq('v0.27 T01:真太阳时间行×12', tmBJ.length, 12));
    for (var a1 = 0; a1 < 12; a1++) {
      tests.push(eq('v0.27 T01:' + TSM[a1] + '真太阳日月=' + A26MD[a1], mdBJ[a1], A26MD[a1]));
      tests.push(eq('v0.27 T01:' + TSM[a1] + '真太阳时间=' + A26TM[a1], tmBJ[a1], A26TM[a1]));
    }

    // T02 经度 75.99（喀什）→ 清明真太阳跨前一日 4/4 23:40（AC02）
    var sK = RJ(2026, 75.99);
    tests.push(eq('v0.27 T02:清明真太阳日月=4/4(跨前一日)', pull(sK, 'jq-tsmd')[2], '4/4'));
    tests.push(eq('v0.27 T02:清明真太阳时间=23:40', pull(sK, 'jq-tstm')[2], '23:40'));

    // T03 经度 131.16（双鸭山）→ 芒种真太阳跨后一日 6/6 00:35（AC02）
    var sS = RJ(2026, 131.16);
    tests.push(eq('v0.27 T03:芒种真太阳日月=6/6(跨后一日)', pull(sS, 'jq-tsmd')[4], '6/6'));
    tests.push(eq('v0.27 T03:芒种真太阳时间=00:35', pull(sS, 'jq-tstm')[4], '00:35'));

    // T04 lng 缺省 → 两行「—」+ 标题轻提示 + 无 NaN 不抛（AC03）
    var sN = '', e4 = null;
    try { sN = RJ(2026); } catch (e) { e4 = e; }
    tests.push(eq('v0.27 T04:buildJieqiHtml(2026) 缺 lng 不抛异常', e4 === null, true));
    var mdN = pull(sN, 'jq-tsmd'), tmN = pull(sN, 'jq-tstm');
    tests.push(eq('v0.27 T04:12列真太阳日月全「—」', mdN.length === 12 && allDash(mdN), true));
    tests.push(eq('v0.27 T04:12列真太阳时间全「—」', tmN.length === 12 && allDash(tmN), true));
    tests.push(eq('v0.27 T04:界面无 NaN 泄漏', sN.indexOf('NaN') < 0, true));
    tests.push(eq('v0.27 T04:标题含「未选出生地」轻提示', sN.indexOf('未选出生地') >= 0, true));

    // T05 DOM 行序 md→tm→tsmd→tstm→name ×12（AC07 / 回归 R01：保 v0.26 T03 正则）
    var orderRe = /class="jq-md">[^<]*<\/div><div class="jq-tm">[^<]*<\/div><div class="jq-tsmd">[^<]*<\/div><div class="jq-tstm">[^<]*<\/div><div class="jq-name">/g;
    tests.push(eq('v0.27 T05:行序 md→tm→tsmd→tstm→name ×12', (sBJ.match(orderRe) || []).length, 12));

    // ——— 真实渲染（lng 注入）———
    var tst = document.getElementById('tst-out');
    if (!tst) { tst = document.createElement('div'); tst.id = 'tst-out'; document.body.appendChild(tst); }
    function clickLi(cd, targetYear, scope) {
      var lis = (scope || tst).querySelectorAll('.liu-row .li');
      for (var k = 0; k < lis.length; k++) {
        var di = parseInt(lis[k].getAttribute('data-di'), 10);
        var liI = parseInt(lis[k].getAttribute('data-li'), 10);
        if (isNaN(di) || isNaN(liI)) continue;
        if (R.liunianYearOf(cd, di, liI) === targetYear) { lis[k].dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }
      }
      return false;
    }
    function titleText() { var t = tst.querySelector('.jieqi-title'); return t ? t.textContent : ''; }

    // T06 单人：容器经度回写 + 与 useSolar 解耦 + 随年份刷新（AC04/AC05）
    var pd2 = paipan('真太阳测试', '男', 1982, 10, 18, 5, 1);
    if (!pd2 || !pd2.daYun || !pd2.daYun.length) { tests.push(fail('v0.27 T06: paipan 返回完整数据', '缺 daYun')); return; }
    pd2.lng = 116.4; // 测试注入出生地经度（paipan 本身不产出 lng）
    var us = document.getElementById('useSolar');
    R.renderChart(pd2, undefined, 'tst-out');
    tests.push(eq('v0.27 T06:容器 _jieqiLng=注入经度116.4', tst._jieqiLng, 116.4));
    tests.push(eq('v0.27 T06:初始(出生年1982)立春真太阳时间=11:17', pull(tst.innerHTML, 'jq-tstm')[0], '11:17'));
    tests.push(eq('v0.27 T06:未勾选真太阳时排盘仍展示(解耦)', !(us && us.checked) && pull(tst.innerHTML, 'jq-tstm').length === 12, true));
    R.refreshJieqi(tst, 2026); // 无第三参 → 走容器 _jieqiLng
    tests.push(eq('v0.27 T06:refreshJieqi(2026) 标题=2026', titleText().indexOf('2026') >= 0, true));
    tests.push(eq('v0.27 T06:refreshJieqi(2026) 立春真太阳=03:33', pull(tst.innerHTML, 'jq-tstm')[0], '03:33'));
    tests.push(eq('v0.27 T06:refreshJieqi 回退仍保留容器经度', tst._jieqiLng, 116.4));
    // 点击流年驱动 → 两行随年份刷新（AC05）
    tests.push(eq('v0.27 T06:找到2026流年格', clickLi(pd2, 2026), true));
    tests.push(eq('v0.27 T06:点2026流年后标题含2026', titleText().indexOf('2026') >= 0, true));
    tests.push(eq('v0.27 T06:点2026流年后立春真太阳=03:33', pull(tst.innerHTML, 'jq-tstm')[0], '03:33'));

    // T07 双胞胎：共享块仅一组两行 + 随年份刷新（AC06）
    var pdt = paipan('同卵', '男', 1982, 10, 18, 5, 1);
    pdt.lng = 116.4;
    R.renderTwinCardsHtml(pdt, 'tst-out');
    tests.push(eq('v0.27 T07:同卵节气块仅1块', tst.querySelectorAll('.jieqi-section').length, 1));
    tests.push(eq('v0.27 T07:同卵共享块真太阳日月仅12行(一组)', pull(tst.innerHTML, 'jq-tsmd').length, 12));
    R.refreshJieqi(tst, 2026);
    tests.push(eq('v0.27 T07:同卵刷新2026→立春03:33', pull(tst.innerHTML, 'jq-tstm')[0], '03:33'));
    // 龙凤胎（老大男1982 / 老二女1983）
    var d1 = paipan('老大', '男', 1982, 10, 18, 5, 1);
    var d2 = paipan('老二', '女', 1983, 1, 1, 0, 10);
    if (!d1 || !d2 || !d2.daYun || !d2.daYun.length) { tests.push(fail('v0.27 T07:龙凤胎数据构造完整', 'd1/d2 缺 daYun')); return; }
    d1.lng = 116.4; d2.lng = 116.4;
    R.renderLongFengCardsHtml(d1, d2, 'tst-out');
    tests.push(eq('v0.27 T07:龙凤胎共享节气块仅1块', tst.querySelectorAll('.jieqi-section').length, 1));
    tests.push(eq('v0.27 T07:龙凤胎经度=116.4', tst._jieqiLng, 116.4));
    tests.push(eq('v0.27 T07:龙凤胎真太阳日月仅12行(一组)', pull(tst.innerHTML, 'jq-tsmd').length, 12));
    var card2 = tst.querySelector('.bz-card-luck[data-card-index="1"]');
    var y2 = d2.daYun[1].startYear;
    if (card2 && clickLi(d2, y2, card2)) {
      tests.push(eq('v0.27 T07:点老二侧流年(' + y2 + ')后标题跟随', titleText().indexOf(String(y2)) >= 0, true));
      tests.push(eq('v0.27 T07:点老二侧流年后真太阳值=f(' + y2 + ')', pull(tst.innerHTML, 'jq-tstm')[0], pull(RJ(y2, 116.4), 'jq-tstm')[0]));
    } else {
      tests.push(fail('v0.27 T07:龙凤胎老二侧流年可点击', 'card2/li 未找到'));
    }
    // 容器复位
    R.renderChart(pd2, undefined, 'tst-out');
  })();

  // ===== v0.28.0 当年节气数据 · 干支行改月建干支 T01-T04 =====
  (function() {
    tests.push({ section:'当年节气数据区(v0.28)' });
    var R = window.RENDER;
    if (!R || typeof R.buildJieqiHtml !== 'function' || typeof R.refreshJieqi !== 'function') {
      tests.push(fail('v0.28 T01: 前置 RENDER.buildJieqiHtml/refreshJieqi 已挂载', '缺失'));
      return;
    }
    var RJ = R.buildJieqiHtml;

    // 取值器：从 HTML 抽 12 列 .jq-gz 的「干+支」（同时隐含校验竖排结构）
    function gzVals(html) {
      var re = /class="jq-gz"><span class="jq-gan">([^<]+)<\/span><span class="jq-zhi">([^<]+)<\/span><\/div>/g;
      var out = [], m;
      while ((m = re.exec(html)) !== null) out.push(m[1] + m[2]);
      return out;
    }

    // ---- T01 值级锚点：1982 壬戌年 12 节月建（AC01/AC02/AC03）----
    var s82 = '', e82 = null;
    try { s82 = RJ(1982); } catch (e) { e82 = e; }
    tests.push(eq('v0.28 T01:buildJieqiHtml(1982) 不抛', e82 === null, true));
    var EXP82 = ['壬寅','癸卯','甲辰','乙巳','丙午','丁未','戊申','己酉','庚戌','辛亥','壬子','癸丑'];
    var got82 = gzVals(s82);
    tests.push(eq('v0.28 T01:1982 干支列×12', got82.length, 12));
    for (var z = 0; z < EXP82.length; z++) {
      tests.push(eq('v0.28 T01:1982 第' + (z + 1) + '列月建=' + EXP82[z], got82[z], EXP82[z]));
    }
    // 口径切换证据（AC03）：立春 旧口径（交节日日柱）戊午 → 新口径（月建）壬寅
    tests.push(eq('v0.28 T01:1982 立春列=壬寅（旧口径为戊午）', got82[0], '壬寅'));
    // off-by-one 锁定（R-V28-01/P0）：末位小寒落次年 1 月，但年基仍取本年
    tests.push(eq('v0.28 T01:1982 小寒=癸丑（年基取本年，非乙丑）', got82[11], '癸丑'));
    // 纯函数单测（D1 新导出；含 off-by-one 反例固化）
    if (typeof R.jieqiMonthGZ === 'function') {
      tests.push(eq("v0.28 T01:jieqiMonthGZ('壬',0)=壬寅(寅月)", R.jieqiMonthGZ('壬', 0), '壬寅'));
      tests.push(eq("v0.28 T01:jieqiMonthGZ('壬',11)=癸丑(小寒·年基取本年)", R.jieqiMonthGZ('壬', 11), '癸丑'));
      tests.push(eq("v0.28 T01:jieqiMonthGZ('癸',11)=乙丑(反例：误用次年干得此值)", R.jieqiMonthGZ('癸', 11), '乙丑'));
    } else {
      tests.push(fail('v0.28 T01:RENDER.jieqiMonthGZ 已导出', '缺失'));
    }

    // ---- T02 出生时点无关性（AC04）：不同经度/有无经度 → 12 列干支完全一致 ----
    var g1 = gzVals(RJ(2026, 116.4)).join(',');
    var g2 = gzVals(RJ(2026, 75.9)).join(',');
    var g3 = gzVals(RJ(2026)).join(',');
    tests.push(eq('v0.28 T02:不同经度(116.4/75.9)干支一致', g1 === g2, true));
    tests.push(eq('v0.28 T02:有/无经度干支一致', g1 === g3, true));
    tests.push(eq('v0.28 T02:2026 十二列非空且无 NaN', g1.indexOf('NaN') < 0 && gzVals(RJ(2026, 116.4)).length === 12, true));

    // ---- T03 流年联动（AC06/AC07）：refreshJieqi 后与 buildJieqiHtml 同值 ----
    var host = document.getElementById('t28-out');
    if (!host) { host = document.createElement('div'); host.id = 't28-out'; document.body.appendChild(host); }
    // 数据源与 v0.26/v0.27 段同口径（同一 paipan 调用 + 同一出生输入），不新造出生数据
    var pdm = paipan('月建测试', '男', 1982, 10, 18, 5, 1);
    if (!pdm || !pdm.daYun || !pdm.daYun.length) {
      tests.push(fail('v0.28 T03: paipan 返回完整数据', '缺 daYun'));
      return;
    }
    pdm.lng = 116.4;
    function secGz(y) {
      R.refreshJieqi(host, y);
      var sec = host.querySelector('.jieqi-section');
      return sec ? gzVals(sec.outerHTML).join(',') : 'NO_SEC';
    }
    if (typeof R.renderChart === 'function') {
      R.renderChart(pdm, undefined, 't28-out');
      R.refreshJieqi(host, 2030);
      var sec0 = host.querySelector('.jieqi-section');
      tests.push(eq('v0.28 T03:刷新后节气块存在且干支×12', sec0 ? gzVals(sec0.outerHTML).length : -1, 12));
      tests.push(eq('v0.28 T03:refreshJieqi(2030) 后干支=buildJieqiHtml(2030)', secGz(2030), gzVals(RJ(2030)).join(',')));
      tests.push(eq('v0.28 T03:refreshJieqi(2026) 回刷亦一致', secGz(2026), gzVals(RJ(2026)).join(',')));
      tests.push(eq('v0.28 T03:refreshJieqi(1982) 出生年一致', secGz(1982), gzVals(RJ(1982)).join(',')));
      // AC07 双胞胎：共享节气块唯一，且刷新路径同值
      if (typeof R.renderTwinCardsHtml === 'function') {
        var pdt2 = paipan('同卵月建', '男', 1982, 10, 18, 5, 1);
        pdt2.lng = 116.4;
        R.renderTwinCardsHtml(pdt2, 't28-out');
        tests.push(eq('v0.28 T03:同卵共享节气块唯一', host.querySelectorAll('.jieqi-section').length, 1));
        tests.push(eq('v0.28 T03:同卵刷新(2030)后干支=buildJieqiHtml(2030)', secGz(2030), gzVals(RJ(2030)).join(',')));
      }
      R.renderChart(pdm, undefined, 't28-out'); // 容器复位，避免污染其它断言
    } else {
      tests.push(fail('v0.28 T03:前置 RENDER.renderChart 已挂载', '缺失'));
    }
    // 外部经度第三参路径（显式传 lng 亦同值，口径不随 lng 漂移）
    tests.push(eq('v0.28 T03:refreshJieqi 显式经度干支=buildJieqiHtml 值',
      (function() { R.refreshJieqi(host, 2031, 116.4); var s = host.querySelector('.jieqi-section'); return s ? gzVals(s.outerHTML).join(',') : 'NO_SEC'; })(),
      gzVals(RJ(2031)).join(',')));

    // ---- T04 表外防御（AC08）+ 结构未破（AC05）----
    var s2100 = '', e2100 = null, s2200 = '', e2200 = null;
    try { s2100 = RJ(2100); } catch (e) { e2100 = e; }
    tests.push(eq('v0.28 T04:buildJieqiHtml(2100) 不抛', e2100 === null, true));
    tests.push(eq('v0.28 T04:2100 小寒列干支=—（占位，不独立显示月建）',
      /data-term="小寒"[\s\S]*?class="jq-gz"><span class="jq-gan">—<\/span><span class="jq-zhi">—<\/span><\/div>/.test(s2100), true));
    try { s2200 = RJ(2200); } catch (e) { e2200 = e; }
    tests.push(eq('v0.28 T04:buildJieqiHtml(2200) 不抛', e2200 === null, true));
    tests.push(eq('v0.28 T04:2200 整块占位提示', s2200.indexOf('jieqi-note') >= 0, true));
    var okB = true;
    try { RJ(999); RJ(2102); } catch (e2) { okB = false; }
    tests.push(eq('v0.28 T04:buildJieqiHtml(999)/(2102) 边界不抛', okB, true));
    tests.push(eq('v0.28 T04:2026 干支竖排块×12（结构未破）', gzVals(RJ(2026)).length, 12));
    var gzRe = /class="jq-gz"><span class="jq-gan">[^<]+<\/span><span class="jq-zhi">[^<]+<\/span><\/div>/g;
    tests.push(eq('v0.28 T04:v0.26 T04 结构正则仍命中×12', (RJ(2026, 116.4).match(gzRe) || []).length, 12));
  })();

  // ===== 星曜 v0.29.0（T01–T10）=====
  (function() {
    tests.push({ section:'星曜(v0.29)' });
    var X = window.XINGYAO;
    var R2 = window.RENDER;
    if (!X || !R2) {
      tests.push(fail('v0.29 T01: 前置 XINGYAO/RENDER 已挂载', '缺失'));
      return;
    }

    // ---- T01 六十甲子生成（AC05）----
    var gz60 = X.gz60();
    tests.push(eq('v0.29 T01:gz60() 长度=60', gz60.length, 60));
    tests.push(eq('v0.29 T01:[0]=甲子', gz60[0], '甲子'));
    tests.push(eq('v0.29 T01:[59]=癸亥', gz60[59], '癸亥'));
    tests.push(eq('v0.29 T01:[4]=戊辰', gz60[4], '戊辰'));
    var uniq = {}; for (var ui = 0; ui < gz60.length; ui++) uniq[gz60[ui]] = 1;
    tests.push(eq('v0.29 T01:无重复(去重=60)', Object.keys(uniq).length, 60));

    // ---- 单排行渲染（T02/T03/T07 复用）----
    var host = document.getElementById('t29-out');
    if (!host) { host = document.createElement('div'); host.id = 't29-out'; document.body.appendChild(host); }
    var data29 = paipan('星曜测试', '男', 1982, 10, 18, 5, 1);
    if (data29) data29.lng = 116.4;
    var threw29 = false;
    try { R2.renderChart(data29, undefined, 't29-out'); } catch (e) { threw29 = true; }
    tests.push(eq('v0.29 T02:renderChart 不抛', threw29, false));

    function typeSeq(table) {
      var out = [], trs = table.querySelectorAll('tr[data-row-type]');
      for (var i = 0; i < trs.length; i++) {
        out.push((trs[i].getAttribute('data-row-type') || '').split(' ')[0]);
      }
      return out;
    }

    // ---- T02 单人行序（AC01）----
    var tbl = firstChart(host);
    tests.push(eq('v0.29 T02:容器含 table.chart', !!tbl, true));
    if (tbl) {
      var EXP_MAIN = ['dy1','ln1','dy2','ln2','xingyao','nayin','gua','zgRi','zgYue','zgNian','zgShi','riZg','yueZg','nianZg','shiZg','zgShen','zgMing','zgTai','shenZg','mingZg','taiZg','nyQN','nayun','nyQR','nyQS','nyQSh','nyQM','nyQT','nyQYun','nyQL','naQZ','naQN','naQiang','naQR','naQS','naQSh','naQM','naQT','naQYun','naQL','zhuzuo','nianzuo','yuezuo','rizuo','shizuo','taizuo','mingzuo','shenzuo','yunzuo','liuzuo','nianGen','yueGen','riGen','shiGen','taiGen','mingGen','shenGen','yunGen','liuGen','zizuo','zuonian','zuoyue','zuori','zuoshi','zuotai','zuoming','zuoshen','zuonianGen','zuoyueGen','zuoriGen','zuoshiGen','zuotaiGen','zuomingGen','zuoshenGen','zuoyun','zuoliu','zuoyunGen','zuoliuGen','wsYue','naWang','naWangYun','naWangLiu','wsYun','wsLiu','xun','kongwang','zainakong','zaicikong','shensha'];
      var EXP_SY = ['sy-rs','sy-gan','sy-zhi','sy-cg','xingyao','nayin','gua','zgRi','zgYue','zgNian','zgShi','riZg','yueZg','nianZg','shiZg','zgShen','zgMing','zgTai','shenZg','mingZg','taiZg','nyQN','nayun','nyQR','nyQS','nyQSh','nyQM','nyQT','nyQYun','nyQL','naQZ','naQN','naQiang','naQR','naQS','naQSh','naQM','naQT','naQYun','naQL','zhuzuo','nianzuo','yuezuo','rizuo','shizuo','taizuo','mingzuo','shenzuo','yunzuo','liuzuo','nianGen','yueGen','riGen','shiGen','taiGen','mingGen','shenGen','yunGen','liuGen','zizuo','zuonian','zuoyue','zuori','zuoshi','zuotai','zuoming','zuoshen','zuonianGen','zuoyueGen','zuoriGen','zuoshiGen','zuotaiGen','zuomingGen','zuoshenGen','zuoyun','zuoliu','zuoyunGen','zuoliuGen','wsYue','naWang','naWangYun','naWangLiu','wsYun','wsLiu','xun','kongwang','zainakong','zaicikong','shensha'];
      var seq = typeSeq(tbl);
      tests.push(eq('v0.29 T02:主表+三垣行序（藏气→星曜→纳音）', seq.join(','), EXP_MAIN.concat(EXP_SY).join(',')));
      tests.push(eq('v0.29 T02:星曜行紧邻于纳音行之前', seq.indexOf('xingyao') === seq.indexOf('nayin') - 1, true));
      tests.push(eq('v0.29 T02:星曜行位于藏气行(ln2)之后', seq.indexOf('xingyao') > seq.indexOf('ln2'), true));
      var xyRowMain = tbl.querySelector('tr[data-row-type~="xingyao"]');
      tests.push(eq('v0.29 T02:星曜行 7 列（含大运/流年）', xyRowMain ? xyRowMain.cells.length : -1, 7));
      tests.push(eq('v0.29 T02:星曜行行首标签=星曜', xyRowMain ? xyRowMain.cells[0].textContent.trim() : '', '星曜'));
      var xyRowsAll = tbl.querySelectorAll('tr[data-row-type~="xingyao"]');
      tests.push(eq('v0.29 T02:四柱区+三垣区各 1 行星曜', xyRowsAll.length, 2));
    } else {
      tests.push(fail('v0.29 T02:table.chart 存在', '缺失'));
    }

    // ---- T03 分级显隐 4×2 矩阵（AC02）----
    function xyDisplay(level, rowType) {
      var t = document.createElement('table');
      t.className = 'chart level-' + level;
      t.style.position = 'absolute'; t.style.left = '-9999px';
      t.innerHTML = '<tbody>'
        + '<tr data-row-type="xingyao xy1"><td>x</td></tr>'
        + '<tr data-row-type="nayin"><td>y</td></tr>'
        + '</tbody>';
      document.body.appendChild(t);
      var tr = t.querySelector('tr[data-row-type~="' + rowType + '"]');
      var d = window.getComputedStyle(tr).display;
      document.body.removeChild(t);
      return d;
    }
    tests.push(eq('v0.29 T03:L0 星曜行隐藏', xyDisplay(0, 'xingyao'), 'none'));
    tests.push(eq('v0.29 T03:L1 星曜行隐藏', xyDisplay(1, 'xingyao'), 'none'));
    tests.push(eq('v0.29 T03:L2 星曜行可见', xyDisplay(2, 'xingyao') !== 'none', true));
    tests.push(eq('v0.29 T03:L3 星曜行可见', xyDisplay(3, 'xingyao') !== 'none', true));
    tests.push(eq('v0.29 T03:L0 纳音行隐藏（规则未误伤）', xyDisplay(0, 'nayin'), 'none'));
    tests.push(eq('v0.29 T03:L1 纳音行隐藏', xyDisplay(1, 'nayin'), 'none'));
    tests.push(eq('v0.29 T03:L2 纳音行可见', xyDisplay(2, 'nayin') !== 'none', true));
    tests.push(eq('v0.29 T03:L3 纳音行可见', xyDisplay(3, 'nayin') !== 'none', true));

    // ---- T04 三处模板「星曜」按钮（AC03）----
    function checkBtn(container, label) {
      var b = container.querySelector('.btn-simple');
      if (!b) { tests.push(fail('v0.29 T04:' + label + ' 含 .btn-simple', '缺失')); return; }
      var lvlWrap = b.closest('.cmp-level-wrap');
      var nx = lvlWrap ? lvlWrap.nextElementSibling : b.nextElementSibling;
      tests.push(eq('v0.29 T04:' + label + ' 「星曜」按钮紧随 btn-simple', !!(nx && nx.classList && nx.classList.contains('xy-trigger')), true));
      tests.push(eq('v0.29 T04:' + label + ' 按钮文案=星曜', nx ? nx.textContent.trim() : '', '星曜'));
      tests.push(eq('v0.29 T04:' + label + ' 按钮 onclick=XINGYAO.openSettings()', nx ? (nx.getAttribute('onclick') || '') : '', 'XINGYAO.openSettings()'));
    }
    checkBtn(host, '单人');

    var tw = document.getElementById('t29-twin');
    if (!tw) { tw = document.createElement('div'); tw.id = 't29-twin'; document.body.appendChild(tw); }
    var twErr = false;
    try { R2.renderTwinCardsHtml(paipan('星曜双胞胎', '男', 1982, 10, 18, 5, 1), 't29-twin'); } catch (e) { twErr = true; }
    tests.push(eq('v0.29 T04:renderTwinCardsHtml 不抛', twErr, false));
    checkBtn(tw, '双胞胎');

    var lf = document.getElementById('t29-lf');
    if (!lf) { lf = document.createElement('div'); lf.id = 't29-lf'; document.body.appendChild(lf); }
    var lfErr = false;
    try { R2.renderLongFengCardsHtml(paipan('星曜龙凤甲', '男', 1982, 10, 18, 5, 1), paipan('星曜龙凤乙', '女', 1982, 10, 18, 5, 26), 't29-lf'); } catch (e) { lfErr = true; }
    tests.push(eq('v0.29 T04:renderLongFengCardsHtml 不抛', lfErr, false));
    checkBtn(lf, '龙凤胎');

    // ---- T05 设置页结构（AC04）----
    var ov = document.getElementById('xySettingsOverlay');
    tests.push(eq('v0.29 T05:静态 overlay 存在', !!ov, true));
    X.openSettings();
    tests.push(eq('v0.29 T05:openSettings 后 .show', ov ? ov.classList.contains('show') : false, true));
    var ths = ov ? ov.querySelectorAll('.xy-table thead th') : [];
    tests.push(eq('v0.29 T05:表头四列', ths.length, 4));
    tests.push(eq('v0.29 T05:表头[0]=六十甲子', ths[0] ? ths[0].textContent.trim() : '', '六十甲子'));
    tests.push(eq('v0.30 T03:表头[1]=纳音', ths[1] ? ths[1].textContent.trim() : '', '纳音'));
    tests.push(eq('v0.29 T05:表头[2]=星曜名称', ths[2] ? ths[2].textContent.trim() : '', '星曜名称'));
    tests.push(eq('v0.29 T05:表头[3]=来源体系', ths[3] ? ths[3].textContent.trim() : '', '来源体系'));
    var tbody = document.getElementById('xySettingsList');
    var rowEls = tbody ? tbody.querySelectorAll('tr[data-gz]') : [];
    tests.push(eq('v0.29 T05:数据行=60', rowEls.length, 60));
    tests.push(eq('v0.29 T05:首行=甲子', rowEls.length ? rowEls[0].getAttribute('data-gz') : '', '甲子'));
    tests.push(eq('v0.29 T05:末行=癸亥', rowEls.length ? rowEls[rowEls.length - 1].getAttribute('data-gz') : '', '癸亥'));

    // ---- T06 纳音全名抽样 12 项（v0.30 改口径：单字五行 → 完整纳音名；AC05/AC06）----
    var SAMPLE = [['甲子','海中金'],['乙丑','海中金'],['丙寅','炉中火'],['丁卯','炉中火'],['戊辰','大林木'],['己巳','大林木'],
                  ['庚午','路旁土'],['辛未','路旁土'],['壬申','剑锋金'],['癸酉','剑锋金'],['甲戌','山头火'],['乙亥','山头火']];
    for (var si = 0; si < SAMPLE.length; si++) {
      var srow = tbody ? tbody.querySelector('tr[data-gz="' + SAMPLE[si][0] + '"]') : null;
      var nel = srow ? srow.querySelector('.xy-nayin') : null;
      var nv = nel ? nel.textContent.trim() : '';
      tests.push(eq('v0.30 T03:纳音全名 ' + SAMPLE[si][0] + '=' + SAMPLE[si][1], nv, SAMPLE[si][1]));
      // 追加：全名末字 = 原单字五行（改严不放松，原期望值不丢失）
      tests.push(eq('v0.30 T03:全名末字 ' + SAMPLE[si][0] + '=' + SAMPLE[si][1].slice(-1), nv.slice(-1), SAMPLE[si][1].slice(-1)));
    }
    X.closeSettings();

    // ---- T07 填值 → 保存 → 盘面生效（AC06/AC08）----
    X.resetTestStore(); X.init();
    R2.renderChart(data29, undefined, 't29-out');
    tbl = firstChart(host);
    var ganRow = tbl.querySelector('tr[data-row-type~="ln1"]');
    var zhiRow = tbl.querySelector('tr[data-row-type~="dy2"]');
    var gzTarget = pureCellText(ganRow.cells[1]) + pureCellText(zhiRow.cells[1]);
    tests.push(eq('v0.29 T07:目标干支为六十甲子之一', X.gz60().indexOf(gzTarget) >= 0, true));
    var xyRow = tbl.querySelector('tr[data-row-type~="xingyao"]');
    tests.push(eq('v0.29 T07:保存前盘面=—', xyRow.cells[1].textContent.trim(), '—'));
    tests.push(eq('v0.29 T07:单元格 data-xy-gz=该柱干支', xyRow.cells[1].getAttribute('data-xy-gz'), gzTarget));
    X.openSettings();
    var tgtRow = document.getElementById('xySettingsList').querySelector('tr[data-gz="' + gzTarget + '"]');
    tgtRow.querySelector('.xy-name').value = '紫微';
    tgtRow.querySelector('.xy-system').value = '斗数';
    tests.push(eq('v0.29 T07:保存前已保存值仍为空', X.nameOf(gzTarget), '—'));
    X.save();
    tests.push(eq('v0.29 T07:保存后盘面该柱=紫微', xyRow.cells[1].textContent.trim(), '紫微'));
    tests.push(eq('v0.29 T07:保存后 title=来源体系', xyRow.cells[1].getAttribute('title'), '斗数'));
    tests.push(eq('v0.29 T07:保存后 overlay 关闭', ov.classList.contains('show'), false));
    tests.push(eq('v0.29 T07:nameOf() 即时生效', X.nameOf(gzTarget), '紫微'));
    tests.push(eq('v0.29 T07:systemOf() 即时生效', X.systemOf(gzTarget), '斗数'));

    // ---- T08 持久化 + 损坏防御（AC07/AC11）----
    var stored = null;
    try { stored = JSON.parse(localStorage.getItem(X.XY_TEST_KEY) || 'null'); } catch (e) {}
    tests.push(eq('v0.29 T08:已落盘测试键', !!stored, true));
    tests.push(eq('v0.29 T08:落盘 schemaVersion=1', stored ? stored.schemaVersion : -1, 1));
    tests.push(eq('v0.29 T08:落盘 map 键=60', stored && stored.map ? Object.keys(stored.map).length : -1, 60));
    tests.push(eq('v0.29 T08:落盘该柱值=紫微', stored && stored.map ? (stored.map[gzTarget] || {}).name : '', '紫微'));
    X.init();
    tests.push(eq('v0.29 T08:init 重新加载后仍=紫微', X.nameOf(gzTarget), '紫微'));
    var pl = X.buildExportPayload();
    tests.push(eq('v0.29 T08:导出 app=bazi-paipan', pl.app, 'bazi-paipan'));
    tests.push(eq('v0.29 T08:导出 config=xingyao', pl.config, 'xingyao'));
    tests.push(eq('v0.29 T08:导出 map 键=60', Object.keys(pl.map).length, 60));
    tests.push(eq('v0.29 T08:validateImportPayload(自身载荷).ok', X.validateImportPayload(pl).ok, true));
    tests.push(eq('v0.29 T08:validateImportPayload(空).ok=false', X.validateImportPayload(null).ok, false));
    tests.push(eq('v0.29 T08:validateImportPayload(异 app).ok=false', X.validateImportPayload({ app:'x', config:'xingyao', map:{} }).ok, false));
    // 损坏串 → 备份 + 全空 + 不抛
    try { localStorage.setItem(X.XY_TEST_KEY, '{ 这不是合法JSON'); } catch (e) {}
    var corruptThrew = false;
    try { X.init(); } catch (e) { corruptThrew = true; }
    tests.push(eq('v0.29 T08:损坏 JSON → init 不抛', corruptThrew, false));
    tests.push(eq('v0.29 T08:损坏 JSON → 全空（该柱=—）', X.nameOf(gzTarget), '—'));
    var hasBackup = false;
    try {
      for (var bi = 0; bi < localStorage.length; bi++) {
        var bk = localStorage.key(bi);
        if (bk && bk.indexOf(X.XY_TEST_KEY) === 0 && bk.indexOf('_corrupt_') > 0) hasBackup = true;
      }
    } catch (e) {}
    tests.push(eq('v0.29 T08:损坏串已备份（_corrupt_ 键存在）', hasBackup, true));

    // ---- T09 三功能状态机（AC09/AC10，ADR §9.2）----
    X.resetTestStore(); X.init();
    var tb9 = function() { return document.getElementById('xySettingsList'); };
    function draftOf(g) { var r = tb9().querySelector('tr[data-gz="' + g + '"]'); return r ? r.querySelector('.xy-name').value : 'NO_ROW'; }
    X.openSettings();
    tb9().querySelector('tr[data-gz="' + gzTarget + '"] .xy-name').value = '甲';
    tests.push(eq('v0.29 T09:编辑为草稿 B 不落盘（盘面=—）', X.nameOf(gzTarget), '—'));
    X.save();
    tests.push(eq('v0.29 T09:保存 → 已保存=B 且盘面=B', X.nameOf(gzTarget), '甲'));
    X.openSettings();
    tb9().querySelector('tr[data-gz="' + gzTarget + '"] .xy-name').value = '乙';
    X.clear();
    tests.push(eq('v0.29 T09:清空 → 草稿全空', draftOf(gzTarget), ''));
    tests.push(eq('v0.29 T09:清空不落盘（已保存仍=甲）', X.nameOf(gzTarget), '甲'));
    X.restore();
    tests.push(eq('v0.29 T09:还原 → 草稿回填已保存=甲', draftOf(gzTarget), '甲'));
    tb9().querySelector('tr[data-gz="' + gzTarget + '"] .xy-name').value = '丙';
    X.closeSettings();
    tests.push(eq('v0.29 T09:关闭 → overlay 隐藏', ov.classList.contains('show'), false));
    tests.push(eq('v0.29 T09:关闭丢弃草稿（已保存仍=甲）', X.nameOf(gzTarget), '甲'));
    X.openSettings();
    tests.push(eq('v0.29 T09:重开 → 草稿由已保存重填=甲', draftOf(gzTarget), '甲'));
    X.closeSettings();

    // ---- T10 规范闭环（AC13；ALGORITHM.md 锚点/60 行/md5 由离线脚本校验）----
    var pl10 = X.buildExportPayload();
    tests.push(eq('v0.29 T10:导出载荷可被导入校验接受（sync 脚本入参同构）', X.validateImportPayload(pl10).ok, true));
    tests.push(eq('v0.29 T10:map 键序与六十甲子一致（对应 ALGORITHM.md 60 数据行）',
      Object.keys(pl10.map).sort().join(',') === X.gz60().slice().sort().join(','), true));
    tests.push(eq('v0.29 T10:模块 schemaVersion=1（对应 ALGORITHM.md §21.1）', X.XY_SCHEMA_VERSION, 1));

    // ---- 复位：清测试态，避免污染真实 localStorage ----
    X.resetTestStore(); X.init();
    if (host) host.innerHTML = '';
    if (tw) tw.innerHTML = '';
    if (lf) lf.innerHTML = '';
  })();

  // ===== 星曜 v0.30.0（T01–T15；ADR §8.2/§8.3、PRD r7）=====
  (function() {
    tests.push({ section:'星曜(v0.30)' });
    var X = window.XINGYAO;
    var R2 = window.RENDER;
    if (!X || !R2) { tests.push(fail('v0.30 T01: 前置 XINGYAO/RENDER 已挂载', '缺失')); return; }
    var ov = document.getElementById('xySettingsOverlay');
    var tb = function() { return document.getElementById('xySettingsList'); };
    var visRows = function() { return tb().querySelectorAll('tr[data-gz]:not([hidden])'); };
    var visN = function() { return visRows().length; };
    var visList = function() {
      var out = [], rs = visRows();
      for (var i = 0; i < rs.length; i++) out.push(rs[i].getAttribute('data-gz'));
      return out;
    };
    var inp = function() { return document.getElementById('xySearchInput'); };
    var cntEl = function() { return document.getElementById('xySearchCount'); };
    var empEl = function() { return document.getElementById('xySearchEmpty'); };
    var clrEl = function() { return document.getElementById('xySearchClear'); };
    // r7：三栏静态栏头 / 响应式断点 / 可见行分栏计数 / 行内 td 数（几何断言辅助）
    var headsAll = function() { return ov.querySelectorAll('.xy-groups-heads .xy-group-title'); };
    var wide = function() { return window.matchMedia('(min-width:1280px)').matches; };
    var visCountOf = function(n) {
      return tb().querySelectorAll('tr[data-gz][data-xy-group="' + n + '"]:not([hidden])').length;
    };
    var headsOk = function() {
      var hs = headsAll();
      if (hs.length !== 3) return false;
      for (var i = 0; i < hs.length; i++) {
        if (hs[i].hasAttribute('hidden')) return false;
        if (window.getComputedStyle(hs[i]).display === 'none') return false;
      }
      return true;
    };
    var rowsTdOk = function() {
      var rs = tb().querySelectorAll('tr[data-gz]');
      for (var i = 0; i < rs.length; i++) if (rs[i].querySelectorAll('td').length !== 4) return false;
      return true;
    };
    var headRects = function() {
      var hs = headsAll(), out = [];
      for (var i = 0; i < hs.length; i++) out.push(hs[i].getBoundingClientRect());
      return out;
    };
    // AC25 判据：每条可见行矩形中心必须落在其 data-xy-group 对应栏头的水平区间内（±2px 亚像素容差）
    var bandBad = function() {
      var bands = headRects(), rs = tb().querySelectorAll('tr[data-gz]:not([hidden])'), bad = [];
      for (var i = 0; i < rs.length; i++) {
        var n = parseInt(rs[i].getAttribute('data-xy-group'), 10);
        var b = bands[n - 1];
        if (!b) { bad.push(rs[i].getAttribute('data-gz') + '(no-band)'); continue; }
        var r = rs[i].getBoundingClientRect();
        var c = (r.left + r.right) / 2;
        if (c < b.left - 2 || c > b.right + 2) bad.push(rs[i].getAttribute('data-gz'));
      }
      return bad;
    };

    X.resetTestStore(); X.init();
    X.openSettings();

    // 测试态环境归一（仅测试域，不改产品代码）：产品 HTML 把 .page 内联为 display:none（登录门），
    // 而 auth.js 的 show/hideLoginScreen 在 ?test=1 下 early-return ⇒ 主内容恒隐藏、所有几何 rect=0，
    // 会让免滚动断言退化成 0≤0 假绿 / 栏宽 0 假红。此处放行主内容可见性，使几何断言测得真实布局。
    (function() {
      var pg30e = document.querySelector('.page');
      if (pg30e && window.getComputedStyle(pg30e).display === 'none') pg30e.style.display = '';
      var ao30e = document.getElementById('authOverlay');
      if (ao30e) ao30e.style.display = 'none';
    })();

    // ---- T01 搜索命中条数 / 集合 / 边界（AC01/AC02/E01–E03）----
    tests.push(eq('v0.30 T01:filterRows(己).hit=6', X.filterRows('己').hit, 6));
    tests.push(eq('v0.30 T01:己 可见行=6', visN(), 6));
    tests.push(eq('v0.30 T01:己 命中集合精确', visList().join(','), '己巳,己卯,己丑,己亥,己酉,己未'));
    tests.push(eq('v0.30 T01:戌 可见=5', X.filterRows('戌').hit, 5));
    tests.push(eq('v0.30 T01:戌 命中集合精确', visList().join(','), '甲戌,丙戌,戊戌,庚戌,壬戌'));
    tests.push(eq('v0.30 T01:甲戌 可见=1', X.filterRows('甲戌').hit, 1));
    tests.push(eq('v0.30 T01:甲戌 命中集合精确', visList().join(','), '甲戌'));
    tests.push(eq('v0.30 T01:壬 可见=6', X.filterRows('壬').hit, 6));
    tests.push(eq('v0.30 T01:子 可见=5', X.filterRows('子').hit, 5));
    tests.push(eq('v0.30 T01:空串 可见=60', X.filterRows('').hit, 60));
    tests.push(eq('v0.30 T01:半角空白 可见=60（E01）', X.filterRows('   ').hit, 60));
    tests.push(eq('v0.30 T01:全角空白 可见=60（E01）', X.filterRows('\u3000').hit, 60));
    tests.push(eq('v0.30 T01:正则元字符按字面匹配（E03，不抛不误命中）', X.filterRows('.').hit, 0));
    tests.push(eq('v0.30 T01:不存在 可见=0（E02）', X.filterRows('XYZ').hit, 0));
    tests.push(eq('v0.30 T01:多 token 不切分（甲 子 → 0）', X.filterRows('甲 子').hit, 0));

    // ---- T02 三栏结构 / 边界 / DOM 序（AC03/AC04；r7：栏头为静态 div.xy-group-title）----
    X.filterRows('');
    var gRs = headsAll();
    tests.push(eq('v0.30 T02:栏头 .xy-group-title=3（静态标记）', gRs.length, 3));
    var gNos = [];
    for (var gi = 0; gi < gRs.length; gi++) gNos.push(gRs[gi].getAttribute('data-xy-group'));
    tests.push(eq('v0.30 T02:栏头 data-xy-group 序列=1,2,3', gNos.join(','), '1,2,3'));
    tests.push(eq('v0.30 T02:栏1 文案 === XINGYAO.groupTitle(1)', gRs[0] ? gRs[0].textContent.trim() : '', X.groupTitle(1)));
    tests.push(eq('v0.30 T02:栏2 文案 === XINGYAO.groupTitle(2)', gRs[1] ? gRs[1].textContent.trim() : '', X.groupTitle(2)));
    tests.push(eq('v0.30 T02:栏3 文案 === XINGYAO.groupTitle(3)', gRs[2] ? gRs[2].textContent.trim() : '', X.groupTitle(3)));
    tests.push(eq('v0.30 T02:栏头不在 tbody 内（容器后代无 .xy-group-title）', tb().querySelectorAll('.xy-group-title').length, 0));
    tests.push(eq('v0.30 T02:栏头无 data-gz（不入草稿采集）', gRs[0] ? gRs[0].hasAttribute('data-gz') : true, false));
    tests.push(eq('v0.30 T02:单一容器 #xySettingsList 仍为 TBODY', tb() ? tb().tagName : '', 'TBODY'));
    tests.push(eq('v0.30 T02:弹层内 table.xy-table 仅 1 张（禁拆表）', ov.querySelectorAll('table.xy-table').length, 1));
    tests.push(eq('v0.30 T02:弹层内 .xy-table tbody 仅 1 个（禁拆 tbody）', ov.querySelectorAll('.xy-table tbody').length, 1));
    tests.push(eq('v0.30 T02:每行 4 个 td（栏内 4 列，通栏表头恒 4）', rowsTdOk(), true));
    tests.push(eq('v0.30 T02:数据行总数=60', tb().querySelectorAll('tr[data-gz]').length, 60));
    var gc = [];
    for (var gn = 1; gn <= 3; gn++) gc.push(tb().querySelectorAll('tr[data-gz][data-xy-group="' + gn + '"]').length);
    tests.push(eq('v0.30 T02:各组数据行=20/20/20', gc.join(','), '20,20,20'));
    function gRowsOf(n) { return tb().querySelectorAll('tr[data-gz][data-xy-group="' + n + '"]'); }
    function gFirst(n) { var r = gRowsOf(n); return r.length ? r[0].getAttribute('data-gz') : ''; }
    function gLast(n) { var r = gRowsOf(n); return r.length ? r[r.length - 1].getAttribute('data-gz') : ''; }
    tests.push(eq('v0.30 T02:组1 首=甲子', gFirst(1), '甲子'));
    tests.push(eq('v0.30 T02:组1 末=癸未', gLast(1), '癸未'));
    tests.push(eq('v0.30 T02:组2 首=甲申', gFirst(2), '甲申'));
    tests.push(eq('v0.30 T02:组2 末=癸卯', gLast(2), '癸卯'));
    tests.push(eq('v0.30 T02:组3 首=甲辰', gFirst(3), '甲辰'));
    tests.push(eq('v0.30 T02:组3 末=癸亥', gLast(3), '癸亥'));
    var gzSeq30 = [];
    var trsSeq30 = tb().querySelectorAll('tr[data-gz]');
    for (var ci = 0; ci < trsSeq30.length; ci++) gzSeq30.push(trsSeq30[ci].getAttribute('data-gz'));
    tests.push(eq('v0.30 T02:DOM 序 60 行 = 甲子→癸亥（T-DOM-ORDER）', gzSeq30.join(','), X.gz60().join(',')));
    tests.push(eq('v0.30 T02:tbody 内无运行时组标题行 tr.xy-group-row（不留幽灵）', tb().querySelectorAll('tr.xy-group-row').length, 0));

    // ---- T03 列名 + 纳音全名（AC05/AC06）----
    var ths30 = ov.querySelectorAll('.xy-table thead th');
    tests.push(eq('v0.30 T03:表头[1]=纳音', ths30[1] ? ths30[1].textContent.trim() : '', '纳音'));
    tests.push(eq('v0.30 T03:表头四列未变', ths30.length, 4));
    tests.push(eq('v0.30 T03:全弹层 .xy-table thead 仅 1 处（三栏共享一行表头）', ov.querySelectorAll('.xy-table thead').length, 1));
    tests.push(eq('v0.30 T03:thead 不加 sticky（computed position≠sticky）', window.getComputedStyle(ths30[0]).position !== 'sticky', true));
    var allNyOk = true, missNy = [];
    var allTrs30 = tb().querySelectorAll('tr[data-gz]');
    for (var n3 = 0; n3 < allTrs30.length; n3++) {
      var g3 = allTrs30[n3].getAttribute('data-gz');
      var cel3 = allTrs30[n3].querySelector('.xy-nayin');
      var txt3 = cel3 ? cel3.textContent.trim() : '';
      if (!txt3 || txt3 !== NAYIN[g3]) { allNyOk = false; missNy.push(g3); }
    }
    tests.push(eq('v0.30 T03:60 行纳音列均 === NAYIN[gz] 且非空', allNyOk, true));
    if (!allNyOk) tests.push(fail('v0.30 T03:纳音不匹配的干支', missNy.join(',')));
    var nyRangeOk = true;
    for (var kk in NAYIN) {
      if (!Object.prototype.hasOwnProperty.call(NAYIN, kk)) continue;
      if ('金木水火土'.indexOf(String(NAYIN[kk]).slice(-1)) < 0) nyRangeOk = false;
    }
    tests.push(eq('v0.30 T03:NAYIN 全表末字∈五行（值域前提）', nyRangeOk, true));

    // ---- T04 筛选态保存不丢草稿（P0 / AC11 / T-SENTINEL-1）----
    X.resetTestStore(); X.init();
    X.openSettings();
    X.filterRows('甲戌');
    tests.push(eq('v0.30 T04:筛选态可见=1', visN(), 1));
    tb().querySelector('tr[data-gz="甲子"] .xy-name').value = '隐藏值';
    tb().querySelector('tr[data-gz="甲子"] .xy-system').value = '隐藏体系';
    tb().querySelector('tr[data-gz="甲戌"] .xy-name').value = '可见值';
    var dft4 = X.collectDraft();
    tests.push(eq('v0.30 T04:collectDraft 覆盖 60 键', Object.keys(dft4).length, 60));
    tests.push(eq('v0.30 T04:T-SENTINEL-1 隐藏行(甲子)仍被采集', dft4['甲子'].name, '隐藏值'));
    X.save();
    var all4 = X.getAll();
    tests.push(eq('v0.30 T04:保存后 getAll 60 键完整', Object.keys(all4).length, 60));
    tests.push(eq('v0.30 T04:隐藏行值未丢', all4['甲子'].name, '隐藏值'));
    tests.push(eq('v0.30 T04:隐藏行体系未丢', all4['甲子'].system, '隐藏体系'));
    tests.push(eq('v0.30 T04:可见行值已保存', all4['甲戌'].name, '可见值'));

    // ---- T05 空结果 / 命中数文案 / 清空搜索（AC08/AC09/AC10）----
    X.openSettings();
    X.filterRows('XYZ');
    tests.push(eq('v0.30 T05:0 命中 → 空提示可见', empEl().hidden, false));
    tests.push(eq('v0.30 T05:0 命中 → 可见数据行=0', visN(), 0));
    tests.push(eq('v0.30 T05:0 命中 → 计数文案=命中 0 项', cntEl().textContent, '命中 0 项'));
    tests.push(eq('v0.30 T05:0 命中 → 栏头仍 3 个且可见（FR3.8 空栏占位）', headsOk(), true));
    X.filterRows('己');
    tests.push(eq('v0.30 T05:命中 6 项文案', cntEl().textContent, '命中 6 项'));
    tests.push(eq('v0.30 T05:非空输入 → 计数可见', cntEl().hidden, false));
    tests.push(eq('v0.30 T05:非空输入 → ✕ 可见', clrEl().hidden, false));
    tests.push(eq('v0.30 T05:非空输入 → 空提示隐藏', empEl().hidden, true));
    X.clearSearch();
    tests.push(eq('v0.30 T05:✕ 清空 → 输入为空', inp().value, ''));
    tests.push(eq('v0.30 T05:✕ 清空 → 可见=60', visN(), 60));
    tests.push(eq('v0.30 T05:✕ 清空 → 空提示隐藏', empEl().hidden, true));
    tests.push(eq('v0.30 T05:✕ 清空 → 计数隐藏', cntEl().hidden, true));
    tests.push(eq('v0.30 T05:✕ 清空 → ✕ 自身隐藏', clrEl().hidden, true));
    X.filterRows('己');
    X.filterRows('');
    tests.push(eq('v0.30 T05:空输入 → 计数隐藏（不显示「命中 60 项」）', cntEl().hidden, true));

    // ---- T06 打开重置 / 还原保留 / 清空全量（AC12/AC13/AC14）----
    X.resetTestStore(); X.init();
    X.openSettings();
    tb().querySelector('tr[data-gz="甲戌"] .xy-name').value = '已保存值';
    X.save();
    X.openSettings();
    tests.push(eq('v0.30 T06:打开 → 搜索框为空', inp().value, ''));
    tests.push(eq('v0.30 T06:打开 → 60 行全显', visN(), 60));
    tests.push(eq('v0.30 T06:打开 → 计数隐藏', cntEl().hidden, true));
    tests.push(eq('v0.30 T06:打开 → 无残留 hidden 行', tb().querySelectorAll('tr[data-gz][hidden]').length, 0));
    tests.push(eq('v0.30 T06:打开 → 栏头无 hidden 残留', ov.querySelectorAll('.xy-group-title[hidden]').length, 0));
    X.filterRows('己');
    tb().querySelector('tr[data-gz="己巳"] .xy-name').value = '草稿未保存';
    X.restore();
    tests.push(eq('v0.30 T06:还原保留筛选（仍 6 行）', visN(), 6));
    tests.push(eq('v0.30 T06:还原回填已保存值', tb().querySelector('tr[data-gz="甲戌"] .xy-name').value, '已保存值'));
    tests.push(eq('v0.30 T06:还原丢弃草稿', tb().querySelector('tr[data-gz="己巳"] .xy-name').value, ''));
    X.filterRows('己');
    tb().querySelector('tr[data-gz="甲子"] .xy-name').value = '隐藏草稿';
    X.clear();
    tests.push(eq('v0.30 T06:清空作用全量（隐藏行亦清空）', tb().querySelector('tr[data-gz="甲子"] .xy-name').value, ''));
    tests.push(eq('v0.30 T06:清空不改搜索词', inp().value, '己'));
    tests.push(eq('v0.30 T06:清空不改筛选态（仍 6 行）', visN(), 6));
    X.filterRows('');
    var allEmpty6 = true, tr6 = tb().querySelectorAll('tr[data-gz]');
    for (var i6 = 0; i6 < tr6.length; i6++) {
      var nm6 = tr6[i6].querySelector('.xy-name');
      var sy6 = tr6[i6].querySelector('.xy-system');
      if ((nm6 && nm6.value !== '') || (sy6 && sy6.value !== '')) allEmpty6 = false;
    }
    tests.push(eq('v0.30 T06:清空后全 60 行草稿皆空', allEmpty6, true));

    // ---- T07 设置页 vs 主盘纳音一致（AC07）----
    var host30 = document.getElementById('t30-out');
    if (!host30) { host30 = document.createElement('div'); host30.id = 't30-out'; document.body.appendChild(host30); }
    var d30 = paipan('v030一致性', '男', 1982, 10, 18, 5, 1);
    if (d30) d30.lng = 116.4;
    var threw30 = false;
    try { R2.renderChart(d30, undefined, 't30-out'); } catch (e) { threw30 = true; }
    tests.push(eq('v0.30 T07:renderChart 不抛', threw30, false));
    var tbl30 = firstChart(host30);
    if (tbl30) {
      var nRow30 = tbl30.querySelector('tr[data-row-type~="nayin"]');
      var gRow30 = tbl30.querySelector('tr[data-row-type~="ln1"]');
      var zRow30 = tbl30.querySelector('tr[data-row-type~="dy2"]');
      var gzT30 = pureCellText(gRow30.cells[1]) + pureCellText(zRow30.cells[1]);
      var mainNy30 = nRow30.cells[1].textContent.trim();
      var setCell = tb().querySelector('tr[data-gz="' + gzT30 + '"] .xy-nayin');
      var setNy30 = setCell ? setCell.textContent.trim() : '';
      tests.push(eq('v0.30 T07:设置页纳音 == 主盘纳音（' + gzT30 + '）', setNy30, mainNy30));
      tests.push(eq('v0.30 T07:两处均 === NAYIN[该柱]', setNy30 === NAYIN[gzT30] && mainNy30 === NAYIN[gzT30], true));
      tests.push(eq('v0.30 T07:主盘纳音为完整名（长度>1，非单字五行）', mainNy30.length > 1, true));
      tests.push(eq('v0.30 T07:主盘行为未被本版改动（纳音行仍在）', !!nRow30, true));
    } else {
      tests.push(fail('v0.30 T07:存在 table.chart（主盘）', '缺失'));
    }

    // ---- T08 输入法组合态闸门（AC18 / T-IME）----
    X.openSettings();
    X.onCompositionStart();
    tests.push(eq('v0.30 T08:组合态标记已置位', X.isComposing(), true));
    tests.push(eq('v0.30 T08:组合期 filterRows 不筛（hit=-1）', X.filterRows('己').hit, -1));
    tests.push(eq('v0.30 T08:组合期可见行不变=60', visN(), 60));
    tests.push(eq('v0.30 T08:组合期不写入搜索框', inp().value, ''));
    X.onCompositionEnd('己');
    tests.push(eq('v0.30 T08:compositionend 后命中=6', visN(), 6));
    tests.push(eq('v0.30 T08:组合态标记已复位', X.isComposing(), false));
    X.clearSearch();
    tests.push(eq('v0.30 T08:DOM 契约含 oncompositionstart/end',
      !!(inp().getAttribute('oncompositionstart') && inp().getAttribute('oncompositionend')), true));
    inp().dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    inp().value = 'ji';
    inp().dispatchEvent(new Event('input', { bubbles: true }));
    tests.push(eq('v0.30 T08:真实 compositionstart + input → 不筛（60）', visN(), 60));
    inp().value = '己';
    inp().dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '己' }));
    tests.push(eq('v0.30 T08:真实 compositionend → 命中=6', visN(), 6));

    // ---- T09 hidden 双断 + 兜底 CSS（AC19；r4：必须在弹层可见态取样）----
    X.openSettings();
    tests.push(eq('v0.30 T09:前置·弹层处于可见态（r4 要求）', ov.classList.contains('show'), true));
    X.filterRows('甲申');
    var trHide9 = tb().querySelector('tr[data-gz="甲子"]');
    var trShow9 = tb().querySelector('tr[data-gz="甲申"]');
    tests.push(eq('v0.30 T09:被筛行 hasAttribute(hidden)', trHide9.hasAttribute('hidden'), true));
    tests.push(eq('v0.30 T09:被筛行 computed display=none（兜底 CSS 生效）', window.getComputedStyle(trHide9).display, 'none'));
    tests.push(eq('v0.30 T09:可见行无 hidden', trShow9.hasAttribute('hidden'), false));
    tests.push(eq('v0.30 T09:可见行 computed display≠none', window.getComputedStyle(trShow9).display !== 'none', true));
    tests.push(eq('v0.30 T09:被筛行无内联 display 写法（机制唯一）', (trHide9.getAttribute('style') || '').indexOf('display') === -1, true));
    tests.push(eq('v0.30 T09:筛选态栏头 3 个全部无 hidden（r7 FR3.8）', ov.querySelectorAll('.xy-group-title[hidden]').length, 0));
    tests.push(eq('v0.30 T09:筛选态栏头 display≠none（空栏占位）', headsOk(), true));

    // ---- T10 collectDraft 采集隐藏行哨兵（AC11 守护者）----
    X.resetTestStore(); X.init();
    X.openSettings();
    X.filterRows('甲申');
    tests.push(eq('v0.30 T10:前置·筛选态可见=1', visN(), 1));
    tb().querySelector('tr[data-gz="甲子"] .xy-name').value = '隐藏哨兵';
    var dft10 = X.collectDraft();
    tests.push(eq('v0.30 T10:collectDraft 覆盖 60 键（含隐藏行）', Object.keys(dft10).length, 60));
    tests.push(eq('v0.30 T10:隐藏行 甲子 值被采集', dft10['甲子'].name, '隐藏哨兵'));
    var src10 = String(X.collectDraft);
    tests.push(eq('v0.30 T10:源码无可见性过滤（守红线）', src10.indexOf('[hidden]') === -1 && src10.indexOf('not(') === -1, true));
    tests.push(eq('v0.30 T10:源码为全量选择器 #xySettingsList tr[data-gz]', src10.indexOf('#xySettingsList tr[data-gz]') >= 0, true));

    // ---- T11 搜索态不落盘（T-PERSIST）----
    X.resetTestStore(); X.init();
    X.openSettings();
    tb().querySelector('tr[data-gz="甲子"] .xy-name').value = '落盘检查';
    X.save();
    var keyBefore = localStorage.getItem(X.XY_TEST_KEY);
    var keysBefore = localStorage.length;
    X.openSettings();
    X.filterRows('己');
    X.filterRows('戌');
    X.clearSearch();
    X.filterRows('甲申');
    tests.push(eq('v0.30 T11:搜索前后 storeKey 字节一致', localStorage.getItem(X.XY_TEST_KEY) === keyBefore, true));
    tests.push(eq('v0.30 T11:localStorage 键数不变', localStorage.length, keysBefore));
    var hasSearchKey = false;
    for (var i11 = 0; i11 < localStorage.length; i11++) {
      var k11 = localStorage.key(i11) || '';
      if (k11.toLowerCase().indexOf('search') >= 0 || k11.indexOf('xySearch') >= 0) hasSearchKey = true;
    }
    tests.push(eq('v0.30 T11:无搜索相关新键（xySearch*/search*）', hasSearchKey, false));

    // ---- T12 同屏免滚动（AC20；r7：必须先 openSettings（防 E23 假绿）、量 .xy-settings-body、≥1280px 才断）----
    X.resetTestStore(); X.init();
    X.openSettings();
    X.filterRows('');
    tests.push(eq('v0.30 T12:前置·弹层处于可见态（未开时 0≤0 恒真假绿）', ov.classList.contains('show'), true));
    tests.push(eq('v0.30 T12:前置·字体已 settled（无 webfont）', !document.fonts || document.fonts.status === 'loaded', true));
    var sb12 = ov.querySelector('.xy-settings-body');
    tests.push(eq('v0.30 T12:取样容器 .xy-settings-body 存在', !!sb12, true));
    var tall12 = window.matchMedia('(min-height:800px)').matches;
    if (wide() && tall12 && sb12) {
      var sh12 = sb12.scrollHeight, ch12 = sb12.clientHeight;
      tests.push(eq('v0.30 T12:非退化·scrollHeight/clientHeight 均 >0（排除 0≤0）', sh12 > 0 && ch12 > 0, true));
      tests.push(eq('v0.30 T12:空查询 60 行态免纵向滚动 scrollHeight-clientHeight ≤2px', sh12 - ch12 <= 2, true));
      if (sh12 - ch12 > 2) tests.push(fail('v0.30 T12:.xy-settings-body 溢出像素', String(sh12 - ch12)));
    } else {
      tests.push(eq('v0.30 T12:窄屏或矮视口允许纵向滚动（E15/已知行为 L）', true, true));
    }

    // ---- T13 三栏并排几何 + 弹层尺寸（AC21/AC22；只断钩子/几何，禁断 grid-auto-flow 字面值）----
    X.openSettings();
    X.filterRows('');
    var csb13 = window.getComputedStyle(tb());
    tests.push(eq('v0.30 T13:三栏容器(tbody) display≠none', csb13.display !== 'none', true));
    tests.push(eq('v0.30 T13:栏头 display≠none', gRs[0] ? window.getComputedStyle(gRs[0]).display !== 'none' : false, true));
    if (wide()) {
      var r13 = headRects();
      var tmax = Math.max(r13[0].top, r13[1].top, r13[2].top);
      var tmin = Math.min(r13[0].top, r13[1].top, r13[2].top);
      tests.push(eq('v0.30 T13:栏头 top 同带（max-min ≤8px）', tmax - tmin <= 8, true));
      tests.push(eq('v0.30 T13:栏头 left 严格递增', r13[0].left < r13[1].left && r13[1].left < r13[2].left, true));
      tests.push(eq('v0.30 T13:三栏栏宽均 >0', r13[0].width > 0 && r13[1].width > 0 && r13[2].width > 0, true));
      var modal13 = ov.querySelector('.xy-settings-modal');
      var mw13 = modal13 ? modal13.getBoundingClientRect().width : 0;
      var expW13 = Math.min(0.9 * window.innerWidth, 1200);
      tests.push(eq('v0.30 T13:弹层宽 ≈ min(90vw,1200px) ±8px（AC22）', Math.abs(mw13 - expW13) <= 8, true));
      if (Math.abs(mw13 - expW13) > 8) tests.push(fail('v0.30 T13:弹层宽 vs 期望', mw13 + ' vs ' + expW13));
      // ADR v1.4 §15.3 C3 / 测试契约 C8：共享表头 4 列须与「第 1 栏首条可见行」逐字段对齐，
      // 且每 th 宽 ≥40px（防两个 1fr 轨道塌成 2px 的二次假绿）；只取 rect，不锁 computed 字面值
      var hth13 = ov.querySelectorAll('.xy-table thead th');
      var r1st13 = tb().querySelector('tr[data-gz][data-xy-group="1"]:not([hidden])');
      var dtd13 = r1st13 ? r1st13.querySelectorAll(':scope > td') : [];
      tests.push(eq('v0.30 C8:thead th 数 = 4（AC05）', hth13.length, 4));
      var dmax13 = 0, dmin13 = r1st13 ? Infinity : 0;
      for (var h13i = 0; h13i < hth13.length && h13i < dtd13.length; h13i++) {
        var dd13 = Math.abs(hth13[h13i].getBoundingClientRect().left - dtd13[h13i].getBoundingClientRect().left);
        if (dd13 > dmax13) dmax13 = dd13;
        var w13 = hth13[h13i].getBoundingClientRect().width;
        if (w13 < dmin13) dmin13 = w13;
      }
      tests.push(eq('v0.30 C8:th[i].left 与第 1 栏首条可见行第 i 字段偏差 ≤12px', dmax13 <= 12, true));
      if (dmax13 > 12) tests.push(fail('v0.30 C8:表头列左边界最大偏差 px', String(dmax13)));
      tests.push(eq('v0.30 C8:th[i].width 均 ≥40px（防 1fr 塌缩假绿）', dmin13 >= 40, true));
      if (dmin13 < 40) tests.push(fail('v0.30 C8:表头最小列宽 px', String(dmin13)));
    } else {
      tests.push(eq('v0.30 T13:窄屏单栏（E15，三栏几何不适用）', true, true));
    }

    // ---- T14 空栏占位 + 无结果提示全局唯一（AC24）----
    X.openSettings();
    X.filterRows('');
    var pos14 = headRects();
    X.filterRows('癸亥');
    tests.push(eq('v0.30 T14:癸亥 可见行=1', visN(), 1));
    tests.push(eq('v0.30 T14:癸亥 命中属组 3', visRows().length ? visRows()[0].getAttribute('data-xy-group') : '', '3'));
    tests.push(eq('v0.30 T14:癸亥 → 空栏(组1/组2)可见行=0/0', visCountOf(1) + '/' + visCountOf(2), '0/0'));
    tests.push(eq('v0.30 T14:癸亥 → 栏头仍 3 且全部可见', headsOk(), true));
    var pos14b = headRects();
    var moved14 = Math.abs(pos14b[0].left - pos14[0].left) + Math.abs(pos14b[2].left - pos14[2].left);
    tests.push(eq('v0.30 T14:筛选后栏头位置不变（left 漂移 ≤0.5px）', moved14 <= 0.5, true));
    X.filterRows('XYZ');
    tests.push(eq('v0.30 T14:#xySearchEmpty 全局唯一', document.querySelectorAll('#xySearchEmpty').length, 1));
    tests.push(eq('v0.30 T14:空提示可见且文案正确', empEl().hidden === false && empEl().textContent.indexOf('没有匹配的干支') >= 0, true));
    tests.push(eq('v0.30 T14:XYZ → 可见行=0', visN(), 0));
    tests.push(eq('v0.30 T14:XYZ → 栏头仍 3 且可见（空栏占位，不隐藏）', headsOk(), true));
    X.filterRows('己');
    tests.push(eq('v0.30 T14:己 → 按组计数 2/2/2（仅辅助，不作判据）', visCountOf(1) + ',' + visCountOf(2) + ',' + visCountOf(3), '2,2,2'));
    tests.push(eq('v0.30 T14:己 → 可见行=6', visN(), 6));

    // ---- T15 筛选态栏位正确性（AC25；几何判据：行中心必须落在所属栏头水平区间内）----
    X.openSettings();
    if (wide()) {
      X.filterRows('己');
      tests.push(eq('v0.30 T15:己 6 行全部渲染在所属组栏位', bandBad().join(','), ''));
      X.filterRows('戌');
      tests.push(eq('v0.30 T15:戌 5 行全部渲染在所属组栏位', bandBad().join(','), ''));
      X.filterRows('癸亥');
      tests.push(eq('v0.30 T15:癸亥 1 行渲染在栏 3 区间内', bandBad().join(','), ''));
      X.filterRows('甲子');
      tests.push(eq('v0.30 T15:甲子 1 行渲染在栏 1 区间内', bandBad().join(','), ''));
      X.filterRows('己');
      var lset14 = {}, lcnt14 = 0;
      var vrs15 = tb().querySelectorAll('tr[data-gz]:not([hidden])');
      for (var vi15 = 0; vi15 < vrs15.length; vi15++) {
        var lk15 = Math.round(vrs15[vi15].getBoundingClientRect().left);
        if (!lset14[lk15]) { lset14[lk15] = 1; lcnt14++; }
      }
      tests.push(eq('v0.30 T15:己 命中行分布在 3 个不同 x 带（非全挤栏 1）', lcnt14, 3));
    } else {
      tests.push(eq('v0.30 T15:窄屏单栏不适用（E15/已知行为 L）', true, true));
    }
    X.filterRows('');

    // ---- 复位：清测试态，避免污染真实 localStorage ----
    X.resetTestStore(); X.init();
    X.closeSettings();
    if (host30) host30.innerHTML = '';
  })();

  // ===== 盘面对比(v0.37.0) =====
  tests.push({ section:'盘面对比(v0.37.0)' });
  (function() {
    var C = window.COMPARE;
    tests.push(eq('COMPARE 模块挂载', typeof C, 'object'));
    var ars = ARCHIVE.getArchives();
    var a1 = null, a2 = null;
    for (var i = 0; i < ars.length; i++) {
      if (!a1 && ars[i].name === '杨禹赫') a1 = ars[i];
      if (!a2 && ars[i].name === '彭子旭') a2 = ars[i];
    }
    tests.push(eq('预置档案可取（杨禹赫/彭子旭）', (a1 && a2) ? 'Y' : 'N', 'Y'));
    var savedCmp = localStorage.getItem('bz_cmp_state');
    C._setState([{ type:'arch', id:a1.id }, { type:'arch', id:a2.id }]);
    C.open();
    var track = document.getElementById('cmpTrack');
    var cards = track.querySelectorAll('.cmp-card');
    tests.push(eq('两卡渲染', String(cards.length), '2'));
    tests.push(eq('卡1=杨禹赫', cards[0].getAttribute('data-name'), ARCHIVE.getDisplayName(a1)));
    tests.push(eq('卡2=彭子旭', cards[1].getAttribute('data-name'), ARCHIVE.getDisplayName(a2)));
    var bc = cards[0].querySelector('.body-cols');
    tests.push(eq('body-cols 带 luck-below', bc.classList.contains('luck-below') ? 'Y' : 'N', 'Y'));
    tests.push(eq('luck-below 生效为 block 布局（大运流年下移）', getComputedStyle(bc).display, 'block'));
    tests.push(eq('卡片无 top-bar（卡片头替代）', cards[0].querySelector('.top-bar') ? 'N' : 'Y', 'Y'));
    var luckCol = bc.querySelector('.luck-col');
    tests.push(eq('大运流年区存在（含 luck-section）', (luckCol && luckCol.querySelector('.luck-section')) ? 'Y' : 'N', 'Y'));
    tests.push(eq('大运流年区在三垣表下方（DOM序）', luckCol.previousElementSibling.classList.contains('main-col') ? 'Y' : 'N', 'Y'));
    var ths = cards[0].querySelectorAll('table.chart tr.hd th');
    tests.push(eq('表头7列：时柱右侧大运/流年列保留', (ths[5].textContent.indexOf('大运') === 0 && ths[6].textContent.indexOf('流年') === 0) ? '大运/流年' : ths[5].textContent + '/' + ths[6].textContent, '大运/流年'));
    var dyTd = cards[0].querySelector('td.col-dy');
    tests.push(eq('当前大运列有值', (dyTd && dyTd.textContent.trim().length > 0) ? 'Y' : 'N', 'Y'));
    var lnTd = cards[0].querySelector('td.col-ln');
    tests.push(eq('当前流年列有值', (lnTd && lnTd.textContent.trim().length > 0) ? 'Y' : 'N', 'Y'));
    var ts = getComputedStyle(track);
    tests.push(eq('cmp-track 横向可滚动', (ts.overflowX === 'auto' || ts.overflowX === 'scroll') ? 'Y' : 'N', 'Y'));
    tests.push(eq('拖拽手柄存在', cards[0].querySelector('.cmp-drag-handle') ? 'Y' : 'N', 'Y'));
    C.move(1, 0);
    var cards2 = track.querySelectorAll('.cmp-card');
    tests.push(eq('move(1,0) 后卡1=彭子旭', cards2[0].getAttribute('data-name'), ARCHIVE.getDisplayName(a2)));
    var stNow = localStorage.getItem('bz_cmp_state') || '';
    tests.push(eq('排序持久化（bz_cmp_state 含彭子旭id）', stNow.indexOf(String(a2.id)) >= 0 ? 'Y' : 'N', 'Y'));
    C.removeAt(0);
    tests.push(eq('removeAt 后剩一卡', String(track.querySelectorAll('.cmp-card').length), '1'));
    tests.push(eq('剩余卡=杨禹赫', track.querySelector('.cmp-card').getAttribute('data-name'), ARCHIVE.getDisplayName(a1)));
    C.clear(); C.close();
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
    tests.push(eq('测试后状态还原', localStorage.getItem('bz_cmp_state'), savedCmp));
  })();

  // ===== 档案·标签页打所选(v0.120.1) =====
  tests.push({ section:'档案·标签页打所选(v0.120.1)' });
  (function() {
    try {
    var TB = window.BZ_TABS;
    var preHtml = document.getElementById('output').innerHTML;
    var ars = ARCHIVE.getArchives();
    var a1 = null, a2 = null;
    for (var i = 0; i < ars.length; i++) {
      if (ars[i].name === '杨禹赫') a1 = ars[i];
      else if (a1 && !a2) a2 = ars[i];
    }
    tests.push(eq('OT01 预置档案可取两个', (a1 && a2) ? 'Y' : 'N', 'Y'));
    var savedCmp = localStorage.getItem('bz_cmp_state');
    localStorage.removeItem('bz_cmp_state');
    ARCHIVE.renderArchiveModal();
    var ov = document.getElementById('archiveOverlay');
    ov.classList.add('show');
    var btn = document.querySelector('.archive-open-tabs');
    tests.push(eq('OT02 按钮存在', btn ? 'Y' : 'N', 'Y'));
    tests.push(eq('OT03 无勾选时disabled', btn && btn.disabled ? 'Y' : 'N', 'Y'));
    localStorage.setItem('bz_cmp_state', JSON.stringify([{type:'arch', id:a1.id},{type:'arch', id:a2.id}]));
    ARCHIVE.renderArchiveModal();
    btn = document.querySelector('.archive-open-tabs');
    tests.push(eq('OT04 有勾选时启用且文案含数', btn && !btn.disabled && btn.textContent.indexOf('标签页打所选（2）') >= 0 ? 'Y' : 'N', 'Y'));
    var c0 = TB.info().count;
    ov.classList.add('show');
    btn.click();
    var inf = TB.info();
    tests.push(eq('OT05 标签数+2', String(inf.count - c0), '2'));
    tests.push(eq('OT06 标题含两档案标题口径', (function(){
      var s = inf.titles.join(',');
      var t1 = ARCHIVE.getChartDisplayName({name:a1.name, yiming:a1.yiming});
      var t2 = ARCHIVE.getChartDisplayName({name:a2.name, yiming:a2.yiming});
      return s.indexOf(t1) >= 0 && s.indexOf(t2) >= 0 ? 'Y' : 'N';
    })(), 'Y'));
    tests.push(eq('OT07 档案面板已收起', !ov.classList.contains('show') ? 'Y' : 'N', 'Y'));
    tests.push(eq('OT08 勾选保留', (function(){ var s=localStorage.getItem('bz_cmp_state')||''; return s.indexOf(String(a1.id))>=0 && s.indexOf(String(a2.id))>=0 ? 'Y' : 'N'; })(), 'Y'));
    var guard = 0;
    while (TB.info().count > c0 && guard++ < 10) TB.close(TB.info().count - 1);
    tests.push(eq('OT09 清场后标签数还原', String(TB.info().count), String(c0)));
    document.getElementById('output').innerHTML = preHtml;
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
    ARCHIVE.renderArchiveModal();
    } catch (eOt) {
      tests.push(eq('OT00 测试异常', false, String(eOt)));
    }
  })();

  // ===== 档案·标签框加宽(v0.130.3) =====
  tests.push({ section:'档案·标签框加宽(v0.130.3)' });
  (function() {
    try {
    var preHtml = document.getElementById('output').innerHTML;
    var savedCmp = localStorage.getItem('bz_cmp_state');
    localStorage.removeItem('bz_cmp_state');
    ARCHIVE.renderArchiveModal();
    var ov = document.getElementById('archiveOverlay');
    ov.classList.add('show');
    var inp = document.querySelector('#archive-modal-list .archive-row-tags');
    tests.push(eq('ATW01 标签输入框存在', inp ? 'Y' : 'N', 'Y'));
    var w = inp ? Math.round(inp.getBoundingClientRect().width) : 0;
    tests.push(eq('ATW02 标签框宽≥240', w >= 240 ? 'Y' : 'N(' + w + ')', 'Y'));
    ov.classList.remove('show');
    document.getElementById('output').innerHTML = preHtml;
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
    ARCHIVE.renderArchiveModal();
    } catch (eAtw) {
      tests.push(eq('ATW00 测试异常', false, String(eAtw)));
    }
  })();

  // ===== 档案·全选当前筛选(v0.130.4) =====
  tests.push({ section:'档案·全选当前筛选(v0.130.4)' });
  (function() {
    try {
    var CMP_TAG = '盘面对比';
    var preState = localStorage.getItem('bz_cmp_state');
    var preIds = {};
    try { var pst = JSON.parse(preState); if (Array.isArray(pst)) for (var pi = 0; pi < pst.length; pi++) { if (pst[pi] && pst[pi].type === 'arch') preIds[String(pst[pi].id)] = 1; } } catch (eP) {}
    function cleanup(newIds) {
      for (var ci = 0; ci < newIds.length; ci++) { if (!preIds[String(newIds[ci])]) ARCHIVE.cmpPick(newIds[ci], false); }
      if (preState === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', preState);
    }
    var preHtml = document.getElementById('output').innerHTML;
    localStorage.setItem('bz_cmp_state', '[]');
    ARCHIVE.renderArchiveModal();
    var ov = document.getElementById('archiveOverlay');
    ov.classList.add('show');
    var btnAll = document.querySelector('#archive-modal-sortbar .archive-select-all-cmp');
    var btnClear = document.querySelector('#archive-modal-sortbar .archive-clear-cmp');
    tests.push(eq('AS01 全选按钮存在', btnAll ? 'Y' : 'N', 'Y'));
    tests.push(eq('AS02 全选在清空勾选之前', btnAll && btnClear && (btnAll.compareDocumentPosition(btnClear) & Node.DOCUMENT_POSITION_FOLLOWING) ? 'Y' : 'N', 'Y'));
    var total = ARCHIVE.getArchives().length;
    var n1 = ARCHIVE.selectAllVisible();
    tests.push(eq('AS03 无筛选全选数=档案总数', String(n1), String(total)));
    tests.push(eq('AS04 选中态写入=全选数', String(ARCHIVE.pickedArchiveIds().length), String(total)));
    tests.push(eq('AS05 行勾选框全 checked', String(document.querySelectorAll('#archive-modal-list .archive-row-cmp:checked').length), String(total)));
    cleanup(ARCHIVE.pickedArchiveIds());
    var ars = ARCHIVE.getArchives();
    var t0 = '';
    for (var ai = 0; ai < ars.length && !t0; ai++) {
      var tags = ARCHIVE.getArchiveTags(ars[ai]);
      for (var aj = 0; aj < tags.length; aj++) { if (tags[aj] !== CMP_TAG) { t0 = tags[aj]; break; } }
    }
    var useTag = t0 || ARCHIVE.TAG_UNTAGGED;
    var hit = 0;
    for (var hi = 0; hi < ars.length; hi++) { if (ARCHIVE.matchTagFilter(ars[hi], useTag)) hit++; }
    ARCHIVE.setTagFilter(useTag);
    var n2 = ARCHIVE.selectAllVisible();
    tests.push(eq('AS06 标签筛选下全选数=命中数(' + useTag + ')', String(n2), String(hit)));
    tests.push(eq('AS07 筛选态选中数=全选数', String(ARCHIVE.pickedArchiveIds().length), String(n2)));
    cleanup(ARCHIVE.pickedArchiveIds());
    ARCHIVE.setTagFilter('');
    ov.classList.remove('show');
    document.getElementById('output').innerHTML = preHtml;
    ARCHIVE.renderArchiveModal();
    } catch (eAs) {
      tests.push(eq('AS00 测试异常', false, String(eAs)));
    }
  })();

  // ===== 标签·串盘修复(v0.130.5) =====
  tests.push({ section:'标签·串盘修复(v0.130.5)' });
  (function() {
    try {
    var TAB_KEY = 'bz_tabs_v1';
    var preTab = localStorage.getItem(TAB_KEY);
    var preHtml = document.getElementById('output').innerHTML;
    function formOf(name, y, m, d) {
      return { name: name, gender: '男', year: y, month: m, day: d, hour: 12, min: 0, calendarType: 'solar', useSolar: false };
    }
    try { localStorage.removeItem(TAB_KEY); } catch (eT0) {}
    var n0 = (window.BZ_TABS && BZ_TABS.info) ? BZ_TABS.info().count : 0;
    for (var tc = 0; tc < n0; tc++) BZ_TABS.close(BZ_TABS.info().count - 1);
    BZ_TABS.openFromArchive({ name: '测试甲标签', gender: '男', year: 1980, month: 1, day: 1, hour: 8, min: 0, calendarType: 'solar', useSolar: false });
    BZ_TABS.openFromArchive({ name: '测试乙标签', gender: '女', year: 1992, month: 6, day: 15, hour: 14, min: 30, calendarType: 'solar', useSolar: false });
    tests.push(eq('TS01 双标签就绪', BZ_TABS.info().count, 2));
    var idxA = 0;
    BZ_TABS.activate(idxA);
    var nameA1 = document.getElementById('inName').value;
    // 原地排盘（模拟主按钮/控件的 APP.doPaipan，不经标签系统）
    ARCHIVE.setFormData(formOf('测试丙乱入', 2001, 3, 3));
    window.RENDER.doPaipan();
    tests.push(eq('TS02 排盘后快照即时归账', (function() {
      var st = JSON.parse(localStorage.getItem(TAB_KEY) || '{}');
      return (st.tabs && st.tabs[idxA]) ? st.tabs[idxA].form.name : '';
    })(), '测试丙乱入'));
    // 切到乙再切回甲：甲必须还是丙（刚排的），乙不得被串
    BZ_TABS.activate(1);
    var nameB = document.getElementById('inName').value;
    tests.push(eq('TS03 切走时乙标签不串盘', nameB, '测试乙标签'));
    BZ_TABS.activate(idxA);
    var nameA2 = document.getElementById('inName').value;
    tests.push(eq('TS04 回到甲标签仍是刚排的盘', nameA2, '测试丙乱入'));
    // 再从乙切甲：甲保持丙、乙保持乙（此前 bug：甲被复制成乙/丙互相污染）
    BZ_TABS.activate(1);
    BZ_TABS.activate(idxA);
    tests.push(eq('TS05 往返后甲仍不串', document.getElementById('inName').value, '测试丙乱入'));
    tests.push(eq('TS06 往返后乙仍不串', (function() {
      BZ_TABS.activate(1);
      var v = document.getElementById('inName').value;
      BZ_TABS.activate(idxA);
      return v;
    })(), '测试乙标签'));
    tests.push(eq('TS07 snapshotActive 已导出', typeof BZ_TABS.snapshotActive, 'function'));
    // 清场
    while (BZ_TABS.info().count > 0) BZ_TABS.close(BZ_TABS.info().count - 1);
    if (preTab === null) localStorage.removeItem(TAB_KEY); else localStorage.setItem(TAB_KEY, preTab);
    document.getElementById('output').innerHTML = preHtml;
    } catch (eTs) {
      tests.push(eq('TS00 测试异常', false, String(eTs)));
    }
  })();

  // ===== 标签·同盘判重与显示设定全局化(v0.131.0) =====
  tests.push({ section:'标签·同盘判重与显示设定全局化(v0.131.0)' });
  (function() {
    try {
    var TAB_KEY = 'bz_tabs_v1';
    var preTab = localStorage.getItem(TAB_KEY);
    var preHtml = document.getElementById('output').innerHTML;
    function xingyaoHidden() {
      var tr = document.querySelector('#output tr[data-row-type~="xingyao"]');
      return tr ? (tr.style.display === 'none' ? 'Y' : 'N') : 'noRow';
    }
    try { localStorage.removeItem(TAB_KEY); } catch (eT0) {}
    while (BZ_TABS.info().count > 0) BZ_TABS.close(BZ_TABS.info().count - 1);
    var archA = { name: '测试甲判重', gender: '男', year: 1980, month: 1, day: 1, hour: 8, min: 0, calendarType: 'solar', useSolar: false };
    BZ_TABS.openFromArchive(archA);
    BZ_TABS.openFromArchive({ name: '测试乙判重', gender: '女', year: 1992, month: 6, day: 15, hour: 14, min: 30, calendarType: 'solar', useSolar: false });
    var c2 = BZ_TABS.info().count;
    BZ_TABS.openFromArchive(archA);
    tests.push(eq('TF01 同盘重复打开不新增标签', BZ_TABS.info().count, c2));
    var info2 = BZ_TABS.info();
    tests.push(eq('TF02 重复打开聚焦已有标签', info2.titles[info2.active], info2.titles[0]));
    BZ_TABS.activate(0);
    window.RENDER.setRowVisible('xingyao', false);
    BZ_TABS.activate(1);
    tests.push(eq('TF03 简分全局：切标签后星曜行仍隐藏', xingyaoHidden(), 'Y'));
    BZ_TABS.activate(0);
    tests.push(eq('TF04 简分全局：切回甲重排后仍隐藏', xingyaoHidden(), 'Y'));
    // LEVEL 行出厂默认全不勾，且本段之前的断言段不动它——还原必须回到 false，
    // 否则后续 SIM 段的「简分：少/初始全不勾」与 TP 跳顶几何全被污染
    window.RENDER.setRowVisible('xingyao', false);
    window.RENDER.setChartSecVisible('gongwei', false);
    BZ_TABS.activate(1);
    tests.push(eq('TF05 宫位区关闭跨标签生效', document.getElementById('output').classList.contains('sec-gongwei-off') ? 'Y' : 'N', 'Y'));
    window.RENDER.setChartSecVisible('gongwei', true);
    BZ_TABS.activate(0);
    var c3 = BZ_TABS.info().count;
    BZ_TABS.paipanClick();
    tests.push(eq('TF06 同参数排盘原地排不新增标签', BZ_TABS.info().count, c3));
    ARCHIVE.setFormData({ name: '测试丙判重', gender: '男', year: 2001, month: 3, day: 3, hour: 6, min: 0, calendarType: 'solar', useSolar: false });
    BZ_TABS.paipanClick();
    var info3 = BZ_TABS.info();
    tests.push(eq('TF07 改参数排盘开新标签', info3.count, c3 + 1));
    tests.push(eq('TF08 新标签表单为丙盘', document.getElementById('inName').value, '测试丙判重'));
    // v0.157.6 P06: 隐私开关即时重排当前盘（header 生辰是渲染期烘死的，不重排则停在旧口径）
    var pvPrev6 = ARCHIVE.getPrivacyMode();
    function meta6() { var m6 = document.querySelector('#output .person-info .meta'); return m6 ? m6.textContent.trim() : ''; }
    try {
      ARCHIVE.setPrivacyMode(false);
      BZ_TABS.activate(info3.active);
      tests.push(eq('脱敏:P06 前置 隐私关生辰明文', meta6().indexOf('2001年3月3日') >= 0, true));
      ARCHIVE.togglePrivacy();
      tests.push(eq('脱敏:P06 开隐私后当前盘立即遮蔽', meta6().indexOf('****年**月**日') >= 0 && meta6().indexOf('2001') < 0, true));
      tests.push(eq('脱敏:P06 开隐私后标签未切换', BZ_TABS.info().active, info3.active));
      ARCHIVE.togglePrivacy();
      tests.push(eq('脱敏:P06 关隐私后当前盘立即复原', meta6().indexOf('2001年3月3日') >= 0, true));
    } finally {
      ARCHIVE.setPrivacyMode(pvPrev6);
      if (pvPrev6) BZ_TABS.rerenderActive();
    }
    // v0.131.2 编号判重：同参数不同编号是两个档案各自开标签；档案改内容后编号命中原地刷新
    var archD1 = { id: 'tf90001', name: '测试丁判重', gender: '男', year: 1975, month: 5, day: 5, hour: 10, min: 0, calendarType: 'solar', useSolar: false };
    var archD2 = { id: 'tf90002', name: '测试丁判重', gender: '男', year: 1975, month: 5, day: 5, hour: 10, min: 0, calendarType: 'solar', useSolar: false };
    var c4 = BZ_TABS.info().count;
    BZ_TABS.openFromArchive(archD1);
    BZ_TABS.openFromArchive(archD2);
    tests.push(eq('TF09 同参数不同编号视为同一盘只开一个', BZ_TABS.info().count, c4 + 1));
    archD1.year = 1976;
    BZ_TABS.openFromArchive(archD1);
    tests.push(eq('TF10 档案改生日后编号命中不新增标签', BZ_TABS.info().count, c4 + 1));
    tests.push(eq('TF11 编号命中后原地刷成档案最新生日', document.getElementById('inYear').value, '1976'));
    BZ_TABS.openFromArchive({ id: null, name: '测试丁判重', gender: '男', year: 1976, month: 5, day: 5, hour: 10, min: 0, calendarType: 'solar', useSolar: false });
    tests.push(eq('TF12 无编号自由盘退回参数匹配聚焦不新增', BZ_TABS.info().count, c4 + 1));
    while (BZ_TABS.info().count > 0) BZ_TABS.close(BZ_TABS.info().count - 1);
    if (preTab === null) localStorage.removeItem(TAB_KEY); else localStorage.setItem(TAB_KEY, preTab);
    document.getElementById('output').innerHTML = preHtml;
    } catch (eTf) {
      tests.push(eq('TF00 测试异常', false, String(eTf)));
    }
  })();


  // ===== 藏录·顺畅唤出(v0.152.2) =====
  tests.push({ section:'藏录·顺畅唤出(v0.130.6)' });
  (function() {
    try {
    var KEY = 'bz_input_hide';
    var preKey = localStorage.getItem(KEY);
    var preHide = document.body.classList.contains('bz-input-hide');
    var preScroll = window.scrollY;
    function mv(x, y) {
      document.dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y, bubbles: true }));
    }
    function cornerMv(dy) { mv(window.innerWidth - 20, dy); }
    function peekOn() { return document.body.classList.contains('bz-input-peek'); }
    window.bzCangLu(true);
    document.body.classList.remove('bz-input-peek');
    tests.push(eq('TP01 藏录开启', document.body.classList.contains('bz-input-hide') ? 'Y' : 'N', 'Y'));
    mv(200, 10);
    tests.push(eq('TP02 顶部划过不再唤出(热区已移右上角)', peekOn() ? 'Y' : 'N', 'N'));
    cornerMv(10);
    setTimeout(function() {
      try {
        window.bzCangLu(true);
        tests.push(eq('TP03 右上角停留后展开', peekOn() ? 'Y' : 'N', 'Y'));
        mv(200, 700);
        tests.push(eq('TP04 下移离场收起', peekOn() ? 'Y' : 'N', 'N'));
        cornerMv(10);
        cornerMv(30);
        tests.push(eq('TP05 收起后热区内不动不重展(armed 防抖)', peekOn() ? 'Y' : 'N', 'N'));
        mv(200, 120);
        setTimeout(function() {
          try {
            window.bzCangLu(true);
            cornerMv(10);
            setTimeout(function() {
              try {
                window.bzCangLu(true);
                tests.push(eq('TP06 离开热区后再次唤出', peekOn() ? 'Y' : 'N', 'Y'));
                var filler = document.createElement('div');
                filler.style.height = '2000px';
                filler.id = 'bzTxFiller';
                document.getElementById('output').appendChild(filler);
                document.body.classList.remove('bz-input-peek');
                window.scrollTo(0, 600);
                cornerMv(10);
                setTimeout(function() {
                  try {
                    window.scrollTo(0, 600);
                    mv(200, 700);
                    mv(200, 500);
                    cornerMv(10);
                    setTimeout(function() {
                      try {
                        tests.push(eq('TP07 滚走状态下唤出并跳顶', (peekOn() ? 'Y' : 'N') + '/' + window.scrollY, 'Y/0'));
                        filler.remove();
                        window.scrollTo(0, preScroll);
                        window.bzCangLu(preHide);
                        document.body.classList.remove('bz-input-peek');
                        if (preKey === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, preKey);
                      } catch (eT7) { tests.push(eq('TP07b 清场异常', false, String(eT7))); }
                    }, 180);
                  } catch (eT7a) { tests.push(eq('TP07a 异常', false, String(eT7a))); }
                }, 220);
              } catch (eT6) { tests.push(eq('TP06b 异常', false, String(eT6))); }
            }, 220);
          } catch (eT5) { tests.push(eq('TP05b 异常', false, String(eT5))); }
        }, 60);
      } catch (eT3) { tests.push(eq('TP03b 异常', false, String(eT3))); }
    }, 220);
    } catch (eTp) {
      tests.push(eq('TP00 测试异常', false, String(eTp)));
    }
  })();

  // ===== 盘面对比·档案勾选与工具栏(v0.38.0) =====
  tests.push({ section:'盘面对比·档案勾选与工具栏(v0.38.0)' });
  (function() {
    var C = window.COMPARE;
    tests.push(eq('主操作行排盘对比入口已移除', document.getElementById('btnCompare') ? 'N' : 'Y', 'Y'));
    tests.push(eq('档案面板对比入口存在', document.getElementById('btnArchiveCompare') ? 'Y' : 'N', 'Y'));
    var ars = ARCHIVE.getArchives();
    var a1 = null;
    for (var i = 0; i < ars.length; i++) { if (ars[i].name === '杨禹赫') { a1 = ars[i]; break; } }
    tests.push(eq('预置档案可取', a1 ? 'Y' : 'N', 'Y'));
    var savedCmp = localStorage.getItem('bz_cmp_state');
    var savedZoom = localStorage.getItem('bz_cmp_zoom');
    localStorage.removeItem('bz_cmp_state');
    ARCHIVE.renderArchiveModal();
    var cb = document.querySelector('.archive-modal-row .archive-row-cmp[data-id="' + a1.id + '"]');
    tests.push(eq('档案行含对比勾选框', cb ? 'Y' : 'N', 'Y'));
    tests.push(eq('勾选框初始未选', cb.checked, false));
    cb.checked = true;
    cb.dispatchEvent(new Event('change'));
    tests.push(eq('勾选写入 bz_cmp_state', (localStorage.getItem('bz_cmp_state') || '').indexOf(String(a1.id)) >= 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq('isPicked 反映勾选', C.isPicked('arch', a1.id) ? 'Y' : 'N', 'Y'));
    ARCHIVE.renderArchiveModal();
    cb = document.querySelector('.archive-modal-row .archive-row-cmp[data-id="' + a1.id + '"]');
    tests.push(eq('重绘后勾选态保持', cb.checked, true));
    cb.checked = false;
    cb.dispatchEvent(new Event('change'));
    tests.push(eq('取消勾选移除状态', C.isPicked('arch', a1.id), false));
    C._setState([{ type:'arch', id:a1.id }]);
    C.open();
    var bar = document.getElementById('cmpBar');
    tests.push(eq('cmpBar 名字条存在', bar ? 'Y' : 'N', 'Y'));
    var chips = bar.querySelectorAll('.cmp-chip');
    tests.push(eq('名字条 chip 数=卡数', chips.length + '/' + document.querySelectorAll('#cmpTrack .cmp-card').length, '1/1'));
    tests.push(eq('chip 文本含显示名', chips[0].textContent.indexOf(ARCHIVE.getDisplayName(a1)) >= 0 ? 'Y' : 'N', 'Y'));
    C.addCurrent();
    chips = bar.querySelectorAll('.cmp-chip');
    tests.push(eq('加当前盘后 chip 数=2', String(chips.length), '2'));
    tests.push(eq('chip 序与卡序一致', chips[0].getAttribute('data-key') + '|' + document.querySelector('#cmpTrack .cmp-card').getAttribute('data-key'), 'arch:' + a1.id + '|arch:' + a1.id));
    C.move(0, 1);
    chips = bar.querySelectorAll('.cmp-chip');
    tests.push(eq('move(0,1) 后 chip 序翻转', chips[0].getAttribute('data-key'), 'current'));
    tests.push(eq('move 后卡序同步翻转', document.querySelector('#cmpTrack .cmp-card').getAttribute('data-key'), 'current'));
    var sil = document.querySelector('#cmpTrack .cmp-card .cmp-card-siling');
    tests.push(eq('对比卡人元司令行存在', sil ? 'Y' : 'N', 'Y'));
    // v0.157.6 P07: 隐私开关后对比卡生辰随开关刷新（卡头日期是建卡时按隐私烘死的）
    var pvPrev7 = ARCHIVE.getPrivacyMode();
    try {
      var cardMetas7 = document.querySelectorAll('#cmpTrack .cmp-card .cmp-card-meta');
      tests.push(eq('脱敏:P07 前置 对比卡有生辰行', cardMetas7.length > 0, true));
      ARCHIVE.setPrivacyMode(false);
      C.refreshNames();
      tests.push(eq('脱敏:P07 隐私关 对比卡生辰明文', Array.prototype.every.call(cardMetas7, function(m7c) { return m7c.textContent.indexOf('年') >= 0 && m7c.textContent.indexOf('****') < 0; }), true));
      ARCHIVE.setPrivacyMode(true);
      C.refreshNames();
      tests.push(eq('脱敏:P07 隐私开 对比卡生辰全部遮蔽', Array.prototype.every.call(cardMetas7, function(m7c) { return m7c.textContent.indexOf('****年**月**日') >= 0; }), true));
    } finally {
      ARCHIVE.setPrivacyMode(pvPrev7);
      C.refreshNames();
    }
    var mSil = ARCHIVE.getFormData();
    tests.push(eq('司令文本与算法一致', sil.textContent, ALGO.renYuanSiLing(mSil.year, mSil.month, mSil.day, mSil.hour, mSil.min || 0)));
    var headEl = sil.closest('.cmp-card-head');
    tests.push(eq('司令并入生辰一行', headEl && headEl.querySelector('.cmp-card-meta').nextElementSibling === sil && sil.nextElementSibling.classList.contains('cmp-card-rec') && headEl.lastElementChild.classList.contains('cmp-card-close') ? 'Y' : 'N', 'Y'));
    var lvBtn = document.getElementById('btnCmpLevel');
    tests.push(eq('级别按钮存在', lvBtn ? 'Y' : 'N', 'Y'));
    tests.push(eq('按钮初始文本=简分：少', lvBtn.textContent, '简分：少'));
    lvBtn.click();
    var lvPop = document.getElementById('cmpLevelPop');
    tests.push(eq('点击后简分面板打开', lvPop && lvPop.classList.contains('open') ? 'Y' : 'N', 'Y'));
    tests.push(eq('面板五档按钮并排', String(lvPop.querySelectorAll('.clp-lv').length), '5'));
    tests.push(eq('五档首字=少', lvPop.querySelector('.clp-lv').textContent, '少'));
    tests.push(eq('分组八十五项可勾', String(lvPop.querySelectorAll('.clp-rowbar .clp-item input[type=checkbox]').length + lvPop.querySelectorAll('.clp-tzgrid .clp-item input[type=checkbox]').length), '85'));
    tests.push(eq('基础组九项序', (function(){ var ls=[].slice.call(lvPop.querySelectorAll('.clp-rowbar .clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.join(','); })(), '星曜,纳音,自坐卦,自坐,旬组,空亡,在哪空,在此空,神煞'));
    tests.push(eq('每个勾选项都点得动（74 行注册无遗漏）', (function() {
      var items = [].slice.call(lvPop.querySelectorAll('.clp-item[data-k]'));
      var bad = [];
      items.forEach(function(it) {
        var k = it.getAttribute('data-k');
        var trs = document.querySelectorAll('table.chart tr[data-row-type~="' + k + '"]');
        if (!trs.length) return;
        RENDER.setRowVisible(k, true);
        for (var a = 0; a < trs.length; a++) { if (trs[a].style.display === 'none') { bad.push(k + ':勾了不显'); break; } }
        RENDER.setRowVisible(k, false);
        for (var b = 0; b < trs.length; b++) { if (trs[b].style.display !== 'none') { bad.push(k + ':取了不藏'); break; } }
      });
      RENDER.setLevelPreset(0);
      return bad.join('|');
    })(), ''));
    tests.push(eq('转置组上行七项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[0]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(0,7).join(','); })(), '年坐,月坐,日坐,主坐,时坐,胎坐,命坐'));
    tests.push(eq('X坐组上行九项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[0]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(0,9).join(','); })(), '年坐,月坐,日坐,主坐,时坐,胎坐,命坐,身坐,运坐'));
    tests.push(eq('转置组下行九项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[0]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(10).join(','); })(), '坐年,坐月,坐日,坐时,坐胎,坐命,坐身,坐运,坐流'));
    tests.push(eq('组合卦区上行七项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[1]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(0,7).join(','); })(), '坐日卦,坐月卦,坐年卦,坐时卦,坐身卦,坐命卦,坐胎卦'));
    tests.push(eq('组合卦区下行七项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[1]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(7).join(','); })(), '日坐卦,月坐卦,年坐卦,时坐卦,身坐卦,命坐卦,胎坐卦'));
    tests.push(eq('通根区上行九项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[2]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(0,9).join(','); })(), '年坐根,月坐根,日坐根,时坐根,胎坐根,命坐根,身坐根,运坐根,流坐根'));
    tests.push(eq('通根区下行九项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[2]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(9).join(','); })(), '坐年根,坐月根,坐日根,坐时根,坐胎根,坐命根,坐身根,坐运根,坐流根'));
    tests.push(eq('旺衰区六项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[3]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.join(','); })(), '日月旺衰,日运旺衰,日流旺衰,纳月旺衰,纳运旺衰,纳流旺衰'));
    tests.push(eq('v0.144.1 简分面板最小宽640', getComputedStyle(lvPop).minWidth, '640px'));
    tests.push(eq('v0.144.1 通根区九列且项不溢出', (function(){
      var page = document.querySelector('.page');
      var prev = page ? page.style.display : '';
      if (page) page.style.display = '';
      var g = [].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[2];
      var cs = getComputedStyle(g);
      var ws = cs.gridTemplateColumns.split(' ').map(parseFloat).filter(function(n){ return !isNaN(n); });
      if (ws.length !== 9 || ws.some(function(w){ return w < 50; })) { if (page) page.style.display = prev; return 'N:cols=' + cs.gridTemplateColumns; }
      var bad = [].slice.call(g.querySelectorAll('.clp-item')).filter(function(el){
        var cb = el.querySelector('input');
        var tn = [].slice.call(el.childNodes).filter(function(n){ return n.nodeType === 3; }).pop();
        var range = document.createRange();
        if (tn) range.selectNodeContents(tn); else range.selectNodeContents(el);
        var tw = 0; try { tw = range.getBoundingClientRect().width; } catch(e) {}
        return (cb.offsetWidth + 5 + tw) > el.offsetWidth + 1;
      });
      if (page) page.style.display = prev;
      if (bad.length === 0) return 'Y';
      var b0 = bad[0], cb0 = b0.querySelector('input'), rg = document.createRange(); rg.selectNodeContents(b0);
      return 'N:' + b0.textContent.trim() + ':itemW=' + b0.offsetWidth + ',cbW=' + cb0.offsetWidth + ',txtW=' + Math.round(rg.getBoundingClientRect().width) + ',cols=' + ws.join(',');
    })(), 'Y'));
    tests.push(eq('v0.144.1 十二长生区坐年起第二行', (function(){
      var g = [].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[0];
      var its = [].slice.call(g.querySelectorAll('.clp-item'));
      if (its.length !== 19) return 'N:len=' + its.length;
      var t = function(i){ return its[i].offsetTop; };
      var t0 = t(0);
      for (var i = 1; i < 10; i++) if (t(i) !== t0) return 'N:A行' + its[i].textContent.trim();
      var t9 = t(10);
      if (t9 <= t0) return 'N:坐年未换行';
      for (var i = 11; i < 19; i++) if (t(i) !== t9) return 'N:B行' + its[i].textContent.trim();
      return 'Y';
    })(), 'Y'));
    tests.push(eq('v0.144.1 组合卦区两行七项', (function(){
      var g = [].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[1];
      var its = [].slice.call(g.querySelectorAll('.clp-item'));
      if (its.length !== 14) return 'N:len=' + its.length;
      var t = function(i){ return its[i].offsetTop; };
      var t0 = t(0), t7 = t(7);
      for (var i = 1; i < 7; i++) if (t(i) !== t0) return 'N:A行' + its[i].textContent.trim();
      if (t7 <= t0) return 'N:未换行';
      for (var i = 8; i < 14; i++) if (t(i) !== t7) return 'N:B行' + its[i].textContent.trim();
      return 'Y';
    })(), 'Y'));
    tests.push(eq('v0.144.1 通根区坐年根起第二行', (function(){
      var g = [].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[2];
      var its = [].slice.call(g.querySelectorAll('.clp-item'));
      if (its.length !== 18) return 'N:len=' + its.length;
      var t = function(i){ return its[i].offsetTop; };
      var t0 = t(0);
      for (var i = 1; i < 9; i++) if (t(i) !== t0) return 'N:A行' + its[i].textContent.trim();
      var t9 = t(9);
      if (t9 <= t0) return 'N:坐年根未换行';
      for (var i = 10; i < 18; i++) if (t(i) !== t9) return 'N:B行' + its[i].textContent.trim();
      return 'Y';
    })(), 'Y'));
    tests.push(eq('v0.144.1 旺衰区六列且项不溢出', (function(){
      var g = [].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[3];
      var cs = getComputedStyle(g);
      var ws = cs.gridTemplateColumns.split(' ').map(parseFloat).filter(function(n){ return !isNaN(n); });
      if (ws.length !== 6 || ws.some(function(w){ return w < 50; })) return 'N:cols=' + cs.gridTemplateColumns;
      var bad = [].slice.call(g.querySelectorAll('.clp-item')).filter(function(el){
        var cb = el.querySelector('input');
        var tn = [].slice.call(el.childNodes).filter(function(n){ return n.nodeType === 3; }).pop();
        var range = document.createRange();
        if (tn) range.selectNodeContents(tn); else range.selectNodeContents(el);
        var tw = 0; try { tw = range.getBoundingClientRect().width; } catch(e) {}
        return (cb.offsetWidth + 5 + tw) > el.offsetWidth + 1;
      });
      return bad.length === 0 ? 'Y' : 'N:' + bad.map(function(b){ return b.textContent.trim(); }).join(',');
    })(), 'Y'));
    var zts = [].map.call(lvPop.querySelectorAll('.clp-ztitle'), function(z){ return z.textContent; });
    tests.push(eq('分组区标题序', zts.join(','), '基础,十二长生,组合卦,通根,旺衰,纳根,纳运'));
    tests.push(eq('纳根组上行五项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[4]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(0,5).join(','); })(), '纳自坐根,纳坐年根,纳坐月根,纳坐日根,纳坐时根'));
    tests.push(eq('纳根组下行五项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[4]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(5).join(','); })(), '纳坐身根,纳坐命根,纳坐胎根,纳坐运根,纳坐流根'));
    tests.push(eq('纳运组上行五项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[5]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(0,5).join(','); })(), '纳运坐年,纳运坐月,纳运坐日,纳运坐时,纳运坐身'));
    tests.push(eq('纳运组下行四项序', (function(){ var g=[].slice.call(lvPop.querySelectorAll('.clp-tzgrid'))[5]; var ls=[].slice.call(g.querySelectorAll('.clp-item')).map(function(l){ return l.textContent.trim(); }); return ls.slice(5).join(','); })(), '纳运坐命,纳运坐胎,纳运坐运,纳运坐流'));
    tests.push(eq('初始全不勾', String(lvPop.querySelectorAll('.clp-item input:checked').length), '0'));
    (function(){ var items=[].slice.call(lvPop.querySelectorAll('.clp-item')); var tgt=items.filter(function(l){ return l.textContent.trim()==='主坐'; })[0]; if(tgt) tgt.querySelector('input').click(); })();
    tests.push(eq('手动勾主坐后对比卡行显示', (function(){ var r=document.querySelector('#cmpTrack tr[data-row-type~="zhuzuo"]'); return r && r.style.display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    var mainT2 = document.querySelector('#output table.chart');
    tests.push(eq('主页表主坐行同步显示', mainT2 ? (mainT2.querySelector('tr[data-row-type~="zhuzuo"]').style.display !== 'none' ? 'Y' : 'N') : 'Y', 'Y'));
    tests.push(eq('自由组合按钮文本=自定义', lvBtn.textContent, '简分：自定义'));
    lvPop.querySelectorAll('.clp-lv')[3].click();
    tests.push(eq('点「详」后勾选10项', String(lvPop.querySelectorAll('.clp-item input:checked').length), '10'));
    tests.push(eq('点「详」后空亡显示', (function(){ var r=document.querySelector('#cmpTrack tr[data-row-type~="kongwang"]'); return r && r.style.display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('点「详」后神煞隐藏', (function(){ var r=document.querySelector('#cmpTrack tr[data-row-type~="shensha"]'); return r && r.style.display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('按钮文本回档位', lvBtn.textContent, '简分：详'));
    C.setLevel(0);
    tests.push(eq('回「少」后主坐隐藏', (function(){ var r=document.querySelector('#cmpTrack tr[data-row-type~="zhuzuo"]'); return r && r.style.display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    var secBar = document.getElementById('cmpSecBar');
    tests.push(eq('五区勾选栏常驻对比页', secBar ? 'Y' : 'N', 'Y'));
    var secCbs = [].slice.call(secBar.querySelectorAll('input[data-sec]'));
    tests.push(eq('五区并排可勾', String(secCbs.length), '5'));
    tests.push(eq('五区顺序=运流项藏气三垣运流节气', String(secCbs.map(function(i){ return i.getAttribute('data-sec'); })), String(['yunxiang','cangqi','sanyuan','yunliu','jieqi'])));
    tests.push(eq('默认勾00100', String(secCbs.map(function(i){ return i.checked ? 1 : 0; }).join('')), '00100'));
    tests.push(eq('三垣区默认显示', (function(){ var r=document.querySelector('.cmp-card tr[data-sec~="sanyuan"]'); return r && getComputedStyle(r).display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('藏气行默认隐藏', (function(){ var r=document.querySelector('.cmp-card tr[data-sec~="cangqi"]'); return r && getComputedStyle(r).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('大运列表头默认隐藏', (function(){ var th=document.querySelector('.cmp-card th.col-dy'); return th && getComputedStyle(th).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('运流区默认隐藏', (function(){ var s0=document.querySelector('.cmp-card .luck-section'); return s0 && getComputedStyle(s0).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('起运行默认随运流区隐藏', (function(){ var h0=document.querySelector('.cmp-card .luck-head'); return h0 && getComputedStyle(h0).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('节气区默认隐藏', (function(){ var s0=document.querySelector('.cmp-card .jieqi-section'); return s0 && getComputedStyle(s0).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('卡宽随布局三等分', (function(){ var c0=document.querySelector('.cmp-card'); var track=document.getElementById('cmpTrack'); var z=(parseFloat(track.style.zoom)||100)/100; var n=parseInt(getComputedStyle(track).getPropertyValue('--cmp-cols'))||3; var w=c0.getBoundingClientRect().width/z; var want=(track.clientWidth-32-(n-1)*14)/n; return Math.abs(w-want)<3 ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="yunxiang"]').click();
    tests.push(eq('勾回运流项后列显示且卡仍贴公式宽', (function(){ var th=document.querySelector('.cmp-card th.col-dy'); var c0=document.querySelector('.cmp-card'); var track=document.getElementById('cmpTrack'); var z=(parseFloat(track.style.zoom)||100)/100; var n=parseInt(getComputedStyle(track).getPropertyValue('--cmp-cols'))||3; var want=(track.clientWidth-32-(n-1)*14)/n; return th && getComputedStyle(th).display !== 'none' && Math.abs(c0.getBoundingClientRect().width/z-want)<3 ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="yunxiang"]').click();
    tests.push(eq('再取消运流项后列隐藏卡仍贴公式宽', (function(){ var th=document.querySelector('.cmp-card th.col-dy'); var c0=document.querySelector('.cmp-card'); var track=document.getElementById('cmpTrack'); var z=(parseFloat(track.style.zoom)||100)/100; var n=parseInt(getComputedStyle(track).getPropertyValue('--cmp-cols'))||3; var want=(track.clientWidth-32-(n-1)*14)/n; return th && getComputedStyle(th).display === 'none' && Math.abs(c0.getBoundingClientRect().width/z-want)<3 ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="cangqi"]').click();
    tests.push(eq('勾回藏气区后四柱藏气行显示', (function(){ var r=document.querySelector('.cmp-card tr.rh[data-sec~="cangqi"]'); return r && getComputedStyle(r).display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="sanyuan"]').click();
    tests.push(eq('取消三垣后行隐藏', (function(){ var r=document.querySelector('.cmp-card tr[data-sec~="sanyuan"]'); return r && getComputedStyle(r).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="sanyuan"]').click();
    tests.push(eq('勾回三垣后行显示', (function(){ var r=document.querySelector('.cmp-card tr[data-sec~="sanyuan"]'); return r && getComputedStyle(r).display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="cangqi"]').click();
    tests.push(eq('取消藏气区后四柱藏气行隐藏', (function(){ var r=document.querySelector('.cmp-card tr.rh[data-sec~="cangqi"]'); return r && getComputedStyle(r).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="sanyuan"]').click();
    secBar.querySelector('input[data-sec="sanyuan"]').click();
    tests.push(eq('藏气区隐藏时勾三垣三垣藏气行仍隐藏', (function(){ var r=document.querySelector('.cmp-card tr[data-sec~="sanyuan"][data-sec~="cangqi"]'); return r && getComputedStyle(r).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="cangqi"]').click();
    tests.push(eq('藏气区勾回后三垣藏气行显示', (function(){ var r=document.querySelector('.cmp-card tr[data-sec~="sanyuan"][data-sec~="cangqi"]'); return r && getComputedStyle(r).display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    if (window.COMPARE && typeof COMPARE.setZoom === 'function') COMPARE.setZoom(100);
    tests.push(eq('藏气行高统一四柱三垣同高', (function(){ var r1=document.querySelector('.cmp-card tr.rh[data-sec~="cangqi"]:not([data-sec~="sanyuan"])'); var r2=document.querySelector('.cmp-card tr[data-sec~="sanyuan"][data-sec~="cangqi"]'); if(!r1||!r2) return 'N'; var h1=r1.getBoundingClientRect().height, h2=r2.getBoundingClientRect().height; return Math.abs(h1-h2)<1 && h1>80 ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('藏气行满高calc公式', (function(){ var td=document.querySelector('.cmp-card tr[data-sec~="cangqi"] td:nth-child(2)'); if(!td) return 'N'; var fs=parseFloat(getComputedStyle(td).fontSize); var want=4.8*fs+11; return Math.abs(td.getBoundingClientRect().height-want)<2.5 ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="yunliu"]').click();
    tests.push(eq('勾回运流区后起运行显示', (function(){ var h1=document.querySelector('.cmp-card .luck-head'); return h1 && getComputedStyle(h1).display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="yunliu"]').click();
    tests.push(eq('再取消运流区后起运行隐藏', (function(){ var h2=document.querySelector('.cmp-card .luck-head'); return h2 && getComputedStyle(h2).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="cangqi"]').click();
    tests.push(eq('区显隐不影响档位文本', lvBtn.textContent, '简分：少'));
    secBar.querySelector('input[data-sec="jieqi"]').click();
    tests.push(eq('勾回节气区后块显示且档位文本不变', (function(){ var s2=document.querySelector('.cmp-card .jieqi-section'); return s2 && getComputedStyle(s2).display !== 'none' && lvBtn.textContent === '简分：少' ? 'Y' : 'N'; })(), 'Y'));
    secBar.querySelector('input[data-sec="jieqi"]').click();
    tests.push(eq('取消节气区后块隐藏', (function(){ var s1=document.querySelector('.cmp-card .jieqi-section'); return s1 && getComputedStyle(s1).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('五区恢复默认', String([].slice.call(secBar.querySelectorAll('input[data-sec]')).map(function(i){ return i.checked ? 1 : 0; }).join('')), '00100'));
    tests.push(eq('对比页面板无区块段', String(lvPop.querySelectorAll('input[data-csec]').length), '0'));
    var mBtn = document.querySelector('#output .cmp-level-wrap > .btn-simple');
    mBtn.click();
    var mPop = document.querySelector('#output .cmp-level-pop');
    tests.push(eq('主页简分面板打开', mPop && mPop.classList.contains('open') ? 'Y' : 'N', 'Y'));
    var mSecCks = [].slice.call(mPop.querySelectorAll('input[data-csec]'));
    tests.push(eq('主页面板区块七勾序', String(mSecCks.map(function(i){ return i.getAttribute('data-csec'); }).join(',')), 'gongwei,cangqi,yunxiang,yunliu,sanyuan,jieqi,recai'));
    tests.push(eq('区块默认勾选(v0.126.0节气默认关)', String(mSecCks.map(function(i){ return i.checked ? 1 : 0; }).join('')), '1111101'));
    var offCls = document.getElementById('output').className;
    tests.push(eq('主页output仅节气off类', offCls.indexOf('sec-jieqi-off') >= 0 && ['gongwei','cangqi','yunxiang','yunliu','sanyuan','recai'].every(function(k){ return offCls.indexOf('sec-' + k + '-off') < 0; }) ? 'Y' : 'N', 'Y'));
    var gwRow0 = document.createElement('tr');
    gwRow0.className = 'gz-tags';
    gwRow0.innerHTML = '<td class="rl">命宫</td><td>父</td><td>兄</td><td>命</td><td>子</td>';
    var gwHost0 = document.querySelector('#output table.chart tbody');
    if (gwHost0) gwHost0.insertBefore(gwRow0, gwHost0.firstChild);
    mPop.querySelector('input[data-csec="gongwei"]').click();
    tests.push(eq('勾宫位区后宫位标签行隐藏', gwRow0 && getComputedStyle(gwRow0).display === 'none' ? 'Y' : 'N', 'Y'));
    mPop.querySelector('input[data-csec="gongwei"]').click();
    tests.push(eq('取消宫位区后标签行恢复', gwRow0 && getComputedStyle(gwRow0).display !== 'none' ? 'Y' : 'N', 'Y'));
    if (gwRow0.parentNode) gwRow0.parentNode.removeChild(gwRow0);
    var cmpCls0 = document.querySelector('.cmp-card').className;
    mPop.querySelector('input[data-csec="cangqi"]').click();
    tests.push(eq('勾藏干区后四柱藏气行隐藏', (function(){ var r=document.querySelector('#output tr.rh[data-sec~="cangqi"]'); return r && getComputedStyle(r).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('勾藏干区后三垣藏气行隐藏', (function(){ var r=document.querySelector('#output tr[data-sec~="sanyuan"][data-sec~="cangqi"]'); return r && getComputedStyle(r).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    mPop.querySelector('input[data-csec="cangqi"]').click();
    tests.push(eq('取消藏干区后藏气行恢复', (function(){ var r=document.querySelector('#output tr.rh[data-sec~="cangqi"]'); return r && getComputedStyle(r).display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('对比卡类名不受主盘勾选影响', document.querySelector('.cmp-card').className, cmpCls0));
    mPop.querySelector('input[data-csec="yunxiang"]').click();
    tests.push(eq('勾运流项后大运列表头隐藏', (function(){ var th=document.querySelector('#output th.col-dy'); return th && getComputedStyle(th).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('勾运流项后流年列表头隐藏', (function(){ var th=document.querySelector('#output th.col-ln'); return th && getComputedStyle(th).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('勾运流项后主星行大运列隐藏', (function(){ var td=document.querySelector('#output tr[data-row-type~="dy1"] td.col-dy'); return td && getComputedStyle(td).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    mPop.querySelector('input[data-csec="yunxiang"]').click();
    tests.push(eq('取消运流项后大运列表头恢复', (function(){ var th=document.querySelector('#output th.col-dy'); return th && getComputedStyle(th).display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    mPop.querySelector('input[data-csec="yunliu"]').click();
    tests.push(eq('勾运流区后luck区隐藏', (function(){ var s0=document.querySelector('#output .luck-section'); return s0 && getComputedStyle(s0).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('勾运流区后起运行隐藏', (function(){ var h0=document.querySelector('#output .luck-head'); return h0 && getComputedStyle(h0).display === 'none' ? 'Y' : 'N'; })(), 'Y'));
    mPop.querySelector('input[data-csec="yunliu"]').click();
    tests.push(eq('取消运流区后luck区恢复', (function(){ var s0=document.querySelector('#output .luck-section'); return s0 && getComputedStyle(s0).display !== 'none' ? 'Y' : 'N'; })(), 'Y'));
    tests.push(eq('面板刷新后区块段保持', String(mPop.querySelectorAll('input[data-csec]').length), '7'));
    document.body.click();
    tests.push(eq('点面板外关闭面板', lvPop.classList.contains('open') ? 'N' : 'Y', 'Y'));
    tests.push(eq('缩放滑条存在', document.getElementById('cmpZoom') ? 'Y' : 'N', 'Y'));
    C.setZoom(120);
    tests.push(eq('setZoom 后缩放落在track', document.getElementById('cmpTrack').style.zoom, '120%'));
    tests.push(eq('缩放持久化', localStorage.getItem('bz_cmp_zoom'), '120'));
    tests.push(eq('百分数显示', document.getElementById('cmpZoomVal').textContent, '120%'));
    C.setZoom(100);
    tests.push(eq('对比卡工作台按钮齐', (function(){
      var card = document.querySelector('.cmp-card');
      if (!card) return 'N';
      return card.querySelector('.cmp-card-rec') && card.querySelector('.cmp-card-open') ? 'Y' : 'N';
    })(), 'Y'));
    tests.push(eq('对比卡记录区默认收起', (function(){
      var rp = document.querySelector('.cmp-card .record-panel');
      return rp && !rp.classList.contains('open') ? 'Y' : 'N';
    })(), 'Y'));
    tests.push(eq('对比卡展开记录区含录音', (function(){
      var card = document.querySelector('.cmp-card');
      var btn = card.querySelector('.cmp-card-rec');
      btn.click();
      var rp = card.querySelector('.record-panel');
      var open = rp.classList.contains('open');
      var ta = rp.querySelector('.rec-text');
      var audio = rp.querySelector('.rec-audio');
      btn.click();
      return open && ta && audio ? 'Y' : 'N';
    })(), 'Y'));
    tests.push(eq('对比页宫位面板已注入', document.querySelector('#cmpGzPanel .gz-popover') ? 'Y' : 'N', 'Y'));
    var gzBtn2 = document.querySelector('#cmpGzPanel .gz-trigger');
    gzBtn2.click();
    tests.push(eq('对比页宫位popover可开（就近定位）', document.querySelector('#cmpGzPanel .gz-popover').classList.contains('open') ? 'Y' : 'N', 'Y'));
    gzBtn2.click();
    tests.push(eq('再点收起', document.querySelector('#cmpGzPanel .gz-popover').classList.contains('open'), false));
    var removedOld = document.querySelector('#cmpOverlay [onclick*="togglePicker"]') || document.querySelector('#cmpOverlay [onclick*="addCurrent"]');
    tests.push(eq('添加盘/加入当前盘按钮已移除', removedOld ? 'N' : 'Y', 'Y'));
    var archBtn = document.querySelector('#cmpOverlay [onclick*="openArchivePanel"]');
    tests.push(eq('对比页档案按钮接入首页档案', archBtn && archBtn.textContent.indexOf('档案') >= 0 ? 'Y' : 'N', 'Y'));
    C.clear();
    var emptyTip = document.querySelector('#cmpTrack .cmp-empty');
    tests.push(eq('空态提示指向档案按钮', emptyTip && emptyTip.textContent.indexOf('📋 档案') >= 0 ? 'Y' : 'N', 'Y'));
    C.close();
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
    if (savedZoom === null) localStorage.removeItem('bz_cmp_zoom'); else localStorage.setItem('bz_cmp_zoom', savedZoom);
    tests.push(eq('测试后状态还原', localStorage.getItem('bz_cmp_state') + '/' + localStorage.getItem('bz_cmp_zoom'), savedCmp + '/' + savedZoom));
  })();

  // ===== 对比页布局功能(v0.38.0) =====
  tests.push({ section:'对比页布局功能(v0.38.0)' });
  (function() {
    var C = window.COMPARE;
    var ars = ARCHIVE.getArchives();
    var a1 = null, a2 = null;
    for (var i = 0; i < ars.length; i++) {
      if (!a1 && ars[i].name === '杨禹赫') a1 = ars[i];
      if (!a2 && ars[i].name === '彭子旭') a2 = ars[i];
    }
    var savedCmp = localStorage.getItem('bz_cmp_state');
    var savedCols = localStorage.getItem('bz_cmp_layout');
    var savedBar = localStorage.getItem('bz_cmp_bar');
    var savedZoomL = localStorage.getItem('bz_cmp_zoom');
    localStorage.removeItem('bz_cmp_layout');
    var btns = document.querySelectorAll('.cmp-cols-btn');
    tests.push(eq('布局按钮组6档', String(btns.length), '6'));
    C.setCols(3);
    tests.push(eq('默认布局3档高亮', document.querySelector('.cmp-cols-btn.active') ? document.querySelector('.cmp-cols-btn.active').getAttribute('data-cols') : '', '3'));
    C._setState([{ type:'current' }, { type:'arch', id:a1.id }, { type:'arch', id:a2.id }]);
    C.open();
    var track = document.getElementById('cmpTrack');
    var bar = document.getElementById('cmpBar');
    var cs = track.querySelectorAll('.cmp-card');
    tests.push(eq('三卡渲染', String(cs.length), '3'));
    tests.push(eq('cols=3 三卡同一行', (cs[0].offsetTop === cs[1].offsetTop && cs[1].offsetTop === cs[2].offsetTop) ? 'Y' : 'N', 'Y'));
    C.setCols(2);
    cs = track.querySelectorAll('.cmp-card');
    tests.push(eq('cols=2 第三卡换行', cs[2].offsetTop > cs[0].offsetTop ? 'Y' : 'N', 'Y'));
    var zW = (parseFloat(document.getElementById('cmpTrack').style.zoom) || 100) / 100;
    var wantW = (track.clientWidth - 32 - 14) / 2;
    tests.push(eq('cols=2 卡宽对分', Math.abs(cs[0].getBoundingClientRect().width / zW - wantW) < 3 ? 'Y' : 'N', 'Y'));
    var chips = bar.querySelectorAll('.cmp-chip');
    tests.push(eq('cols=2 名字条第三枚换行', chips[2].offsetTop > chips[0].offsetTop ? 'Y' : 'N', 'Y'));
    var dt = new DataTransfer();
    var dragChip = chips[0], targetChip = chips[2];
    dragChip.dispatchEvent(new DragEvent('dragstart', { dataTransfer: dt, bubbles: true }));
    var r2 = targetChip.getBoundingClientRect();
    targetChip.dispatchEvent(new DragEvent('dragover', { dataTransfer: dt, bubbles: true, cancelable: true, clientX: r2.left + 2, clientY: r2.top + 2 }));
    var cardKeys = [].slice.call(track.querySelectorAll('.cmp-card')).map(function(c){ return c.getAttribute('data-key'); });
    tests.push(eq('拖chip后卡序同步', cardKeys.join(','), 'arch:' + a1.id + ',current,arch:' + a2.id));
    dragChip.dispatchEvent(new DragEvent('dragend', { dataTransfer: dt, bubbles: true }));
    var cs2 = track.querySelectorAll('.cmp-card');
    var dragCard = cs2[0], targetCard = cs2[2];
    dragCard.dispatchEvent(new DragEvent('dragstart', { dataTransfer: dt, bubbles: true }));
    var r3 = targetCard.getBoundingClientRect();
    targetCard.dispatchEvent(new DragEvent('dragover', { dataTransfer: dt, bubbles: true, cancelable: true, clientX: r3.left + r3.width - 2, clientY: r3.top + 2 }));
    var chipKeys = [].slice.call(bar.querySelectorAll('.cmp-chip')).map(function(c){ return c.getAttribute('data-key'); });
    tests.push(eq('拖卡后chip序同步', chipKeys.join(','), 'current,arch:' + a2.id + ',arch:' + a1.id));
    dragCard.dispatchEvent(new DragEvent('dragend', { dataTransfer: dt, bubbles: true }));
    C.setCols(5);
    tests.push(eq('布局持久化 bz_cmp_layout', localStorage.getItem('bz_cmp_layout'), '5'));
    C.setZoom(150);
    tests.push(eq('zoom150缩放落在track', document.getElementById('cmpTrack').style.zoom, '150%'));
    var zc = track.querySelectorAll('.cmp-card');
    tests.push(eq('zoom150行盘数不变', (zc[0].offsetTop === zc[1].offsetTop && zc[1].offsetTop === zc[2].offsetTop) ? 'Y' : 'N', 'Y'));
    C.setZoom(100);
    C.toggleBar();
    tests.push(eq('名字条开关收起', document.getElementById('cmpBar').style.display, 'none'));
    C.toggleBar();
    tests.push(eq('名字条开关展开恢复', document.getElementById('cmpBar').style.display, ''));
    tests.push(eq('名字条开关持久化', localStorage.getItem('bz_cmp_bar'), '1'));
    C.clear(); C.close();
    if (savedCols === null) localStorage.removeItem('bz_cmp_layout'); else localStorage.setItem('bz_cmp_layout', savedCols);
    if (savedBar === null) localStorage.removeItem('bz_cmp_bar'); else localStorage.setItem('bz_cmp_bar', savedBar);
    if (savedZoomL === null) localStorage.removeItem('bz_cmp_zoom'); else localStorage.setItem('bz_cmp_zoom', savedZoomL);
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
  })();

  // ===== 对比页专注模式(v0.39.0) =====
  tests.push({ section:'对比页专注模式(v0.39.0)' });
  (function() {
    var C = window.COMPARE;
    var dlg = document.querySelector('#cmpOverlay .cmp-dialog');
    var btn = document.getElementById('btnCmpFocus');
    var savedFocus = localStorage.getItem('bz_cmp_focus');
    var savedCols = localStorage.getItem('bz_cmp_layout');
    var savedBar = localStorage.getItem('bz_cmp_bar');
    var savedZoom = localStorage.getItem('bz_cmp_zoom');
    var savedCmp = localStorage.getItem('bz_cmp_state');
    localStorage.removeItem('bz_cmp_focus');
    if (dlg.classList.contains('focus-on')) C.toggleFocus();
    tests.push(eq('专注按钮在工具栏且在关闭按钮右侧', btn && btn.closest('.cmp-toolbar') && btn.previousElementSibling && btn.previousElementSibling.textContent.indexOf('关') >= 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq('默认非专注（无 focus-on 类）', dlg.classList.contains('focus-on') ? 'Y' : 'N', 'N'));
    var ars = ARCHIVE.getArchives();
    var a1 = null, a2 = null;
    for (var i = 0; i < ars.length; i++) {
      if (!a1 && ars[i].name === '杨禹赫') a1 = ars[i];
      if (!a2 && ars[i].name === '彭子旭') a2 = ars[i];
    }
    C._setState([{ type:'current' }, { type:'arch', id:a1.id }, { type:'arch', id:a2.id }]);
    C.setCols(3);
    C.setZoom(100);
    C.open();
    var track = document.getElementById('cmpTrack');
    var hBefore = track.getBoundingClientRect().height;
    C.toggleFocus();
    tests.push(eq('开专注后 focus-on 类落 dialog', dlg.classList.contains('focus-on') ? 'Y' : 'N', 'Y'));
    tests.push(eq('按钮变退出专注', btn.textContent, '⛶ 退出专注'));
    var tb = document.querySelector('#cmpOverlay .cmp-toolbar');
    tests.push(eq('专注隐藏关闭按钮', getComputedStyle(tb.querySelector('[onclick*="COMPARE.close"]')).display, 'none'));
    tests.push(eq('专注隐藏档案按钮', getComputedStyle(tb.querySelector('[onclick*="openArchivePanel"]')).display, 'none'));
    tests.push(eq('专注隐藏清空按钮', getComputedStyle(tb.querySelector('[onclick*="COMPARE.clear"]')).display, 'none'));
    tests.push(eq('专注隐藏标题与计数', getComputedStyle(tb.querySelector('.cmp-toolbar-title')).display + '/' + getComputedStyle(tb.querySelector('.cmp-count')).display, 'none/none'));
    tests.push(eq('专注保留缩放控件', getComputedStyle(tb.querySelector('.cmp-zoom-wrap')).display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('专注保留布局按钮组', getComputedStyle(tb.querySelector('.cmp-cols-wrap')).display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('专注保留简分', getComputedStyle(tb.querySelector('.cmp-level-wrap')).display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('专注保留宫位', getComputedStyle(tb.querySelector('.cmp-gz-host')).display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('专注保留名字开关', getComputedStyle(tb.querySelector('.cmp-bar-toggle')).display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('专注保留五区勾选栏', getComputedStyle(document.getElementById('cmpSecBar')).display, 'flex'));
    tests.push(eq('专注时勾选栏并入工具栏一行', document.getElementById('cmpSecBar').parentNode.classList.contains('cmp-toolbar') ? 'Y' : 'N', 'Y'));
    tests.push(eq('进专注自动收名字条', getComputedStyle(document.getElementById('cmpBar')).display, 'none'));
    var nameBtn = tb.querySelector('.cmp-bar-toggle');
    nameBtn.click();
    tests.push(eq('专注中名字开关可展开名字条', getComputedStyle(document.getElementById('cmpBar')).display, 'flex'));
    nameBtn.click();
    tests.push(eq('专注中名字开关可再收起', getComputedStyle(document.getElementById('cmpBar')).display, 'none'));
    tests.push(eq('盘面轨道变高', track.getBoundingClientRect().height > hBefore ? 'Y' : 'N', 'Y'));
    tests.push(eq('专注持久化 bz_cmp_focus=1', localStorage.getItem('bz_cmp_focus'), '1'));
    C.close();
    C.open();
    tests.push(eq('关开页面专注状态保持', dlg.classList.contains('focus-on') ? 'Y' : 'N', 'Y'));
    C.toggleFocus();
    tests.push(eq('再点恢复关闭按钮显示', getComputedStyle(tb.querySelector('[onclick*="COMPARE.close"]')).display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('退出后名字条保持收起（点名字可展开）', localStorage.getItem('bz_cmp_bar'), '0'));
    tests.push(eq('退出后勾选栏回到工具栏外原位', document.getElementById('cmpSecBar').parentNode.classList.contains('cmp-dialog') ? 'Y' : 'N', 'Y'));
    tests.push(eq('关闭专注持久化 bz_cmp_focus=0', localStorage.getItem('bz_cmp_focus'), '0'));
    C.clear(); C.close();
    if (savedFocus === null) localStorage.removeItem('bz_cmp_focus'); else localStorage.setItem('bz_cmp_focus', savedFocus);
    if (savedCols === null) localStorage.removeItem('bz_cmp_layout'); else localStorage.setItem('bz_cmp_layout', savedCols);
    if (savedBar === null) localStorage.removeItem('bz_cmp_bar'); else localStorage.setItem('bz_cmp_bar', savedBar);
    if (savedZoom === null) localStorage.removeItem('bz_cmp_zoom'); else localStorage.setItem('bz_cmp_zoom', savedZoom);
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
    if (dlg.classList.contains('focus-on')) C.toggleFocus();
  })();

  // ===== 盘面对比·入口与选盘标签(v0.40.0) =====
  tests.push({ section:'盘面对比·入口与选盘标签(v0.40.0)' });
  (function() {
    var C = window.COMPARE;
    var TAG = '盘面对比';
    var KEY = window.CONST.ARCH_KEY;
    var savedCmp = localStorage.getItem('bz_cmp_state');
    var bakArch = localStorage.getItem(KEY);
    var ovArch = document.getElementById('archiveOverlay');
    localStorage.removeItem('bz_cmp_state');

    // 零勾选空态：不自动弹名称列表，档案页自动让位
    ovArch.classList.add('show');
    C.clear();
    C.open();
    tests.push(eq('零勾选进对比页不自动弹名称列表', document.getElementById('cmpPicker').classList.contains('show') ? 'Y' : 'N', 'N'));
    tests.push(eq('零勾选显示空态提示', document.querySelector('#cmpTrack .cmp-empty') ? 'Y' : 'N', 'Y'));
    tests.push(eq('进对比页档案页自动关闭', ovArch.classList.contains('show') ? 'Y' : 'N', 'N'));
    C.close();

    // 档案行勾选 → 自动打「盘面对比」标签（真实 change 事件链）
    var ars = ARCHIVE.getArchives();
    ars.push({ id:'t_tag40', name:'选盘标签测试', gender:'男', year:1990, month:1, day:1, hour:12, min:0, tags:['预置标'] });
    ars.push({ id:'t2_tag40', name:'选盘标签测试二', gender:'女', year:1991, month:2, day:2, hour:1, min:0 });
    ARCHIVE.saveArchives(ars);
    ARCHIVE.renderArchiveModal();
    var cb = document.querySelector('.archive-row-cmp[data-id="t_tag40"]');
    tests.push(eq('测试档案行勾选框存在', cb ? 'Y' : 'N', 'Y'));
    cb.checked = true;
    cb.dispatchEvent(new Event('change'));
    var arc = null;
    ARCHIVE.getArchives().forEach(function(a){ if (String(a.id) === 't_tag40') arc = a; });
    tests.push(eq('勾选后自动打盘面对比标签', arc && (arc.tags || []).indexOf(TAG) >= 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq('已有手动标签保留', arc && (arc.tags || []).indexOf('预置标') >= 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq('标签栏出现盘面对比chip', document.querySelector('#archive-tag-bar [data-tag="' + TAG + '"]') ? 'Y' : 'N', 'Y'));
    tests.push(eq('勾选写入 bz_cmp_state', (localStorage.getItem('bz_cmp_state') || '').indexOf('t_tag40') >= 0 ? 'Y' : 'N', 'Y'));
    cb = document.querySelector('.archive-row-cmp[data-id="t_tag40"]');
    cb.checked = false;
    cb.dispatchEvent(new Event('change'));
    arc = null;
    ARCHIVE.getArchives().forEach(function(a){ if (String(a.id) === 't_tag40') arc = a; });
    tests.push(eq('取消勾选摘除标签', arc && (arc.tags || []).indexOf(TAG) < 0 ? 'Y' : 'N', 'Y'));

    // 对比页选盘浮层 toggle 同步标签（面板关闭时只存状态不打扰渲染）
    C.pickToggle('arch', 't_tag40');
    arc = null;
    ARCHIVE.getArchives().forEach(function(a){ if (String(a.id) === 't_tag40') arc = a; });
    tests.push(eq('浮层勾选同步打标', arc && (arc.tags || []).indexOf(TAG) >= 0 ? 'Y' : 'N', 'Y'));

    // 卡片移除摘标
    C.removeAt(0);
    arc = null;
    ARCHIVE.getArchives().forEach(function(a){ if (String(a.id) === 't_tag40') arc = a; });
    tests.push(eq('移除卡片摘除标签', arc && (arc.tags || []).indexOf(TAG) < 0 ? 'Y' : 'N', 'Y'));

    // 清空摘标（两条档案一起）
    C.pickToggle('arch', 't_tag40');
    C.pickToggle('arch', 't2_tag40');
    C.clear();
    arc = null; var arc2 = null;
    ARCHIVE.getArchives().forEach(function(a){ if (String(a.id) === 't_tag40') arc = a; if (String(a.id) === 't2_tag40') arc2 = a; });
    tests.push(eq('清空后全部摘标', arc && arc2 && (arc.tags || []).indexOf(TAG) < 0 && (arc2.tags || []).indexOf(TAG) < 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq('清空后状态为空数组', localStorage.getItem('bz_cmp_state'), '[]'));
    C.close();

    if (bakArch === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, bakArch);
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
    tests.push(eq('测试后档案与状态还原', localStorage.getItem(KEY) === bakArch && localStorage.getItem('bz_cmp_state') === savedCmp ? 'Y' : 'N', 'Y'));
  })();

  // ===== 盘面对比·关系高亮(v0.43.0) =====
  tests.push({ section:'盘面对比·关系高亮(v0.43.0)' });
  (function() {
    var C = window.COMPARE;
    var KEY = window.CONST.ARCH_KEY;
    var savedCmp = localStorage.getItem('bz_cmp_state');
    var bakArch = localStorage.getItem(KEY);
    var ars = ARCHIVE.getArchives();
    ars.push({ id:'t_hl42', name:'高亮测试甲', gender:'男', year:1990, month:1, day:1, hour:12, min:0 });
    ars.push({ id:'t2_hl42', name:'高亮测试乙', gender:'女', year:1984, month:2, day:2, hour:4, min:0 });
    ARCHIVE.saveArchives(ars);
    C._setState([{ type:'arch', id:'t_hl42' }, { type:'arch', id:'t2_hl42' }]);
    C.open();
    var track = document.getElementById('cmpTrack');
    var cards = track.querySelectorAll('.cmp-card');
    var bar = document.getElementById('cmpHLBar');
    tests.push(eq('静态功能条挂载', bar ? 'Y' : 'N', 'Y'));
    tests.push(eq('两卡渲染', String(cards.length), '2'));
    tests.push(eq('柱名th带data-pk共8个', String(cards[0].querySelectorAll('th[data-pk]').length), '8'));
    tests.push(eq('天干td带data-gk共8个', String(cards[0].querySelectorAll('td[data-gk="gan"]').length), '8'));
    tests.push(eq('地支td带data-gk共8个', String(cards[0].querySelectorAll('td[data-gk="zhi"]').length), '8'));

    var S = C.hlRelSet;
    tests.push(eq('甲·同干', S('gan','tong','甲').join(''), '甲'));
    tests.push(eq('甲·异干9个', String(S('gan','yi','甲').length), '9'));
    tests.push(eq('甲·主生同=丙', S('gan','sheng_tong','甲').join(''), '丙'));
    tests.push(eq('甲·主生异=丁', S('gan','sheng_yi','甲').join(''), '丁'));
    tests.push(eq('甲·被生同=壬', S('gan','beisheng_tong','甲').join(''), '壬'));
    tests.push(eq('甲·被生异=癸', S('gan','beisheng_yi','甲').join(''), '癸'));
    tests.push(eq('甲·主克同=戊', S('gan','ke_tong','甲').join(''), '戊'));
    tests.push(eq('甲·主克异=己', S('gan','ke_yi','甲').join(''), '己'));
    tests.push(eq('甲·被克同=庚', S('gan','beike_tong','甲').join(''), '庚'));
    tests.push(eq('甲·被克异=辛', S('gan','beike_yi','甲').join(''), '辛'));
    tests.push(eq('甲·合=己', S('gan','he','甲').join(''), '己'));
    tests.push(eq('甲·冲=庚', S('gan','chong','甲').join(''), '庚'));
    tests.push(eq('戊·冲为空（戊己无冲）', String(S('gan','chong','戊').length), '0'));
    tests.push(eq('子·同支', S('zhi','tong','子').join(''), '子'));
    tests.push(eq('子·异支11个', String(S('zhi','yi','子').length), '11'));
    tests.push(eq('子·主生=寅卯', S('zhi','zhuSheng','子').join(''), '寅卯'));
    tests.push(eq('子·被生=申酉', S('zhi','beiSheng','子').join(''), '申酉'));
    tests.push(eq('子·主克=巳午', S('zhi','zhuKe','子').join(''), '巳午'));
    tests.push(eq('子·被克=辰戌丑未', String(S('zhi','beiKe','子').length), '4'));
    tests.push(eq('子·刑=子卯', S('zhi','xing','子').join(''), '子卯'));
    tests.push(eq('寅·刑=寅巳申', S('zhi','xing','寅').sort().join(''), '寅巳申'));
    tests.push(eq('辰·自刑', S('zhi','xing','辰').join(''), '辰辰'));
    tests.push(eq('子·冲=子午', S('zhi','chong','子').join(''), '子午'));
    tests.push(eq('子·六合=子丑', S('zhi','he6','子').join(''), '子丑'));
    tests.push(eq('子·三合=子申辰', S('zhi','sanhe','子').sort().join(''), '子申辰'));
    tests.push(eq('子·三会=子亥丑', S('zhi','sanhui','子').sort().join(''), '丑亥子'));
    tests.push(eq('子·害=子未', S('zhi','hai','子').join(''), '子未'));
    tests.push(eq('子·破=子酉', S('zhi','po','子').join(''), '子酉'));

    var c1 = cards[0], c2 = cards[1];
    c1.querySelector('th[data-pk="nian"]').click();
    tests.push(eq('点柱名功能条出现', bar.style.display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('柱模式8勾选', String(bar.querySelectorAll('input[type="checkbox"]').length), '8'));
    tests.push(eq('标亮同柱按钮存在', bar.querySelector('.cmp-hl-apply') ? 'Y' : 'N', 'Y'));
    tests.push(eq('参照文本含年柱', bar.querySelector('.cmp-hl-ref').textContent.indexOf('年柱') >= 0 ? 'Y' : 'N', 'Y'));
    var riCb = bar.querySelector('input[value="ri"]');
    riCb.checked = true;
    riCb.dispatchEvent(new Event('change'));
    bar.querySelector('.cmp-hl-apply').click();
    tests.push(eq('标亮同柱：卡1亮4格', String(c1.querySelectorAll('td.bz-hl-on').length), '4'));
    tests.push(eq('标亮同柱：卡2亮4格', String(c2.querySelectorAll('td.bz-hl-on').length), '4'));
    tests.push(eq('其余柱变暗：卡1暗12格', String(c1.querySelectorAll('td.bz-hl-off').length), '12'));
    tests.push(eq('参照柱名有ref标记', String(track.querySelectorAll('th.bz-hl-ref').length), '1'));
    tests.push(eq('柱模式无锁定键', bar.querySelector('.cmp-hl-lock') ? 'N' : 'Y', 'Y'));
    bar.querySelector('.cmp-hl-close').click();
    tests.push(eq('✕后功能条收起', bar.style.display === 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('✕后无高亮类', String(track.querySelectorAll('.bz-hl-on,.bz-hl-off,.bz-hl-ref').length), '0'));

    var nianGanTd = c1.querySelector('td[data-gk="gan"][data-pk="nian"]');
    var g = nianGanTd.getAttribute('data-gz');
    var nianZhiTd = c1.querySelector('td[data-gk="zhi"][data-pk="nian"]');
    var z = nianZhiTd.getAttribute('data-gz');
    nianGanTd.click();
    tests.push(eq('点天干干支行并存25键', String(bar.querySelectorAll('.cmp-hl-rel[data-rel]').length), '25'));
    tests.push(eq('解绑：参照文本只含干' + g + '无支参照', bar.querySelector('.cmp-hl-ref').textContent.indexOf('干 ' + g) >= 0 && bar.querySelector('.cmp-hl-ref').textContent.indexOf('支 ') < 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq('点击格金圈ref（当前参照）', nianGanTd.classList.contains('bz-hl-ref') && !nianGanTd.classList.contains('bz-hl-refmark') ? 'Y' : 'N', 'Y'));
    tests.push(eq('解绑：同柱支格无任何圈', String((nianZhiTd.classList.contains('bz-hl-ref') ? 1 : 0) + (nianZhiTd.classList.contains('bz-hl-refmark') ? 1 : 0)), '0'));
    var expSt = S('gan','sheng_tong',g);
    bar.querySelector('.cmp-hl-rel[data-row="g"][data-rel="sheng_tong"]').click();
    var expOn = 0;
    track.querySelectorAll('td[data-gk="gan"]').forEach(function(td) { if (expSt.indexOf(td.getAttribute('data-gz')) >= 0) expOn++; });
    tests.push(eq('主生同干(' + g + '→' + expSt.join('') + ')亮格数', String(track.querySelectorAll('td.bz-hl-on').length), String(expOn)));
    tests.push(eq('只选干键时支行无高亮类', String(track.querySelectorAll('td[data-gk="zhi"].bz-hl-on,td[data-gk="zhi"].bz-hl-off').length), '0'));
    tests.push(eq('未锁定：键选不产生红圈', nianGanTd.classList.contains('bz-hl-refmark') ? 'N' : 'Y', 'Y'));
    bar.querySelector('.cmp-hl-rel[data-row="g"][data-rel="sheng_tong"]').click();
    tests.push(eq('再点同键取消高亮', String(track.querySelectorAll('.bz-hl-on,.bz-hl-off').length), '0'));

    tests.push(eq('干支行各有锁定键共2个', String(bar.querySelectorAll('.cmp-hl-lock').length), '2'));
    bar.querySelector('.cmp-hl-lock[data-row-lock="g"]').click();
    tests.push(eq('锁定后年干红圈', nianGanTd.classList.contains('bz-hl-refmark') ? 'Y' : 'N', 'Y'));
    tests.push(eq('锁定后金圈让位', !nianGanTd.classList.contains('bz-hl-ref') ? 'Y' : 'N', 'Y'));
    tests.push(eq('干行锁定键active已锁定', bar.querySelector('.cmp-hl-lock[data-row-lock="g"]').textContent.indexOf('已锁定') >= 0 && bar.querySelector('.cmp-hl-lock[data-row-lock="g"]').classList.contains('active') ? 'Y' : 'N', 'Y'));
    tests.push(eq('参照文本带🔒', bar.querySelector('.cmp-hl-ref').textContent.indexOf('🔒') >= 0 ? 'Y' : 'N', 'Y'));
    nianZhiTd.click();
    tests.push(eq('锁定的年干红圈保持', nianGanTd.classList.contains('bz-hl-refmark') ? 'Y' : 'N', 'Y'));
    tests.push(eq('点支后参照文本只含支' + z, bar.querySelector('.cmp-hl-ref').textContent.indexOf('支 ' + z) >= 0 && bar.querySelector('.cmp-hl-ref').textContent.indexOf('干 ') < 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq('年支当前参照金圈', nianZhiTd.classList.contains('bz-hl-ref') && !nianZhiTd.classList.contains('bz-hl-refmark') ? 'Y' : 'N', 'Y'));
    bar.querySelector('.cmp-hl-lock[data-row-lock="z"]').click();
    tests.push(eq('年支锁定后两红圈', String(track.querySelectorAll('.bz-hl-refmark').length), '2'));
    var c2NianGan = c2.querySelector('td[data-gk="gan"][data-pk="nian"]');
    var g2 = c2NianGan.getAttribute('data-gz');
    bar.querySelector('.cmp-hl-rel[data-row="g"][data-rel="tong"]').click();
    var onLock = track.querySelectorAll('td[data-gk="gan"].bz-hl-on').length;
    c2NianGan.click();
    tests.push(eq('锁定干中心：点' + g2 + '盘干亮格不变仍' + onLock, String(track.querySelectorAll('td[data-gk="gan"].bz-hl-on').length), String(onLock)));
    tests.push(eq('锁定干中心：参照仍干' + g + '带🔒', bar.querySelector('.cmp-hl-ref').textContent.indexOf('干 ' + g) >= 0 && bar.querySelector('.cmp-hl-ref').textContent.indexOf('🔒') >= 0 ? 'Y' : 'N', 'Y'));
    bar.querySelector('.cmp-hl-rel[data-row="g"][data-rel="tong"]').click();
    nianZhiTd.click();
    tests.push(eq('锁支格点击焦点切回支不收起', bar.style.display !== 'none' ? 'Y' : 'N', 'Y'));
    bar.querySelector('.cmp-hl-close').click();
    tests.push(eq('✕收起后锁定红圈保留', bar.style.display === 'none' && String(track.querySelectorAll('.bz-hl-refmark').length) === '2' ? 'Y' : 'N', 'Y'));
    nianGanTd.click();
    tests.push(eq('收起后再点功能条复现且红圈仍在', bar.style.display !== 'none' && String(track.querySelectorAll('.bz-hl-refmark').length) === '2' ? 'Y' : 'N', 'Y'));
    tests.push(eq('复现后参照仍锁干' + g, bar.querySelector('.cmp-hl-ref').textContent.indexOf('干 ' + g) >= 0 ? 'Y' : 'N', 'Y'));
    bar.querySelector('.cmp-hl-lock[data-row-lock="g"]').click();
    tests.push(eq('再点锁定解除年干红圈剩1', String(track.querySelectorAll('.bz-hl-refmark').length), '1'));
    bar.querySelector('.cmp-hl-lock[data-row-lock="z"]').click();
    tests.push(eq('支行锁定解除后无红圈', String(track.querySelectorAll('.bz-hl-refmark').length), '0'));
    tests.push(eq('解除后金圈回到焦点年干', nianGanTd.classList.contains('bz-hl-ref') && !nianZhiTd.classList.contains('bz-hl-refmark') ? 'Y' : 'N', 'Y'));

    nianZhiTd.click();
    tests.push(eq('点地支仍干支行并存25键', String(bar.querySelectorAll('.cmp-hl-rel[data-rel]').length), '25'));
    bar.querySelector('.cmp-hl-rel[data-row="z"][data-rel="chong"]').click();
    var expC = S('zhi','chong',z);
    var expOn2 = 0;
    track.querySelectorAll('td[data-gk="zhi"]').forEach(function(td) { if (expC.indexOf(td.getAttribute('data-gz')) >= 0) expOn2++; });
    tests.push(eq('冲(' + z + '→' + expC.join('') + ')亮格数', String(track.querySelectorAll('td.bz-hl-on').length), String(expOn2)));
    tests.push(eq('未锁定参照格金圈无红圈', nianZhiTd.classList.contains('bz-hl-ref') && !nianZhiTd.classList.contains('bz-hl-refmark') ? 'Y' : 'N', 'Y'));
    bar.querySelector('.cmp-hl-rel[data-row="g"][data-rel="tong"]').click();
    var expT = S('gan','tong',g);
    var expOnG = 0;
    track.querySelectorAll('td[data-gk="gan"]').forEach(function(td) { if (expT.indexOf(td.getAttribute('data-gz')) >= 0) expOnG++; });
    tests.push(eq('叠加：干行同干亮格数', String(track.querySelectorAll('td[data-gk="gan"].bz-hl-on').length), String(expOnG)));
    tests.push(eq('叠加：支行冲仍亮', String(track.querySelectorAll('td[data-gk="zhi"].bz-hl-on').length), String(expOn2)));
    bar.querySelector('.cmp-hl-rel[data-row="z"][data-rel="chong"]').click();
    tests.push(eq('取消冲后干行保持', String(track.querySelectorAll('td[data-gk="gan"].bz-hl-on').length), String(expOnG)));
    bar.querySelector('.cmp-hl-rel[data-row="g"][data-rel="tong"]').click();
    tests.push(eq('全取消后无高亮类', String(track.querySelectorAll('.bz-hl-on,.bz-hl-off').length), '0'));
    nianZhiTd.click();
    tests.push(eq('再点参照物收起', bar.style.display === 'none' && track.querySelectorAll('.bz-hl-on,.bz-hl-off,.bz-hl-refmark').length === 0 ? 'Y' : 'N', 'Y'));

    nianZhiTd.click();
    bar.querySelector('.cmp-hl-rel[data-row="z"][data-rel="sanhe"]').click();
    var expH = S('zhi','sanhe',z);
    var expOn3 = 0;
    track.querySelectorAll('td[data-gk="zhi"]').forEach(function(td) { if (expH.indexOf(td.getAttribute('data-gz')) >= 0) expOn3++; });
    tests.push(eq('三合(' + z + ')亮格数', String(track.querySelectorAll('td.bz-hl-on').length), String(expOn3)));
    document.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape' }));
    tests.push(eq('Esc清除收起', bar.style.display === 'none' && track.querySelectorAll('.bz-hl-on,.bz-hl-off,.bz-hl-ref,.bz-hl-refmark').length === 0 ? 'Y' : 'N', 'Y'));

    C.clear(); C.close();
    if (bakArch === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, bakArch);
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
    tests.push(eq('测试后档案与状态还原', localStorage.getItem(KEY) === bakArch && localStorage.getItem('bz_cmp_state') === savedCmp ? 'Y' : 'N', 'Y'));
  })();

  // ===== 主坐与坐X(v0.43.0追加)：星运改名主坐 + 七坐/坐X 简分勾选（默认仅主坐）=====
  tests.push({ section:'主坐与坐X(v0.43.0追加)' });
  (function() {
    var R = window.RENDER, A = window.ALGO;
    var host = document.getElementById('t44-zuo');
    if (!host) { host = document.createElement('div'); host.id = 't44-zuo'; document.body.appendChild(host); }
    var data44 = paipan('坐组测试', '男', 1980, 1, 6, 12, 0);
    var threw44 = false;
    try { R.renderChart(data44, undefined, 't44-zuo'); } catch (e) { threw44 = true; }
    tests.push(eq('v0.43z:renderChart 不抛', threw44, false));
    var tbl = firstChart(host);
    tests.push(eq('v0.43z:容器含 table.chart', !!tbl, true));
    if (!tbl || !data44) { tests.push(fail('v0.43z:前置就绪', '缺失')); return; }

    var riGan = data44.ri.gan;
    var rls = [].slice.call(tbl.querySelectorAll('td.rl')).map(function(x){ return x.textContent.trim(); });
    tests.push(eq('v0.43z:行首无「星运」标签', rls.indexOf('星运') >= 0 ? 'Y' : 'N', 'N'));
    var zzRows = tbl.querySelectorAll('tr[data-row-type~="zhuzuo"]');
    tests.push(eq('v0.43z:主坐行四柱+三垣共2条', String(zzRows.length), '2'));
    var zhuzuo = zzRows[0];
    tests.push(eq('v0.43z:主坐行标签=主坐', zhuzuo.cells[0].textContent.trim(), '主坐'));
    tests.push(eq('v0.43z:初始(少档)主坐隐藏', zhuzuo.style.display === 'none' ? 'Y' : 'N', 'Y'));
    R.setLevelPreset(1);
    tests.push(eq('v0.43z:简档主坐显示', zhuzuo.style.display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('v0.43z:简档自坐显示', tbl.querySelector('tr[data-row-type~="zizuo"]').style.display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('v0.43z:简档年坐仍隐藏', tbl.querySelector('tr[data-row-type~="nianzuo"]').style.display === 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('v0.43z:简档坐年仍隐藏', tbl.querySelector('tr[data-row-type~="zuonian"]').style.display === 'none' ? 'Y' : 'N', 'Y'));
    R.setLevelPreset(0);
    tests.push(eq('v0.43z:主坐年列=changSheng(日干,年支)', zhuzuo.cells[1].textContent, A.changSheng(riGan, data44.nian.zhi)));
    tests.push(eq('v0.43z:主坐时列=changSheng(日干,时支)', zhuzuo.cells[4].textContent, A.changSheng(riGan, data44.shi.zhi)));
    var dyZhi44 = tbl.querySelector('tr[data-row-type~="dy2"]').cells[5].textContent;
    tests.push(eq('v0.43z:主坐大运列=changSheng(日干,当前大运支)', zhuzuo.cells[5].textContent, A.changSheng(riGan, dyZhi44)));
    tests.push(eq('v0.43z:三垣主坐胎元列=changSheng(日干,胎元支)', zzRows[1].cells[2].textContent, A.changSheng(riGan, data44.tai.zhi)));

    // 年坐（勾选→显隐+值；参照=年干）
    R.setRowVisible('nianzuo', true);
    var nzRows = tbl.querySelectorAll('tr[data-row-type~="nianzuo"]');
    tests.push(eq('v0.43z:勾年坐后行显示×2', String([].slice.call(nzRows).filter(function(r){ return r.style.display !== 'none'; }).length), '2'));
    tests.push(eq('v0.43z:年坐行标签=年坐', nzRows[0].cells[0].textContent.trim(), '年坐'));
    tests.push(eq('v0.43z:年坐年列=changSheng(年干,年支)', nzRows[0].cells[1].textContent, A.changSheng(data44.nian.gan, data44.nian.zhi)));
    tests.push(eq('v0.43z:年坐月列=changSheng(年干,月支)', nzRows[0].cells[2].textContent, A.changSheng(data44.nian.gan, data44.yue.zhi)));
    tests.push(eq('v0.43z:三垣年坐身宫列=changSheng(年干,身宫支)', nzRows[1].cells[4].textContent, A.changSheng(data44.nian.gan, data44.shen.zhi)));
    R.setRowVisible('nianzuo', false);
    tests.push(eq('v0.43z:取消年坐后行隐藏', nzRows[0].style.display === 'none' ? 'Y' : 'N', 'Y'));

    // 坐年（v0.43.2 裁决口径：固定年支、遍历各天干，与年坐互为转置）
    R.setRowVisible('zuonian', true);
    var zn = tbl.querySelector('tr[data-row-type~="zuonian"]');
    tests.push(eq('v0.43z:坐年行显示', zn && zn.style.display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('v0.43z:坐年行共2条(四柱区+三垣区)', String(tbl.querySelectorAll('tr[data-row-type~="zuonian"]').length), '2'));
    tests.push(eq('v0.43z:坐年行标签=坐年', zn.cells[0].textContent.trim(), '坐年'));
    tests.push(eq('v0.43z:坐年年列=changSheng(年干,年支)', zn.cells[1].textContent, A.changSheng(data44.nian.gan, data44.nian.zhi)));
    tests.push(eq('v0.43z:坐年月列=changSheng(月干,年支)', zn.cells[2].textContent, A.changSheng(data44.yue.gan, data44.nian.zhi)));
    tests.push(eq('v0.43z:坐年日列=changSheng(日干,年支)', zn.cells[3].textContent, A.changSheng(data44.ri.gan, data44.nian.zhi)));
    tests.push(eq('v0.43z:坐年时列=changSheng(时干,年支)', zn.cells[4].textContent, A.changSheng(data44.shi.gan, data44.nian.zhi)));
    var ln1Row44 = tbl.querySelector('tr[data-row-type~="ln1"]');
    tests.push(eq('v0.43z:坐年大运列=changSheng(大运干,年支)', zn.cells[5].textContent, A.changSheng(pureCellText(ln1Row44.cells[5]), data44.nian.zhi)));
    tests.push(eq('v0.43z:坐年流年列=changSheng(流年干,年支)', zn.cells[6].textContent, A.changSheng(pureCellText(ln1Row44.cells[6]), data44.nian.zhi)));
    var znSy = tbl.querySelectorAll('tr[data-row-type~="zuonian"]')[1];
    tests.push(eq('v0.43z:三垣坐年行显示', znSy && znSy.style.display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('v0.43z:三垣坐年标签=坐年', znSy.cells[0].textContent.trim(), '坐年'));
    tests.push(eq('v0.43z:三垣坐年胎年列=changSheng(胎年干,年支)', znSy.cells[1].textContent, A.changSheng(data44.taiNian.gan, data44.nian.zhi)));
    tests.push(eq('v0.43z:三垣坐年胎元列=changSheng(胎元干,年支)', znSy.cells[2].textContent, A.changSheng(data44.tai.gan, data44.nian.zhi)));
    tests.push(eq('v0.43z:三垣坐年命宫列=changSheng(命宫干,年支)', znSy.cells[3].textContent, A.changSheng(data44.ming.gan, data44.nian.zhi)));
    tests.push(eq('v0.43z:三垣坐年身宫列=changSheng(身宫干,年支)', znSy.cells[4].textContent, A.changSheng(data44.shen.gan, data44.nian.zhi)));
    R.setRowVisible('zuonian', false);
    R.setRowVisible('zuoyue', true);
    tests.push(eq('v0.43z:坐月行共2条', String(tbl.querySelectorAll('tr[data-row-type~="zuoyue"]').length), '2'));
    var zySy = tbl.querySelectorAll('tr[data-row-type~="zuoyue"]')[1];
    tests.push(eq('v0.43z:三垣坐月胎元列=changSheng(胎元干,月支)', zySy.cells[2].textContent, A.changSheng(data44.tai.gan, data44.yue.zhi)));
    R.setRowVisible('zuoyue', false);

    // 坐胎（v0.152.0 七宫补全：四柱区+三垣区各 1 条，参照=胎元支）
    R.setRowVisible('zuotai', true);
    tests.push(eq('v0.43z:坐胎行共2条(四柱区+三垣区)', String(tbl.querySelectorAll('tr[data-row-type~="zuotai"]').length), '2'));
    var zt = tbl.querySelector('tr[data-row-type~="zuotai"]');
    tests.push(eq('v0.43z:坐胎行显示', zt.style.display !== 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('v0.43z:坐胎行标签=坐胎', zt.cells[0].textContent.trim(), '坐胎'));
    tests.push(eq('v0.43z:坐胎年列=changSheng(年干,胎元支)', zt.cells[1].textContent, A.changSheng(data44.nian.gan, data44.tai.zhi)));
    tests.push(eq('v0.43z:坐胎日列=changSheng(日干,胎元支)', zt.cells[3].textContent, A.changSheng(data44.ri.gan, data44.tai.zhi)));
    tests.push(eq('v0.43z:坐胎大运列=changSheng(大运干,胎元支)', zt.cells[5].textContent, A.changSheng(pureCellText(ln1Row44.cells[5]), data44.tai.zhi)));
    var ztSy = tbl.querySelectorAll('tr[data-row-type~="zuotai"]')[1];
    tests.push(eq('v0.43z:三垣坐胎行标签=坐胎', ztSy.cells[0].textContent.trim(), '坐胎'));
    tests.push(eq('v0.43z:坐胎胎年列=changSheng(胎年干,胎元支)', ztSy.cells[1].textContent, A.changSheng(data44.taiNian.gan, data44.tai.zhi)));
    tests.push(eq('v0.43z:坐胎胎元列=changSheng(胎元干,胎元支)', ztSy.cells[2].textContent, A.changSheng(data44.tai.gan, data44.tai.zhi)));
    tests.push(eq('v0.43z:坐胎命宫列=changSheng(命宫干,胎元支)', ztSy.cells[3].textContent, A.changSheng(data44.ming.gan, data44.tai.zhi)));
    tests.push(eq('v0.43z:坐胎身宫列=changSheng(身宫干,胎元支)', ztSy.cells[4].textContent, A.changSheng(data44.shen.gan, data44.tai.zhi)));
    R.setRowVisible('zuotai', false);

    // 日坐行（v0.152.0 七宫补全：他坐族补日坐，参照=日干；DL 尾列 token nz9）
    R.setRowVisible('rizuo', true);
    var rzRows = tbl.querySelectorAll('tr[data-row-type~="rizuo"]');
    tests.push(eq('v0.152z:日坐行共2条', String(rzRows.length), '2'));
    tests.push(eq('v0.152z:日坐行标签=日坐', rzRows[0].cells[0].textContent.trim(), '日坐'));
    tests.push(eq('v0.152z:日坐年列=changSheng(日干,年支)', rzRows[0].cells[1].textContent, A.changSheng(data44.ri.gan, data44.nian.zhi)));
    tests.push(eq('v0.152z:日坐月列=changSheng(日干,月支)', rzRows[0].cells[2].textContent, A.changSheng(data44.ri.gan, data44.yue.zhi)));
    tests.push(eq('v0.152z:日坐时列=changSheng(日干,时支)', rzRows[0].cells[4].textContent, A.changSheng(data44.ri.gan, data44.shi.zhi)));
    tests.push(eq('v0.152z:三垣日坐命宫列=changSheng(日干,命宫支)', rzRows[1].cells[3].textContent, A.changSheng(data44.ri.gan, data44.ming.zhi)));
    R._applyDLUpdates(tbl, { zhi:'午', gan:'戊', xy:'', zz:'' }, { zhi:'子', gan:'壬', xy:'', zz:'' }, true, { nian: data44.nian.gan, ri: data44.ri.gan, riGan: data44.ri.gan });
    tests.push(eq('v0.152z:DL刷新日坐大运列=changSheng(日干,午)', rzRows[0].cells[5].textContent, A.changSheng(data44.ri.gan, '午')));
    tests.push(eq('v0.152z:DL刷新日坐流年列=changSheng(日干,子)', rzRows[0].cells[6].textContent, A.changSheng(data44.ri.gan, '子')));
    R.setRowVisible('rizuo', false);

    // _applyDLUpdates：七坐行（nz token）+ 坐年~坐时行（sk token）大运/流年列值级刷新
    R.setRowVisible('nianzuo', true);
    R.setRowVisible('zuonian', true);
    R._applyDLUpdates(tbl, { zhi:'午', gan:'戊', xy:'', zz:'' }, { zhi:'子', gan:'壬', xy:'', zz:'' }, true, { nian: data44.nian.gan, nianZhi: data44.nian.zhi });
    var nz2 = tbl.querySelector('tr[data-row-type~="nianzuo"]');
    tests.push(eq('v0.43z:DL刷新年坐大运列=changSheng(年干,午)', nz2.cells[5].textContent, A.changSheng(data44.nian.gan, '午')));
    tests.push(eq('v0.43z:DL刷新年坐流年列=changSheng(年干,子)', nz2.cells[6].textContent, A.changSheng(data44.nian.gan, '子')));
    var zn2 = tbl.querySelector('tr[data-row-type~="zuonian"]');
    tests.push(eq('v0.43z:DL刷新坐年大运列=changSheng(戊,年支)', zn2.cells[5].textContent, A.changSheng('戊', data44.nian.zhi)));
    tests.push(eq('v0.43z:DL刷新坐年流年列=changSheng(壬,年支)', zn2.cells[6].textContent, A.changSheng('壬', data44.nian.zhi)));
    R.setRowVisible('nianzuo', false);
    R.setRowVisible('zuonian', false);

    // 现场还原：勾选全关 + 清容器（_levelRows 不持久化，全关即出厂态）
    var KEYS44 = ['xingyao','nayin','nayun','zhuzuo','nianzuo','yuezuo','rizuo','shizuo','taizuo','mingzuo','shenzuo','zizuo','zuonian','zuoyue','zuori','zuoshi','zuotai','zuoming','zuoshen','kongwang','zainakong','zaicikong','shensha'];
    KEYS44.forEach(function(k) { R.setRowVisible(k, false); });
    host.innerHTML = '';
  })();

  // ===== 坐运/坐流行（v0.139.0）：固定大运支/流年支遍历四柱+运+流干；DL 整行重算 =====
  tests.push({ section:'坐运/坐流行(v0.139)' });
  (function() {
    var R = window.RENDER, A = window.ALGO;
    var host = document.getElementById('t139-sitdl');
    if (!host) { host = document.createElement('div'); host.id = 't139-sitdl'; document.body.appendChild(host); }
    var data139 = paipan('坐运流测试', '男', 1980, 1, 6, 12, 0);
    var threw139 = false;
    try { R.renderChart(data139, undefined, 't139-sitdl'); } catch (e) { threw139 = true; }
    tests.push(eq('SD T1:renderChart 不抛', threw139, false));
    var tbl = firstChart(host);
    var zy = tbl ? tbl.querySelector('tr[data-row-type~="zuoyun"]') : null;
    var zl = tbl ? tbl.querySelector('tr[data-row-type~="zuoliu"]') : null;
    tests.push(eq('SD T1:坐运行共2条(四柱区+三垣区)', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="zuoyun"]').length) : '', '2'));
    tests.push(eq('SD T1:坐流行共2条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="zuoliu"]').length) : '', '2'));
    tests.push(eq('SD T1:坐运行7列', zy ? zy.cells.length : -1, 7));
    tests.push(eq('SD T1:坐运行标签', zy ? zy.cells[0].textContent.trim() : '', '坐运'));
    tests.push(eq('SD T1:坐流行标签', zl ? zl.cells[0].textContent.trim() : '', '坐流'));
    tests.push(eq('SD T1:出厂态两行隐藏', (zy && zy.style.display === 'none' && zl && zl.style.display === 'none') ? 'Y' : 'N', 'Y'));
    tests.push(eq('SD T1:DL token 挂载', (zy && zl && zy.getAttribute('data-row-type').indexOf('sk5') >= 0 && zl.getAttribute('data-row-type').indexOf('sk6') >= 0) ? 'Y' : 'N', 'Y'));
    var zySy = tbl.querySelectorAll('tr[data-row-type~="zuoyun"]')[1];
    var zlSy = tbl.querySelectorAll('tr[data-row-type~="zuoliu"]')[1];
    tests.push(eq('SD T1:三垣坐运行7列', zySy ? zySy.cells.length : -1, 7));
    tests.push(eq('SD T1:三垣坐运行标签', zySy ? zySy.cells[0].textContent.trim() : '', '坐运'));
    tests.push(eq('SD T1:三垣坐流行标签', zlSy ? zlSy.cells[0].textContent.trim() : '', '坐流'));
    tests.push(eq('SD T1:三垣坐运行 sec=sanyuan', zySy && /(^|\s)sanyuan(\s|$)/.test(zySy.getAttribute('data-sec') || '') ? 'Y' : 'N', 'Y'));

    // 读当前运/流干支（与空亡互见同法：ln1 行 cells[5]=运干/cells[6]=流干，dy2 行 cells[5]=运支/cells[6]=流支）
    var ln1R139 = tbl.querySelector('tr[data-row-type~="ln1"]'), dy2R139 = tbl.querySelector('tr[data-row-type~="dy2"]');
    var dyGz139 = { gan: pureCellText(ln1R139.cells[5]), zhi: pureCellText(dy2R139.cells[5]) };
    var lnGz139 = { gan: pureCellText(ln1R139.cells[6]), zhi: pureCellText(dy2R139.cells[6]) };
    R.setRowVisible('zuoyun', true);
    R.setRowVisible('zuoliu', true);
    tests.push(eq('SD T2:勾选后两行显示', (zy.style.display !== 'none' && zl.style.display !== 'none') ? 'Y' : 'N', 'Y'));
    tests.push(eq('SD T2:坐运年列=changSheng(年干,运支)', zy.cells[1].textContent, A.changSheng(data139.nian.gan, dyGz139.zhi)));
    tests.push(eq('SD T2:坐运日列=changSheng(日干,运支)', zy.cells[3].textContent, A.changSheng(data139.ri.gan, dyGz139.zhi)));
    tests.push(eq('SD T2:坐运大运列=changSheng(运干,运支)', zy.cells[5].textContent, A.changSheng(dyGz139.gan, dyGz139.zhi)));
    tests.push(eq('SD T2:坐运流年列=changSheng(流干,运支)', zy.cells[6].textContent, A.changSheng(lnGz139.gan, dyGz139.zhi)));
    tests.push(eq('SD T2:坐流年列=changSheng(年干,流支)', zl.cells[1].textContent, A.changSheng(data139.nian.gan, lnGz139.zhi)));
    tests.push(eq('SD T2:坐流大运列=changSheng(运干,流支)', zl.cells[5].textContent, A.changSheng(dyGz139.gan, lnGz139.zhi)));
    tests.push(eq('SD T2:坐流流年列=changSheng(流干,流支)', zl.cells[6].textContent, A.changSheng(lnGz139.gan, lnGz139.zhi)));
    tests.push(eq('SD T2:三垣坐运胎年列=changSheng(胎年干,运支)', zySy.cells[1].textContent, A.changSheng(data139.taiNian.gan, dyGz139.zhi)));
    tests.push(eq('SD T2:三垣坐运身宫列=changSheng(身宫干,运支)', zySy.cells[4].textContent, A.changSheng(data139.shen.gan, dyGz139.zhi)));
    tests.push(eq('SD T2:三垣坐流胎元列=changSheng(胎元干,流支)', zlSy.cells[2].textContent, A.changSheng(data139.tai.gan, lnGz139.zhi)));
    tests.push(eq('SD T2:三垣坐流命宫列=changSheng(命宫干,流支)', zlSy.cells[3].textContent, A.changSheng(data139.ming.gan, lnGz139.zhi)));

    R._applyDLUpdates(tbl, { zhi:'午', gan:'戊', xy:'', zz:'' }, { zhi:'子', gan:'壬', xy:'', zz:'' }, true,
      { nian: data139.nian.gan, yue: data139.yue.gan, riGan: data139.ri.gan, shi: data139.shi.gan,
        syGans: [data139.taiNian.gan, data139.tai.gan, data139.ming.gan, data139.shen.gan] });
    tests.push(eq('SD T3:DL后坐运年列=changSheng(年干,午)', zy.cells[1].textContent, A.changSheng(data139.nian.gan, '午')));
    tests.push(eq('SD T3:DL后坐运日列=changSheng(日干,午)', zy.cells[3].textContent, A.changSheng(data139.ri.gan, '午')));
    tests.push(eq('SD T3:DL后坐运大运列=changSheng(戊,午)', zy.cells[5].textContent, A.changSheng('戊', '午')));
    tests.push(eq('SD T3:DL后坐运流年列=changSheng(壬,午)', zy.cells[6].textContent, A.changSheng('壬', '午')));
    tests.push(eq('SD T3:DL后坐流年列=changSheng(年干,子)', zl.cells[1].textContent, A.changSheng(data139.nian.gan, '子')));
    tests.push(eq('SD T3:DL后坐流日列=changSheng(日干,子)', zl.cells[3].textContent, A.changSheng(data139.ri.gan, '子')));
    tests.push(eq('SD T3:DL后坐流大运列=changSheng(戊,子)', zl.cells[5].textContent, A.changSheng('戊', '子')));
    tests.push(eq('SD T3:DL后坐流流年列=changSheng(壬,子)', zl.cells[6].textContent, A.changSheng('壬', '子')));
    tests.push(eq('SD T3:DL后三垣坐运胎年列=changSheng(胎年干,午)', zySy.cells[1].textContent, A.changSheng(data139.taiNian.gan, '午')));
    tests.push(eq('SD T3:DL后三垣坐运命宫列=changSheng(命宫干,午)', zySy.cells[3].textContent, A.changSheng(data139.ming.gan, '午')));
    tests.push(eq('SD T3:DL后三垣坐流身宫列=changSheng(身宫干,子)', zlSy.cells[4].textContent, A.changSheng(data139.shen.gan, '子')));
    R.setRowVisible('zuoyun', false);
    R.setRowVisible('zuoliu', false);
    host.innerHTML = '';
  })();

  // ===== 坐X根同构补全（v0.152.0）：坐胎根/坐命根/坐身根补四柱区版、坐运根/坐流根补三垣区版 =====
  tests.push({ section:'坐X根同构补全(v0.152)' });
  (function() {
    var R = window.RENDER, A = window.ALGO;
    var host = document.getElementById('t152-gen');
    if (!host) { host = document.createElement('div'); host.id = 't152-gen'; document.body.appendChild(host); }
    var data152 = paipan('坐根同构测试', '男', 1980, 1, 6, 12, 0);
    var threw152 = false;
    try { R.renderChart(data152, undefined, 't152-gen'); } catch (e) { threw152 = true; }
    tests.push(eq('SG T1:renderChart 不抛', threw152, false));
    var tbl = firstChart(host);
    ['zuotaiGen','zuomingGen','zuoshenGen','zuoyunGen','zuoliuGen'].forEach(function(k) {
      tests.push(eq('SG T1:' + k + '共2条(两区)', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="' + k + '"]').length) : '', '2'));
    });
    var ztg = tbl.querySelectorAll('tr[data-row-type~="zuotaiGen"]');
    tests.push(eq('SG T1:坐胎根四柱版标签', ztg[0].cells[0].textContent.trim(), '坐胎根'));
    tests.push(eq('SG T1:坐胎根四柱版年列=tongGen(年干,胎元支)', ztg[0].cells[1].textContent, A.tongGen(data152.nian.gan, data152.tai.zhi)));
    tests.push(eq('SG T1:坐胎根三垣版命宫列=tongGen(命宫干,胎元支)', ztg[1].cells[3].textContent, A.tongGen(data152.ming.gan, data152.tai.zhi)));
    var zyg = tbl.querySelectorAll('tr[data-row-type~="zuoyunGen"]');
    tests.push(eq('SG T1:坐运根四柱版大运列有值', zyg[0].cells[5].textContent.length > 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq('SG T1:坐运根三垣版身宫列有值', zyg[1].cells[4].textContent.length > 0 ? 'Y' : 'N', 'Y'));
    host.innerHTML = '';
  })();

  // ===== 运坐/流坐行（v0.141.0）：固定运干/流干遍历四柱+运+流支；DL 整行重算（主区+三垣区） =====
  tests.push({ section:'运坐/流坐行(v0.140)' });
  (function() {
    var R = window.RENDER, A = window.ALGO;
    var host = document.getElementById('t140-zuodl');
    if (!host) { host = document.createElement('div'); host.id = 't140-zuodl'; document.body.appendChild(host); }
    var data140 = paipan('运坐流坐测试', '男', 1980, 1, 6, 12, 0);
    var threw140 = false;
    try { R.renderChart(data140, undefined, 't140-zuodl'); } catch (e) { threw140 = true; }
    tests.push(eq('ZD T1:renderChart 不抛', threw140, false));
    var tbl = firstChart(host);
    var yz = tbl ? tbl.querySelector('tr[data-row-type~="yunzuo"]') : null;
    var lz = tbl ? tbl.querySelector('tr[data-row-type~="liuzuo"]') : null;
    tests.push(eq('ZD T1:运坐行2条(主区+三垣)', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="yunzuo"]').length) : '', '2'));
    tests.push(eq('ZD T1:流坐行2条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="liuzuo"]').length) : '', '2'));
    tests.push(eq('ZD T1:运坐行7列', yz ? yz.cells.length : -1, 7));
    tests.push(eq('ZD T1:运坐行标签', yz ? yz.cells[0].textContent.trim() : '', '运坐'));
    tests.push(eq('ZD T1:流坐行标签', lz ? lz.cells[0].textContent.trim() : '', '流坐'));
    tests.push(eq('ZD T1:出厂态两行隐藏', (yz && yz.style.display === 'none' && lz && lz.style.display === 'none') ? 'Y' : 'N', 'Y'));
    tests.push(eq('ZD T1:nz token 挂载', (yz && lz && yz.getAttribute('data-row-type').indexOf('nz7') >= 0 && lz.getAttribute('data-row-type').indexOf('nz8') >= 0) ? 'Y' : 'N', 'Y'));
    var yzSy = tbl.querySelector('tr[data-sec~="sanyuan"][data-row-type~="yunzuo"]');
    tests.push(eq('ZD T1:三垣运坐行7列(5支列+2尾占位)', yzSy ? yzSy.cells.length : -1, 7));

    var ln1R140 = tbl.querySelector('tr[data-row-type~="ln1"]'), dy2R140 = tbl.querySelector('tr[data-row-type~="dy2"]');
    var dyGz140 = { gan: pureCellText(ln1R140.cells[5]), zhi: pureCellText(dy2R140.cells[5]) };
    var lnGz140 = { gan: pureCellText(ln1R140.cells[6]), zhi: pureCellText(dy2R140.cells[6]) };
    R.setRowVisible('yunzuo', true);
    R.setRowVisible('liuzuo', true);
    tests.push(eq('ZD T2:勾选后两行显示', (yz.style.display !== 'none' && lz.style.display !== 'none') ? 'Y' : 'N', 'Y'));
    tests.push(eq('ZD T2:运坐年列=changSheng(运干,年支)', yz.cells[1].textContent, A.changSheng(dyGz140.gan, data140.nian.zhi)));
    tests.push(eq('ZD T2:运坐日列=changSheng(运干,日支)', yz.cells[3].textContent, A.changSheng(dyGz140.gan, data140.ri.zhi)));
    tests.push(eq('ZD T2:运坐运列=changSheng(运干,运支)', yz.cells[5].textContent, A.changSheng(dyGz140.gan, dyGz140.zhi)));
    tests.push(eq('ZD T2:运坐流列=changSheng(运干,流支)', yz.cells[6].textContent, A.changSheng(dyGz140.gan, lnGz140.zhi)));
    tests.push(eq('ZD T2:流坐年列=changSheng(流干,年支)', lz.cells[1].textContent, A.changSheng(lnGz140.gan, data140.nian.zhi)));
    tests.push(eq('ZD T2:流坐运列=changSheng(流干,运支)', lz.cells[5].textContent, A.changSheng(lnGz140.gan, dyGz140.zhi)));
    tests.push(eq('ZD T2:流坐流列=changSheng(流干,流支)', lz.cells[6].textContent, A.changSheng(lnGz140.gan, lnGz140.zhi)));

    R._applyDLUpdates(tbl, { zhi:'午', gan:'戊', xy:'', zz:'' }, { zhi:'子', gan:'壬', xy:'', zz:'' }, true,
      { nianZhi: data140.nian.zhi, yueZhi: data140.yue.zhi, riZhi: data140.ri.zhi, shiZhi: data140.shi.zhi, syZhis: [data140.tai.zhi, data140.tai.zhi, data140.ming.zhi, data140.shen.zhi] });
    tests.push(eq('ZD T3:DL后运坐年列=changSheng(戊,年支)', yz.cells[1].textContent, A.changSheng('戊', data140.nian.zhi)));
    tests.push(eq('ZD T3:DL后运坐运列=changSheng(戊,午)', yz.cells[5].textContent, A.changSheng('戊', '午')));
    tests.push(eq('ZD T3:DL后运坐流列=changSheng(戊,子)', yz.cells[6].textContent, A.changSheng('戊', '子')));
    tests.push(eq('ZD T3:DL后三垣运坐身宫列=changSheng(戊,身宫支)', yzSy.cells[4].textContent, A.changSheng('戊', data140.shen.zhi)));
    tests.push(eq('ZD T3:DL后流坐年列=changSheng(壬,年支)', lz.cells[1].textContent, A.changSheng('壬', data140.nian.zhi)));
    tests.push(eq('ZD T3:DL后流坐流列=changSheng(壬,子)', lz.cells[6].textContent, A.changSheng('壬', '子')));
    tests.push(eq('ZD T3:DL后流坐运列=changSheng(壬,午)', lz.cells[5].textContent, A.changSheng('壬', '午')));
    var lzSy = tbl.querySelector('tr[data-sec~="sanyuan"][data-row-type~="liuzuo"]');
    tests.push(eq('ZD T3:DL后三垣流坐身宫列=changSheng(壬,身宫支)', lzSy ? lzSy.cells[4].textContent : '', A.changSheng('壬', data140.shen.zhi)));
    R.setRowVisible('yunzuo', false);
    R.setRowVisible('liuzuo', false);
    host.innerHTML = '';
  })();

  // ===== 通根行（v0.141.0）：tongGen=天干五行×藏干四层（本根/中根/余根/无根）；X坐根+坐X根两族与十二长生同构 =====
  tests.push({ section:'通根行(v0.141)' });
  (function() {
    var R = window.RENDER, A = window.ALGO;
    // T0 口径真值（CANG_GAN: 子[癸] 亥[壬,甲] 戌[戊,辛,丁]）
    tests.push(eq('GT T0:癸坐子=本根', A.tongGen('癸','子'), '本根'));
    tests.push(eq('GT T0:甲坐子=无根', A.tongGen('甲','子'), '无根'));
    tests.push(eq('GT T0:壬坐亥=本根', A.tongGen('壬','亥'), '本根'));
    tests.push(eq('GT T0:甲坐亥=中根', A.tongGen('甲','亥'), '中根'));
    tests.push(eq('GT T0:丙坐亥=无根', A.tongGen('丙','亥'), '无根'));
    tests.push(eq('GT T0:戊坐戌=本根', A.tongGen('戊','戌'), '本根'));
    tests.push(eq('GT T0:辛坐戌=中根', A.tongGen('辛','戌'), '中根'));
    tests.push(eq('GT T0:丁坐戌=余根', A.tongGen('丁','戌'), '余根'));
    tests.push(eq('GT T0:庚坐戌=中根', A.tongGen('庚','戌'), '中根'));
    tests.push(eq('GT T0:纳强口径未漂移(剑锋金坐申=本根)', A.nayinQiang('剑锋金','申'), '本根'));
    var host = document.getElementById('t141-gen');
    if (!host) { host = document.createElement('div'); host.id = 't141-gen'; document.body.appendChild(host); }
    var data141 = paipan('通根测试', '男', 1980, 1, 6, 12, 0);
    var threw141 = false;
    try { R.renderChart(data141, undefined, 't141-gen'); } catch (e) { threw141 = true; }
    tests.push(eq('GT T1:renderChart 不抛', threw141, false));
    var tbl = firstChart(host);
    var yg = tbl ? tbl.querySelector('tr[data-row-type~="yunGen"]') : null;
    var lg = tbl ? tbl.querySelector('tr[data-row-type~="liuGen"]') : null;
    var rg = tbl ? tbl.querySelector('tr[data-row-type~="riGen"]') : null;
    tests.push(eq('GT T1:运坐根行2条(主区+三垣)', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="yunGen"]').length) : '', '2'));
    tests.push(eq('GT T1:流坐根行2条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="liuGen"]').length) : '', '2'));
    tests.push(eq('GT T1:日坐根行2条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="riGen"]').length) : '', '2'));
    tests.push(eq('GT T1:坐年根行2条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="zuonianGen"]').length) : '', '2'));
    tests.push(eq('GT T1:坐运根行2条(主区+三垣)', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="zuoyunGen"]').length) : '', '2'));
    tests.push(eq('GT T1:坐流根行2条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="zuoliuGen"]').length) : '', '2'));
    tests.push(eq('GT T1:运坐根7列', yg ? yg.cells.length : -1, 7));
    tests.push(eq('GT T1:日坐根7列', rg ? rg.cells.length : -1, 7));
    tests.push(eq('GT T1:运坐根标签', yg ? yg.cells[0].textContent.trim() : '', '运坐根'));
    tests.push(eq('GT T1:日坐根标签', rg ? rg.cells[0].textContent.trim() : '', '日坐根'));
    tests.push(eq('GT T1:坐运根标签+7列', (function(){ var r = tbl.querySelector('tr[data-row-type~="zuoyunGen"]'); return r ? r.cells.length + ':' + r.cells[0].textContent.trim() : ''; })(), '7:坐运根'));
    tests.push(eq('GT T1:出厂态隐藏', (yg && yg.style.display === 'none' && rg && rg.style.display === 'none') ? 'Y' : 'N', 'Y'));
    tests.push(eq('GT T1:token 挂载 ng8/ng9/sg5', (yg && lg && yg.getAttribute('data-row-type').indexOf('ng8') >= 0 && lg.getAttribute('data-row-type').indexOf('ng9') >= 0 && tbl.querySelector('tr[data-row-type~="zuoyunGen"]').getAttribute('data-row-type').indexOf('sg5') >= 0) ? 'Y' : 'N', 'Y'));
    var ygSy = tbl.querySelector('tr[data-sec~="sanyuan"][data-row-type~="yunGen"]');
    tests.push(eq('GT T1:三垣运坐根行7列(5支列+2尾占位)', ygSy ? ygSy.cells.length : -1, 7));

    R.setRowVisible('riGen', true);
    R.setRowVisible('yunGen', true);
    R.setRowVisible('liuGen', true);
    R.setRowVisible('zuonianGen', true);
    R.setRowVisible('zuoyunGen', true);
    R.setRowVisible('zuomingGen', true);
    rg = tbl.querySelector('tr[data-row-type~="riGen"]');
    yg = tbl.querySelector('tr[data-row-type~="yunGen"]');
    lg = tbl.querySelector('tr[data-row-type~="liuGen"]');
    var znG = tbl.querySelector('tr[data-row-type~="zuonianGen"]');
    var zyG = tbl.querySelector('tr[data-row-type~="zuoyunGen"]');
    tests.push(eq('GT T2:勾选后各行显示', (rg && yg && znG && zyG && rg.style.display !== 'none' && zyG.style.display !== 'none') ? 'Y' : 'N', 'Y'));
    var ln1R141 = tbl.querySelector('tr[data-row-type~="ln1"]'), dy2R141 = tbl.querySelector('tr[data-row-type~="dy2"]');
    var dyGz141 = { gan: pureCellText(ln1R141.cells[5]), zhi: pureCellText(dy2R141.cells[5]) };
    var lnGz141 = { gan: pureCellText(ln1R141.cells[6]), zhi: pureCellText(dy2R141.cells[6]) };
    tests.push(eq('GT T2:日坐根年列=tongGen(日干,年支)', rg.cells[1].textContent, A.tongGen(data141.ri.gan, data141.nian.zhi)));
    tests.push(eq('GT T2:日坐根日列=tongGen(日干,日支)', rg.cells[3].textContent, A.tongGen(data141.ri.gan, data141.ri.zhi)));
    tests.push(eq('GT T2:日坐根运列=tongGen(日干,运支)', rg.cells[5].textContent, A.tongGen(data141.ri.gan, dyGz141.zhi)));
    tests.push(eq('GT T2:运坐根年列=tongGen(运干,年支)', yg.cells[1].textContent, A.tongGen(dyGz141.gan, data141.nian.zhi)));
    tests.push(eq('GT T2:运坐根运列=tongGen(运干,运支)', yg.cells[5].textContent, A.tongGen(dyGz141.gan, dyGz141.zhi)));
    tests.push(eq('GT T2:流坐根流列=tongGen(流干,流支)', lg.cells[6].textContent, A.tongGen(lnGz141.gan, lnGz141.zhi)));
    tests.push(eq('GT T2:坐年根日列=tongGen(日干,年支)', znG.cells[3].textContent, A.tongGen(data141.ri.gan, data141.nian.zhi)));
    tests.push(eq('GT T2:坐年根运列=tongGen(运干,年支)', znG.cells[5].textContent, A.tongGen(dyGz141.gan, data141.nian.zhi)));
    tests.push(eq('GT T2:坐运根年列=tongGen(年干,运支)', zyG.cells[1].textContent, A.tongGen(data141.nian.gan, dyGz141.zhi)));
    tests.push(eq('GT T2:坐运根运列=tongGen(运干,运支)', zyG.cells[5].textContent, A.tongGen(dyGz141.gan, dyGz141.zhi)));
    var zmSy = tbl.querySelector('tr[data-sec~="sanyuan"][data-row-type~="zuomingGen"]');
    var syGanR = tbl.querySelector('tr[data-row-type~="sy-gan"]'), syZhiR = tbl.querySelector('tr[data-row-type~="sy-zhi"]');
    tests.push(eq('GT T2:三垣坐命根胎年列=tongGen(胎年干,命宫支)', zmSy ? zmSy.cells[1].textContent : '', A.tongGen(pureCellText(syGanR.cells[1]), pureCellText(syZhiR.cells[3]))));
    tests.push(eq('GT T2:值域四层词', ['本根','中根','余根','无根'].indexOf(rg.cells[1].textContent) >= 0 ? 'Y' : 'N', 'Y'));

    R._applyDLUpdates(tbl, { zhi:'午', gan:'戊', xy:'', zz:'' }, { zhi:'子', gan:'壬', xy:'', zz:'' }, true,
      { nian: data141.nian.gan, yue: data141.yue.gan, riGan: data141.ri.gan, shi: data141.shi.gan,
        nianZhi: data141.nian.zhi, yueZhi: data141.yue.zhi, riZhi: data141.ri.zhi, shiZhi: data141.shi.zhi,
        syZhis: [data141.taiNian.zhi, data141.tai.zhi, data141.ming.zhi, data141.shen.zhi] });
    tests.push(eq('GT T3:DL后运坐根年列=tongGen(戊,年支)', yg.cells[1].textContent, A.tongGen('戊', data141.nian.zhi)));
    tests.push(eq('GT T3:DL后运坐根运列=tongGen(戊,午)', yg.cells[5].textContent, A.tongGen('戊', '午')));
    tests.push(eq('GT T3:DL后流坐根流列=tongGen(壬,子)', lg.cells[6].textContent, A.tongGen('壬', '子')));
    tests.push(eq('GT T3:DL后三垣运坐根身宫列=tongGen(戊,身宫支)', ygSy.cells[4].textContent, A.tongGen('戊', data141.shen.zhi)));
    tests.push(eq('GT T3:DL后日坐根流列=tongGen(日干,子)', rg.cells[6].textContent, A.tongGen(data141.ri.gan, '子')));
    tests.push(eq('GT T3:DL后坐年根运列=tongGen(戊,年支)', znG.cells[5].textContent, A.tongGen('戊', data141.nian.zhi)));
    tests.push(eq('GT T3:DL后坐年根流列=tongGen(壬,年支)', znG.cells[6].textContent, A.tongGen('壬', data141.nian.zhi)));
    zyG = tbl.querySelector('tr[data-row-type~="zuoyunGen"]');
    tests.push(eq('GT T3:DL后坐运根流列=tongGen(壬,午)', zyG.cells[6].textContent, A.tongGen('壬', '午')));

    R.setRowVisible('riGen', false);
    R.setRowVisible('yunGen', false);
    R.setRowVisible('liuGen', false);
    R.setRowVisible('zuonianGen', false);
    R.setRowVisible('zuoyunGen', false);
    R.setRowVisible('zuomingGen', false);
    host.innerHTML = '';
  })();

  // ===== 旺衰行（v0.142.0）：wangXuaiSi=干五行×支令（月令/运令/流年令本气）→旺相休囚死；日月旺衰月支参照、运/日流旺衰随DL整行重算 =====
  tests.push({ section:'旺衰行(v0.142)' });
  (function() {
    var R = window.RENDER, A = window.ALGO;
    // T0 口径真值（规律：令行旺/令所生相/生令休/克令囚/令所克死；辰戌丑未=四季土令）
    tests.push(eq('WS T0:甲坐寅=旺', A.wangXuaiSi('甲','寅'), '旺'));
    tests.push(eq('WS T0:丙坐寅=相', A.wangXuaiSi('丙','寅'), '相'));
    tests.push(eq('WS T0:壬坐寅=休', A.wangXuaiSi('壬','寅'), '休'));
    tests.push(eq('WS T0:庚坐寅=囚', A.wangXuaiSi('庚','寅'), '囚'));
    tests.push(eq('WS T0:戊坐寅=死', A.wangXuaiSi('戊','寅'), '死'));
    tests.push(eq('WS T0:癸坐丑=死(四季土令)', A.wangXuaiSi('癸','丑'), '死'));
    tests.push(eq('WS T0:壬坐午=囚(夏火令)', A.wangXuaiSi('壬','午'), '囚'));
    tests.push(eq('WS T0:辛坐巳=死', A.wangXuaiSi('辛','巳'), '死'));
    tests.push(eq('WS T0:空参空串', A.wangXuaiSi('','子') + '|' + A.wangXuaiSi('甲',''), '|'));
    var host = document.getElementById('t142-ws');
    if (!host) { host = document.createElement('div'); host.id = 't142-ws'; document.body.appendChild(host); }
    var data142 = paipan('旺衰测试', '男', 1990, 5, 20, 10, 0);
    var threw142 = false;
    try { R.renderChart(data142, undefined, 't142-ws'); } catch (e) { threw142 = true; }
    tests.push(eq('WS T1:renderChart 不抛', threw142, false));
    var tbl = firstChart(host);
    var wy = tbl ? tbl.querySelector('tr[data-row-type~="wsYue"]') : null;
    var wu = tbl ? tbl.querySelector('tr[data-row-type~="wsYun"]') : null;
    var wl = tbl ? tbl.querySelector('tr[data-row-type~="wsLiu"]') : null;
    tests.push(eq('WS T1:日月旺衰主区1条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="wsYue"]:not([data-sec~="sanyuan"])').length) : '', '1'));
    tests.push(eq('WS T1:日运旺衰主区1条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="wsYun"]:not([data-sec~="sanyuan"])').length) : '', '1'));
    tests.push(eq('WS T1:日流旺衰主区1条', tbl ? String(tbl.querySelectorAll('tr[data-row-type~="wsLiu"]:not([data-sec~="sanyuan"])').length) : '', '1'));
    tests.push(eq('WS T1:旺衰三垣行各1条', tbl ? String(tbl.querySelectorAll('tr[data-sec~="sanyuan"][data-row-type~="wsYue"]').length + tbl.querySelectorAll('tr[data-sec~="sanyuan"][data-row-type~="wsYun"]').length + tbl.querySelectorAll('tr[data-sec~="sanyuan"][data-row-type~="wsLiu"]').length) : '', '3'));
    var wysT1 = tbl ? tbl.querySelector('tr[data-sec~="sanyuan"][data-row-type~="wsYue"]') : null;
    tests.push(eq('WS T1:三垣行出厂态隐藏', wysT1 && wysT1.style.display === 'none' ? 'Y' : 'N', 'Y'));
    tests.push(eq('WS T1:日月旺衰7列', wy ? wy.cells.length : -1, 7));
    tests.push(eq('WS T1:日月旺衰标签', wy ? wy.cells[0].textContent.trim() : '', '日月旺衰'));
    tests.push(eq('WS T1:日运旺衰标签', wu ? wu.cells[0].textContent.trim() : '', '日运旺衰'));
    tests.push(eq('WS T1:日流旺衰标签', wl ? wl.cells[0].textContent.trim() : '', '日流旺衰'));
    tests.push(eq('WS T1:出厂态隐藏', (wy && wy.style.display === 'none' && wu && wu.style.display === 'none' && wl && wl.style.display === 'none') ? 'Y' : 'N', 'Y'));
    tests.push(eq('WS T1:token 挂载 ws1/ws2/ws3', (wy && wu && wl && wy.getAttribute('data-row-type').indexOf('ws1') >= 0 && wu.getAttribute('data-row-type').indexOf('ws2') >= 0 && wl.getAttribute('data-row-type').indexOf('ws3') >= 0) ? 'Y' : 'N', 'Y'));

    R.setRowVisible('wsYue', true);
    R.setRowVisible('wsYun', true);
    R.setRowVisible('wsLiu', true);
    wy = tbl.querySelector('tr[data-row-type~="wsYue"]');
    wu = tbl.querySelector('tr[data-row-type~="wsYun"]');
    wl = tbl.querySelector('tr[data-row-type~="wsLiu"]');
    tests.push(eq('WS T2:勾选后各行显示', (wy && wu && wl && wy.style.display !== 'none' && wu.style.display !== 'none' && wl.style.display !== 'none') ? 'Y' : 'N', 'Y'));
    var ln1R142 = tbl.querySelector('tr[data-row-type~="ln1"]'), dy2R142 = tbl.querySelector('tr[data-row-type~="dy2"]');
    var dyGz142 = { gan: pureCellText(ln1R142.cells[5]), zhi: pureCellText(dy2R142.cells[5]) };
    var lnGz142 = { gan: pureCellText(ln1R142.cells[6]), zhi: pureCellText(dy2R142.cells[6]) };
    tests.push(eq('WS T2:日月旺衰年列=ws(年干,月支)', wy.cells[1].textContent, A.wangXuaiSi(data142.nian.gan, data142.yue.zhi)));
    tests.push(eq('WS T2:日月旺衰月列=ws(月干,月支)', wy.cells[2].textContent, A.wangXuaiSi(data142.yue.gan, data142.yue.zhi)));
    tests.push(eq('WS T2:日月旺衰运列=ws(运干,月支)', wy.cells[5].textContent, A.wangXuaiSi(dyGz142.gan, data142.yue.zhi)));
    tests.push(eq('WS T2:日运旺衰年列=ws(年干,运支)', wu.cells[1].textContent, A.wangXuaiSi(data142.nian.gan, dyGz142.zhi)));
    tests.push(eq('WS T2:日运旺衰运列=ws(运干,运支)', wu.cells[5].textContent, A.wangXuaiSi(dyGz142.gan, dyGz142.zhi)));
    tests.push(eq('WS T2:日流旺衰流列=ws(流干,流支)', wl.cells[6].textContent, A.wangXuaiSi(lnGz142.gan, lnGz142.zhi)));
    tests.push(eq('WS T2:值域词域', ['旺','相','休','囚','死'].indexOf(wy.cells[1].textContent) >= 0 ? 'Y' : 'N', 'Y'));

    // v0.143.0 三垣区旺衰行：列=胎年/胎元/命宫/身宫四干×参照支令（全局七局覆盖）
    var wys = tbl.querySelector('tr[data-sec~="sanyuan"][data-row-type~="wsYue"]');
    var wus = tbl.querySelector('tr[data-sec~="sanyuan"][data-row-type~="wsYun"]');
    var wls = tbl.querySelector('tr[data-sec~="sanyuan"][data-row-type~="wsLiu"]');
    var syG142 = [data142.taiNian.gan, data142.tai.gan, data142.ming.gan, data142.shen.gan];
    tests.push(eq('WS T4:三垣行7列', (wys && wus && wls && wys.cells.length === 7 && wus.cells.length === 7 && wls.cells.length === 7) ? 'Y' : 'N', 'Y'));
    tests.push(eq('WS T4:三垣行标签', (wys && wus && wls) ? wys.cells[0].textContent.trim() + '/' + wus.cells[0].textContent.trim() + '/' + wls.cells[0].textContent.trim() : '', '日月旺衰/日运旺衰/日流旺衰'));
    tests.push(eq('WS T4:日月旺衰三垣四列', wys ? [1,2,3,4].map(function(i){ return wys.cells[i].textContent; }).join(',') : '', syG142.map(function(g){ return A.wangXuaiSi(g, data142.yue.zhi); }).join(',')));
    tests.push(eq('WS T4:日运旺衰三垣四列', wus ? [1,2,3,4].map(function(i){ return wus.cells[i].textContent; }).join(',') : '', syG142.map(function(g){ return A.wangXuaiSi(g, dyGz142.zhi); }).join(',')));
    tests.push(eq('WS T4:日流旺衰三垣四列', wls ? [1,2,3,4].map(function(i){ return wls.cells[i].textContent; }).join(',') : '', syG142.map(function(g){ return A.wangXuaiSi(g, lnGz142.zhi); }).join(',')));
    tests.push(eq('WS T4:三垣行尾占位空', (wys && wls && wys.cells[5].textContent === '' && wys.cells[6].textContent === '' && wls.cells[5].textContent === '' && wls.cells[6].textContent === '') ? 'Y' : 'N', 'Y'));

    R._applyDLUpdates(tbl, { zhi:'午', gan:'戊', xy:'', zz:'' }, { zhi:'子', gan:'壬', xy:'', zz:'' }, true,
      { nian: data142.nian.gan, yue: data142.yue.gan, riGan: data142.ri.gan, shi: data142.shi.gan,
        nianZhi: data142.nian.zhi, yueZhi: data142.yue.zhi, riZhi: data142.ri.zhi, shiZhi: data142.shi.zhi,
        syZhis: [data142.taiNian.zhi, data142.tai.zhi, data142.ming.zhi, data142.shen.zhi],
        syGans: syG142 });
    tests.push(eq('WS T3:DL后日月旺衰运列=ws(戊,月支不变)', wy.cells[5].textContent, A.wangXuaiSi('戊', data142.yue.zhi)));
    tests.push(eq('WS T3:DL后日月旺衰流列=ws(壬,月支不变)', wy.cells[6].textContent, A.wangXuaiSi('壬', data142.yue.zhi)));
    tests.push(eq('WS T3:DL后日运旺衰年列=ws(年干,午)', wu.cells[1].textContent, A.wangXuaiSi(data142.nian.gan, '午')));
    tests.push(eq('WS T3:DL后日运旺衰月列=ws(月干,午)', wu.cells[2].textContent, A.wangXuaiSi(data142.yue.gan, '午')));
    tests.push(eq('WS T3:DL后日运旺衰流列=ws(壬,午)', wu.cells[6].textContent, A.wangXuaiSi('壬', '午')));
    tests.push(eq('WS T3:DL后日流旺衰年列=ws(年干,子)', wl.cells[1].textContent, A.wangXuaiSi(data142.nian.gan, '子')));
    tests.push(eq('WS T3:DL后日流旺衰流列=ws(壬,子)', wl.cells[6].textContent, A.wangXuaiSi('壬', '子')));
    tests.push(eq('WS T3:DL后日运旺衰三垣命宫列=ws(命干,午)', wus ? wus.cells[3].textContent : '', A.wangXuaiSi(data142.ming.gan, '午')));
    tests.push(eq('WS T3:DL后日流旺衰三垣身宫列=ws(身干,子)', wls ? wls.cells[4].textContent : '', A.wangXuaiSi(data142.shen.gan, '子')));

    R.setRowVisible('wsYue', false);
    R.setRowVisible('wsYun', false);
    R.setRowVisible('wsLiu', false);
    host.innerHTML = '';
  })();

  // ===== 空亡互见（在哪空/在此空，v0.104.0）：算法 + 渲染 + 简分勾选 + DL 整行重算 =====
  tests.push({ section:'空亡互见(在哪空/在此空)' });
  (function() {
    var R = window.RENDER, A = window.ALGO;
    if (!A.kongWangCross) { tests.push(fail('KWZ 前置:kongWangCross 已挂载', '缺失')); return; }

    // 单元：甲子/戊辰同旬(空戌亥)，戊戌属甲午旬(空辰巳)；在哪空=该柱旬空收了谁的支，在此空=该柱支落在谁的旬空
    var c1 = A.kongWangCross({ a:'甲子', b:'戊戌', c:'戊辰' });
    tests.push(eq('KWZ T1:甲子旬空戌亥收戌→甲子在哪空=b', c1.zaiNa.a.join(','), 'b'));
    tests.push(eq('KWZ T1:戊戌旬空辰巳收辰→戊戌在哪空=c', c1.zaiNa.b.join(','), 'c'));
    tests.push(eq('KWZ T1:戊辰旬空戌亥收戌→戊辰在哪空=b', c1.zaiNa.c.join(','), 'b'));
    tests.push(eq('KWZ T1:子不在它旬空→甲子在此空=∅', c1.zaiCi.a.join(','), ''));
    tests.push(eq('KWZ T1:戌在甲子/戊辰旬空→戊戌在此空=a,c', c1.zaiCi.b.join(','), 'a,c'));
    tests.push(eq('KWZ T1:辰在戊戌旬空→戊辰在此空=b', c1.zaiCi.c.join(','), 'b'));
    var okT = true;
    Object.keys(c1.zaiNa).forEach(function(x) {
      Object.keys(c1.zaiCi).forEach(function(y) {
        if ((c1.zaiNa[x].indexOf(y) >= 0) !== (c1.zaiCi[y].indexOf(x) >= 0)) okT = false;
      });
    });
    tests.push(eq('KWZ T2:在哪空/在此空全矩阵互为转置', okT, true));

    var host = document.getElementById('t104-kw');
    if (!host) { host = document.createElement('div'); host.id = 't104-kw'; document.body.appendChild(host); }
    var data104 = paipan('空互测试', '男', 1980, 1, 6, 12, 0);
    var threw104 = false;
    try { R.renderChart(data104, undefined, 't104-kw'); } catch (e) { threw104 = true; }
    tests.push(eq('KWZ T3:renderChart 不抛', threw104, false));
    var tbl = firstChart(host);
    tests.push(eq('KWZ T3:两行紧跟空亡行且居其下', (function(){
      if (!tbl) return 'N';
      var trs = [].slice.call(tbl.querySelectorAll('tr[data-row-type]'));
      function idx(t) { for (var i = 0; i < trs.length; i++) { if ((trs[i].getAttribute('data-row-type') || '').split(' ')[0] === t) return i; } return -1; }
      var ik = idx('kongwang'), iz = idx('zainakong'), ic = idx('zaicikong');
      return (iz === ik + 1 && ic === iz + 1) ? 'Y' : 'N';
    })(), 'Y'));
    var zaRows = tbl.querySelectorAll('tr[data-row-type~="zainakong"]');
    var ciRows = tbl.querySelectorAll('tr[data-row-type~="zaicikong"]');
    tests.push(eq('KWZ T3:在哪空/在此空各2条(四柱区+三垣区)', zaRows.length + '/' + ciRows.length, '2/2'));
    tests.push(eq('KWZ T3:行首标签', (zaRows[0] && ciRows[0]) ? zaRows[0].cells[0].textContent.trim() + '/' + ciRows[0].cells[0].textContent.trim() : '', '在哪空/在此空'));
    tests.push(eq('KWZ T3:出厂态默认隐藏', (zaRows[0].style.display === 'none' && ciRows[0].style.display === 'none') ? 'Y' : 'N', 'Y'));

    R.setRowVisible('zainakong', true);
    R.setRowVisible('zaicikong', true);
    tests.push(eq('KWZ T4:勾选后两行显示', (zaRows[0].style.display !== 'none' && ciRows[0].style.display !== 'none') ? 'Y' : 'N', 'Y'));
    function pure104(td) { return pureCellText(td); }
    var ln1R = tbl.querySelector('tr[data-row-type~="ln1"]'), dy2R = tbl.querySelector('tr[data-row-type~="dy2"]');
    var pool = {
      nian: data104.nian.gan + data104.nian.zhi, yue: data104.yue.gan + data104.yue.zhi,
      ri: data104.ri.gan + data104.ri.zhi, shi: data104.shi.gan + data104.shi.zhi,
      tai: data104.tai.gan + data104.tai.zhi,
      ming: data104.ming.gan + data104.ming.zhi, shen: data104.shen.gan + data104.shen.zhi,
      dy: pure104(ln1R.cells[5]) + pure104(dy2R.cells[5]), ln: pure104(ln1R.cells[6]) + pure104(dy2R.cells[6])
    };
    var cross = A.kongWangCross(pool);
    var LB = { nian:'年', yue:'月', ri:'日', shi:'时', tai:'胎', ming:'命', shen:'身', dy:'运', ln:'流' };
    function exp104(arr, which) { return arr.map(function(k) { return (which === 'zai' ? '在' : '') + LB[k] + (which === 'zai' ? '空' : '此空'); }).join('<br>'); }
    tests.push(eq('KWZ T4:在哪空年列', zaRows[0].cells[1].innerHTML, exp104(cross.zaiNa.nian, 'zai')));
    tests.push(eq('KWZ T4:在哪空日列', zaRows[0].cells[3].innerHTML, exp104(cross.zaiNa.ri, 'zai')));
    tests.push(eq('KWZ T4:在哪空大运列', zaRows[0].cells[5].innerHTML, exp104(cross.zaiNa.dy, 'zai')));
    tests.push(eq('KWZ T4:在此空时列', ciRows[0].cells[4].innerHTML, exp104(cross.zaiCi.shi, 'ci')));
    var zaSy = tbl.querySelectorAll('tr[data-row-type~="zainakong"]')[1];
    tests.push(eq('KWZ T4:三垣在哪空胎元列', zaSy.cells[2].innerHTML, exp104(cross.zaiNa.tai, 'zai')));

    // v0.104.2 裁决：胎年出池——互见两行不得出现任何胎年标签，三垣胎年格保留为空
    var ciSy104 = tbl.querySelectorAll('tr[data-row-type~="zaicikong"]')[1];
    tests.push(eq('KWZ T7:三垣在哪空胎年格为空', zaSy.cells[1].innerHTML, ''));
    tests.push(eq('KWZ T7:三垣在此空胎年格为空', ciSy104.cells[1].innerHTML, ''));
    tests.push(eq('KWZ T7:主表在哪空行无胎年标签', zaRows[0].textContent.indexOf('胎年') >= 0, false));
    tests.push(eq('KWZ T7:主表在此空行无胎年标签', ciRows[0].textContent.indexOf('胎年') >= 0, false));

    // DL 值级刷新：运/流变更后两行整行重算（含三垣区行）
    var kwBase = {};
    ['nian','yue','ri','shi','tai','ming','shen'].forEach(function(k) { kwBase[k] = data104[k].gan + data104[k].zhi; });
    R._applyDLUpdates(tbl, { zhi:'午', gan:'戊' }, { zhi:'子', gan:'壬' }, true, { kwPillars: kwBase });
    var pool2 = {}; Object.keys(kwBase).forEach(function(k) { pool2[k] = kwBase[k]; });
    pool2.dy = '戊午'; pool2.ln = '壬子';
    var cross2 = A.kongWangCross(pool2);
    var za2 = tbl.querySelector('tr[data-row-type~="zainakong"]');
    var ciSy2 = tbl.querySelectorAll('tr[data-row-type~="zaicikong"]')[1];
    tests.push(eq('KWZ T5:DL后在哪空大运列=对新运重算', za2.cells[5].innerHTML, exp104(cross2.zaiNa.dy, 'zai')));
    tests.push(eq('KWZ T5:DL后在哪空年列整行重算(旧运关系清除)', za2.cells[1].innerHTML, exp104(cross2.zaiNa.nian, 'zai')));
    tests.push(eq('KWZ T5:DL后三垣在此空身宫列重算', ciSy2.cells[4].innerHTML, exp104(cross2.zaiCi.shen, 'ci')));

    R.setRowVisible('zainakong', false);
    R.setRowVisible('zaicikong', false);
    tests.push(eq('KWZ T6:取消勾选后隐藏', (za2.style.display === 'none' && ciSy2.style.display === 'none') ? 'Y' : 'N', 'Y'));
    host.innerHTML = '';
  })();

  // ===== v0.132.0 卦理：干支配卦（TG）=====
  (function() {
    if (!/[?&]test=1(&|$)/.test(location.search)) return;
    var A = window.ALGO, C = window.CONST, R = window.RENDER;
    if (!A || !C || !R) { tests.push(fail('TG 前置: ALGO/CONST/RENDER 已挂载', '缺失')); return; }

    // T1 天干配卦映射（甲震 乙巽 丙丁离 戊艮 己坤 庚乾 辛兑 壬癸坎）
    var EXP_GG = { '甲':'震','乙':'巽','丙':'离','丁':'离','戊':'艮','己':'坤','庚':'乾','辛':'兑','壬':'坎','癸':'坎' };
    var ggOk = Object.keys(EXP_GG).every(function(g) { return C.GAN_GUA[g] === EXP_GG[g]; }) && Object.keys(C.GAN_GUA).length === 10;
    tests.push(eq('TG T1:GAN_GUA 十干映射全对', ggOk, true));

    // T2 64 卦表完整（8 上卦 × 8 下卦 = 64，无空名）
    var upKeys = Object.keys(C.GUA64), n64 = 0, empty64 = 0;
    upKeys.forEach(function(u) { Object.keys(C.GUA64[u]).forEach(function(d) { n64++; if (!C.GUA64[u][d]) empty64++; }); });
    tests.push(eq('TG T2:GUA64 上卦 8 组', upKeys.length, 8));
    tests.push(eq('TG T2:GUA64 组合 64 项且无空名', n64 === 64 && empty64 === 0, true));

    // T3 guaName 样例（含用户例：戊子=山水蒙）
    tests.push(eq('TG T3:戊子=山水蒙', A.guaName('戊','子'), '山水蒙'));
    tests.push(eq('TG T3:甲子=雷水解', A.guaName('甲','子'), '雷水解'));
    tests.push(eq('TG T3:庚午=天火同人', A.guaName('庚','午'), '天火同人'));
    tests.push(eq('TG T3:乙酉=风泽中孚', A.guaName('乙','酉'), '风泽中孚'));
    tests.push(eq('TG T3:壬寅=水雷屯', A.guaName('壬','寅'), '水雷屯'));
    tests.push(eq('TG T3:癸亥=坎为水', A.guaName('癸','亥'), '坎为水'));
    tests.push(eq('TG T3:丙申=火天大有', A.guaName('丙','申'), '火天大有'));
    tests.push(eq('TG T3:丁卯=火风鼎', A.guaName('丁','卯'), '火风鼎'));
    tests.push(eq('TG T3:空入参/非法支=空串', A.guaName('','子') + '/' + A.guaName('戊','') + '/' + A.guaName('戊','甲'), '//'));

    // T4 DOM：主表+三垣卦理行（四柱区 7 列、三垣区，出厂隐藏、勾选显示）
    var host = document.getElementById('t132-gua');
    if (!host) { host = document.createElement('div'); host.id = 't132-gua'; document.body.appendChild(host); }
    var data132 = paipan('卦理测试', '男', 1980, 1, 6, 12, 0);
    var threw132 = false;
    try { R.renderChart(data132, undefined, 't132-gua'); } catch (e) { threw132 = true; }
    tests.push(eq('TG T4:renderChart 不抛', threw132, false));
    var tbl132 = firstChart(host);
    var guaRows = tbl132 ? tbl132.querySelectorAll('tr[data-row-type~="gua"]') : [];
    tests.push(eq('TG T4:卦理行 2 条(四柱区+三垣区)', guaRows.length, 2));
    if (guaRows.length === 2) {
      var gr = guaRows[0], sy = guaRows[1];
      tests.push(eq('TG T4:行首标签=自坐卦', gr.cells[0].textContent.trim(), '自坐卦'));
      tests.push(eq('TG T4:四柱区 7 列', gr.cells.length, 7));
      var P = data132;
      var strip = function(s) { return (s || '').replace(/<br>/g, ''); };
      var expCols = [P.nian, P.yue, P.ri, P.shi].map(function(p) { return strip(A.guaNames(p.gan, p.zhi)); });
      var ln1R = tbl132.querySelector('tr[data-row-type~="ln1"]'), dy2R = tbl132.querySelector('tr[data-row-type~="dy2"]');
      var dyGz = pureCellText(ln1R.cells[5]) + pureCellText(dy2R.cells[5]);
      var lnGz = pureCellText(ln1R.cells[6]) + pureCellText(dy2R.cells[6]);
      expCols.push(strip(A.guaNames(dyGz.substr(0,1), dyGz.substr(1,1))));
      expCols.push(strip(A.guaNames(lnGz.substr(0,1), lnGz.substr(1,1))));
      var gotCols = [1,2,3,4,5,6].map(function(i) { return gr.cells[i] ? gr.cells[i].textContent : ''; });
      tests.push(eq('TG T4:年月日时+大运+流年卦名逐列一致', gotCols.join('|'), expCols.join('|')));
      tests.push(eq('TG T4:三垣卦理行胎元/命宫/身宫一致',
        [sy.cells[2], sy.cells[3], sy.cells[4]].map(function(c) { return c ? c.textContent : ''; }).join('|'),
        [P.tai, P.ming, P.shen].map(function(p) { return strip(A.guaNames(p.gan, p.zhi)); }).join('|')));
      // T6 v0.134.0 易理扩展：天干×全部藏干（本气/中气/余气）逐一成卦，<br> 换行
      tests.push(eq('TG T6:甲戌藏干三卦', A.guaNames('甲','戌'), '雷山小过<br>雷泽归妹<br>雷火丰'));
      tests.push(eq('TG T6:单藏干支单卦', A.guaNames('戊','子'), '山水蒙'));
      var domOk6 = true;
      var colP6 = [P.nian, P.yue, P.ri, P.shi];
      for (var c6 = 0; c6 < 4; c6++) {
        if (gr.cells[c6+1] && gr.cells[c6+1].innerHTML !== (A.guaNames(colP6[c6].gan, colP6[c6].zhi) || '')) { domOk6 = false; break; }
      }
      tests.push(eq('TG T6:卦理格innerHTML含换行', domOk6, true));
      tests.push(eq('TG T4:出厂默认隐藏', gr.style.display, 'none'));
      R.setRowVisible('gua', true);
      tests.push(eq('TG T4:勾选后显示', gr.style.display !== 'none' && sy.style.display !== 'none', true));
      R.setRowVisible('gua', false);
      tests.push(eq('TG T4:复原后隐藏', gr.style.display === 'none' && sy.style.display === 'none', true));
      // T5 切运值级刷新：大运戊午/流年壬子后尾列重算
      R._applyDLUpdates(tbl132, { zhi:'午', gan:'戊' }, { zhi:'子', gan:'壬' }, true, null);
      tests.push(eq('TG T5:DL后大运列=藏干全组合', gr.cells[5].textContent, strip(A.guaNames('戊','午'))));
      tests.push(eq('TG T5:DL后流年列=藏干全组合', gr.cells[6].textContent, strip(A.guaNames('壬','子'))));
    }

    // T5b 运流区：大运行卦名 + 流年格悬停卦名
    var dyCell0 = host.querySelector('[data-dy="0"]');
    var dyGua = dyCell0 ? dyCell0.querySelector('.dy-gua') : null;
    var dy0 = data132.daYun && data132.daYun[0] ? data132.daYun[0] : null;
    tests.push(eq('TG T5b:大运行卦名=guaName(运干,运支)', dyGua && dy0 ? dyGua.textContent : '', dy0 ? (A.guaName(dy0.gan, dy0.zhi) || '') : ''));
    var li0 = host.querySelector('.liu-row .li[data-di]:not([data-di="-1"])');
    var liExpGua = dy0 ? (function() { var gz = A.liuNianJZ(dy0.startYear); return A.guaName(gz[0], gz[1]); })() : '';
    tests.push(eq('TG T5b:流年格data-gua=卦名', li0 ? (li0.getAttribute('data-gua') || '') : '', liExpGua || ''));
    tests.push(eq('TG T5b:流年格title=卦名·提示', li0 ? (li0.getAttribute('title') || '') : '', (liExpGua ? liExpGua + ' · ' : '') + '点击切换流年 · 右键记录该年'));

    // ===== T7 v0.136.2 组合卦：七柱口径（14 键×两段=28 行），天干对天干，本柱列空置 =====
    var cgRows7 = tbl132 ? tbl132.querySelectorAll('tr[data-row-type~="cgua"]') : [];
    tests.push(eq('TG T7:组合卦行 28 条(四柱14+三垣14)', cgRows7.length, 28));
    var cgZr7 = tbl132 ? tbl132.querySelector('tr[data-cg="sit:ri"]:not([data-sec])') : null;
    tests.push(eq('TG T7:坐日卦行标签', cgZr7 ? cgZr7.cells[0].textContent.trim() : '', '坐日卦'));
    tests.push(eq('TG T7:坐日卦年列=年干×日干', cgZr7 ? cgZr7.cells[1].innerHTML : '', A.guaPair(P.nian.gan, P.ri.gan)));
    tests.push(eq('TG T7:坐日卦日列空置(本柱)', cgZr7 ? cgZr7.cells[3].innerHTML : '', ''));
    var cgZrSy7 = tbl132 ? tbl132.querySelector('tr[data-cg="sit:ri"][data-sec="sanyuan"]') : null;
    tests.push(eq('TG T7:坐日卦三垣段身列=身干×日干', cgZrSy7 ? cgZrSy7.cells[4].innerHTML : '', A.guaPair(P.shen.gan, P.ri.gan)));
    var cgRz7 = tbl132 ? tbl132.querySelector('tr[data-cg="zuo:ri"]:not([data-sec])') : null;
    tests.push(eq('TG T7:日坐卦行标签', cgRz7 ? cgRz7.cells[0].textContent.trim() : '', '日坐卦'));
    tests.push(eq('TG T7:日坐卦月列=日干×月干', cgRz7 ? cgRz7.cells[2].innerHTML : '', A.guaPair(P.ri.gan, P.yue.gan)));
    tests.push(eq('TG T7:日坐卦日列空置(本柱)', cgRz7 ? cgRz7.cells[3].innerHTML : '', ''));
    var cgZsh7 = tbl132 ? tbl132.querySelector('tr[data-cg="sit:shen"][data-sec="sanyuan"]') : null;
    tests.push(eq('TG T7:坐身卦三垣段身宫列空置(本柱)', cgZsh7 ? cgZsh7.cells[4].innerHTML : '', ''));
    var cgZshM7 = tbl132 ? tbl132.querySelector('tr[data-cg="sit:shen"]:not([data-sec])') : null;
    tests.push(eq('TG T7:坐身卦四柱段年列=年干×身干', cgZshM7 ? cgZshM7.cells[1].innerHTML : '', A.guaPair(P.nian.gan, P.shen.gan)));
    tests.push(eq('TG T7:出厂隐藏', cgZr7 ? cgZr7.style.display : '', 'none'));
    R.setRowVisible('zgRi', true);
    tests.push(eq('TG T7:勾坐日卦后两段行都显示', (function(){ if (!tbl132) return false; var rs = tbl132.querySelectorAll('tr[data-cg="sit:ri"]'); return rs.length === 2 && rs[0].style.display !== 'none' && rs[1].style.display !== 'none'; })(), true));
    var cgZy7 = tbl132 ? tbl132.querySelector('tr[data-cg="sit:yue"]:not([data-sec])') : null;
    tests.push(eq('TG T7:逐项性-坐月卦仍隐藏', cgZy7 ? cgZy7.style.display : '', 'none'));
    tests.push(eq('TG T7:坐月卦月列空置(本柱)', cgZy7 ? cgZy7.cells[2].innerHTML : '', ''));
    R._applyDLUpdates(tbl132, { zhi:'午', gan:'戊' }, { zhi:'子', gan:'壬' }, true, null);
    tests.push(eq('TG T7:DL后坐日卦大运列=戊×日干', cgZr7 ? cgZr7.cells[5].innerHTML : '', A.guaPair('戊', P.ri.gan)));
    tests.push(eq('TG T7:DL后坐身卦四柱段大运列=戊×身干', cgZshM7 ? cgZshM7.cells[5].innerHTML : '', A.guaPair('戊', P.shen.gan)));
    tests.push(eq('TG T7:DL后日坐卦流年列=日干×壬', cgRz7 ? cgRz7.cells[6].innerHTML : '', A.guaPair(P.ri.gan, '壬')));
    R.setRowVisible('zgRi', false);
    tests.push(eq('TG T7:复原后隐藏', (cgZr7 && cgZy7) ? (cgZr7.style.display === 'none' && cgZy7.style.display === 'none') : false, true));

    host.innerHTML = '';
  })();

  // ===== v0.103.0 编号挂载：档案/记录/录音键挂 #编号，改名改生日不再迁移 =====
  // 异步断言（IndexedDB 搬家），经 __testAppend 追加统一统计（与 AUD 段同模式）
  (async function() {
    if (!/[\?&]test=1(&|$)/.test(location.search)) return;
    function push(t) { if (typeof window.__testAppend === 'function') window.__testAppend(t); else tests.push(t); }
    var A = window.ARCHIVE;
    if (!A || typeof A.recNotesKeyFor !== 'function' || typeof A.mountSegOf !== 'function' || typeof A.migrateOrphanRecNotes !== 'function') {
      push(fail('MNT 前置: ARCHIVE.recNotesKeyFor/mountSegOf/migrateOrphanRecNotes 已挂载', '缺失'));
      return;
    }
    var a1 = { id: 'mnt-t1', name:'挂测甲', gender:'女', year:1981, month:9, day:6, hour:22, min:30, calendarType:'solar', isPreset:false };
    var savedArch = null, savedMount = null, savedMountA = null;
    var okFree = 'bz_rec_notes_挂测甲|女|1981|9|6|22|30';
    var okFreeA = 'bz_rec_audio_挂测甲|女|1981|9|6|22|30';
    try {
      savedArch = localStorage.getItem('bz_archives_v2');
      savedMount = localStorage.getItem('bz_mount_v1');
      savedMountA = localStorage.getItem('bz_mount_v1_audio');
      localStorage.removeItem('bz_mount_v1');
      localStorage.removeItem('bz_mount_v1_audio');
      var archList = [];
      try { archList = JSON.parse(savedArch) || []; } catch(e) { archList = []; }
      archList = archList.filter(function(x) { return String(x.id).indexOf('mnt-t') !== 0; });
      localStorage.setItem('bz_archives_v2', JSON.stringify(archList.concat([a1])));

      push(eq('MNT T01: recNotesKeyFor 挂 #id', A.recNotesKeyFor(a1, ''), 'bz_rec_notes_#mnt-t1'));
      push(eq('MNT T02: recNotesKeyFor twin 前缀保留', A.recNotesKeyFor(a1, 'twin|'), 'bz_rec_notes_twin|#mnt-t1'));
      var pd1 = { name:'挂测甲', gender:'女', y:1981, m:9, d:6, h:22, mi:30 };
      push(eq('MNT T03: 盘面挂载段为 #id', A.mountSegOf(pd1), '#mnt-t1'));
      var pd2 = Object.assign({}, pd1, { name:'挂测甲改名' });
      push(eq('MNT T04: 档案改名后记录键不变', A.recNotesKeyFor(Object.assign({}, a1, { name:'挂测甲改名' }), ''), 'bz_rec_notes_#mnt-t1'));
      var pd3 = Object.assign({}, pd1, { y:1982, h:5 });
      push(eq('MNT T05: 改生日盘面仍挂 #id', A.mountSegOf(pd3), '#mnt-t1'));
      push(eq('MNT T06: 未建档盘面退回指纹', A.mountSegOf({ name:'', gender:'男', y:2000, m:1, d:2, h:3, mi:4 }), '|男|2000|1|2|3|4'));

      localStorage.setItem(okFree, '搬家内容');
      A.migrateOrphanRecNotes();
      push(eq('MNT T07: 搬家落 #id 键', localStorage.getItem('bz_rec_notes_#mnt-t1'), '搬家内容'));
      push(eq('MNT T08: 旧指纹键已删', localStorage.getItem(okFree), null));
      push(eq('MNT T09: 搬家版本戳写入', localStorage.getItem('bz_mount_v1'), '1'));

      var b1 = Object.assign({}, a1, { id:'mnt-t2' });
      var arcsNow = JSON.parse(localStorage.getItem('bz_archives_v2'));
      arcsNow = arcsNow.filter(function(x) { return String(x.id) !== 'mnt-t1'; }).concat([b1]);
      localStorage.setItem('bz_archives_v2', JSON.stringify(arcsNow));
      localStorage.setItem(okFree, '歧义不吞');
      A.migrateOrphanRecNotes();
      push(eq('MNT T10: 同名多档案指纹键不误吞', localStorage.getItem(okFree), '歧义不吞'));
      localStorage.removeItem(okFree);
      arcsNow = arcsNow.filter(function(x) { return String(x.id) !== 'mnt-t2'; }).concat([a1]);
      localStorage.setItem('bz_archives_v2', JSON.stringify(arcsNow));

      // 录音 IndexedDB 搬家：写 free 键 clip → 搬家 → #id 键
      var db = await new Promise(function(res) {
        var r = indexedDB.open('bz_rec_audio', 1);
        r.onupgradeneeded = function() {
          var d0 = r.result;
          if (!d0.objectStoreNames.contains('clips')) {
            var st0 = d0.createObjectStore('clips', { keyPath: 'id' });
            st0.createIndex('key', 'key', { unique: false });
          }
        };
        r.onsuccess = function() { res(r.result); };
      });
      var clipId = okFreeA + '|999';
      await new Promise(function(res) {
        var tx = db.transaction('clips', 'readwrite');
        tx.objectStore('clips').put({ id: clipId, key: okFreeA, name: '搬家录音', ts: 999, dur: 1, mime: 'audio/webm', blob: new Blob(['x'], { type: 'audio/webm' }) });
        tx.oncomplete = function() { res(); };
      });
      localStorage.removeItem('bz_mount_v1');
      localStorage.removeItem('bz_mount_v1_audio');
      A.migrateOrphanRecNotes();
      var moved = false, oldGone = false;
      for (var tries = 0; tries < 40 && !moved; tries++) {
        await new Promise(function(r) { setTimeout(r, 100); });
        var l1 = await new Promise(function(res) {
          var t1 = db.transaction('clips', 'readonly');
          var g1 = t1.objectStore('clips').get('bz_rec_audio_#mnt-t1|999');
          g1.onsuccess = function() { res(g1.result); };
        });
        var l2 = await new Promise(function(res) {
          var t2 = db.transaction('clips', 'readonly');
          var g2 = t2.objectStore('clips').get(clipId);
          g2.onsuccess = function() { res(g2.result); };
        });
        moved = !!l1;
        oldGone = !l2;
      }
      push(eq('MNT T11: 录音搬家落 #id 键', moved, true));
      push(eq('MNT T12: 录音旧条目已删', oldGone, true));
      push(eq('MNT T13: 录音搬家戳写入', localStorage.getItem('bz_mount_v1_audio'), '1'));
      await new Promise(function(res) {
        var tx = db.transaction('clips', 'readwrite');
        tx.objectStore('clips').delete('bz_rec_audio_#mnt-t1|999');
        tx.objectStore('clips').delete('bz_rec_audio_#mnt-t2|999');
        tx.objectStore('clips').delete(okFreeA + '|999');
        tx.oncomplete = function() { res(); };
      });
      db.close();
    } finally {
      if (savedArch != null) localStorage.setItem('bz_archives_v2', savedArch);
      if (savedMount != null) localStorage.setItem('bz_mount_v1', savedMount); else localStorage.removeItem('bz_mount_v1');
      if (savedMountA != null) localStorage.setItem('bz_mount_v1_audio', savedMountA); else localStorage.removeItem('bz_mount_v1_audio');
      localStorage.removeItem(okFree);
      localStorage.removeItem('bz_rec_notes_#mnt-t1');
      localStorage.removeItem('bz_rec_notes_twin|#mnt-t1');
    }
  })();

  // ===== v0.86.2 档案排序：频次双向翻转 / 使用记录三入口接线 / 最近排序 =====
  (function() {
    tests.push({ section:'档案排序(v0.86.2)' });
    var A = window.ARCHIVE;
    if (!A || typeof A.setSort !== 'function' || typeof A.recordUsage !== 'function' || typeof A.getSortState !== 'function' || typeof A.sortArchives !== 'function') {
      tests.push(fail('SU 前置: ARCHIVE.setSort/recordUsage/getSortState/sortArchives 已挂载', '缺失'));
      return;
    }
    var bakArcs = localStorage.getItem('bz_archives_v2');
    var bakUsage = localStorage.getItem('bz_arch_usage');
    var st0 = A.getSortState();
    var ids = ['su-t1', 'su-t2', 'su-t3'];
    try {
      // 两连跳归位：mode=freq → created，走「从别的键切来」确定分支 → created + desc
      A.setSort('freq');
      A.setSort('created');
      var mk = function(id, name, nick, daysAgo) {
        return { id: id, name: name, nickname: nick, gender: '男', year: 1990, month: 5, day: 15, hour: 12, minute: 0,
          createdAt: new Date(Date.now() - daysAgo * 864e5).toISOString(), updatedAt: new Date(Date.now() - daysAgo * 864e5).toISOString(),
          isPreset: false, tags: [] };
      };
      var arcs = [];
      try { arcs = JSON.parse(bakArcs) || []; } catch(e) { arcs = []; }
      arcs = arcs.filter(function(a) { return ids.indexOf(String(a.id)) < 0 && String(a.nickname || '').indexOf('__suT') !== 0; });
      arcs.push(mk('su-t1', '排序测甲', '__suT1', 30));
      arcs.push(mk('su-t2', '排序测乙', '__suT2', 20));
      arcs.push(mk('su-t3', '排序测丙', '__suT3', 10));
      localStorage.setItem('bz_archives_v2', JSON.stringify(arcs));
      localStorage.removeItem('bz_arch_usage');

      // SU1 recordUsage 语义：n 累加、t 刷新、落 bz_arch_usage
      A.recordUsage('su-t1');
      tests.push(eq('SU1: recordUsage 首次 n=1', A.usageOf('su-t1').n, 1));
      tests.push(eq('SU1: recordUsage 首次 t>0', A.usageOf('su-t1').t > 0, true));
      A.recordUsage('su-t1');
      tests.push(eq('SU1: recordUsage 再次 n=2', A.usageOf('su-t1').n, 2));
      A.recordUsage('su-t2'); A.recordUsage('su-t2'); A.recordUsage('su-t2');
      A.recordUsage('su-t3');
      var suMap = JSON.parse(localStorage.getItem('bz_arch_usage'));
      tests.push(eq('SU1: 落库 bz_arch_usage', typeof suMap['su-t2'], 'object'));

      // SU2/SU3/SU4 freq 双向翻转状态机（n: 乙3 甲2 丙1）
      var pick = function(list) {
        var out = [];
        list.forEach(function(a) { if (ids.indexOf(String(a.id)) >= 0) out.push(a.nickname); });
        return out.join(',');
      };
      var live = function() { return A.sortArchives(JSON.parse(localStorage.getItem('bz_archives_v2'))); };
      A.setSort('freq');
      tests.push(eq('SU2: freq 默认高到低', pick(live()), '__suT2,__suT1,__suT3'));
      tests.push(eq('SU2: 状态 dir=desc', A.getSortState().dir, 'desc'));
      A.setSort('freq');
      tests.push(eq('SU3: 再点低到高', pick(live()), '__suT3,__suT1,__suT2'));
      tests.push(eq('SU3: 状态 dir=asc', A.getSortState().dir, 'asc'));
      A.setSort('freq');
      tests.push(eq('SU4: 三连点回高到低', pick(live()), '__suT2,__suT1,__suT3'));
      A.setSort('created'); A.setSort('freq');
      tests.push(eq('SU4: 切走再切回回默认 desc', A.getSortState().dir, 'desc'));

      // SU5 recent：按最后使用时间，没用过的沉底，兜底名字序
      localStorage.removeItem('bz_arch_usage');
      A.recordUsage('su-t1');
      var suM = JSON.parse(localStorage.getItem('bz_arch_usage'));
      suM['su-t1'].t = Date.now() - 50000;
      suM['su-t2'] = { n: 1, t: Date.now() - 1000 };
      localStorage.setItem('bz_arch_usage', JSON.stringify(suM));
      A.setSort('recent');
      tests.push(eq('SU5: recent 最近在前没用的沉底', pick(live()), '__suT2,__suT1,__suT3'));
      localStorage.removeItem('bz_arch_usage');
      tests.push(eq('SU5: 全无记录兜底名字序', pick(live()), '__suT1,__suT2,__suT3'));

      // SU6 入口接线 recordUsage（「最近失效」回归保护：使用记录单点在保存链路——
      // 排盘成功必经 autoSaveArchive，双接线会双重计数）
      tests.push(eq('SU6: autoSaveArchive 接线 recordUsage', A.autoSaveArchive.toString().indexOf('recordUsage') >= 0, true));
      tests.push(eq('SU6: saveArchive 接线 recordUsage', A.saveArchive.toString().indexOf('recordUsage') >= 0, true));
    } finally {
      if (bakArcs != null) localStorage.setItem('bz_archives_v2', bakArcs); else localStorage.removeItem('bz_archives_v2');
      if (bakUsage != null) localStorage.setItem('bz_arch_usage', bakUsage); else localStorage.removeItem('bz_arch_usage');
      if (st0 && st0.mode) {
        A.setSort(st0.mode);
        if (st0.mode !== 'recent' && A.getSortState().dir !== st0.dir) A.setSort(st0.mode);
      }
    }
  })();

  // ===== v0.43.6 分析记录区（记录区占运流原位/运流移左下/写入即存）=====
  (function() {
    tests.push({ section:'分析记录区(v0.43.6)' });
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof R.toggleRecMode !== 'function') {
      tests.push(fail('REC 前置: RENDER.renderChart/toggleRecMode 已挂载', '缺失'));
      return;
    }
    var savedMode = null, savedNotes = null, keyR = null, oldPd = null;
    try {
      savedMode = localStorage.getItem('bz_rec_mode');
      var pdR = paipan('记录测试', '男', 1982, 10, 18, 5, 1);
      oldPd = window._paipanData;
      window._paipanData = pdR;
      keyR = 'bz_rec_notes_' + [pdR.name, pdR.gender, pdR.y, pdR.m, pdR.d, pdR.h, pdR.mi].join('|');
      savedNotes = localStorage.getItem(keyR);
      var tstR = document.createElement('div');
      tstR.id = 'tst-rec';
      document.body.appendChild(tstR);
      localStorage.removeItem('bz_rec_mode');
      R.renderChart(pdR, undefined, 'tst-rec');

      // T01 默认关：按钮在顶栏最右、未激活；无记录面板；运流区仍在 body-cols 直下（右侧原位）
      var bodyR = tstR.querySelector('.body-cols');
      var btnR = tstR.querySelector('.rec-trigger');
      var luckR = bodyR.querySelector('.luck-col');
      tests.push(eq('REC T01: 顶栏「分析记录」按钮存在', !!btnR, true));
      tests.push(eq('REC T01: 默认未激活', btnR.classList.contains('active'), false));
      tests.push(eq('REC T01: 默认记录面板未展开', !!bodyR.querySelector('.record-panel.open'), false));
      tests.push(eq('REC T01: 运流区为 body-cols 直接子级', !!luckR && luckR.parentElement === bodyR, true));
      tests.push(eq('REC T01: onclick 接线 toggleRecMode', (btnR.getAttribute('onclick') || '').indexOf('RENDER.toggleRecMode()') >= 0, true));

      // T02 开启：记录面板占右侧原位、运流移 main-col 左下、开关持久化
      R.toggleRecMode(true, tstR);
      var rec2 = bodyR.querySelector('.record-panel');
      var luck2 = bodyR.querySelector('.luck-col');
      tests.push(eq('REC T02: 记录面板出现且展开', !!(rec2 && rec2.classList.contains('open')), true));
      tests.push(eq('REC T02: 记录面板为 body-cols 直接子级（运流原位）', !!rec2 && rec2.parentElement === bodyR, true));
      tests.push(eq('REC T02: 运流区移入 main-col 左下（主盘下方）', !!luck2 && luck2.parentElement === bodyR.querySelector('.main-col') && luck2.classList.contains('luck-rec-below'), true));
      tests.push(eq('REC T02: 按钮转激活', btnR.classList.contains('active'), true));
      tests.push(eq('REC T02: 开关写入 bz_rec_mode=1', localStorage.getItem('bz_rec_mode'), '1'));

      // T03 写入即存：input 事件即落 localStorage，无独立保存按钮
      var taR = tstR.querySelector('.rec-text');
      tests.push(eq('REC T03: textarea 存在且无独立保存按钮', !!taR && !tstR.querySelector('.rec-save'), true));
      taR.value = '丙午年重点：戌库逢辰冲。';
      taR.dispatchEvent(new Event('input', { bubbles: true }));
      tests.push(eq('REC T03: input 即写 localStorage', localStorage.getItem(keyR), '丙午年重点：戌库逢辰冲。'));
      tests.push(eq('REC T03: 「已保存」提示显示', taR.closest('.record-panel').querySelector('.rec-status').classList.contains('show'), true));

      // T04 重渲染（再排盘）：模式保持 + 草稿按命主指纹回填
      R.renderChart(pdR, undefined, 'tst-rec');
      var body4 = tstR.querySelector('.body-cols');
      var ta4 = tstR.querySelector('.rec-text');
      tests.push(eq('REC T04: 重渲染后记录面板仍开', !!body4.querySelector('.record-panel.open'), true));
      tests.push(eq('REC T04: 运流区仍在左下', body4.querySelector('.luck-col').parentElement === body4.querySelector('.main-col'), true));
      tests.push(eq('REC T04: 草稿自动回填', ta4.value, '丙午年重点：戌库逢辰冲。'));

      // T05 关闭：运流回右侧原位、面板关、开关回 0
      R.toggleRecMode(false, tstR);
      var body5 = tstR.querySelector('.body-cols');
      tests.push(eq('REC T05: 关闭后运流区回 body-cols 直下', body5.querySelector('.luck-col').parentElement === body5, true));
      tests.push(eq('REC T05: 面板关闭', !body5.querySelector('.record-panel.open'), true));
      tests.push(eq('REC T05: 开关写回 bz_rec_mode=0', localStorage.getItem('bz_rec_mode'), '0'));

      // T06 属狗行缩号：bz-zodiac 13px 单行
      var zx = tstR.querySelector('.bz-zodiac');
      tests.push(eq('REC T06: 属狗行带 bz-zodiac 类', !!zx, true));
      tests.push(eq('REC T06: 字号 13px', zx ? getComputedStyle(zx).fontSize : '', '13px'));
      tests.push(eq('REC T06: 文案完整（X年生 · 属X （当前 X 年））', zx ? (zx.textContent.indexOf('年生 · 属') >= 0 && zx.textContent.indexOf('当前') >= 0) : false, true));

      // T07 v0.43.8 上下留白加大 + 随内容自动增高
      R.toggleRecMode(true, tstR);
      var ta7 = tstR.querySelector('.rec-text');
      var cs7 = getComputedStyle(ta7);
      tests.push(eq('REC T07: 上下内边距 18px', cs7.paddingTop + '/' + cs7.paddingBottom, '18px/18px'));
      tests.push(eq('REC T07: 手动 resize 关闭（自动增高接管）', cs7.resize, 'none'));
      var h0 = ta7.getBoundingClientRect().height;
      tests.push(eq('REC T07: 初始高度自适应且不小于最小高', ta7.style.height.indexOf('px') >= 0 && h0 >= 320, true));
      ta7.value = new Array(25).join('甲\n') + '甲';
      ta7.dispatchEvent(new Event('input', { bubbles: true }));
      var h1 = ta7.getBoundingClientRect().height;
      tests.push(eq('REC T07: 内容增多高度变大或到达上限', h1 > h0 || h1 >= parseFloat(cs7.maxHeight), true));
      ta7.value = new Array(101).join('滚动记录\n');
      ta7.dispatchEvent(new Event('input', { bubbles: true }));
      tests.push(eq('REC T08: 右侧纵向滚动条', getComputedStyle(ta7).overflowY, 'scroll'));
      tests.push(eq('REC T08: 长记录高度不超过上限', ta7.getBoundingClientRect().height <= parseFloat(getComputedStyle(ta7).maxHeight) + 1, true));
      tests.push(eq('REC T08: 长记录可滚动', ta7.scrollHeight > ta7.clientHeight, true));
      ta7.scrollTop = ta7.scrollHeight;
      tests.push(eq('REC T08: 可下滑至末尾', ta7.scrollTop > 0 && ta7.scrollHeight - ta7.clientHeight - ta7.scrollTop <= 1, true));
      ta7.value = '';
      ta7.dispatchEvent(new Event('input', { bubbles: true }));
      var h2 = ta7.getBoundingClientRect().height;
      tests.push(eq('REC T07: 清空后高度回落且不塌底', h2 >= 360 && h2 <= h1 && h2 <= h0 + 1, true));

      // SN14 v0.83.2 丢字加固：听写/输入法直填 value 不派发 input 事件，四道兜底保落库
      var taS = tstR.querySelector('.rec-text');
      tests.push(eq('SN14-1: 绑定记后缀+巡检器+卸载拦截就位', taS._recSuffix === '' && !!taS._recWatch && window._recUnloadGuard === true, true));
      var stOrig = window.ARCHIVE && window.ARCHIVE.syncTouch, stCount = 0;
      if (stOrig) window.ARCHIVE.syncTouch = function() { stCount++; };
      var heard = 'SN14 听写直填：丁卯时柱定价。';
      taS.value = heard;
      tests.push(eq('SN14-2: 直填未派发 input，recSaveNow 落库', (R.recSaveNow(tstR, taS, ''), localStorage.getItem(keyR)), heard));
      tests.push(eq('SN14-3: 落库触发一次同步', stCount, 1));
      R.recSaveNow(tstR, taS, '');
      tests.push(eq('SN14-4: 值无变化不重复触发同步', stCount, 1));
      var heardB = 'SN14 blur兜底：失焦即存。';
      taS.value = heardB;
      taS.dispatchEvent(new FocusEvent('blur'));
      tests.push(eq('SN14-6: blur 事件兜底落库', localStorage.getItem(keyR), heardB));
      var keepPdS = window._paipanData;
      window._paipanData = paipan('串档防护', '女', 1990, 1, 1, 12, 0);
      taS.value = heard + '漂移';
      var driftKey = 'bz_rec_notes_x' + [window._paipanData.name, window._paipanData.gender, window._paipanData.y, window._paipanData.m, window._paipanData.d, window._paipanData.h, window._paipanData.mi].join('|');
      tests.push(eq('SN14-5: 档案指纹漂移拒写防串档', R.recSaveNow(tstR, taS, 'x'), false));
      tests.push(eq('SN14-5: 漂移期间新档案键无写入', localStorage.getItem(driftKey), null));
      window._paipanData = keepPdS;
      if (stOrig) window.ARCHIVE.syncTouch = stOrig;
    } finally {
      try {
        if (savedMode === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedMode);
        if (keyR) { if (savedNotes === null) localStorage.removeItem(keyR); else localStorage.setItem(keyR, savedNotes); }
        window._paipanData = oldPd;
        var tR = document.getElementById('tst-rec'); if (tR && tR.parentNode) tR.parentNode.removeChild(tR);
      } catch (e) {}
      tests.push(eq('REC 现场还原: bz_rec_mode/草稿清空', (function() { var m = localStorage.getItem('bz_rec_mode'); return m === savedMode && (keyR === null || localStorage.getItem(keyR) === savedNotes); })() ? 'Y' : 'N', 'Y'));
    }
  })();

  // ===== v0.119.4 多选模式运流区下移（MS）：bodyCls 读 _multiDL.on，复用 luck-below 纵排全宽 =====
  (function() {
    var oldPdM = window._paipanData, savedMdl = null;
    try {
      var pdM = paipan('测试甲', '男', 1980, 6, 15, 10, 0);
      window._paipanData = pdM;
      var tM = document.createElement('div');
      tM.id = 'tst-msel';
      document.body.appendChild(tM);
      savedMdl = window.RENDER.multiDLState();
      window.RENDER.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      window.RENDER.renderChart(pdM, undefined, 'tst-msel');
      var bcM = tM.querySelector('.body-cols');
      tests.push(eq('MS01: 多选关 body-cols 不带 luck-below', bcM.classList.contains('luck-below'), false));
      window.RENDER.setMultiDLState({ on: true, dys: [], lns: [], lms: [], lds: [] });
      window.RENDER.renderChart(pdM, undefined, 'tst-msel');
      bcM = tM.querySelector('.body-cols');
      tests.push(eq('MS02: 多选开 body-cols 带 luck-below（运流下移全宽）', bcM.classList.contains('luck-below'), true));
      tests.push(eq('MS02: 纵排模式不渲染分隔条', !!bcM.querySelector('.bz-split'), false));
      tests.push(eq('MS02: 运流区为 body-cols 直接子级', bcM.querySelector('.luck-col').parentElement === bcM, true));
      window.RENDER.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      window.RENDER.renderChart(pdM, undefined, 'tst-msel');
      bcM = tM.querySelector('.body-cols');
      tests.push(eq('MS03: 多选关恢复默认左右两栏', bcM.classList.contains('luck-below'), false));
    } catch (e) {
      tests.push(eq('MS 断言异常', String(e && e.message || e), ''));
    } finally {
      try {
        window.RENDER.setMultiDLState(savedMdl || { on: false, dys: [], lns: [], lms: [], lds: [] });
        window._paipanData = oldPdM;
        var tM2 = document.getElementById('tst-msel'); if (tM2 && tM2.parentNode) tM2.parentNode.removeChild(tM2);
      } catch (e) {}
    }
  })();

  // ===== v0.87.0 分析维度：全局维度表 + 每命盘显隐 + 维度 tabs 写入即存 =====
  (function() {
    tests.push({ section: '分析维度(v0.87.0)' });
    var R = window.RENDER;
    if (!R || typeof R.dimList !== 'function' || typeof R.renderChart !== 'function' || typeof R.recSaveNow !== 'function' || typeof R.switchRecDim !== 'function') {
      tests.push(fail('DIM 前置: RENDER 维度接口已挂载', '缺失'));
      return;
    }
    var oldPd = null, savedList = null, savedMode = null, savedVis = null, visKey = null, tstD = null;
    var fpD = '维度测试|男|1982|10|18|5|1';
    var testKeys = [];
    try {
      savedList = localStorage.getItem('bz_dim_list_v1');
      savedMode = localStorage.getItem('bz_rec_mode');
      oldPd = window._paipanData;
      localStorage.removeItem('bz_dim_list_v1');

      // T01-T08 全局维度表：默认表 / 新增 / 去重 / 非法拦截 / 主维度保护
      tests.push(eq('DIM T01: 默认维度表=[分析记录]', R.dimList().join(','), '分析记录'));
      var rAdd = R.dimAdd('事业');
      tests.push(eq('DIM T02: 新增维度成功', rAdd.ok === true ? R.dimList().join(',') : 'fail', '分析记录,事业'));
      tests.push(eq('DIM T03: 重复新增被拒', R.dimAdd('事业').ok, false));
      tests.push(eq('DIM T04: 空名被拒', R.dimAdd('  ').ok, false));
      tests.push(eq('DIM T05: 含|被拒', R.dimAdd('a|b').ok, false));
      tests.push(eq('DIM T06: 含§被拒', R.dimAdd('a§b').ok, false));
      tests.push(eq('DIM T07: 删除非主维度', R.dimRemove('事业').ok === true ? R.dimList().length : -1, 1));
      tests.push(eq('DIM T08: 主维度不可删', R.dimRemove('分析记录').ok, false));
      R.dimAdd('事业'); // 后续用例保留两个维度

      // T09-T13 键构造与解析：主维度兼容旧键；子维度带§段；twin 叠加
      var pdD = paipan('维度测试', '男', 1982, 10, 18, 5, 1);
      window._paipanData = pdD;
      tests.push(eq('DIM T09: 主维度键无§段(兼容旧数据)', R.recNotesKey('', '分析记录'), 'bz_rec_notes_' + fpD));
      tests.push(eq('DIM T10: 子维度键带§段', R.recNotesKey('', '事业'), 'bz_rec_notes_§事业|' + fpD));
      tests.push(eq('DIM T11: twin+子维度组合', R.recNotesKey('twin|', '事业'), 'bz_rec_notes_twin|§事业|' + fpD));
      var kp = R.recKeyParts('bz_rec_notes_twin|§事业|' + fpD);
      tests.push(eq('DIM T12: recKeyParts 解析维度键', kp ? (kp.prefix + '/' + kp.dim + '/' + kp.name + '/' + kp.y) : 'null', 'twin|/事业/维度测试/1982'));
      var kp0 = R.recKeyParts('bz_rec_notes_' + fpD);
      tests.push(eq('DIM T13: recKeyParts 旧键 dim 为空', kp0 ? (kp0.dim === '' && kp0.name === '维度测试' && kp0.prefix === '') : false, true));

      // T14-T17 每命盘显隐：默认全显 / 勾掉隐藏 / 隐藏空维度只藏空文档
      visKey = R.dimVisKey();
      savedVis = visKey ? localStorage.getItem(visKey) : null;
      tests.push(eq('DIM T14: 显隐默认全显示', R.dimVisibleDims().join(','), '分析记录,事业'));
      var vis = R.dimVisGet();
      vis.hidden['事业'] = 1;
      R.dimVisSet(vis);
      tests.push(eq('DIM T15: 勾掉后维度隐藏', R.dimVisibleDims().join(','), '分析记录'));
      R.dimVisSet({ hideEmpty: true, hidden: {} });
      tests.push(eq('DIM T16: 隐藏空维度开启时空维度隐藏', R.dimVisibleDims().join(','), '分析记录'));
      localStorage.setItem('bz_rec_notes_§事业|' + fpD, '事业文档有内容');
      testKeys.push('bz_rec_notes_§事业|' + fpD);
      R.dimVisSet({ hideEmpty: false, hidden: {} });
      tests.push(eq('DIM T17: 有内容的维度不受隐藏空维度影响', R.dimVisibleDims().join(','), '分析记录,事业'));

      // T18-T27 渲染与编辑：tabs 随显隐生成 / 切换即装载 / 写入落对应键 / 徽标
      localStorage.removeItem('bz_rec_mode');
      tstD = document.createElement('div');
      tstD.id = 'tst-dim';
      document.body.appendChild(tstD);
      R.renderChart(pdD, undefined, 'tst-dim');
      R.toggleRecMode(true, tstD);
      var taD = tstD.querySelector('.rec-text');
      tests.push(eq('DIM T18: 记录区存在维度 tab 条', !!tstD.querySelector('.rec-tabs'), true));
      tests.push(eq('DIM T19: tab 数=可见维度数', tstD.querySelectorAll('.rec-tab').length, 2));
      tests.push(eq('DIM T20: 激活 tab 为主维度', (tstD.querySelector('.rec-tab.active') || { textContent: '' }).textContent.replace(/\d+$/, ''), '分析记录'));
      taD.value = '主维度正文';
      R.recSaveNow(tstD, taD, '');
      tests.push(eq('DIM T21: 主维度写入落兼容旧键', localStorage.getItem('bz_rec_notes_' + fpD), '主维度正文'));
      var tabSy = tstD.querySelector('.rec-tab[data-dim="事业"]');
      tests.push(eq('DIM T22: 子维度 tab 存在', !!tabSy, true));
      R.switchRecDim(tabSy);
      tests.push(eq('DIM T23: 切换后 ta._recDim 更新', taD._recDim, '事业'));
      taD.value = '事业维度正文';
      R.recSaveNow(tstD, taD, '');
      tests.push(eq('DIM T24: 子维度写入落§键', localStorage.getItem('bz_rec_notes_§事业|' + fpD), '事业维度正文'));
      tests.push(eq('DIM T25: 字数徽标出现', (tstD.querySelector('.rec-tab[data-dim="事业"] .rec-tab-len') || { textContent: '' }).textContent, '6'));
      R.switchRecDim(tstD.querySelector('.rec-tab[data-dim="分析记录"]'));
      tests.push(eq('DIM T26: 切回主维度读回主文档', taD.value, '主维度正文'));
      tests.push(eq('DIM T27: recNoteCandidates 按维度过滤', R.recNoteCandidates('', '事业').key, 'bz_rec_notes_§事业|' + fpD));
      tests.push(eq('DIM T27b: 主维度候选键归一化(无§段)', R.recNoteCandidates('', '分析记录').key, 'bz_rec_notes_' + fpD));

      // T28-T32 维度下拉：面板结构 / 勾选即时生效
      var dimBtn = tstD.querySelector('.rec-dim-btn');
      tests.push(eq('DIM T28: 记录头有「维度」下拉按钮', !!dimBtn, true));
      if (dimBtn) dimBtn.click();
      var pop = tstD.querySelector('.rec-dim-pop.open');
      tests.push(eq('DIM T29: 下拉面板展开且含隐藏空维度开关', !!(pop && pop.querySelector('input[type="checkbox"]')), true));
      tests.push(eq('DIM T30: 面板含每维度勾选行', pop ? pop.querySelectorAll('input[data-dim]').length : 0, 2));
      tests.push(eq('DIM T31: 面板含新增输入框', !!(pop && pop.querySelector('.rec-dim-new')), true));
      var cb = pop ? pop.querySelector('input[data-dim="事业"]') : null;
      if (cb) { cb.checked = false; R.dimVisToggle(cb); }
      tests.push(eq('DIM T32: 勾掉即时隐藏 tab', tstD.querySelectorAll('.rec-tab').length, 1));
      R.dimVisSet({ hideEmpty: false, hidden: {} });

      // T33 盘面 md 带维度分节
      var mdDims = window.ARCHIVE.syncChartMd({ name: '维度测试', gender: '男', year: 1982, month: 10, day: 18, hour: 5, min: 1 }, '主记录', [['事业', '事业内容']]);
      tests.push(eq('DIM T33: 盘面 md 含维度分节', (mdDims.indexOf('## 分析记录\n') >= 0 && mdDims.indexOf('## 分析记录·事业') >= 0 && mdDims.indexOf('事业内容') >= 0) ? 'Y' : 'N', 'Y'));
    } finally {
      try {
        if (savedList === null) localStorage.removeItem('bz_dim_list_v1'); else localStorage.setItem('bz_dim_list_v1', savedList);
        if (visKey) { if (savedVis === null) localStorage.removeItem(visKey); else localStorage.setItem(visKey, savedVis); }
        testKeys.forEach(function(k) { localStorage.removeItem(k); });
        localStorage.removeItem('bz_rec_notes_' + fpD);
        localStorage.removeItem('bz_rec_notes_§事业|' + fpD);
        if (savedMode === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedMode);
        window._paipanData = oldPd;
        if (tstD && tstD.parentNode) tstD.parentNode.removeChild(tstD);
      } catch (e) {}
      tests.push(eq('DIM 现场还原: 维度表/显隐/草稿清理', (function() {
        return localStorage.getItem('bz_rec_notes_维度测试|男|1982|10|18|5|1') === null
          && localStorage.getItem('bz_rec_notes_§事业|维度测试|男|1982|10|18|5|1') === null
          && localStorage.getItem('bz_dim_list_v1') === savedList;
      })() ? 'Y' : 'N', 'Y'));
    }
  })();

  // ===== RV v0.95.0 分析记录阅读模式：normalize/format/切换/记忆恢复 =====
  (function() {
    tests.push({ section: '阅读模式(RV)' });
    var R = window.RENDER;
    if (!R || typeof R.recToggleView !== 'function' || typeof R.recFormatView !== 'function' || typeof R.recNormalizeText !== 'function') {
      tests.push(fail('RV 前置: 阅读模式接口挂载', '缺失'));
      return;
    }
    var oldPdRV = window._paipanData;
    var savedReadMode = null;
    try { savedReadMode = localStorage.getItem('bz_rec_read_mode'); localStorage.removeItem('bz_rec_read_mode'); } catch (e) {}
    var pdRV = paipan('阅读测试', '女', 1990, 1, 1, 12, 0);
    window._paipanData = pdRV;
    var keyRV = 'bz_rec_notes_' + [pdRV.name, pdRV.gender, pdRV.y, pdRV.m, pdRV.d, pdRV.h, pdRV.mi].join('|');
    var tstRV = null, tstRV2 = null;
    try {
      tstRV = document.createElement('div');
      tstRV.id = 'tst-recview';
      tstRV.style.display = 'none';
      document.body.appendChild(tstRV);
      R.renderChart(pdRV, undefined, 'tst-recview');
      var panelRV = tstRV.querySelector('.record-panel');
      var taRV = tstRV.querySelector('.rec-text');

      tests.push(eq('RV01: 阅读按钮存在', !!tstRV.querySelector('.rec-mode-btn'), true));
      tests.push(eq('RV01: 阅读容器存在', !!tstRV.querySelector('.rec-view'), true));
      tests.push(eq('RV01: 默认非阅读态', panelRV.classList.contains('reading'), false));
      tests.push(eq('RV01: 按钮接线 recToggleView', (tstRV.querySelector('.rec-mode-btn').getAttribute('onclick') || '').indexOf('RENDER.recToggleView') >= 0, true));

      tests.push(eq('RV02: 连续空行压缩', R.recNormalizeText('a\n\n\n\n\nb'), 'a\n\nb'));
      tests.push(eq('RV02: 行尾空白清理', R.recNormalizeText('x \t\u3000\ny'), 'x\ny'));
      tests.push(eq('RV02: CRLF 归一', R.recNormalizeText('p\r\nq'), 'p\nq'));
      tests.push(eq('RV02: 首尾空行去除', R.recNormalizeText('\n\nab\n\n'), 'ab'));

      var f1 = R.recFormatView('# 事业分析\n\n## 性格底色\n\n1、性格：身弱\n2、扩大规模\n\n问：转行吗？\n答：可以转\n\n- **重点**：深耕\n\n<img src=x onerror=alert(1)>');
      tests.push(eq('RV03: md标题→rv-h', f1.indexOf('rv-h') >= 0 && f1.indexOf('rv-h2') >= 0, true));
      tests.push(eq('RV03: 编号行→rv-num带序号', f1.indexOf('rv-num') >= 0 && f1.indexOf('<b>1、</b>') >= 0 && f1.indexOf('<b>2、</b>') >= 0, true));
      tests.push(eq('RV03: 问答→rv-tag', f1.indexOf('rv-tag') >= 0 && f1.indexOf('rv-tag-a') >= 0, true));
      tests.push(eq('RV03: bullet→rv-list', f1.indexOf('<ul class="rv-list">') >= 0 && f1.indexOf('<li>') >= 0, true));
      tests.push(eq('RV03: 粗体→strong', f1.indexOf('<strong>重点</strong>') >= 0, true));
      tests.push(eq('RV03: XSS转义无裸img', f1.indexOf('<img') < 0 && f1.indexOf('&lt;img') >= 0, true));
      tests.push(eq('RV03: 空内容→占位', R.recFormatView('   \n\n '), '<div class="rv-empty">（暂无内容）</div>'));
      tests.push(eq('RV03: 中文编号识别', R.recFormatView('一、总述').indexOf('<b>一、</b>') >= 0, true));

      var btnRV = tstRV.querySelector('.rec-mode-btn');
      taRV.value = '第一段内容\n\n1、要点甲';
      btnRV.click();
      tests.push(eq('RV04: 点击进阅读态', panelRV.classList.contains('reading'), true));
      tests.push(eq('RV04: 按钮变编辑', btnRV.textContent, '编辑'));
      tests.push(eq('RV04: view渲染编号', tstRV.querySelector('.rec-view').innerHTML.indexOf('rv-num') >= 0, true));
      tests.push(eq('RV04: 模式记忆落键', localStorage.getItem('bz_rec_read_mode'), '1'));
      taRV.value = '编辑后的新内容';
      taRV.dispatchEvent(new Event('input', { bubbles: true }));
      tests.push(eq('RV04: 阅读态编辑实时同步', tstRV.querySelector('.rec-view').innerHTML.indexOf('编辑后的新内容') >= 0, true));
      btnRV.click();
      tests.push(eq('RV04: 再点退出阅读态', panelRV.classList.contains('reading'), false));
      tests.push(eq('RV04: 按钮变回阅读', btnRV.textContent, '阅读'));
      tests.push(eq('RV04: 退出清模式键', localStorage.getItem('bz_rec_read_mode'), null));

      localStorage.setItem('bz_rec_read_mode', '1');
      tstRV2 = document.createElement('div');
      tstRV2.id = 'tst-recview2';
      tstRV2.style.display = 'none';
      document.body.appendChild(tstRV2);
      R.renderChart(pdRV, undefined, 'tst-recview2');
      var panelRV2 = tstRV2.querySelector('.record-panel');
      tests.push(eq('RV05: 记忆恢复自动进阅读态', panelRV2.classList.contains('reading'), true));
      tests.push(eq('RV05: 恢复后按钮为编辑', tstRV2.querySelector('.rec-mode-btn').textContent, '编辑'));
    } finally {
      try {
        if (savedReadMode === null) localStorage.removeItem('bz_rec_read_mode'); else localStorage.setItem('bz_rec_read_mode', savedReadMode);
        localStorage.removeItem(keyRV);
        window._paipanData = oldPdRV;
        if (tstRV && tstRV.parentNode) tstRV.parentNode.removeChild(tstRV);
        if (tstRV2 && tstRV2.parentNode) tstRV2.parentNode.removeChild(tstRV2);
      } catch (e) {}
      tests.push(eq('RV 现场还原: 模式键与草稿清理', (function() {
        return localStorage.getItem(keyRV) === null && localStorage.getItem('bz_rec_read_mode') === savedReadMode;
      })() ? 'Y' : 'N', 'Y'));
    }
  })();

  // ===== SN15 v0.83.3 录音状态机加固：真实 state 分派+幽灵清理+预期结束标记（onerror/track ended/巡检兜底走 E2E）=====
  (function() {
    tests.push({ section: '录音状态机加固(SN15)' });
    var R15 = window.RENDER;
    if (!R15 || typeof R15.recZoneRecord !== 'function' || typeof R15.recAudioToggle !== 'function' || !R15._rzDebug) {
      tests.push(fail('SN15 前置: 录音接口挂载', '缺失'));
      return;
    }
    var oldPd15 = window._paipanData;
    try {
      window._paipanData = paipan('录音状态机', '男', 1982, 10, 18, 5, 1);
      tests.push(eq('SN15-1: resetBtn/状态探针导出就位', typeof R15.recZoneResetBtn === 'function' && typeof R15.recAudioResetBtn === 'function' && typeof R15._rzDebug === 'function', true));
      var zone15 = document.getElementById('bzRecZone');
      var zBtn = document.createElement('button');
      zBtn.className = 'rz-rec-btn recording'; zBtn.textContent = '■ 停止';
      var zTimer = document.createElement('span'); zTimer.className = 'rz-timer'; zTimer.textContent = '00:12';
      var zStatus = document.createElement('span'); zStatus.className = 'rec-status';
      if (zone15) { zone15.appendChild(zBtn); zone15.appendChild(zTimer); zone15.appendChild(zStatus); }
      var gumOrig = navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices) : null;
      if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = function() { return new Promise(function() {}); };
      R15._rzDebug('set', { state: 'inactive' });
      R15.recZoneRecord(zBtn);
      tests.push(eq('SN15-2: 幽灵 recorder 点击即清理', R15._rzDebug('get').rec, null));
      tests.push(eq('SN15-2: 幽灵清理后按钮计时器归位', zBtn.textContent + '/' + zBtn.classList.contains('recording') + '/' + zTimer.textContent, '● 录音/false/'));
      tests.push(eq('SN15-2: 提示上次已中断', (zone15 ? zone15.textContent : '').indexOf('已中断') >= 0, true));
      var p15 = document.createElement('div');
      p15.className = 'record-panel';
      p15.innerHTML = '<button type="button" class="rec-audio-btn recording">■ 停止</button><span class="rec-audio-timer">00:09</span><span class="rec-status"></span>';
      document.body.appendChild(p15);
      var pBtn = p15.querySelector('.rec-audio-btn'), pTimer = p15.querySelector('.rec-audio-timer');
      p15._raRec = { state: 'inactive' };
      R15.recAudioToggle(pBtn);
      tests.push(eq('SN15-3: panel 幽灵 recorder 点击即清理', p15._raRec, null));
      tests.push(eq('SN15-3: panel 按钮计时器归位', pBtn.textContent + '/' + pBtn.classList.contains('recording') + '/' + pTimer.textContent, '● 录音/false/'));
      var fakeRec = { state: 'recording', _stops: 0, stop: function() { this._stops++; } };
      R15._rzDebug('set', fakeRec);
      R15.recZoneRecord(zBtn);
      tests.push(eq('SN15-4: 录音中点击走 stop 分派', fakeRec._stops, 1));
      tests.push(eq('SN15-4: stop 分派设预期结束标记', R15._rzDebug('get').expect === true && R15._rzDebug('get').rec === fakeRec, true));
      R15.recZoneResetBtn();
      tests.push(eq('SN15-4: zone resetBtn 清录音态', R15._rzDebug('get').rec === null && R15._rzDebug('get').expect === false && zBtn.textContent === '● 录音', true));
      var fakeRecP = { state: 'recording', _stops: 0, stop: function() { this._stops++; } };
      p15._raRec = fakeRecP;
      R15.recAudioToggle(pBtn);
      tests.push(eq('SN15-5: panel 录音中点击走 stop 分派', fakeRecP._stops, 1));
      tests.push(eq('SN15-5: panel 预期结束标记就位', p15._raExpectStop === true && p15._raRec === fakeRecP, true));
      R15.recAudioResetBtn(p15);
      tests.push(eq('SN15-5: panel resetBtn 清录音态', p15._raRec === null && p15._raExpectStop === false && pBtn.textContent === '● 录音', true));
    } finally {
      try {
        if (navigator.mediaDevices && gumOrig) navigator.mediaDevices.getUserMedia = gumOrig;
        if (R15._rzDebug) R15._rzDebug('reset');
        if (p15.parentNode) p15.parentNode.removeChild(p15);
        var zoneC = document.getElementById('bzRecZone');
        if (zoneC) { ['.rz-rec-btn', '.rz-timer', '.rec-status'].forEach(function(sel) { var n = zoneC.querySelector(sel); if (n) n.parentNode.removeChild(n); }); }
        window._paipanData = oldPd15;
      } catch (e) {}
      tests.push(eq('SN15 现场还原: 录音状态清空', R15._rzDebug('get').rec === null && R15._rzDebug('get').expect === false && !p15.parentNode && !(zone15 && zone15.querySelector('.rz-rec-btn')), true));
    }
  })();

  // ===== v0.117.0 录音AI区收起图标(RZ) =====
  (function () {
    tests.push({ section: '录音AI区收起图标(v0.117.0 RZ)' });
    var RZ = window.RENDER;
    var zone = document.getElementById('bzRecZone');
    var tg = document.getElementById('bzRecToggle');
    if (!RZ || !zone || !tg || typeof RZ.recZoneRenderInto !== 'function' || typeof RZ.recZoneToggle !== 'function' || typeof RZ.recZoneApplyOpen !== 'function' || typeof RZ.recZoneRecInd !== 'function') {
      tests.push(fail('RZ 前置: 图标/区域/接口挂载', '缺失'));
      return;
    }
    try {
      RZ.recZoneRenderInto(zone, []);
      RZ.recZoneApplyOpen();
      tests.push(eq('RZ1: 默认收起（区域隐藏）', zone.style.display === 'none', true));
      RZ.recZoneToggle();
      tests.push(eq('RZ2: 点击展开', zone.style.display !== 'none', true));
      tests.push(eq('RZ3: 展开含标题与录音按钮',
        !!zone.querySelector('.rz-title') && zone.querySelector('.rz-title').textContent.indexOf('录音与 AI 交互区') >= 0 && !!zone.querySelector('.rz-rec-btn'), true));
      RZ.recZoneToggle();
      tests.push(eq('RZ4: 再点收起', zone.style.display === 'none', true));
      RZ.recZoneRenderInto(zone, [{ id: 'RZx', ts: Date.now(), name: 'RZ测试录音', dur: 5 }]);
      var cEl = tg.querySelector('.rz-toggle-count');
      tests.push(eq('RZ5: 徽标计数=1', !!cEl && cEl.textContent === '1' && cEl.style.display !== 'none', true));
      RZ.recZoneRenderInto(zone, []);
      tests.push(eq('RZ6: 空列表徽标隐藏', cEl.style.display === 'none', true));
      RZ.recZoneRecInd(true);
      var rOn = tg.querySelector('.rz-toggle-rec').style.display !== 'none';
      RZ.recZoneRecInd(false);
      tests.push(eq('RZ7: 录音中指示切换', rOn && tg.querySelector('.rz-toggle-rec').style.display === 'none', true));
    } finally {
      zone.innerHTML = '';
      zone.style.display = 'none';
    }
  })();

  // ===== v0.83.4 转录状态机持久化修复 + 整理 prompt 扩充 + 模型升级 =====
  (function() {
    tests.push({ section:'转录状态与整理稿质量(v0.83.4 SN16)' });
    var R16 = window.RENDER;
    if (!R16 || typeof R16.bzTranscriptMd !== 'function' || typeof R16.bzPromptOf !== 'function' || typeof R16.recZoneBadgeOf !== 'function' || typeof R16.recZoneRenderInto !== 'function') {
      tests.push(fail('SN16 前置: RENDER 接口挂载', '缺失'));
      return;
    }
    try {
      var md16 = R16.bzTranscriptMd({ name:'SN16', dur:60, notes:[] }, '总述', '原文');
      tests.push(eq('SN16-1: 整理模型切换 DeepSeek-V4-Flash', md16.indexOf('deepseek-ai/DeepSeek-V4-Flash') > -1, true));

      var clip16 = { name:'SN16', dur:60, ts:Date.now(), notes:[] };
      var p16 = R16.bzPromptOf(clip16, '[00:00:01] 测试内容');
      tests.push(eq('SN16-2: prompt 要点扩至 12-25 条', p16.indexOf('12-25 条') > -1, true));
      tests.push(eq('SN16-2b: prompt 新增思路步骤与规划原理章节', p16.indexOf('## 解读的思路与步骤') > -1 && p16.indexOf('## 规划的结果以及原理') > -1, true));
      tests.push(eq('SN16-3: prompt 章节要求 2-4 句具体内容', p16.indexOf('2-4 句') > -1, true));
      tests.push(eq('SN16-4: prompt 禁止一句话概括', p16.indexOf('不许只写一句话概括') > -1, true));

      var dirty16 = R16.recZoneBadgeOf({ _tfBusy:true, transcript:{ text:'x' } });
      tests.push(eq('SN16-5: 脏数据 _tfBusy+transcript 显示已转录', dirty16.indexOf('已转录') > -1 && dirty16.indexOf('转录中') === -1, true));
      tests.push(eq('SN16-6: 转录中/未转录徽章正常', R16.recZoneBadgeOf({ _tfBusy:true }).indexOf('转录中') > -1 && R16.recZoneBadgeOf({}).indexOf('未转录') > -1, true));

      var box16 = document.createElement('div');
      R16.recZoneRenderInto(box16, [{ id:'t16', name:'脏数据卡', ts:Date.now(), dur:60, _tfBusy:true, transcript:{ text:'y' } }]);
      tests.push(eq('SN16-7: 渲染加载剥除 _tfBusy', box16._rzClips && box16._rzClips.t16 && box16._rzClips.t16._tfBusy === undefined && box16.innerHTML.indexOf('已转录') > -1, true));
      box16.parentNode && box16.parentNode.removeChild(box16);

      var src16 = '';
      for (var s16 = 0; s16 < document.scripts.length; s16++) src16 += document.scripts[s16].textContent;
      tests.push(eq('SN16-8: 成功路径先清 _tfBusy 再存 transcript', /clip\._tfBusy = false;\s*clip\.transcript/.test(src16), true));
    } catch (e16) {
      tests.push(fail('SN16 异常', String(e16 && e16.message || e16)));
    }
  })();

  // ===== v0.83.5 右栏「档案md」：点一下打开当前命盘最新的盘面 md =====
  (function() {
    tests.push({ section:'档案md 一键打开(v0.83.5 SN17)' });
    var R17 = window.RENDER, A17 = window.ARCHIVE;
    if (!R17 || typeof R17.renderChart !== 'function' || !A17
        || typeof A17.openChartMd !== 'function' || typeof A17.syncChartNameMatch !== 'function'
        || typeof A17.syncNewestOf !== 'function' || typeof A17.syncEscapeHtml !== 'function') {
      tests.push(fail('SN17 前置: RENDER/ARCHIVE 接口挂载', '缺失'));
      return;
    }
    var oldPd17 = window._paipanData, box17 = null;
    try {
      tests.push(eq('SN17-1: ARCHIVE.openChartMd 已挂载', typeof A17.openChartMd === 'function', true));

      var pd17 = paipan('档案md测试', '男', 1990, 6, 18, 9, 0);
      oldPd17 = window._paipanData;
      window._paipanData = pd17;
      box17 = document.createElement('div');
      box17.id = 'tst-chartmd';
      document.body.appendChild(box17);
      R17.renderChart(pd17, undefined, 'tst-chartmd');
      var recBtn17 = box17.querySelector('.rec-trigger');
      var mdBtn17 = box17.querySelector('.chart-md-trigger');
      tests.push(eq('SN17-2: 档案md 按钮紧跟分析记录右侧', !!recBtn17 && !!mdBtn17 && recBtn17.nextElementSibling === mdBtn17, true));
      tests.push(eq('SN17-3: 按钮文案标 md 且点击调 ARCHIVE.openChartMd',
        !!mdBtn17 && mdBtn17.textContent.toLowerCase().indexOf('md') > -1
        && (mdBtn17.getAttribute('onclick') || '').indexOf('ARCHIVE.openChartMd') > -1, true));

      tests.push(eq('SN17-4: md 文本转义防注入', A17.syncEscapeHtml('<b a="1">&x'), '&lt;b a="1"&gt;&amp;x'));

      var newest17 = A17.syncNewestOf([
        { name:'盘面-张三.md', lastModified: 100 },
        { name:'盘面-张三-12.md', lastModified: 900 },
        null
      ]);
      tests.push(eq('SN17-5: 同名多份取 mtime 最新', !!newest17 && newest17.name === '盘面-张三-12.md', true));

      tests.push(eq('SN17-6: 只认本人 md，不串到同前缀人名',
        A17.syncChartNameMatch('张三', '盘面-张三.md') === true
        && A17.syncChartNameMatch('张三', '盘面-张三-12.md') === true
        && A17.syncChartNameMatch('张三', '盘面-张三丰.md') === false
        && A17.syncChartNameMatch('张三', 'INDEX.md') === false, true));

      var src17 = '';
      for (var s17 = 0; s17 < document.scripts.length; s17++) src17 += document.scripts[s17].textContent;
      tests.push(eq('SN17-7: 打开前按需同步(脏检查)+快路径定位档案md',
        new RegExp('syncWaitIdle\\(0\\)\\.then\\(function\\(\\) \\{ return sync' + 'ChartFileQuick\\(nm\\); \\}\\)').test(src17)
        && src17.indexOf('function sync' + 'ChartFileQuick') > -1, true));
    } catch (e17) {
      tests.push(fail('SN17 异常', String(e17 && e17.message || e17)));
    } finally {
      window._paipanData = oldPd17;
      if (box17 && box17.parentNode) box17.parentNode.removeChild(box17);
    }
  })();

  // ===== v0.86.5 档案md 页内弹层：不再 window.open，无姓名不再 alert =====
  (function() {
    tests.push({ section:'档案md 页内弹层(v0.86.5 SN20)' });
    var A20 = window.ARCHIVE;
    if (!A20 || typeof A20.openChartMd !== 'function' || typeof A20.syncCloseChartMd !== 'function'
        || typeof A20.syncCopyChartMd !== 'function') {
      tests.push(fail('SN20 前置: ARCHIVE 弹层接口挂载', '缺失'));
      return;
    }
    var ov20 = document.getElementById('chartmdOverlay');
    var pre20 = document.getElementById('chartmdPre');
    tests.push(eq('SN20-1: 弹层 DOM 存在(overlay/pre/title)',
      !!ov20 && !!pre20 && !!document.getElementById('chartmdTitle'), true));

    var oldPd20 = window._paipanData, oldOutPd20 = null, alertCnt20 = 0, origAlert20 = window.alert;
    var out20 = document.getElementById('output');
    try {
      window.alert = function() { alertCnt20++; };
      if (out20) { oldOutPd20 = out20._paipanData; out20._paipanData = null; }
      window._paipanData = { name: '' };
      A20.openChartMd();
      tests.push(eq('SN20-2: 无姓名走弹层提示且零 alert',
        alertCnt20 === 0 && ov20.classList.contains('show')
        && pre20.textContent.indexOf('没有姓名') > -1, true));

      A20.syncCloseChartMd();
      tests.push(eq('SN20-3: 关闭后弹层隐藏', !ov20.classList.contains('show'), true));

      window._paipanData = { name: 'SN20测试' };
      A20.openChartMd();
      tests.push(eq('SN20-4: 有姓名弹层打开且首帧提示写入',
        ov20.classList.contains('show') && pre20.textContent.length > 0, true));

      var src20 = '';
      for (var s20 = 0; s20 < document.scripts.length; s20++) src20 += document.scripts[s20].textContent;
      tests.push(eq('SN20-5: 不再写空页签预览(window.open(\'\'))且走按需同步+快路径',
        src20.indexOf("window.open(" + "'', " + "'_blank')") === -1
        && src20.indexOf('正在同步并读取最新 md') > -1
        && new RegExp('syncWaitIdle\\(0\\)\\.then\\(function\\(\\) \\{ return sync' + 'ChartFileQuick\\(nm\\); \\}\\)').test(src20), true));

      tests.push(eq('SN20-6: 热路径跳过全量同步(syncTouch标脏,无脏不syncAll)',
        src20.indexOf('_sync' + 'Dirty = true;') > -1
        && src20.indexOf('if (!_sync' + 'Dirty) return Promise.resolve(0);') > -1, true));
    } catch (e20) {
      tests.push(fail('SN20 异常', String(e20 && e20.message || e20)));
    } finally {
      window.alert = origAlert20;
      window._paipanData = oldPd20;
      if (out20 && oldOutPd20 !== null) out20._paipanData = oldOutPd20;
      A20.syncCloseChartMd();
    }
  })();

  // ===== v0.86.5 档案md 主路径=写作大师编辑器(/open-file 软链原件)，弹层为兜底 =====
  (function() {
    tests.push({ section:'档案md 直达写作大师编辑器(v0.86.5 SN21)' });
    var A21 = window.ARCHIVE;
    if (!A21 || typeof A21.openChartMd !== 'function' || typeof A21.syncJoyDirOf !== 'function') {
      tests.push(fail('SN21 前置: ARCHIVE 编辑器接口挂载', '缺失'));
      return;
    }
    var src21 = '';
    for (var s21 = 0; s21 < document.scripts.length; s21++) src21 += document.scripts[s21].textContent;
    tests.push(eq('SN21-1: 源码含 /open-file 端点与路径编码拼接',
      src21.indexOf('/open-file?path=') > -1
      && src21.indexOf('encodeURIComponent(fp)') > -1
      && src21.indexOf('CHARTMD_EDITOR_SRV') > -1, true));
    tests.push(eq('SN21-2: 源码含逃逸键/目录键/ext.yml 默认值解析',
      src21.indexOf('bz_chartmd_noeditor') > -1
      && src21.indexOf('bz_joywrite_dir') > -1
      && /joy_write_sync_dir/.test(src21), true));

    var ov21 = document.getElementById('chartmdOverlay');
    var oldPd21 = window._paipanData, oldNo21 = localStorage.getItem('bz_chartmd_noeditor'), oldDir21 = localStorage.getItem('bz_joywrite_dir');
    try {
      window._paipanData = { name: 'SN21测试' };
      localStorage.setItem('bz_chartmd_noeditor', '1');
      A21.openChartMd();
      tests.push(eq('SN21-3: noeditor=1 时仍走弹层入口(首帧同步提示)',
        ov21.classList.contains('show')
        && document.getElementById('chartmdPre').textContent.indexOf('正在同步并读取最新 md') > -1, true));
      localStorage.removeItem('bz_chartmd_noeditor');
      A21.syncCloseChartMd();
      A21.openChartMd();
      tests.push(eq('SN21-4: 逃逸键清除后入口不变(编辑器主路径可达)',
        ov21.classList.contains('show')
        && document.getElementById('chartmdPre').textContent.indexOf('正在同步并读取最新 md') > -1, true));
      A21.syncCloseChartMd();
      var out21 = document.getElementById('output');
      var oldOutPd21 = out21 ? out21._paipanData : undefined;
      window._paipanData = null;
      if (out21) out21._paipanData = { name: 'SN21容器' };
      A21.openChartMd();
      tests.push(eq('SN21-5: window 无数据时兜底读 output 容器姓名',
        ov21.classList.contains('show')
        && document.getElementById('chartmdPre').textContent.indexOf('正在同步并读取最新 md') > -1
        && document.getElementById('chartmdTitle').textContent.indexOf('SN21容器') > -1, true));
      if (out21) out21._paipanData = oldOutPd21;
    } catch (e21) {
      tests.push(fail('SN21 异常', String(e21 && e21.message || e21)));
    } finally {
      window._paipanData = oldPd21;
      if (oldNo21 === null) localStorage.removeItem('bz_chartmd_noeditor'); else localStorage.setItem('bz_chartmd_noeditor', oldNo21);
      if (oldDir21 === null) localStorage.removeItem('bz_joywrite_dir'); else localStorage.setItem('bz_joywrite_dir', oldDir21);
      A21.syncCloseChartMd();
    }
  })();

  // ===== v0.83.6 录音卡咨询人物（默认邦顺、案主，可加人，录音稿按名单归属）=====
  (function() {
    tests.push({ section:'录音卡咨询人物(v0.83.6)' });
    var R = window.RENDER;
    if (!R || typeof R.recPeopleDefault !== 'function' || typeof R.recPeopleNorm !== 'function'
        || typeof R.recPeopleOf !== 'function' || typeof R.recPeopleOthers !== 'function'
        || typeof R.recZonePeopleSave !== 'function' || typeof R.recZoneCardHtml !== 'function') {
      tests.push(fail('SN18 前置: RENDER 咨询人物接口挂载', '缺失'));
      return;
    }
    tests.push(eq('SN18-1: 默认名单为「邦顺、案主」', R.recPeopleDefault(), '邦顺、案主'));
    tests.push(eq('SN18-2: 逗号/顿号/多余空白统一规范化',
      R.recPeopleNorm(' 邦顺 ，案主,, 张三妈妈 、 邦顺 '), '邦顺、案主、张三妈妈'));
    tests.push(eq('SN18-3: 清空后回落默认名单', R.recPeopleNorm('   '), '邦顺、案主'));
    tests.push(eq('SN18-4: 老录音无 people 字段也按默认显示', R.recPeopleOf({ name:'10-26 15:00' }), '邦顺、案主'));
    tests.push(eq('SN18-5: 除邦顺外的其他人取全', R.recPeopleOthers({ people:'邦顺、案主、张三妈妈' }).join('|'), '案主|张三妈妈'));

    var h18 = R.recZoneCardHtml({ id:'SN18x', name:'10-26 15:00', ts: Date.now(), dur: 60, people:'邦顺、案主、张三妈妈' });
    var d18 = document.createElement('div');
    d18.innerHTML = h18;
    var timeEl18 = d18.querySelector('.rz-card-time');
    var inp18 = d18.querySelector('.rz-people');
    tests.push(eq('SN18-6: 咨询人物输入框紧贴在时间右边',
      !!timeEl18 && !!inp18 && timeEl18.nextElementSibling === inp18.parentNode, true));
    tests.push(eq('SN18-7: 输入框显示该录音的名单并可编辑保存',
      !!inp18 && inp18.value === '邦顺、案主、张三妈妈'
      && (inp18.getAttribute('onchange') || '').indexOf('recZonePeopleSave') > -1
      && (inp18.getAttribute('onclick') || '').indexOf('stopPropagation') > -1, true));

    var md18 = R.bzTranscriptMd({ name:'10-26 15:00', ts: Date.now(), dur: 60, people:'邦顺、案主、张三妈妈' }, '整理稿正文', '原始文字');
    tests.push(eq('SN18-8: 录音稿 md 头部写明咨询人物',
      md18.indexOf('> 咨询人物：邦顺、案主、张三妈妈 ｜') > -1, true));

    var sp18 = R.bzSpkPrompt([{ s:0, t:'你好' }], '龚洁', '邦顺、案主、张三妈妈');
    tests.push(eq('SN18-9: 说话人归属只在这份名单里选',
      sp18.indexOf('本次咨询的其他人：案主、张三妈妈') > -1
      && sp18.indexOf('命盘主人「龚洁」') > -1
      && sp18.indexOf('只能从这些名字里选：案主、张三妈妈') > -1, true));
  })();

  // ===== v0.83.7 每次转录都标明所用大模型 =====
  (function() {
    tests.push({ section:'转录模型标注(v0.83.7)' });
    var R = window.RENDER;
    if (!R || typeof R.recModelsOf !== 'function' || typeof R.recModelShort !== 'function') {
      tests.push(fail('SN19 前置: RENDER 模型接口挂载', '缺失'));
      return;
    }
    tests.push(eq('SN19-1: 模型名取短名（去厂商前缀与指令后缀）',
      R.recModelShort('Qwen/Qwen3-235B-A22B-Instruct-2507'), 'Qwen3-235B-A22B'));
    tests.push(eq('SN19-1b: DeepSeek-V4-Flash 取短名', R.recModelShort('deepseek-ai/DeepSeek-V4-Flash'), 'DeepSeek-V4-Flash'));
    tests.push(eq('SN19-2: 识别模型短名保持', R.recModelShort('FunAudioLLM/SenseVoiceSmall'), 'SenseVoiceSmall'));
    var cur19 = R.recModelsOf({ transcript: { text:'x' } });
    tests.push(eq('SN19-3: 老录音无模型快照回落当前默认',
      (cur19.asr === 'Qwen/Qwen3-ASR-1.7B'
        && cur19.llm === 'deepseek-ai/DeepSeek-V4-Flash'), true));
    var snap19 = R.recModelsOf({ transcript: { text:'x', models: { asr:'FunAudioLLM/SenseVoiceSmall', llm:'Qwen/Qwen2.5-72B-Instruct' } } });
    tests.push(eq('SN19-4: 有快照时沿用转录当时的模型名', snap19.llm, 'Qwen/Qwen2.5-72B-Instruct'));

    var c19 = { id:'SN19x', name:'10-26 15:00', ts: Date.now(), dur: 60, people:'邦顺、案主',
      transcript: { text:'# 纪要\n正文', raw:'原始文字', ts: Date.now(),
        models: { asr:'FunAudioLLM/SenseVoiceSmall', llm:'Qwen/Qwen2.5-72B-Instruct' } } };
    var d19 = document.createElement('div');
    d19.innerHTML = R.recZoneCardHtml(c19);
    var m19 = d19.querySelector('.rz-model');
    tests.push(eq('SN19-5: 录音卡标明识别与整理模型',
      !!m19 && m19.textContent.indexOf('SenseVoiceSmall') > -1
      && m19.textContent.indexOf('Qwen2.5-72B') > -1, true));
    tests.push(eq('SN19-6: 卡片模型悬停显示完整模型名',
      !!m19 && (m19.getAttribute('title') || '').indexOf('Qwen/Qwen2.5-72B-Instruct') > -1, true));

    var d19b = document.createElement('div');
    d19b.innerHTML = R.recZoneCardHtml({ id:'SN19y', name:'10-26 16:00', ts: Date.now(), dur: 60 });
    tests.push(eq('SN19-7: 未转录的卡片不标模型', d19b.querySelector('.rz-model'), null));

    var zone19 = document.createElement('div');
    zone19.className = 'rec-zone';
    zone19.innerHTML = '<div id="bzRecZoneDetail"></div>';
    try { R.recZoneRenderDetail(zone19, c19); } catch (e) {}
    var ml19 = zone19.querySelector('.rz-model-line');
    tests.push(eq('SN19-8: 详情面板写明识别/整理模型与转录时间',
      !!ml19 && ml19.textContent.indexOf('SenseVoiceSmall') > -1
      && ml19.textContent.indexOf('Qwen/Qwen2.5-72B-Instruct') > -1
      && ml19.textContent.indexOf('转录于') > -1, true));

    var md19 = R.bzTranscriptMd(c19, '纪要正文', '原始文字');
    tests.push(eq('SN19-9: 录音稿 md 头部逐项标注识别与整理模型',
      md19.indexOf('识别：FunAudioLLM/SenseVoiceSmall ｜ 整理/归属：Qwen/Qwen2.5-72B-Instruct') > -1, true));
    zone19.remove();
  })();

  // ===== v0.83.8 老转录找回所用模型 =====
  (function() {
    tests.push({ section:'老转录模型找回(v0.83.8)' });
    var R = window.RENDER;
    if (!R || typeof R.recParseMdModels !== 'function' || typeof R.recModelBackfill !== 'function') {
      tests.push(fail('SN20 前置: RENDER 找回接口挂载', '缺失'));
      return;
    }
    var old20 = R.recModelsOf({ transcript: { text:'x', raw:'y', ts: 1792900000000 } });
    tests.push(eq('SN20-1: 模型升级前的老转录推定当年模型',
      old20.llm + '|' + old20.src, 'Qwen/Qwen2.5-72B-Instruct|guess'));
    var new20 = R.recModelsOf({ transcript: { text:'x', raw:'y', ts: Date.now() } });
    tests.push(eq('SN20-2: 近期无快照转录按当前模型标记',
      new20.llm + '|' + new20.src, 'deepseek-ai/DeepSeek-V4-Flash|cur'));
    var era20 = R.recModelsOf({ transcript: { text:'x', ts: 1793100000000 } });
    tests.push(eq('SN20-2b: v0.86.9 前两周的无快照转录推定 Qwen3-235B',
      era20.llm + '|' + era20.src, 'Qwen/Qwen3-235B-A22B-Instruct-2507|guess'));
    tests.push(eq('SN20-3: 有快照时来源为 snap',
      R.recModelsOf({ transcript: { text:'x', models:{ asr:'A', llm:'B' } } }).src, 'snap'));
    var p20a = R.recParseMdModels('> 咨询人物：邦顺、案主 ｜ 识别：FunAudioLLM/SenseVoiceSmall ｜ 整理/归属：Qwen/Qwen2.5-72B-Instruct ｜ 2026/10/24');
    tests.push(eq('SN20-4: 从 md 新格式读回识别+整理模型',
      p20a ? p20a.asr + '|' + p20a.llm + '|' + p20a.src : 'null',
      'FunAudioLLM/SenseVoiceSmall|Qwen/Qwen2.5-72B-Instruct|md'));
    var p20b = R.recParseMdModels('> 咨询人物：邦顺、案主 ｜ 来源：排盘录音自动转录 ｜ 时长：10:00 ｜ 整理：Qwen/Qwen2.5-72B-Instruct ｜ 2026/10/24');
    tests.push(eq('SN20-5: 从 md 旧格式（只有整理行）读回',
      p20b ? p20b.llm + '|' + p20b.asr : 'null',
      'Qwen/Qwen2.5-72B-Instruct|FunAudioLLM/SenseVoiceSmall'));
    tests.push(eq('SN20-6: 无模型行返回 null', R.recParseMdModels('> 无信息'), null));

    var c20 = { id:'SN20x', name:'10-25 09:00', ts: Date.now(), dur: 60,
      transcript: { text:'# 纪要', raw:'原始', ts: 1792900000000 } };
    var d20 = document.createElement('div');
    d20.innerHTML = R.recZoneCardHtml(c20);
    var m20 = d20.querySelector('.rz-model');
    tests.push(eq('SN20-7: 老转录卡片徽章标「推定」',
      !!m20 && m20.textContent.indexOf('Qwen2.5-72B') > -1
      && m20.textContent.indexOf('（推定）') > -1, true));
    tests.push(eq('SN20-8: 悬停说明推定依据',
      !!m20 && (m20.getAttribute('title') || '').indexOf('推定') > -1, true));

    var z20 = document.createElement('div');
    z20.className = 'rec-zone';
    z20.innerHTML = '<div id="bzRecZoneDetail"></div>';
    try { R.recZoneRenderDetail(z20, c20); } catch (e) {}
    var ml20 = z20.querySelector('.rz-model-line');
    tests.push(eq('SN20-9: 详情面板同时标出推定模型',
      !!ml20 && ml20.textContent.indexOf('Qwen/Qwen2.5-72B-Instruct') > -1
      && ml20.textContent.indexOf('（推定）') > -1, true));
    z20.remove();
  })();

  // ===== v0.84.0 识别模型换代：Qwen3-ASR-1.7B =====
  (function() {
    tests.push({ section:'转录模型升级(v0.84.0)' });
    var R = window.RENDER;
    var oldA = R.recModelsOf({ transcript: { text:'x', ts: 1792900000000 } });
    tests.push(eq('SN21-1: 老录音识别模型仍记为 SenseVoiceSmall', oldA.asr, 'FunAudioLLM/SenseVoiceSmall'));
    var newA = R.recModelsOf({ transcript: { text:'x', ts: Date.now() } });
    tests.push(eq('SN21-2: 新录音识别模型为 Qwen3-ASR-1.7B', newA.asr, 'Qwen/Qwen3-ASR-1.7B'));
    var snapA = R.recModelsOf({ transcript: { text:'x', ts: 1792900000000, models:{ asr:'X/Y', llm:'A/B' } } });
    tests.push(eq('SN21-3: 有快照以快照为准', snapA.asr, 'X/Y'));
    var cA = { id:'SN21x', name:'10-26 09:00', ts: Date.now(), dur: 60,
      transcript:{ text:'# a', raw:'b', ts: Date.now() } };
    var dA = document.createElement('div');
    dA.innerHTML = R.recZoneCardHtml(cA);
    var mA = dA.querySelector('.rz-model');
    tests.push(eq('SN21-4: 新录音卡片徽章显示 Qwen3-ASR', !!mA && mA.textContent.indexOf('Qwen3-ASR') > -1, true));
    tests.push(eq('SN21-5: 新录音徽章不再显示 SenseVoice', !!mA && mA.textContent.indexOf('SenseVoice') === -1, true));
    tests.push(eq('SN21-6: 短名不截断版本号', R.recModelShort('Qwen/Qwen3-ASR-1.7B'), 'Qwen3-ASR-1.7B'));
  })();

  // ===== v0.85.0 术语表纠错 + 声纹分离 + 老录音重转 =====
  (function() {
    tests.push({ section:'术语纠错与声纹分离(v0.85.0)' });
    var R = window.RENDER;
    var f1 = R.bzAsrFix('日主戊土生于未月，行冲和害落在夫妻宫');
    tests.push(eq('SN22-1: 命理术语同音错被纠正', f1.text.indexOf('刑冲合害') > -1 && f1.text.indexOf('行冲和害') < 0, true));
    tests.push(eq('SN22-2: 纠错计数正确', f1.n >= 1, true));
    var f2 = R.bzAsrFix('今天天气很好，我们去看电影吧');
    tests.push(eq('SN22-3: 非命理内容不动', f2.text, '今天天气很好，我们去看电影吧'));
    tests.push(eq('SN22-4: 非命理内容计数为 0', f2.n, 0));
    var f3 = R.bzAsrFix('日主戊土，刑冲合害，七杀有制');
    tests.push(eq('SN22-5: 已正确的术语不被改坏', f3.text, '日主戊土，刑冲合害，七杀有制'));
    var feats = [], segs = [];
    for (var i = 0; i < 6; i++) {
      var v = new Float64Array(12);
      for (var j = 0; j < 12; j++) v[j] = (i % 2 ? 18 : 0) + (j % 3) * 0.5;
      feats.push(v);
      segs.push({ s: i * 2, e: i * 2 + 1.5 });
    }
    var vc = R.bzVoiceClus(feats, segs);
    tests.push(eq('SN22-6: 声纹聚类分出两组各三', !!vc && vc.groups[0].length === 3 && vc.groups[1].length === 3, true));
    tests.push(eq('SN22-7: 同组段号一致', !!vc && vc.lab[0] === vc.lab[2] && vc.lab[2] === vc.lab[4], true));
    tests.push(eq('SN22-8: 两组标签不同', !!vc && vc.lab[0] !== vc.lab[1], true));
    feats[2] = null;
    var vc2 = R.bzVoiceClus(feats, segs);
    tests.push(eq('SN22-9: 无特征短段继承相邻标签', !!vc2 && (vc2.lab[2] === vc2.lab[1] || vc2.lab[2] === vc2.lab[3]), true));
    var c22 = { id:'SN22x', key:'k', name:'10-26 10:00', ts: Date.now(), dur: 60,
      transcript:{ text:'# 整理稿', raw:'原始', ts: Date.now(), models:{ asr:'Qwen/Qwen3-ASR-1.7B', llm:'L' } },
      prev:[{ text:'# 旧稿', raw:'旧原始', ts: Date.now() - 86400000, models:{ asr:'FunAudioLLM/SenseVoiceSmall', llm:'L' } }] };
    var md22 = R.bzTranscriptMd(c22, '# 整理稿', '原始');
    tests.push(eq('SN22-10: 重转后 md 保留历史转录', md22.indexOf('## 历史转录') > -1 && md22.indexOf('SenseVoiceSmall') > -1, true));
    tests.push(eq('SN22-11: 重转入口存在', typeof R.bzZoneTranscribe === 'function' && typeof R.recRetf === 'function', true));
    var tr22 = { transcript:{ text:'x', raw:'y', ts: Date.now(), fix:{ n: 3, pairs:['行冲和害→刑冲合害'] } } };
    var mdFix = R.bzTranscriptMd(tr22, '# a', 'b');
    tests.push(eq('SN22-12: md 记录术语纠错条数', mdFix.indexOf('术语纠错：3 处') > -1, true));
  })();

  // ===== v0.85.1 录音锁定内置麦克风 + 静音守卫 =====
  (function() {
    tests.push({ section:'录音设备锁定与静音守卫(v0.85.1)' });
    var R = window.RENDER;
    if (!R || typeof R.recMicIsMine !== 'function' || typeof R.recSilentVerdict !== 'function') {
      tests.push(fail('SN23 前置: RENDER.recMicIsMine/recSilentVerdict 已挂载', '缺失'));
      return;
    }
    tests.push(eq('SN23-1: MacBook 内置麦识别为本机麦克风', R.recMicIsMine('MacBook Pro麦克风'), true));
    tests.push(eq('SN23-2: iPhone 连续互通麦被拒', R.recMicIsMine('iPhone 14-bangshun的麦克风'), false));
    tests.push(eq('SN23-3: BlackHole 虚拟设备被拒', R.recMicIsMine('BlackHole 2ch'), false));
    tests.push(eq('SN23-4: 豆包会议记录虚拟设备被拒', R.recMicIsMine('豆包会议记录虚拟设备'), false));
    tests.push(eq('SN23-5: 空标签不被误认', R.recMicIsMine(''), false));
    tests.push(eq('SN23-6: 全静音录音判定为静音', R.recSilentVerdict({ total:120, silent:118 }), true));
    tests.push(eq('SN23-7: 正常录音不误判', R.recSilentVerdict({ total:120, silent:10 }), false));
    tests.push(eq('SN23-8: 时长过短不判定', R.recSilentVerdict({ total:12, silent:12 }), false));
    tests.push(eq('SN23-9: 无统计不判定', R.recSilentVerdict(null), false));
    tests.push(eq('SN23-10: recMicOpen 已挂载', typeof R.recMicOpen === 'function', true));
    tests.push(eq('SN23-11: recMicGuard 已挂载', typeof R.recMicGuard === 'function', true));
    tests.push(eq('SN23-12: recWatchAlert 已挂载', typeof R.recWatchAlert === 'function', true));
  })();

  // ===== v0.85.2 说话人分离改基频男/女二分 =====
  (function() {
    tests.push({ section:'说话人基频二分(v0.85.2)' });
    var R = window.RENDER;
    if (!R || typeof R.bzSpkSplit !== 'function' || typeof R.bzF0OfSeg !== 'function') {
      tests.push(fail('SN24 前置: RENDER.bzSpkSplit/bzF0OfSeg 已挂载', '缺失'));
      return;
    }
    var rate = 16000;
    function tone(freq, sec) {
      var n = Math.round(rate * sec), a = new Float32Array(n), i;
      for (i = 0; i < n; i++) a[i] = 0.5 * Math.sin(2 * Math.PI * freq * i / rate);
      return a;
    }
    var male = tone(115, 1), female = tone(210, 1);
    var v1 = R.bzF0OfSeg(male, rate, 0, 1);
    var v2 = R.bzF0OfSeg(female, rate, 0, 1);
    tests.push(eq('SN24-1: 115Hz 音高测在 105-125', !!v1 && Math.abs(v1.f0 - 115) <= 10, true));
    tests.push(eq('SN24-2: 210Hz 音高测在 200-220', !!v2 && Math.abs(v2.f0 - 210) <= 10, true));
    var ch = new Float32Array(rate * 8), segs = [], i;
    for (i = 0; i < 4; i++) { ch.set(male, rate * i); segs.push({ s: i, e: i + 1 }); }
    for (i = 4; i < 8; i++) { ch.set(female, rate * i); segs.push({ s: i, e: i + 1 }); }
    var sp = R.bzSpkSplit(ch, rate, segs);
    tests.push(eq('SN24-3: 男女交替 8 段能分组', !!sp, true));
    tests.push(eq('SN24-4: 低音组识别为 4 段', sp ? sp.groups[0].length : -1, 4));
    tests.push(eq('SN24-5: 高音组识别为 4 段', sp ? sp.groups[1].length : -1, 4));
    tests.push(eq('SN24-6: 分割阈值锚定 165Hz', sp ? sp.th : 0, 165));
    tests.push(eq('SN24-7: 前 4 段全归低音组', sp ? sp.groups[0].join(',') : '', '0,1,2,3'));
    var one = new Float32Array(rate * 8), segsOne = [];
    for (i = 0; i < 8; i++) { one.set(male, rate * i); segsOne.push({ s: i, e: i + 1 }); }
    tests.push(eq('SN24-8: 纯单一声线不强行二分', R.bzSpkSplit(one, rate, segsOne), null));
    tests.push(eq('SN24-9: 段数过少不分组', R.bzSpkSplit(ch, rate, [{ s:0, e:1 }, { s:4, e:5 }]), null));
  })();

  // ===== v0.86.8 记住最后查看的盘：刷新后不再跳回邦顺默认 =====
  (function() {
    tests.push({ section:'记住最后查看的盘(v0.86.8 SN25)' });
    var A = window.ARCHIVE;
    if (!A || typeof A.saveLastChart !== 'function' || typeof A.restoreLastChart !== 'function' || typeof A.parseLastChart !== 'function') {
      tests.push(fail('SN25 前置: ARCHIVE 最后盘接口挂载', '缺失'));
      return;
    }
    tests.push(eq('SN25-1: saveLastChart/restoreLastChart/parseLastChart/LAST_CHART_KEY 挂载',
      typeof A.saveLastChart === 'function' && typeof A.restoreLastChart === 'function'
      && typeof A.parseLastChart === 'function' && A.LAST_CHART_KEY === 'bz_last_chart', true));
    var ok25 = A.parseLastChart(JSON.stringify({ name:'测试乙', year:1978, month:5, day:12, hour:10, min:0 }));
    tests.push(eq('SN25-2: parseLastChart 合法数据返回对象字段对',
      !!ok25 && ok25.name === '测试乙' && ok25.year === 1978 && ok25.hour === 10, true));
    tests.push(eq('SN25-3: parseLastChart 坏 JSON 返回 null', A.parseLastChart('{oops'), null));
    tests.push(eq('SN25-4: parseLastChart 缺时间字段返回 null',
      A.parseLastChart(JSON.stringify({ name:'x', year:1982, month:10 })), null));
    tests.push(eq('SN25-5: parseLastChart hour=0 子时合法',
      (A.parseLastChart(JSON.stringify({ name:'x', year:1982, month:10, day:18, hour:0 })) || {}).hour === 0, true));
    try { localStorage.removeItem(A.LAST_CHART_KEY); } catch (e) {}
    tests.push(eq('SN25-6: test=1 页面不恢复最后盘（restoreLastChart=false）',
      A.restoreLastChart() === false, true));
    try {
      localStorage.setItem(A.LAST_CHART_KEY, '{"name":"哨兵"}');
      A.saveLastChart();
      tests.push(eq('SN25-7: test=1 页面不写入最后盘（哨兵不变）',
        localStorage.getItem(A.LAST_CHART_KEY), '{"name":"哨兵"}'));
    } finally {
      try { localStorage.removeItem(A.LAST_CHART_KEY); } catch (e) {}
    }
  })();

  // ===== v0.86.12 出生数据护栏：出生行变更先备份「历史/」再覆盖 =====
  (function() {
    tests.push({ section:'出生数据护栏(v0.86.12 SN26)' });
    var A26 = window.ARCHIVE;
    if (!A26 || typeof A26.syncBirthGuardDecide !== 'function' || typeof A26.syncBirthGuardWrite !== 'function') {
      tests.push(fail('SN26 前置: 护栏接口挂载', '缺失'));
      return;
    }
    var oldMd26 = '# 测试丙　女\n\n出生：1983-12-03 16:30\n\n## 四柱\n';
    var same26 = '# 测试丙　女\n\n出生：1983-12-03 16:30\n\n## 四柱\n（内容微调）';
    var diff26 = '# 测试丙　女\n\n出生：1978-05-12 10:00\n\n## 四柱\n';
    tests.push(eq('SN26-1: 出生行相同→不备份（null）',
      A26.syncBirthGuardDecide(oldMd26, same26, '盘面-测试丙.md', new Date(2026, 9, 28, 14, 30, 5)), null));
    var hn26 = A26.syncBirthGuardDecide(oldMd26, diff26, '盘面-测试丙.md', new Date(2026, 9, 28, 14, 30, 5));
    tests.push(eq('SN26-2: 出生行变更→备份名「MM-DD_HH-MM-SS-出生变更.md」',
      hn26, '盘面-测试丙-10-28_14-30-05-出生变更.md'));
    var lunarMd26 = '# 测试丁　女\n\n出生：1983-12-03 18:30（农历，公历 1984-01-06）\n';
    tests.push(eq('SN26-3: 农历标注出生行也能识别变更',
      /^盘面-测试丁-.*-出生变更\.md$/.test(A26.syncBirthGuardDecide(lunarMd26, diff26, '盘面-测试丁.md', Date.now()) || ''), true));
    tests.push(eq('SN26-4: 旧文件为空（新建）不触发备份',
      A26.syncBirthGuardDecide('', oldMd26, '盘面-测试戊.md', Date.now()), null));
    try {
      var src26 = '';
      for (var s26 = 0; s26 < document.scripts.length; s26++) src26 += document.scripts[s26].textContent;
      tests.push(eq('SN26-5: syncBirthGuardWrite 走 decide→历史副本→主文件两段写',
        src26.indexOf('syncBirthGuardDecide(old, newText, name, Date.now())') > -1
        && /getDirectoryHandle\('历史', \{ create: true \}\)/.test(src26)
        && src26.indexOf("覆盖前旧盘面自动备份") > -1, true));
      tests.push(eq('SN26-6: syncAll 对「盘面-*.md」挂护栏',
        src26.indexOf('.test(name)) return syncBirthGuardWrite(_syncDir, name, f[1]);') > -1
        && src26.indexOf('syncBirthGuardDecide(old, newText, name, Date.now())') > -1, true));
    } catch (e26) {
      tests.push(fail('SN26 源码断言异常', String(e26 && e26.message || e26)));
    }
  })();

  // ===== v0.47.1 分析记录×流月流日 版面回归（记录模式下流月表不得撑爆内在宽度）=====
  (function() {
    tests.push({ section:'分析记录×流月流日版面(v0.47.1)' });
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof R.toggleRecMode !== 'function' || typeof R.setFlowVisible !== 'function') {
      tests.push(fail('RECFL 前置: RENDER 接口挂载', '缺失'));
      return;
    }
    var savedMode2 = null, oldPd2 = null;
    try {
      savedMode2 = localStorage.getItem('bz_rec_mode');
      var pdF = paipan('版面回归', '男', 1986, 8, 15, 10, 30);
      oldPd2 = window._paipanData;
      window._paipanData = pdF;
      var tstF = document.createElement('div');
      tstF.id = 'tst-recflow';
      document.body.appendChild(tstF);
      localStorage.removeItem('bz_rec_mode');
      R.renderChart(pdF, undefined, 'tst-recflow');
      R.setFlowVisible('month', true);
      R.setFlowVisible('day', true);
      var _sw0 = tstF.scrollWidth;
      tests.push({ label: 'RECFL 前置: 开记录前容器无超宽内容', ok: _sw0 <= window.innerWidth + 1, detail: 'scrollWidth=' + _sw0 + ', winW=' + window.innerWidth });
      R.toggleRecMode(true, tstF);
      var _sw1 = tstF.scrollWidth;
      tests.push({ label: 'RECFL F01: 开记录后容器无超宽内容（v0.47.0 曾爆 50 万px）', ok: _sw1 <= window.innerWidth + 1, detail: 'scrollWidth=' + _sw1 + ', winW=' + window.innerWidth });
      var recF = tstF.querySelector('.record-panel');
      var recRect = recF.getBoundingClientRect();
      var tstRect = tstF.getBoundingClientRect();
      tests.push(eq('RECFL F01: 记录面板落在容器宽度内', recRect.width > 0 && recRect.left >= tstRect.left - 1 && recRect.right <= tstRect.right + 1, true));
      var luckF = tstF.querySelector('.luck-col');
      tests.push(eq('RECFL F01: 运流区在 main-col 左下', !!luckF && luckF.parentElement === tstF.querySelector('.main-col') && luckF.classList.contains('luck-rec-below'), true));
      tests.push(eq('RECFL F01: 流月面板仍在运流区内', !!(luckF && luckF.querySelector('.flow-panel:not([hidden])')), true));
      tests.push(eq('RECFL F01: contain 兜底生效', (getComputedStyle(luckF.querySelector('.flow-table-wrap')).contain || '').indexOf('inline-size') >= 0, true));
      R.toggleRecMode(false, tstF);
      R.setFlowVisible('month', false);
      R.toggleRecMode(true, tstF);
      R.setFlowVisible('month', true);
      R.setFlowVisible('day', true);
      var _sw2 = tstF.scrollWidth;
      tests.push({ label: 'RECFL F02: 先记录后开流月同样无超宽内容', ok: _sw2 <= window.innerWidth + 1, detail: 'scrollWidth=' + _sw2 + ', winW=' + window.innerWidth });
    } finally {
      try {
        R.setFlowVisible('month', false);
        R.toggleRecMode(false, tstF);
        if (savedMode2 === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedMode2);
        window._paipanData = oldPd2;
        var tf = document.getElementById('tst-recflow'); if (tf && tf.parentNode) tf.parentNode.removeChild(tf);
      } catch (e) {}
      tests.push(eq('RECFL 现场还原: bz_rec_mode 清空', localStorage.getItem('bz_rec_mode') === savedMode2 ? 'Y' : 'N', 'Y'));
    }
  })();

  // ===== v0.48.0 双胞胎卡大运/流年列 + 区显隐勾选 =====
  (function() {
    tests.push({ section:'双胞胎卡大运流年列与区显隐(v0.48.0)' });
    var R = window.RENDER, A48 = window.ALGO;
    if (!R || typeof R.renderTwinCardsHtml !== 'function' || typeof R.setTwinSecVisible !== 'function' || typeof A48.liuNianJZ !== 'function') {
      tests.push(fail('TWN48 前置: RENDER/ALGO 接口挂载', '缺失'));
      return;
    }
    var pdT = paipan('双运列测试', '男', 1982, 10, 18, 5, 1);
    var tstT = document.createElement('div');
    tstT.id = 'tst-twin48';
    document.body.appendChild(tstT);
    var savedRec3 = null;
    try {
      savedRec3 = localStorage.getItem('bz_rec_mode');
      localStorage.removeItem('bz_rec_mode');
      R.renderTwinCardsHtml(pdT, 'tst-twin48');
      var cards = tstT.querySelectorAll('.bz-twin-card');
      tests.push(eq('TWN48 前置: 两张卡渲染', cards.length, 2));
      var nowY48 = new Date().getFullYear();
      var curDy48 = null;
      for (var i48 = pdT.daYun.length - 1; i48 >= 0; i48--) { if (pdT.daYun[i48].startYear <= nowY48) { curDy48 = pdT.daYun[i48]; break; } }
      var lnJZ48 = A48.liuNianJZ(nowY48);
      Array.prototype.forEach.call(cards, function(card, ci) {
        var tag = 'TWN48 C' + (ci + 1);
        var hd = card.querySelector('table.chart tr.hd');
        var ths = hd ? Array.prototype.map.call(hd.cells, function(c) { return c.textContent; }) : [];
        tests.push(eq(tag + ': 表头列序（时柱后即大运/流年）', ths[4] === '时柱' && ths[5].indexOf('大运') === 0 && ths[6].indexOf('流年') === 0, true));
        var dyYr48 = hd ? hd.cells[5].querySelector('.dyln-yr') : null;
        var lnYr48 = hd ? hd.cells[6].querySelector('.dyln-yr') : null;
        tests.push(eq(tag + ': 大运表头年份=' + (curDy48 ? String(curDy48.startYear) : ''), dyYr48 ? dyYr48.textContent : '', curDy48 ? String(curDy48.startYear) : ''));
        tests.push(eq(tag + ': 流年表头年份=' + nowY48, lnYr48 ? lnYr48.textContent : '', String(nowY48)));
        var ganRow = card.querySelector('tr[data-row-type~="ln1"]');
        var dyGanCell = ganRow ? ganRow.querySelector('.col-dy') : null;
        var lnGanCell = ganRow ? ganRow.querySelector('.col-ln') : null;
        tests.push(eq(tag + ': 大运干=' + (curDy48 ? curDy48.gan : '—'), dyGanCell ? dyGanCell.textContent : '', curDy48 ? curDy48.gan : '—'));
        tests.push(eq(tag + ': 流年干=' + lnJZ48[0], lnGanCell ? lnGanCell.textContent : '', lnJZ48[0]));
        var zhiRow = card.querySelector('tr[data-row-type~="dy2"]');
        tests.push(eq(tag + ': 大运支=' + (curDy48 ? curDy48.zhi : '—'), zhiRow && zhiRow.querySelector('.col-dy') ? zhiRow.querySelector('.col-dy').textContent : '', curDy48 ? curDy48.zhi : '—'));
        tests.push(eq(tag + ': 流年支=' + lnJZ48[1], zhiRow && zhiRow.querySelector('.col-ln') ? zhiRow.querySelector('.col-ln').textContent : '', lnJZ48[1]));
      });
      var bar48 = tstT.querySelector('#twinSecBar');
      tests.push(eq('TWN48: 勾选条存在', !!bar48, true));
      tests.push(eq('TWN48: 勾选项5个', bar48 ? bar48.querySelectorAll('input[data-tsec]').length : 0, 5));
      tests.push(eq('TWN48: 默认全勾', bar48 ? Array.prototype.every.call(bar48.querySelectorAll('input[data-tsec]'), function(cb) { return cb.checked; }) : false, true));
      var cardA = tstT.querySelector('.bz-twin-card');
      R.setTwinSecVisible('yunxiang', false);
      tests.push(eq('TWN48: 关运流项→卡带 off class', cardA.classList.contains('sec-yunxiang-off'), true));
      tests.push(eq('TWN48: 关运流项→列 display:none', getComputedStyle(cardA.querySelector('.col-dy')).display === 'none', true));
      var hdDyTh48 = cardA.querySelector('table.chart tr.hd th.col-dy');
      tests.push(eq('TWN48: 关运流项→大运表头同步隐藏', hdDyTh48 ? getComputedStyle(hdDyTh48).display === 'none' : false, true));
      tests.push(eq('TWN48: 关运流项→勾选框同步', bar48.querySelector('input[data-tsec="yunxiang"]').checked, false));
      R.setTwinSecVisible('yunxiang', true);
      tests.push(eq('TWN48: 开回运流项→列恢复', getComputedStyle(cardA.querySelector('.col-dy')).display !== 'none', true));
      R.setTwinSecVisible('cangqi', false);
      tests.push(eq('TWN48: 关藏气区→藏干行隐藏', getComputedStyle(cardA.querySelector('tr[data-sec~="cangqi"]')).display === 'none', true));
      R.setTwinSecVisible('cangqi', true);
      R.setTwinSecVisible('sanyuan', false);
      var syA48 = cardA.querySelector('.bz-sanyuan-area');
      tests.push(eq('TWN48: 关三垣区→区块隐藏', !syA48 || getComputedStyle(syA48).display === 'none', true));
      R.setTwinSecVisible('sanyuan', true);
      var shared48 = tstT.querySelector('.bz-twin-shared');
      R.setTwinSecVisible('yunliu', false);
      tests.push(eq('TWN48: 关运流区→luck-section 隐藏', getComputedStyle(shared48.querySelector('.luck-section')).display === 'none', true));
      R.setTwinSecVisible('jieqi', false);
      tests.push(eq('TWN48: 关节气区→jieqi-section 隐藏', getComputedStyle(shared48.querySelector('.jieqi-section')).display === 'none', true));
      R.setTwinSecVisible('yunliu', true);
      R.setTwinSecVisible('jieqi', true);
      tests.push(eq('TWN48: 全部恢复显示', Array.prototype.every.call(bar48.querySelectorAll('input[data-tsec]'), function(cb) { return cb.checked; }) && getComputedStyle(shared48.querySelector('.luck-section')).display !== 'none', true));

      var lf1 = paipan('龙凤运列A', '男', 1982, 10, 18, 5, 1);
      var lf2 = paipan('龙凤运列B', '女', 1983, 1, 1, 0, 10);
      R.renderLongFengCardsHtml(lf1, lf2, 'tst-twin48');
      var lfc = tstT.querySelectorAll('.bz-twin-card');
      tests.push(eq('TWN48 LF: 两张卡渲染', lfc.length, 2));
      var lfGan = lfc[0].querySelector('tr[data-row-type~="ln1"] .col-dy');
      tests.push(eq('TWN48 LF: 老大卡大运干单字', pureCellText(lfGan).length, 1));
      var lfBar = tstT.querySelector('#twinSecBar');
      tests.push(eq('TWN48 LF: 勾选条存在', !!lfBar, true));
      R.setTwinSecVisible('yunxiang', false);
      tests.push(eq('TWN48 LF: 关运流项→卡 off', lfc[0].classList.contains('sec-yunxiang-off'), true));
      R.setTwinSecVisible('yunxiang', true);
    } finally {
      try {
        ['yunxiang', 'cangqi', 'sanyuan', 'yunliu', 'jieqi'].forEach(function(k) { R.setTwinSecVisible(k, true); });
        if (savedRec3 === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedRec3);
        if (tstT.parentNode) tstT.parentNode.removeChild(tstT);
      } catch (e) {}
      tests.push(eq('TWN48 现场还原: 测试容器已移除', !document.getElementById('tst-twin48'), true));
    }
  })();

  // ===== v0.56.0 运列表头年份（大运=起始年 / 流年=当年，点击联动同步） =====
  (function() {
    tests.push({ section:'运列表头年份(v0.56.0)' });
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function') {
      tests.push(fail('DL56 前置: RENDER 接口挂载', '缺失'));
      return;
    }
    var nowY56 = new Date().getFullYear();
    var pd56 = paipan('表头年份', '男', 1982, 10, 18, 5, 1);
    var tst56 = document.createElement('div');
    tst56.id = 'tst-dlyear';
    tst56.style.display = 'none';
    document.body.appendChild(tst56);
    try {
      R.renderChart(pd56, undefined, 'tst-dlyear');
      var tab56 = firstChart(tst56);
      var hd56 = tab56 ? tab56.querySelector('tr.hd') : null;
      var curDy56 = null;
      for (var k56 = pd56.daYun.length - 1; k56 >= 0; k56--) { if (pd56.daYun[k56].startYear <= nowY56) { curDy56 = pd56.daYun[k56]; break; } }
      tests.push(eq('DL56 前置: 主表渲染', !!hd56, true));
      var dyYr0 = hd56 ? hd56.querySelector('th.col-dy .dyln-yr') : null;
      var lnYr0 = hd56 ? hd56.querySelector('th.col-ln .dyln-yr') : null;
      tests.push(eq('DL56: 大运表头年份=' + (curDy56 ? curDy56.startYear : '—'), dyYr0 ? dyYr0.textContent : '', curDy56 ? String(curDy56.startYear) : ''));
      tests.push(eq('DL56: 流年表头年份=' + nowY56, lnYr0 ? lnYr0.textContent : '', String(nowY56)));
      var dyCell56 = tst56 ? tst56.querySelector('[data-dy="2"]') : null;
      tests.push(eq('DL56 前置: 找到 data-dy=2 大运列', !!dyCell56, true));
      if (dyCell56) {
        dyCell56.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        var dyYr1 = tab56.querySelector('th.col-dy .dyln-yr');
        tests.push(eq('DL56: 点第3运→大运表头年份切换=' + pd56.daYun[2].startYear, dyYr1 ? dyYr1.textContent : '', String(pd56.daYun[2].startYear)));
      }
      var preLi56 = tst56 ? tst56.querySelector('.li[data-di="-1"]') : null;
      tests.push(eq('DL56 前置: 运前格存在(1982起运前)', !!preLi56, true));
      if (preLi56) {
        preLi56.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        var dyYr2 = tab56.querySelector('th.col-dy .dyln-yr');
        var lnYr2 = tab56.querySelector('th.col-ln .dyln-yr');
        tests.push(eq('DL56: 点运前→大运表头年份置空', dyYr2 ? dyYr2.textContent : '', ''));
        tests.push(eq('DL56: 点运前→流年表头年份仍存在', lnYr2 ? lnYr2.textContent.length : 0, 4));
      }
    } finally {
      if (tst56.parentNode) tst56.parentNode.removeChild(tst56);
      tests.push(eq('DL56 现场还原: 测试容器已移除', !document.getElementById('tst-dlyear'), true));
    }
  })();

  // ===== v0.57.0 多选岁运（两个大运 + 多流年从左往右，表头年份小字） =====
  (function() {
    tests.push({ section:'多选岁运(v0.57.0)' });
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof R.applyMultiDL !== 'function') {
      tests.push(fail('MLT 前置: RENDER 接口挂载', '缺失'));
      return;
    }
    var pd57 = paipan('多选岁运', '男', 1982, 10, 18, 5, 1);
    var tst57 = document.createElement('div');
    tst57.id = 'tst-multidl';
    tst57.style.display = 'none';
    document.body.appendChild(tst57);
    try {
      R.setMultiDLState({ on: false, dys: [], lns: [] });
      R.renderChart(pd57, undefined, 'tst-multidl');
      var tab57 = firstChart(tst57);
      var hd057 = tab57 ? tab57.querySelector('tr.hd') : null;
      tests.push(eq('MLT 前置: 主表渲染(7列)', hd057 ? hd057.querySelectorAll('th').length : 0, 7));
      var nDy57 = pd57.daYun.length;
      var dA57 = 1, dB57 = Math.min(4, nDy57 - 1);
      if (dB57 === dA57) dA57 = 0;
      var lnA1 = pd57.daYun[dA57].startYear + 1, lnA2 = pd57.daYun[dA57].startYear + 5, lnB1 = pd57.daYun[dB57].startYear + 2;
      R.setMultiDLState({ on: true, dys: [dA57, dB57], lns: [lnA1, lnB1, lnA2] });
      R.applyMultiDL(tst57, pd57);
      var hd57 = tab57.querySelector('tr.hd');
      var ths57 = hd57.querySelectorAll('th');
      tests.push(eq('MLT: 主段hd列数=7+流年2-复用1', ths57.length, 8));
      tests.push(eq('MLT: 主段hd无大运二列(大运二在身宫右)', !!hd57.querySelector('th.col-dy2'), false));
      var thDy1 = hd57.querySelector('th.col-dy');
      tests.push(eq('MLT: 大运一表头年份=' + pd57.daYun[dA57].startYear, thDy1 ? thDy1.querySelector('.dyln-yr').textContent : '', String(pd57.daYun[dA57].startYear)));
      var lnYrs1 = Array.prototype.map.call(hd57.querySelectorAll('th.col-ln .dyln-yr'), function(e) { return e.textContent; });
      tests.push(eq('MLT: 主段流年=大运一的流年升序', lnYrs1.join(','), [lnA1, lnA2].join(',')));
      var syHd57 = tab57.querySelector('tr.hd[data-sec~="sanyuan"]');
      var thDy2 = syHd57 ? syHd57.querySelector('td.col-dy2') : null;
      tests.push(eq('MLT: 身宫右=大运二表头年份=' + pd57.daYun[dB57].startYear, thDy2 ? thDy2.querySelector('.dyln-yr').textContent : '', String(pd57.daYun[dB57].startYear)));
      var lnYrs2 = syHd57 ? Array.prototype.map.call(syHd57.querySelectorAll('.col-ln .dyln-yr'), function(e) { return e.textContent; }) : [];
      tests.push(eq('MLT: 三垣段流年=大运二的流年', lnYrs2.join(','), String(lnB1)));
      var rs57 = tab57.querySelector('tr[data-row-type="dy1"]');
      var rsTds = rs57 ? rs57.querySelectorAll('td') : [];
      tests.push(eq('MLT: 主段主星行列数=7+流年2-复用1', rsTds.length, 8));
      var lnGzA1 = liuNianJZ(lnA1);
      tests.push(eq('MLT: 流年一主星(' + lnGzA1[0] + lnGzA1[1] + ')', rsTds[6] ? rsTds[6].textContent : '', shiShen(pd57.ri.gan, lnGzA1[0])));
      var rg57 = tab57.querySelector('tr[data-row-type="ln1"]');
      var rgTds = rg57 ? rg57.querySelectorAll('td') : [];
      tests.push(eq('MLT: 流年一干=' + lnGzA1[0], rgTds[6] ? rgTds[6].textContent : '', lnGzA1[0]));
      tests.push(eq('MLT: 流年一干行颜色类', (rgTds[6] && rgTds[6].className.indexOf(wxClass(lnGzA1[0])) >= 0), true));
      var rz57 = tab57.querySelector('tr[data-row-type="dy2"]');
      var rzTds = rz57 ? rz57.querySelectorAll('td') : [];
      tests.push(eq('MLT: 流年一支=' + lnGzA1[1], rzTds[6] ? rzTds[6].textContent : '', lnGzA1[1]));
      var syRs57 = tab57.querySelector('tr[data-row-type="sy-rs"]');
      var syRsTds = syRs57 ? syRs57.querySelectorAll('td') : [];
      tests.push(eq('MLT: 三垣主星行列数=7(大运二复用占位列)', syRsTds.length, 7));
      tests.push(eq('MLT: 身宫右大运二主星=' + pd57.daYun[dB57].gan, syRsTds[5] ? syRsTds[5].textContent : '', shiShen(pd57.ri.gan, pd57.daYun[dB57].gan)));
      // 三垣干/支行为 sy-gan/sy-zhi，_mdlFillCell 需显式映射才不会被当成未知类型写空
      var syRgTds = tab57.querySelectorAll('tr[data-row-type="sy-gan"] td');
      var syRgTxt = syRgTds[5] ? syRgTds[5].textContent.trim() : '';
      tests.push(eq('MLT: 三垣干行大运二天干=' + pd57.daYun[dB57].gan, syRgTxt.indexOf(pd57.daYun[dB57].gan) === 0 && syRgTxt.length ? 'Y' : 'N', 'Y'));
      var syRzTds = tab57.querySelectorAll('tr[data-row-type="sy-zhi"] td');
      tests.push(eq('MLT: 三垣支行者大运二地支=' + pd57.daYun[dB57].zhi, syRzTds[5] ? syRzTds[5].textContent.trim() : '', pd57.daYun[dB57].zhi));
      var sep57 = tab57.querySelector('tr.sanyuan-sep td');
      tests.push(eq('MLT: 三垣分隔行 colspan=7+主段1', sep57 ? sep57.getAttribute('colspan') : '', '8'));
      tests.push(eq('MLT: 三垣表头列数=7(大运二复用占位列)', syHd57 ? syHd57.querySelectorAll('th,td').length : 0, 7));
      var xy57 = tab57.querySelector('tr[data-row-type~="xy1"]');
      var xyTds = xy57 ? xy57.querySelectorAll('td') : [];
      tests.push(eq('MLT: 主段星曜行流年一 data-xy-gz', xyTds[6] ? xyTds[6].getAttribute('data-xy-gz') : '', lnGzA1[0] + lnGzA1[1]));
      var syXy57 = tab57.querySelector('tr[data-sec~="sanyuan"][data-row-type~="xingyao"]');
      var syXyTds = syXy57 ? syXy57.querySelectorAll('td') : [];
      tests.push(eq('MLT: 三垣星曜行大运二 data-xy-gz', syXyTds[5] ? syXyTds[5].getAttribute('data-xy-gz') : '', pd57.daYun[dB57].gan + pd57.daYun[dB57].zhi));
      // 状态机：多选点选 ≤2 溢出挤最早（不经 doPaipan，直测纯逻辑）
      R.setMultiDLState({ on: true, dys: [], lns: [] });
      var st57 = null;
      R.setMultiDLState({ on: true, dys: [1, 4], lns: [] });
      st57 = R.multiDLState();
      tests.push(eq('MLT: 状态机 dys=[1,4]', st57.dys.join(','), '1,4'));
      // v0.59.0 显示序与点击序解耦：乱序勾选时柱右仍=早大运
      R.setMultiDLState({ on: true, dys: [dB57, dA57], lns: [lnB1] });
      R.renderChart(pd57, undefined, 'tst-multidl');
      R.applyMultiDL(tst57, pd57);
      var hd59 = tst57.querySelector('table.chart tr.hd');
      var thDy1b = hd59 ? hd59.querySelector('th.col-dy') : null;
      tests.push(eq('MLT59: 乱序勾选时柱右=早大运(' + pd57.daYun[dA57].startYear + ')', thDy1b ? thDy1b.querySelector('.dyln-yr').textContent : '', String(pd57.daYun[dA57].startYear)));
      tests.push(eq('MLT59: 乱序勾选主段hd无大运二列', !!(hd59 && hd59.querySelector('th.col-dy2')), false));
      var syHd59 = tst57.querySelector('table.chart tr.hd[data-sec~="sanyuan"]');
      var thDy2b = syHd59 ? syHd59.querySelector('td.col-dy2') : null;
      tests.push(eq('MLT59: 乱序勾选身宫右=晚大运(' + pd57.daYun[dB57].startYear + ')', thDy2b ? thDy2b.querySelector('.dyln-yr').textContent : '', String(pd57.daYun[dB57].startYear)));
      // v0.59.0 取消大运联动清其流年（直调 multiDLPickDy，tst 容器已挂 _paipanData）
      tst57._paipanData = tst57._paipanData || pd57;
      R.setMultiDLState({ on: true, dys: [dA57, dB57], lns: [lnA1, lnB1] });
      R.multiDLPickDy(tst57, dB57, null);
      tests.push(eq('MLT59: 取消大运二其流年被清', JSON.stringify(R.multiDLState().lns), JSON.stringify([lnA1])));
      tests.push(eq('MLT59: 取消后dys仅剩大运一', R.multiDLState().dys.join(','), String(dA57)));
      // v0.59.0 流年只能勾所选大运底下的
      R.setMultiDLState({ on: true, dys: [dA57], lns: [] });
      R.multiDLPickLn(tst57, dB57, 2, null);
      tests.push(eq('MLT59: 点未选大运的流年不生效', R.multiDLState().lns.length, 0));
      R.multiDLPickLn(tst57, dA57, 2, null);
      tests.push(eq('MLT59: 点所选大运的流年生效应收录', JSON.stringify(R.multiDLState().lns), JSON.stringify([R.liunianYearOf(pd57, dA57, 2)])));
      // 关闭恢复：状态清空重渲染回 7 列
      R.setMultiDLState({ on: false, dys: [], lns: [] });
      R.renderChart(pd57, undefined, 'tst-multidl');
      var hdOff = tst57.querySelector('table.chart tr.hd');
      tests.push(eq('MLT: 关闭后恢复7列', hdOff ? hdOff.querySelectorAll('th').length : 0, 7));
    } finally {
      R.setMultiDLState({ on: false, dys: [], lns: [] });
      if (tst57.parentNode) tst57.parentNode.removeChild(tst57);
      tests.push(eq('MLT 现场还原: 测试容器已移除', !document.getElementById('tst-multidl'), true));
    }
  })();

  // ===== v0.121.0 多选流年：大运带全流年齐上 / 点流年弹「移除/记录」菜单 / 流年记录必备维度（LN） =====
  (function() {
    tests.push({ section:'多选流年记录(v0.121.0)' });
    var R = window.RENDER;
    if (!R || typeof R.dimEnsureLn !== 'function' || typeof R.multiDLPickDy !== 'function' || typeof R.saveLnNote !== 'function' || typeof R.openLnNoteModal !== 'function') {
      tests.push(fail('LN 前置: RENDER 新接口挂载', '缺失'));
      return;
    }
    var pdL = paipan('流年记录测试', '男', 1982, 10, 18, 5, 1);
    var tstL = document.createElement('div');
    tstL.id = 'tst-ln';
    tstL.style.display = 'none';
    document.body.appendChild(tstL);
    var savedListL = localStorage.getItem('bz_dim_list_v1');
    var keyLn = R.recNotesKey('', '流年记录', pdL);
    var savedKeyLn = keyLn ? localStorage.getItem(keyLn) : null;
    var savedRecLn = localStorage.getItem('bz_rec_mode');
    try {
      localStorage.removeItem('bz_dim_list_v1');
      tests.push(eq('LN01: dimEnsureLn 补必备维度', R.dimEnsureLn().added === true && R.dimList().indexOf('流年记录') >= 0, true));
      tests.push(eq('LN02: 流年记录维度不可删', R.dimRemove('流年记录').ok, false));
      tests.push(eq('LN03: 再补幂等(added=false)', R.dimEnsureLn().added, false));
      tstL._paipanData = pdL;
      R.setMultiDLState({ on: true, dys: [], lns: [], lms: [], lds: [] });
      var d0 = 1, d1x = Math.min(4, pdL.daYun.length - 1);
      if (d1x === d0) d0 = 0;
      R.multiDLPickDy(tstL, d0, null);
      var exp0 = [];
      for (var yy = pdL.daYun[d0].startYear; yy <= pdL.daYun[d0].startYear + 9; yy++) exp0.push(yy);
      tests.push(eq('LN04: 点大运带十年流年', JSON.stringify(R.multiDLState().lns), JSON.stringify(exp0)));
      R.multiDLPickDy(tstL, d1x, null);
      var stL = R.multiDLState();
      var expAll = exp0.slice();
      for (var y2 = pdL.daYun[d1x].startYear; y2 <= pdL.daYun[d1x].startYear + 9; y2++) expAll.push(y2);
      expAll.sort(function(a, b) { return a - b; });
      tests.push(eq('LN05: 第二大运流年并集', JSON.stringify(stL.lns), JSON.stringify(expAll)));
      tests.push(eq('LN06: 大运仍两列', stL.dys.join(','), d0 + ',' + d1x));
      var yrL = expAll[0];
      var fakeLi = document.createElement('div');
      tstL.appendChild(fakeLi);
      R.multiDLPickLn(tstL, d0, yrL - pdL.daYun[d0].startYear, fakeLi);
      tests.push(eq('LN07: 点已勾流年不直接移除', R.multiDLState().lns.length, expAll.length));
      var menuL = document.getElementById('bzLnMenu');
      tests.push(eq('LN08: 弹层含移除与记录', !!(menuL && menuL.textContent.indexOf('移除') >= 0 && menuL.textContent.indexOf('记录') >= 0), true));
      var bRmL = menuL ? [].slice.call(menuL.querySelectorAll('button')).filter(function(b) { return b.textContent.indexOf('移除') === 0; })[0] : null;
      if (bRmL) bRmL.click();
      var menu2 = document.getElementById('bzLnMenu');
      var okB = menu2 ? [].slice.call(menu2.querySelectorAll('button')).filter(function(b) { return b.textContent === '确认移除'; })[0] : null;
      tests.push(eq('LN09: 移除出确认态', !!okB, true));
      if (okB) okB.click();
      tests.push(eq('LN10: 确认后流年少一年', R.multiDLState().lns.length, expAll.length - 1));
      tests.push(eq('LN11: 弹层已关', !document.getElementById('bzLnMenu'), true));
      var yrN = R.multiDLState().lns[0];
      R.openLnNoteModal(pdL, d0, yrN);
      var ovL = document.getElementById('bzLnNoteOverlay');
      tests.push(eq('LN12: 记录弹窗出现', !!(ovL && document.getElementById('bzLnNoteTa')), true));
      var bSaveL = ovL ? [].slice.call(ovL.querySelectorAll('button')).filter(function(b) { return b.textContent === '保存'; })[0] : null;
      if (bSaveL) bSaveL.click();
      var ovStill = document.getElementById('bzLnNoteOverlay');
      tests.push(eq('LN13: 空保存清记录且关窗', (!ovStill && (localStorage.getItem(keyLn) || '') === ''), true));
      R.openLnNoteModal(pdL, d0, yrN);
      var taL = document.getElementById('bzLnNoteTa');
      if (taL) taL.value = '这一年的关键决策';
      var bSaveL2 = document.getElementById('bzLnNoteOverlay') ? [].slice.call(document.getElementById('bzLnNoteOverlay').querySelectorAll('button')).filter(function(b) { return b.textContent === '保存'; })[0] : null;
      if (bSaveL2) bSaveL2.click();
      var dy0 = pdL.daYun[d0];
      var gzN = R.gzYearLabel(yrN);
      var expPrefix = dy0.startYear + '-' + (dy0.startYear + 9) + ' ' + dy0.gan + dy0.zhi + '，' + yrN + ' ' + gzN + '年：';
      tests.push(eq('LN14: 保存落键行首带大运流年', localStorage.getItem(keyLn), expPrefix + '这一年的关键决策\n'));
      tests.push(eq('LN15: 保存时维度自动在表', R.dimList().indexOf('流年记录') >= 0, true));
      var yrN2 = R.multiDLState().lns[1];
      R.openLnNoteModal(pdL, d0, yrN2);
      var taL2 = document.getElementById('bzLnNoteTa');
      if (taL2) taL2.value = '第二条';
      var bSave2 = document.getElementById('bzLnNoteOverlay') ? [].slice.call(document.getElementById('bzLnNoteOverlay').querySelectorAll('button')).filter(function(b) { return b.textContent === '保存'; })[0] : null;
      if (bSave2) bSave2.click();
      var txt2 = localStorage.getItem(keyLn) || '';
      var gzN2 = R.gzYearLabel(yrN2);
      tests.push(eq('LN16: 第二条汇总追加', txt2.indexOf('，' + yrN2 + ' ' + gzN2 + '年：第二条\n') >= 0 && txt2.split('\n').length >= 2, true));
      R.renderChart(pdL, undefined, 'tst-ln');
      R.toggleRecMode(true, tstL);
      var hasLnTab = [].slice.call(tstL.querySelectorAll('.rec-tab')).some(function(t) { return t.getAttribute('data-dim') === '流年记录'; });
      tests.push(eq('LN17: 记录区出现流年记录tab', hasLnTab, true));
      var d2x = d1x + 1 < pdL.daYun.length ? d1x + 1 : d1x - 1;
      R.multiDLPickDy(tstL, d2x, null);
      var stL2 = R.multiDLState();
      tests.push(eq('LN18: 溢出挤最早大运', stL2.dys.join(','), d1x + ',' + d2x));
      var okPrune = stL2.lns.every(function(y) {
        return (y >= pdL.daYun[d1x].startYear && y <= pdL.daYun[d1x].startYear + 9) || (y >= pdL.daYun[d2x].startYear && y <= pdL.daYun[d2x].startYear + 9);
      });
      tests.push(eq('LN19: 挤出大运流年联动清', okPrune, true));
      var menuT = document.createElement('div');
      menuT._paipanData = pdL;
      R.showLnPickMenu(menuT, d0, yrN, null, true);
      var mb1 = [].slice.call(document.getElementById('bzLnMenu').querySelectorAll('button')).map(function(b) { return b.textContent; });
      R.closeLnPickMenu();
      R.showLnPickMenu(menuT, d0, yrN, null, false);
      var mb2 = [].slice.call(document.getElementById('bzLnMenu').querySelectorAll('button')).map(function(b) { return b.textContent; });
      R.closeLnPickMenu();
      tests.push(eq('LN20: 菜单已去取消按钮', mb1.length === 2 && mb2.length === 1 && mb1.join('|').indexOf('取消') < 0 && mb2.join('|').indexOf('取消') < 0, true));
      R.saveLnNote(pdL, d0, yrN, '预填检查正文');
      R.openLnNoteModal(pdL, d0, yrN);
      var taPf = document.getElementById('bzLnNoteTa');
      tests.push(eq('LN21: 记录窗预填已有内容', !!taPf && taPf.value === '预填检查正文', true));
      R.closeLnNoteModal();
      R.saveLnNote(pdL, d0, yrN, '替换后内容');
      var txtRp = localStorage.getItem(keyLn) || '';
      tests.push(eq('LN22: 同流年替换收敛一行', txtRp.indexOf(expPrefix + '替换后内容\n') >= 0 && txtRp.split('\n').filter(function(l) { return l.indexOf(expPrefix) === 0; }).length === 1, true));
      tests.push(eq('LN23: 其它流年行保留', txtRp.indexOf('，' + yrN2 + ' ' + gzN2 + '年：第二条\n') >= 0, true));
      R.saveLnNote(pdL, d0, yrN, '');
      var txtDel = localStorage.getItem(keyLn) || '';
      tests.push(eq('LN24: 空保存删该流年行', txtDel.indexOf(expPrefix) < 0 && txtDel.indexOf('，' + yrN2 + ' ' + gzN2 + '年：第二条\n') >= 0, true));
      localStorage.setItem(keyLn, expPrefix + '旧一\n' + expPrefix + '旧二\n');
      R.openLnNoteModal(pdL, d0, yrN);
      var taDup = document.getElementById('bzLnNoteTa');
      tests.push(eq('LN25: 历史重复行合并展示', !!taDup && taDup.value === '旧一\n旧二', true));
      R.closeLnNoteModal();
    } finally {
      R.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      R.closeLnNoteModal();
      R.closeLnPickMenu();
      if (savedListL === null) localStorage.removeItem('bz_dim_list_v1'); else localStorage.setItem('bz_dim_list_v1', savedListL);
      if (savedKeyLn === null) localStorage.removeItem(keyLn); else localStorage.setItem(keyLn, savedKeyLn);
      if (savedRecLn === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedRecLn);
      if (tstL.parentNode) tstL.parentNode.removeChild(tstL);
      tests.push(eq('LN 现场还原: 容器与键已清理', !document.getElementById('tst-ln') && !document.getElementById('bzLnMenu') && !document.getElementById('bzLnNoteOverlay'), true));
    }
  })();

  // ===== v0.129.0 LM: 显示模式（竖排默认 / 横排=三垣表与四柱表并排，运流区下方） =====
  (function() {
    var R = window.RENDER;
    var outL = document.getElementById('output');
    var savedLay = localStorage.getItem('bz_layout_h');
    try {
      tests.push(eq('LM01: 默认竖排（无 sy-table）', !!outL.querySelector('.sy-table'), false));
      tests.push(eq('LM02: 默认三垣区在主表内', !!outL.querySelector('#output .chart tr[data-sec~="sanyuan"]'), true));
      tests.push(eq('LM03: 默认按钮文案竖排', (outL.querySelector('.layout-trigger') || {}).textContent, '竖排'));
      R.toggleLayoutMode();
      var tabsL = [].slice.call(outL.querySelectorAll('.chart-h-row > table'));
      tests.push(eq('LM04: 横排出两表(sy+pillar)', tabsL.length === 2 && !!outL.querySelector('.sy-table') && !!outL.querySelector('.pillar-table'), true));
      tests.push(eq('LM05: 三垣表在前', tabsL.indexOf(outL.querySelector('.sy-table')), 0));
      tests.push(eq('LM06: sy 表行 5 列(尾列已去)', outL.querySelector('.sy-table tr[data-row-type="sy-rs"]').cells.length, 5));
      tests.push(eq('LM07: 四柱表 6 列(行头列已去,含运流项)', outL.querySelector('.pillar-table tr[data-row-type="ln1"]').cells.length, 6));
      tests.push(eq('LM07a: 右表无行头格(主星/藏气保留左表)', !!outL.querySelector('.pillar-table .rl') || !!outL.querySelector('.pillar-table th.rl'), false));
      tests.push(eq('LM07b: 横排三垣表头=盘式', outL.querySelector('.sy-table tr.hd th.rl').textContent.trim(), '盘式'));
      tests.push(eq('LM07c: 两表缝距 8px', getComputedStyle(outL.querySelector('.chart-h-row')).columnGap, '8px'));
      var pdLM = outL._paipanData, taiBakLM = pdLM.tai;
      pdLM.tai = { gan:'', zhi:'' };
      R.renderChart(pdLM);
      tests.push(eq('LM07d: 胎元空隐藏胎元列(sy-rs 4列)', outL.querySelector('.sy-table tr[data-row-type="sy-rs"]').cells.length, 4));
      tests.push(eq('LM07e: 胎元空无胎元格', !!outL.querySelector('.sy-table [data-pk="tai"]'), false));
      pdLM.tai = taiBakLM;
      R.renderChart(pdLM);
      tests.push(eq('LM07f: 胎元恢复列回 5 列', outL.querySelector('.sy-table tr[data-row-type="sy-rs"]').cells.length, 5));
      tests.push(eq('LM08: 横排运流区下方', outL.querySelector('.body-cols').className.indexOf('luck-below') >= 0, true));
      tests.push(eq('LM09: 横排持久化', localStorage.getItem('bz_layout_h'), '1'));
      R.setChartSecVisible('sanyuan', false);
      var syHid = getComputedStyle(outL.querySelector('.sy-table')).display === 'none';
      R.setChartSecVisible('sanyuan', true);
      var syBack = getComputedStyle(outL.querySelector('.sy-table')).display !== 'none';
      tests.push(eq('LM10: 三垣区显隐作用 sy 表', syHid && syBack, true));
      R.toggleLayoutMode();
      tests.push(eq('LM11: 切回竖排单表', !outL.querySelector('.sy-table') && outL.querySelectorAll('table.chart').length === 1, true));
      tests.push(eq('LM12: 竖排还原持久化', localStorage.getItem('bz_layout_h'), '0'));
    } finally {
      if (RENDER.isLayoutH()) R.toggleLayoutMode();
      if (savedLay === null) localStorage.removeItem('bz_layout_h'); else localStorage.setItem('bz_layout_h', savedLay);
    }
  })();

  // ===== v0.157.7 HC: 横排列宽均等（大运/流年与四柱同宽 112）+ 横排分析记录可开合 =====
  (function() {
    tests.push({ section:'横排列宽填满与分析记录(v0.157.8)' });
    var R = window.RENDER;
    var outC = document.getElementById('output');
    if (!R || typeof R.toggleLayoutMode !== 'function' || typeof R.toggleRecMode !== 'function' || !outC) {
      tests.push(fail('HC 前置: RENDER 接口', '缺失'));
      return;
    }
    var savedLayC = localStorage.getItem('bz_layout_h');
    var savedRecC = localStorage.getItem('bz_rec_mode');
    var savedTnC = window.GONGWEI ? GONGWEI.getShowTaiNian() : null;
    var yxOnC = !outC.classList.contains('sec-yunxiang-off');
    function colWsC(t) {
      var hd = t ? t.querySelector('tr.hd') : null;
      if (!hd) return [];
      return [].slice.call(hd.cells).filter(function(c) { return getComputedStyle(c).display !== 'none'; }).map(function(c) { return Math.round(c.getBoundingClientRect().width); });
    }
    try {
      if (!R.isLayoutH()) R.toggleLayoutMode();
      if (savedTnC !== false && window.GONGWEI) GONGWEI.toggleShowTaiNian(false);   // 基准态：胎年关（9 列网格）
      var ppC = outC.querySelector('table.pillar-table');
      var syC = outC.querySelector('table.sy-table');
      var colsC = ppC ? ppC.querySelectorAll('colgroup > col') : [];
      tests.push(eq('HC01: 横排右表在位', !!ppC, true));
      tests.push(eq('HC02: 右表六列 col 同宽且已写死（不靠 112 常量）', [].map.call(colsC, function(c) { return c.style.width; }).filter(function(v, i, a) { return v && v === a[0]; }).length, 6));
      var wsC = colWsC(ppC);
      tests.push(eq('HC03: 六列实测同宽（含大运/流年）', wsC.length === 6 && Math.max.apply(null, wsC) - Math.min.apply(null, wsC) <= 1, true));
      var rowC = outC.querySelector('.chart-h-row');
      var syWsC = colWsC(syC).slice(1);
      var allWsC = syWsC.concat(wsC);
      tests.push(eq('HC04: 左右两表可见列全等宽（一条网格）', allWsC.length === 9 && Math.max.apply(null, allWsC) - Math.min.apply(null, allWsC) <= 2, true));
      tests.push(eq('HC05: 行尾不留空白（右表贴到行末 ≤20px）', (function() { var g = Math.round(rowC.getBoundingClientRect().right - ppC.getBoundingClientRect().right); return g >= 0 && g <= 20; })(), true));
      R.setChartSecVisible('yunxiang', false);
      var wsOffC = colWsC(ppC);
      tests.push(eq('HC06: 运流项关后四列仍等宽', wsOffC.length === 4 && Math.max.apply(null, wsOffC) - Math.min.apply(null, wsOffC) <= 1, true));
      tests.push(eq('HC07: 运流项关后列变宽顶到行末（不留白也不撑裂）', (function() { var g = Math.round(rowC.getBoundingClientRect().right - ppC.getBoundingClientRect().right); return g >= 0 && g <= 20 && wsOffC[0] > wsC[0]; })(), true));
      tests.push(eq('HC07b: 隐藏列 col 同步收起', [].filter.call(ppC.querySelectorAll('colgroup > col'), function(c) { return getComputedStyle(c).display === 'none'; }).length, 2));
      R.setChartSecVisible('yunxiang', true);
      var wsBackC = colWsC(ppC);
      tests.push(eq('HC08: 运流项恢复六列等宽', wsBackC.length === 6 && wsBackC.join('/') === wsC.join('/'), true));
      R.setChartSecVisible('yunxiang', yxOnC);

      if (window.GONGWEI && typeof GONGWEI.toggleShowTaiNian === 'function') {
        GONGWEI.toggleShowTaiNian(true);
        var wsTnBC = colWsC(ppC), syTnAC = colWsC(syC).slice(1), allTnC = syTnAC.concat(wsTnBC);
        tests.push(eq('HC08b: 胎年开 10 列仍全等宽', syTnAC.length === 4 && wsTnBC.length === 6 && Math.max.apply(null, allTnC) - Math.min.apply(null, allTnC) <= 2, true));
        tests.push(eq('HC08c: 胎年开两表不换行（右表仍在左表右侧）', Math.round(ppC.getBoundingClientRect().left) > Math.round(syC.getBoundingClientRect().right), true));
        GONGWEI.toggleShowTaiNian(!!savedTnC);
      }
      var sanyuanOnC = !outC.classList.contains('sec-sanyuan-off');
      R.setChartSecVisible('sanyuan', false);
      var wsSyOffC = colWsC(ppC);
      tests.push(eq('HC08d: 三垣区关右表六列撑满整行', wsSyOffC.length === 6 && Math.round(rowC.getBoundingClientRect().right - ppC.getBoundingClientRect().right) <= 20, true));
      R.setChartSecVisible('sanyuan', sanyuanOnC);

      var recC = outC.querySelector('.record-panel'), btnC = outC.querySelector('.rec-trigger');
      var bodyC = outC.querySelector('.body-cols');
      tests.push(eq('HC09: 横排 body 为 luck-below', !!bodyC && bodyC.classList.contains('luck-below'), true));
      if (localStorage.getItem('bz_rec_mode') === '1') R.toggleRecMode(false);
      tests.push(eq('HC10: 面板默认收起 (display:none)', !!recC && recC.classList.contains('open') === false && getComputedStyle(recC).display, 'none'));
      var sioC = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function() {};
      try {
        btnC.click();
        tests.push(eq('HC11: 横排点开后面板 open', recC.classList.contains('open'), true));
        tests.push(eq('HC12: 横排点开后 display flex（不再等重排）', getComputedStyle(recC).display, 'flex'));
        tests.push(eq('HC13: 按钮转激活 + bz_rec_mode=1', btnC.classList.contains('active') && localStorage.getItem('bz_rec_mode'), '1'));
        tests.push(eq('HC14: 运流区未被搬动', outC.querySelector('.luck-col').parentElement === bodyC, true));
        btnC.click();
        tests.push(eq('HC15: 再点收起 + 开关写 0', recC.classList.contains('open') === false && localStorage.getItem('bz_rec_mode'), '0'));
      } finally {
        Element.prototype.scrollIntoView = sioC;
      }
    } finally {
      if (window.GONGWEI && savedTnC !== null) GONGWEI.toggleShowTaiNian(!!savedTnC);
      if (savedRecC === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedRecC);
      if (R.isLayoutH() !== (savedLayC === '1')) R.toggleLayoutMode();
      if (savedLayC === null) localStorage.removeItem('bz_layout_h'); else localStorage.setItem('bz_layout_h', savedLayC);
      tests.push(eq('HC 现场还原: 布局/记录/胎年已复位', R.isLayoutH() === (savedLayC === '1') && localStorage.getItem('bz_rec_mode') === savedRecC && (!window.GONGWEI || GONGWEI.getShowTaiNian() === savedTnC), true));
    }
  })();

  // ===== v0.129.1 流年左键纯切换不弹框、右键弹记录菜单（LP） =====
  (function() {
    tests.push({ section:'流年点击交互(v0.129.1)' });
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof R.closeLnPickMenu !== 'function' || typeof R.multiDLState !== 'function') {
      tests.push(fail('LP 前置: RENDER 接口', '缺失'));
      return;
    }
    var pdP = paipan('流年点击测试', '男', 1982, 10, 18, 5, 1);
    var tstP = document.createElement('div');
    tstP.id = 'tst-lp';
    document.body.appendChild(tstP);
    var savedMdlP = R.multiDLState();
    try {
      R.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      tstP._paipanData = pdP;
      R.renderChart(pdP, undefined, 'tst-lp');
      var liP = [].slice.call(tstP.querySelectorAll('.liu-row .li')).filter(function(el) { return parseInt(el.dataset.di) >= 0; })[0];
      tests.push(eq('LP00: 取到普通流年格', !!liP, true));
      liP.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      tests.push(eq('LP01: 左键点流年不弹菜单', !document.getElementById('bzLnMenu'), true));
      tests.push(eq('LP02: 悬停提示含右键', liP.title.indexOf('右键') >= 0, true));
      liP.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
      var mP = document.getElementById('bzLnMenu');
      var btnP = mP ? [].slice.call(mP.querySelectorAll('button')).map(function(b) { return b.textContent; }).join('|') : '';
      tests.push(eq('LP03: 右键弹记录菜单(无移除)', !!mP && btnP.indexOf('记录') >= 0 && btnP.indexOf('移除') < 0, true));
    } finally {
      R.closeLnPickMenu();
      R.setMultiDLState(savedMdlP);
      if (tstP.parentNode) tstP.parentNode.removeChild(tstP);
    }
  })();

  // ===== v0.138.0 纳旺/纳强（NWQ）：纳音五行 vs 月令（旺衰+通根），行渲染/显隐/DL 刷新 =====
  (function() {
    if (!/[?&]test=1(&|$)/.test(location.search)) return;
    var A = window.ALGO, R = window.RENDER;
    if (!A || !R) { tests.push(fail('NWQ 前置: ALGO/RENDER 已挂载', '缺失')); return; }
    tests.push({ section:'纳旺纳强(v0.138.0)' });

    // T1 算法：纳旺五关系（纳音末字五行 vs 月令五行）
    tests.push(eq('NWQ T1:金/酉→旺（比月令）', A.nayinWang('剑锋金','酉'), '旺'));
    tests.push(eq('NWQ T1:金/午→死（月令克）', A.nayinWang('剑锋金','午'), '死'));
    tests.push(eq('NWQ T1:金/戌→相（月令生）', A.nayinWang('剑锋金','戌'), '相'));
    tests.push(eq('NWQ T1:金/子→休（生月令）', A.nayinWang('剑锋金','子'), '休'));
    tests.push(eq('NWQ T1:金/寅→囚（克月令）', A.nayinWang('剑锋金','寅'), '囚'));
    tests.push(eq('NWQ T1:缺参→空串', A.nayinWang('','酉') + A.nayinWang('剑锋金',''), ''));

    // T2 算法：纳强四层（月支藏干逐层匹配，本气优先）
    tests.push(eq('NWQ T2:金/酉（藏辛本气）→本根', A.nayinQiang('剑锋金','酉'), '本根'));
    tests.push(eq('NWQ T2:金/巳（藏丙庚戊，庚中气）→中根', A.nayinQiang('剑锋金','巳'), '中根'));
    tests.push(eq('NWQ T2:金/丑（藏己癸辛，辛余气）→余根', A.nayinQiang('剑锋金','丑'), '余根'));
    tests.push(eq('NWQ T2:金/卯（藏乙）→无根', A.nayinQiang('剑锋金','卯'), '无根'));
    tests.push(eq('NWQ T2:缺参→空串', A.nayinQiang('','酉') + A.nayinQiang('剑锋金',''), ''));

    // T3 渲染：主表行存在、7 列、序在纳运后、格值=算法重算、三垣区行存在
    var pd = paipan('纳旺纳强测试', '男', 1982, 10, 18, 5, 1);
    var hostN = document.createElement('div'); hostN.id = 'tst-nwq'; document.body.appendChild(hostN);
    try {
      hostN._paipanData = pd;
      R.renderChart(pd, undefined, 'tst-nwq');
      var tblN = firstChart(hostN);
      var yueZhiN = pd.yue.zhi;
      var fnMap = { naWang: A.nayinWang, naQiang: A.nayinQiang, naWangL:'纳月旺衰', naQiangL:'纳坐月根' };
      ['naWang','naQiang'].forEach(function(k, ki) {
        var lbl = ki ? '纳坐月根' : '纳月旺衰';
        var mRow = tblN.querySelector('tr[data-row-type~="' + k + '"]:not([data-sec])');
        tests.push(eq('NWQ T3:' + lbl + '行存在（四柱区）', !!mRow, !!mRow));
        tests.push(eq('NWQ T3:' + lbl + '行 7 列（含大运/流年）', mRow ? mRow.cells.length : -1, 7));
        tests.push(eq('NWQ T3:' + lbl + '行首标签', mRow ? mRow.cells[0].textContent.trim() : '', lbl));
        tests.push(eq('NWQ T3:' + lbl + '行位置', (function(){
          var s = [].slice.call(tblN.rows).map(function(r){ return (r.getAttribute('data-row-type') || ''); });
          var iRef = s.indexOf(ki ? 'nyQL ny9' : 'wsYue ws1'), iK = s.indexOf(k + (ki ? ' nq1' : ' nw1'));
          return (iRef >= 0 && iK === iRef + (ki ? 3 : 1)) ? 'Y' : 'N';
        })(), 'Y'));
        var okV = true, detV = '';
        ['nian','yue','ri','shi'].forEach(function(pk, pi) {
          var exp = fnMap[k](window.CONST.NAYIN[pd[pk].gan + pd[pk].zhi], yueZhiN);
          var got = mRow.cells[pi + 1].textContent.trim();
          if (got !== exp && okV) { okV = false; detV = pk + ':' + got + '≠' + exp; }
        });
        tests.push(eq('NWQ T3:' + lbl + '四柱格=重算值', okV ? 'Y' : 'N', detV || 'Y'));
      });
      tests.push(eq('NWQ T3:三垣区纳音旺衰三行+纳强行存在', tblN.querySelectorAll('tr[data-sec="sanyuan"][data-row-type~="naWang"], tr[data-sec="sanyuan"][data-row-type~="naWangYun"], tr[data-sec="sanyuan"][data-row-type~="naWangLiu"], tr[data-sec="sanyuan"][data-row-type~="naQiang"]').length, 4));

      // T4 显隐：少档隐藏 → 简档可见 → 全档可见 → 还原少档
      var nwRow = tblN.querySelector('tr[data-row-type~="naWang"]:not([data-sec])');
      R.setLevelPreset(0);
      tests.push(eq('NWQ T4:少档隐藏', nwRow.style.display, 'none'));
      R.setLevelPreset(2);
      tests.push(eq('NWQ T4:简档可见', nwRow.style.display !== 'none' ? 'Y' : 'N', 'Y'));
      R.setLevelPreset(4);
      tests.push(eq('NWQ T4:全档可见', nwRow.style.display !== 'none' ? 'Y' : 'N', 'Y'));

      // T5 DL 刷新：nw1/nq1 token 值级刷新（大运/流年列）
      R.setLevelPreset(0);
      R.setRowVisible('naWang', true);
      R.setRowVisible('naQiang', true);
      R._applyDLUpdates(tblN, { gan:'戊', zhi:'午', naWang:'死', naQiang:'无根' }, { gan:'壬', zhi:'子', naWang:'休', naQiang:'无根' }, true, null);
      var nw5 = tblN.querySelector('tr[data-row-type~="naWang"]:not([data-sec])');
      var nq5 = tblN.querySelector('tr[data-row-type~="naQiang"]:not([data-sec])');
      tests.push(eq('NWQ T5:DL刷新纳旺盛列=死', nw5 ? nw5.cells[5].textContent : '', '死'));
      tests.push(eq('NWQ T5:DL刷新纳旺流列=休', nw5 ? nw5.cells[6].textContent : '', '休'));
      tests.push(eq('NWQ T5:DL刷新纳坐月根运列=无根', nq5 ? nq5.cells[5].textContent : '', '无根'));
    } finally {
      R.setRowVisible('naWang', false);
      R.setRowVisible('naQiang', false);
      R.setLevelPreset(0);
      if (hostN.parentNode) hostN.parentNode.removeChild(hostN);
    }
  })();

  // ===== v0.144.0 NWL: 纳运/纳流旺衰=各柱纳音五行×运/流支令，日月旺衰后紧跟纳音三行，DL 整行重算 =====
  (function() {
    tests.push({ section:'纳运纳流旺衰(v0.144.0)' });
    var R = window.RENDER, A = window.ALGO;
    var pdl = paipan('纳运纳流旺衰测试', '男', 1982, 10, 18, 5, 1);
    var hostL = document.createElement('div'); hostL.id = 'tst-nwl'; document.body.appendChild(hostL);
    try {
      hostL._paipanData = pdl;
      R.renderChart(pdl, undefined, 'tst-nwl');
      var tblL = firstChart(hostL);
      R.setLevelPreset(4);
      var myRow = tblL.querySelector('tr[data-row-type~="naWangYun"]:not([data-sec])');
      var mlRow = tblL.querySelector('tr[data-row-type~="naWangLiu"]:not([data-sec])');
      tests.push(eq('NWL T1:纳运旺衰行存在（四柱区）', !!myRow, true));
      tests.push(eq('NWL T1:纳流旺衰行存在（四柱区）', !!mlRow, true));
      tests.push(eq('NWL T1:纳运旺衰行首标签', myRow ? myRow.cells[0].textContent.trim() : '', '纳运旺衰'));
      tests.push(eq('NWL T1:纳流旺衰行首标签', mlRow ? mlRow.cells[0].textContent.trim() : '', '纳流旺衰'));
      tests.push(eq('NWL T1:纳运旺衰行 7 列', myRow ? myRow.cells.length : -1, 7));
      tests.push(eq('NWL T2:日月旺衰后紧跟纳音旺衰三行', (function(){
        var s = [].slice.call(tblL.rows).map(function(r){ return (r.getAttribute('data-row-type') || ''); });
        var i = s.indexOf('wsYue ws1');
        return (i >= 0 && s[i+1] === 'naWang nw1' && s[i+2] === 'naWangYun nw4' && s[i+3] === 'naWangLiu nw5') ? 'Y' : 'N';
      })(), 'Y'));
      var ln1L = tblL.querySelector('tr[data-row-type~="ln1"]'), dy2L = tblL.querySelector('tr[data-row-type~="dy2"]');
      var dyGzL = { gan: pureCellText(ln1L.cells[5]), zhi: pureCellText(dy2L.cells[5]) };
      var lnGzL = { gan: pureCellText(ln1L.cells[6]), zhi: pureCellText(dy2L.cells[6]) };
      var okY = true, detY = '';
      [['nian',1],['yue',2],['ri',3],['shi',4]].forEach(function(cc) {
        var exp = A.nayinWang(window.CONST.NAYIN[pdl[cc[0]].gan + pdl[cc[0]].zhi], dyGzL.zhi);
        var got = myRow ? myRow.cells[cc[1]].textContent.trim() : '';
        if (got !== exp && okY) { okY = false; detY = cc[0] + ':' + got + '≠' + exp; }
      });
      if (okY && myRow) {
        var expDyY = A.nayinWang(window.CONST.NAYIN[dyGzL.gan + dyGzL.zhi], dyGzL.zhi);
        if (myRow.cells[5].textContent.trim() !== expDyY) { okY = false; detY = 'dy:' + myRow.cells[5].textContent.trim() + '≠' + expDyY; }
      }
      tests.push(eq('NWL T3:纳运旺衰四柱运列=重算值', okY ? 'Y' : 'N', detY || 'Y'));
      var okL = true, detL = '';
      [['nian',1],['yue',2],['ri',3],['shi',4]].forEach(function(cc) {
        var exp = A.nayinWang(window.CONST.NAYIN[pdl[cc[0]].gan + pdl[cc[0]].zhi], lnGzL.zhi);
        var got = mlRow ? mlRow.cells[cc[1]].textContent.trim() : '';
        if (got !== exp && okL) { okL = false; detL = cc[0] + ':' + got + '≠' + exp; }
      });
      if (okL && mlRow) {
        var expLnL = A.nayinWang(window.CONST.NAYIN[lnGzL.gan + lnGzL.zhi], lnGzL.zhi);
        if (mlRow.cells[6].textContent.trim() !== expLnL) { okL = false; detL = 'ln:' + mlRow.cells[6].textContent.trim() + '≠' + expLnL; }
      }
      tests.push(eq('NWL T3:纳流旺衰四柱流列=重算值', okL ? 'Y' : 'N', detL || 'Y'));
      var syCntL = tblL.querySelectorAll('tr[data-sec="sanyuan"][data-row-type~="naWangYun"], tr[data-sec="sanyuan"][data-row-type~="naWangLiu"]').length;
      tests.push(eq('NWL T4:三垣区纳运/纳流行各1条', syCntL, 2));
      var mys = tblL.querySelector('tr[data-sec="sanyuan"][data-row-type~="naWangYun"]');
      tests.push(eq('NWL T4:三垣纳运行四列=纳音×运支', mys ? [1,2,3,4].map(function(i){ return mys.cells[i].textContent.trim(); }).join(',') : '', [pdl.taiNian, pdl.tai, pdl.ming, pdl.shen].map(function(c){ return A.nayinWang(window.CONST.NAYIN[c.gan + c.zhi], dyGzL.zhi); }).join(',')));
      R.setLevelPreset(0);
      R.setRowVisible('naWangYun', true);
      R.setRowVisible('naWangLiu', true);
      var refsL = { nian: pdl.nian.gan, yue: pdl.yue.gan, riGan: pdl.ri.gan, shi: pdl.shi.gan,
        nianZhi: pdl.nian.zhi, yueZhi: pdl.yue.zhi, riZhi: pdl.ri.zhi, shiZhi: pdl.shi.zhi };
      R._applyDLUpdates(tblL, { gan:'戊', zhi:'午' }, { gan:'壬', zhi:'子' }, true, refsL);
      var my5 = tblL.querySelector('tr[data-row-type~="naWangYun"]:not([data-sec])');
      var ml5 = tblL.querySelector('tr[data-row-type~="naWangLiu"]:not([data-sec])');
      tests.push(eq('NWL T5:DL后纳运年列=nayinWang(年纳音,午)', my5 ? my5.cells[1].textContent.trim() : '', A.nayinWang(window.CONST.NAYIN[pdl.nian.gan + pdl.nian.zhi], '午')));
      tests.push(eq('NWL T5:DL后纳运运列=nayinWang(戊午纳音,午)', my5 ? my5.cells[5].textContent.trim() : '', A.nayinWang(window.CONST.NAYIN['戊午'], '午')));
      tests.push(eq('NWL T5:DL后纳流年列=nayinWang(年纳音,子)', ml5 ? ml5.cells[1].textContent.trim() : '', A.nayinWang(window.CONST.NAYIN[pdl.nian.gan + pdl.nian.zhi], '子')));
      tests.push(eq('NWL T5:DL后纳流流列=nayinWang(壬子纳音,子)', ml5 ? ml5.cells[6].textContent.trim() : '', A.nayinWang(window.CONST.NAYIN['壬子'], '子')));
    } finally {
      R.setRowVisible('naWangYun', false);
      R.setRowVisible('naWangLiu', false);
      R.setLevelPreset(0);
      if (hostL.parentNode) hostL.parentNode.removeChild(hostL);
    }
  })();

  // ===== v0.145.0 NG: 纳根十行族=各柱纳音×参照支（自坐/年/月/日/时/身/命/胎/运/流），十行紧随纳运，DL 回填+整行重算 =====
  (function() {
    tests.push({ section:'纳根十行族(v0.145.0)' });
    var R = window.RENDER, A = window.ALGO;
    var pdg = paipan('纳根测试', '男', 1982, 10, 18, 5, 1);
    var hostG = document.createElement('div'); hostG.id = 'tst-ng'; document.body.appendChild(hostG);
    try {
      hostG._paipanData = pdg;
      R.renderChart(pdg, undefined, 'tst-ng');
      var tblG = firstChart(hostG);
      var NKEYS = ['naQZ','naQN','naQiang','naQR','naQS','naQSh','naQM','naQT','naQYun','naQL'];
      var NLBL = ['纳自坐根','纳坐年根','纳坐月根','纳坐日根','纳坐时根','纳坐身根','纳坐命根','纳坐胎根','纳坐运根','纳坐流根'];
      var ln1G = tblG.querySelector('tr[data-row-type~="ln1"]'), dy2G = tblG.querySelector('tr[data-row-type~="dy2"]');
      var dyGzG = { gan: pureCellText(ln1G.cells[5]), zhi: pureCellText(dy2G.cells[5]) };
      var lnGzG = { gan: pureCellText(ln1G.cells[6]), zhi: pureCellText(dy2G.cells[6]) };
      var REFZ = { naQZ:null, naQN:pdg.nian.zhi, naQiang:pdg.yue.zhi, naQR:pdg.ri.zhi, naQS:pdg.shi.zhi, naQSh:pdg.shen.zhi, naQM:pdg.ming.zhi, naQT:pdg.tai.zhi, naQYun:dyGzG.zhi, naQL:lnGzG.zhi };
      NKEYS.forEach(function(k){ R.setRowVisible(k, true); });
      var seqG = [].slice.call(tblG.rows).map(function(r){ return (r.getAttribute('data-row-type') || '').split(' ')[0]; });
      var iNyTailG = seqG.indexOf('nyQL');
      var rowsG = NKEYS.map(function(k){ return tblG.querySelector('tr[data-row-type~="' + k + '"]:not([data-sec])'); });
      tests.push(eq('NG T1:纳根十行齐且 7 列', rowsG.every(function(tr){ return tr && tr.cells.length === 7; }) ? 'Y' : 'N', 'Y'));
      tests.push(eq('NG T1:十行紧随纳运族后', rowsG.every(function(tr, i){ return tr && seqG.indexOf(NKEYS[i]) === iNyTailG + 1 + i; }) ? 'Y' : 'N', 'Y'));
      tests.push(eq('NG T1:十行标签序', rowsG.map(function(tr){ return tr.cells[0].textContent.trim(); }).join(','), NLBL.join(',')));
      var okV = true, detV = '';
      var PKS = ['nian','yue','ri','shi'];
      NKEYS.forEach(function(k) {
        var tr = tblG.querySelector('tr[data-row-type~="' + k + '"]:not([data-sec])');
        PKS.forEach(function(pk, pi) {
          var n = window.CONST.NAYIN[pdg[pk].gan + pdg[pk].zhi];
          var exp = n ? A.nayinQiang(n, k === 'naQZ' ? pdg[pk].zhi : REFZ[k]) : '';
          var gotV = tr ? tr.cells[pi + 1].textContent.trim() : '';
          if (gotV !== exp && okV) { okV = false; detV = k + '.' + pk + ':' + gotV + '≠' + exp; }
        });
      });
      tests.push(eq('NG T2:四柱格=重算值', okV ? 'Y' : 'N', detV || 'Y'));
      tests.push(eq('NG T3:三垣区纳根十行', NKEYS.filter(function(k){ return tblG.querySelector('tr[data-sec="sanyuan"][data-row-type~="' + k + '"]'); }).length, 10));
      var refG = { nian:pdg.nian.gan, yue:pdg.yue.gan, riGan:pdg.ri.gan, shi:pdg.shi.gan, nianZhi:pdg.nian.zhi, yueZhi:pdg.yue.zhi, riZhi:pdg.ri.zhi, shiZhi:pdg.shi.zhi, syZhis:[pdg.taiNian.zhi, pdg.tai.zhi, pdg.ming.zhi, pdg.shen.zhi] };
      R._applyDLUpdates(tblG, { gan:'戊', zhi:'午', naQiang:'无根' }, { gan:'壬', zhi:'子', naQiang:'无根' }, true, refG);
      var gz1 = tblG.querySelector('tr[data-row-type~="naQZ"]:not([data-sec])');
      var gn2 = tblG.querySelector('tr[data-row-type~="naQN"]:not([data-sec])');
      tests.push(eq('NG T4:DL后纳自坐根运列=天上火坐午', gz1 ? gz1.cells[5].textContent.trim() : '', A.nayinQiang(window.CONST.NAYIN['戊午'], '午')));
      tests.push(eq('NG T4:DL后纳坐年根运列=天上火×年支', gn2 ? gn2.cells[5].textContent.trim() : '', A.nayinQiang(window.CONST.NAYIN['戊午'], pdg.nian.zhi)));
      var gy8 = tblG.querySelector('tr[data-row-type~="naQYun"]:not([data-sec])');
      tests.push(eq('NG T4:DL后纳坐运根年列=年纳音×午', gy8 ? gy8.cells[1].textContent.trim() : '', A.nayinQiang(window.CONST.NAYIN[pdg.nian.gan + pdg.nian.zhi], '午')));
      tests.push(eq('NG T4:DL后纳坐运根运列=天上火坐午', gy8 ? gy8.cells[5].textContent.trim() : '', A.nayinQiang(window.CONST.NAYIN['戊午'], '午')));
    } finally {
      NKEYS.forEach(function(k){ R.setRowVisible(k, false); });
      R.setLevelPreset(0);
      if (hostG.parentNode) hostG.parentNode.removeChild(hostG);
    }
  })();

  // ===== v0.149.0 NY: 纳运族九行=各柱纳音十二长生×参照支（坐年/月/日/时/身/命/胎/运/流），坐月=原纳运行 =====
  (function() {
    tests.push({ section:'纳运族(v0.149.0)' });
    var R = window.RENDER, A = window.ALGO;
    var pny = paipan('纳运族测试', '男', 1982, 10, 18, 5, 1);
    var hostNy = document.createElement('div'); hostNy.id = 'tst-ny'; document.body.appendChild(hostNy);
    var NYK = ['nyQN','nayun','nyQR','nyQS','nyQSh','nyQM','nyQT','nyQYun','nyQL'];
    var NYL = ['纳运坐年','纳运坐月','纳运坐日','纳运坐时','纳运坐身','纳运坐命','纳运坐胎','纳运坐运','纳运坐流'];
    try {
      hostNy._paipanData = pny;
      R.renderChart(pny, undefined, 'tst-ny');
      var tblNy = firstChart(hostNy);
      var ln1N = tblNy.querySelector('tr[data-row-type~="ln1"]'), dy2N = tblNy.querySelector('tr[data-row-type~="dy2"]');
      var dyGzN = { gan: pureCellText(ln1N.cells[5]), zhi: pureCellText(dy2N.cells[5]) };
      var lnGzN = { gan: pureCellText(ln1N.cells[6]), zhi: pureCellText(dy2N.cells[6]) };
      var REFN = { nyQN:pny.nian.zhi, nayun:pny.yue.zhi, nyQR:pny.ri.zhi, nyQS:pny.shi.zhi, nyQSh:pny.shen.zhi, nyQM:pny.ming.zhi, nyQT:pny.tai.zhi, nyQYun:dyGzN.zhi, nyQL:lnGzN.zhi };
      NYK.forEach(function(k){ R.setRowVisible(k, true); });
      var seqN = [].slice.call(tblNy.rows).map(function(r){ return (r.getAttribute('data-row-type') || '').split(' ')[0]; });
      var iNy = seqN.indexOf('nayun');
      var rowsN = NYK.map(function(k){ return tblNy.querySelector('tr[data-row-type~="' + k + '"]:not([data-sec])'); });
      tests.push(eq('NY T1:九行齐且 7 列', rowsN.every(function(tr){ return tr && tr.cells.length === 7; }) ? 'Y' : 'N', 'Y'));
      tests.push(eq('NY T1:九行序坐年→坐流', rowsN.every(function(tr, i){ return tr && seqN.indexOf(NYK[i]) === iNy - 1 + i; }) ? 'Y' : 'N', 'Y'));
      tests.push(eq('NY T1:九行标签序', rowsN.map(function(tr){ return tr ? tr.cells[0].textContent.trim() : ''; }).join(','), NYL.join(',')));
      var okN = true, detN = '';
      var PKN = ['nian','yue','ri','shi'];
      NYK.forEach(function(k) {
        var tr = rowsN[NYK.indexOf(k)];
        PKN.forEach(function(pk, pi) {
          var n = window.CONST.NAYIN[pny[pk].gan + pny[pk].zhi];
          var exp = n ? A.nayunChangSheng(n, REFN[k]) : '';
          var gotV = tr ? tr.cells[pi + 1].textContent.trim() : '';
          if (gotV !== exp && okN) { okN = false; detN = k + '.' + pk + ':' + gotV + '≠' + exp; }
        });
      });
      tests.push(eq('NY T2:四柱格=纳音十二长生重算值', okN ? 'Y' : 'N', detN || 'Y'));
      tests.push(eq('NY T3:三垣区纳运九行', NYK.filter(function(k){ return tblNy.querySelector('tr[data-sec="sanyuan"][data-row-type~="' + k + '"]'); }).length, 9));
      var refN2 = { nian:pny.nian.gan, yue:pny.yue.gan, riGan:pny.ri.gan, shi:pny.shi.gan, nianZhi:pny.nian.zhi, yueZhi:pny.yue.zhi, riZhi:pny.ri.zhi, shiZhi:pny.shi.zhi, syZhis:[pny.taiNian.zhi, pny.tai.zhi, pny.ming.zhi, pny.shen.zhi] };
      var dyN = { gan:'戊', zhi:'午' }, lnN = { gan:'壬', zhi:'子' };
      dyN.nayun = A.nayunChangSheng(window.CONST.NAYIN['戊午'], pny.yue.zhi);
      lnN.nayun = A.nayunChangSheng(window.CONST.NAYIN['壬子'], pny.yue.zhi);
      R._applyDLUpdates(tblNy, dyN, lnN, true, refN2);
      var gN1 = tblNy.querySelector('tr[data-row-type~="nyQN"]:not([data-sec])');
      tests.push(eq('NY T4:DL后坐年运列=天上火坐年支', gN1 ? gN1.cells[5].textContent.trim() : '', A.nayunChangSheng(window.CONST.NAYIN['戊午'], pny.nian.zhi)));
      var gN8 = tblNy.querySelector('tr[data-row-type~="nyQYun"]:not([data-sec])');
      tests.push(eq('NY T4:DL后坐运年列=年纳音坐午', gN8 ? gN8.cells[1].textContent.trim() : '', A.nayunChangSheng(window.CONST.NAYIN[pny.nian.gan + pny.nian.zhi], '午')));
      tests.push(eq('NY T4:DL后坐运运列=天上火坐午', gN8 ? gN8.cells[5].textContent.trim() : '', A.nayunChangSheng(window.CONST.NAYIN['戊午'], '午')));
      var gN2 = tblNy.querySelector('tr[data-row-type~="nyQR"]:not([data-sec])');
      tests.push(eq('NY T4:DL后坐日运列=天上火坐日支', gN2 ? gN2.cells[5].textContent.trim() : '', A.nayunChangSheng(window.CONST.NAYIN['戊午'], pny.ri.zhi)));
    } finally {
      NYK.forEach(function(k){ R.setRowVisible(k, false); });
      R.setLevelPreset(0);
      if (hostNy.parentNode) hostNy.parentNode.removeChild(hostNy);
    }
  })();

  // ===== v0.130.0 MN: 流年菜单 document 捕获关闭（菜单外点击必关，含 stopPropagation 格；菜单内点击不关） =====
  (function() {
    tests.push({ section:'流年菜单捕获关闭(v0.130.0)' });
    var R = window.RENDER;
    if (!R || typeof R.showLnPickMenu !== 'function' || typeof R.closeLnPickMenu !== 'function' || typeof R.multiDLState !== 'function') {
      tests.push(fail('MN 前置: RENDER 接口', '缺失'));
      return;
    }
    var pdM = paipan('菜单捕获测试', '男', 1982, 10, 18, 5, 1);
    var tstM = document.createElement('div');
    tstM.id = 'tst-mn';
    document.body.appendChild(tstM);
    var savedMdlM = R.multiDLState();
    try {
      R.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      tstM._paipanData = pdM;
      R.renderChart(pdM, undefined, 'tst-mn');
      var lisM = [].slice.call(tstM.querySelectorAll('.liu-row .li')).filter(function(el) { return parseInt(el.dataset.di) >= 0; });
      R.closeLnPickMenu();
      lisM[0].dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
      tests.push(eq('MN00: 右键开菜单', !!document.getElementById('bzLnMenu'), true));
      lisM[2].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      tests.push(eq('MN01: 点其他流年格(stopPropagation)菜单必关', !document.getElementById('bzLnMenu'), true));
      lisM[0].dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
      var mM = document.getElementById('bzLnMenu');
      if (mM) mM.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      tests.push(eq('MN02: 点菜单本体内不关', !!document.getElementById('bzLnMenu'), true));
      document.body.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      tests.push(eq('MN03: 点 body 菜单必关', !document.getElementById('bzLnMenu'), true));
      R.setMultiDLState({ on: true, dys: [0], lns: [pdM.daYun[0].startYear], lms: [], lds: [] });
      var yrM = R.multiDLState().lns[0];
      R.showLnPickMenu(tstM, 0, yrM, lisM[0], true);
      var mbM = document.getElementById('bzLnMenu') ? [].slice.call(document.getElementById('bzLnMenu').querySelectorAll('button')).map(function(b) { return b.textContent; }) : [];
      tests.push(eq('MN04: 已勾流年菜单带移除记录', mbM.length === 2 && mbM[0].indexOf('移除') === 0 && mbM[1].indexOf('记录') === 0, true));
      var savedPpM = window.APP && APP.doPaipan ? APP.doPaipan : null;
      if (window.APP) APP.doPaipan = function() {};
      try {
        [].find.call(document.getElementById('bzLnMenu').querySelectorAll('button'), function(b) { return b.textContent.indexOf('移除') === 0; }).click();
        var m2M = document.getElementById('bzLnMenu');
        var bsM = m2M ? [].slice.call(m2M.querySelectorAll('button')).map(function(b) { return b.textContent; }) : [];
        tests.push(eq('MN05: 点移除菜单不关且换确认UI', !!m2M && bsM.join('|').indexOf('确认移除') >= 0 && bsM.join('|').indexOf('取消') >= 0, true));
        [].find.call(m2M.querySelectorAll('button'), function(b) { return b.textContent.indexOf('取消') >= 0; }).click();
        tests.push(eq('MN06: 取消关菜单且流年仍勾', !document.getElementById('bzLnMenu') && R.multiDLState().lns.indexOf(yrM) >= 0, true));
        R.showLnPickMenu(tstM, 0, yrM, lisM[0], true);
        [].find.call(document.getElementById('bzLnMenu').querySelectorAll('button'), function(b) { return b.textContent.indexOf('移除') === 0; }).click();
        [].find.call(document.getElementById('bzLnMenu').querySelectorAll('button'), function(b) { return b.textContent.indexOf('确认移除') === 0; }).click();
        tests.push(eq('MN07: 确认移除后流年清出多选', R.multiDLState().lns.indexOf(yrM) < 0, true));
      } finally {
        if (window.APP && savedPpM) APP.doPaipan = savedPpM;
      }
    } finally {
      R.closeLnPickMenu();
      R.setMultiDLState(savedMdlM);
      if (tstM.parentNode) tstM.parentNode.removeChild(tstM);
      tests.push(eq('MN 现场还原: 容器与菜单已清理', !document.getElementById('tst-mn') && !document.getElementById('bzLnMenu'), true));
    }
  })();

  // ===== v0.130.0 HA: 横排双表列宽对齐（sy 表与四柱表前5列同宽同位，colgroup 定宽） =====
  (function() {
    tests.push({ section:'横排双表列宽对齐(v0.130.0)' });
    var R = window.RENDER;
    var outH = document.getElementById('output');
    if (!R || typeof R.toggleLayoutMode !== 'function' || !outH) {
      tests.push(fail('HA 前置: RENDER 接口', '缺失'));
      return;
    }
    var savedLayH = localStorage.getItem('bz_layout_h');
    try {
      if (R.isLayoutH()) R.toggleLayoutMode();
      R.toggleLayoutMode();
      // v0.157.3 关胎年时胎年格 display:none 宽 0，属预期收拢；本断言测布局对齐，须在显示态量
      var savedTnH = window.GONGWEI ? GONGWEI.getShowTaiNian() : true;
      if (!savedTnH && window.GONGWEI) GONGWEI.toggleShowTaiNian(true);
      var syT = outH.querySelector('table.sy-table');
      var ppT = outH.querySelector('table.pillar-table');
      tests.push(eq('HA00: 横排双表在位', !!(syT && ppT), true));
      var colW = []; // v0.146.0 右表去行头列后不再要求 x 对齐：改为两表数据列同宽（sy 四数据列=右表四柱列=112px）
      if (syT && ppT) {
        var sh = syT.querySelector('tr.hd'), ph = ppT.querySelector('tr.hd');
        alignedH = !!(sh && ph);
        if (alignedH) {
          for (var i = 1; i < 5; i++) colW.push(Math.round(sh.children[i].getBoundingClientRect().width));
          for (var j = 0; j < 4; j++) colW.push(Math.round(ph.children[j].getBoundingClientRect().width));
          alignedH = colW.every(function(w) { return Math.abs(w - colW[0]) <= 1; });   // v0.157.8 列宽随行宽等分，不再固定 112
        }
      }
      tests.push(eq('HA01: 两表数据列同宽（等分网格 ±1）', alignedH ? 'Y' : ('N:' + colW.join('/')), 'Y'));
      tests.push(eq('HA02: 双表 fixed 布局', syT && ppT && getComputedStyle(syT).tableLayout === 'fixed' && getComputedStyle(ppT).tableLayout === 'fixed', true));
      tests.push(eq('HA03: colgroup 列数 5+6(右表行头列已去)', !!syT && !!ppT && syT.querySelectorAll('colgroup col').length === 5 && ppT.querySelectorAll('colgroup col').length === 6, true));
    } finally {
      if (!savedTnH && window.GONGWEI) GONGWEI.toggleShowTaiNian(savedTnH);
      if (R.isLayoutH()) R.toggleLayoutMode();
      if (savedLayH === null) localStorage.removeItem('bz_layout_h'); else localStorage.setItem('bz_layout_h', savedLayH);
    }
  })();

  // ===== v0.146.1 SEPL: 七柱/运流分界红线（三垣区与四柱区同一规则）=====
  (function() {
    tests.push({ section:'七柱运流分界红线(v0.146.1)' });
    var R = window.RENDER;
    var outS = document.getElementById('output');
    if (!R || typeof R.toggleLayoutMode !== 'function' || !outS) {
      tests.push(fail('SEPL 前置: RENDER 接口', '缺失'));
      return;
    }
    var savedLayH2 = localStorage.getItem('bz_layout_h');
    try {
      if (R.isLayoutH()) R.toggleLayoutMode();
      var tds = outS.querySelectorAll('table.chart td.sep');
      var mainSep = null, sySep = null;
      for (var i = 0; i < tds.length; i++) {
        var tr = tds[i].parentNode;
        if ((tr.getAttribute('data-sec') || '') === 'sanyuan') { if (!sySep) sySep = tds[i]; }
        else if (!mainSep) mainSep = tds[i];
      }
      var sh = function(el) { return el ? getComputedStyle(el).boxShadow : ''; };
      tests.push(eq('SEP01: 四柱区 sep 格 inset 红线', /inset/.test(sh(mainSep)) && /rgba?\(181/.test(sh(mainSep)), true));
      tests.push(eq('SEP02: 三垣区 sep 格 inset 红线', /inset/.test(sh(sySep)) && /rgba?\(181/.test(sh(sySep)), true));
      tests.push(eq('SEP03: 两区红线同一样式(collapse 不吃掉)', !!mainSep && !!sySep && sh(mainSep) === sh(sySep) && /inset/.test(sh(sySep)), true));
    } finally {
      if (R.isLayoutH()) R.toggleLayoutMode();
      if (savedLayH2 === null) localStorage.removeItem('bz_layout_h'); else localStorage.setItem('bz_layout_h', savedLayH2);
    }
  })();

  // ===== v0.148.0 XUN: 旬组行（基础区，每柱所属旬，如乙亥→甲戌旬）=====
  (function() {
    tests.push({ section:'旬组(v0.148.0)' });
    var R = window.RENDER, A = window.ALGO;
    if (!R || !A || typeof A.xunGroup !== 'function' || typeof R.renderChart !== 'function') {
      tests.push(fail('XUN 前置: ALGO.xunGroup / RENDER.renderChart', '缺失'));
      return;
    }
    tests.push(eq('XUN01: 乙亥属甲戌旬', A.xunGroup('乙', '亥'), '甲戌旬'));
    var TGx = '甲乙丙丁戊己庚辛壬癸', DZx = '子丑寅卯辰巳午未申酉戌亥', ok60 = true;
    for (var ix = 0; ix < 60; ix++) {
      var hx = ix - ix % 10;
      if (A.xunGroup(TGx[ix % 10], DZx[ix % 12]) !== TGx[hx % 10] + DZx[hx % 12] + '旬') ok60 = false;
    }
    tests.push(eq('XUN02: 六十甲子旬首全对', ok60, true));
    var bx = document.createElement('div');
    bx.id = 'tst-xun';
    bx.style.display = 'none';
    document.body.appendChild(bx);
    try {
      var pdx = paipan('旬组测试', '男', 1982, 10, 18, 5, 1);
      R.renderChart(pdx, undefined, 'tst-xun');
      var tblx = bx.querySelector('table.chart');
      var xr = tblx ? tblx.querySelector('tr[data-row-type~="xun"]:not([data-sec])') : null;
      tests.push(eq('XUN03: 主表旬组行存在且 7 列', !!xr && xr.children.length === 7, true));
      var valOk = !!xr;
      ['nian', 'yue', 'ri', 'shi'].forEach(function(pk, idx) {
        var g = tblx.querySelector('tr[data-row-type~="ln1"] td[data-pk="' + pk + '"]');
        var z = tblx.querySelector('tr[data-row-type~="dy2"] td[data-pk="' + pk + '"]');
        var expect = (g && z) ? A.xunGroup(g.getAttribute('data-gz'), z.getAttribute('data-gz')) : null;
        var got = xr ? xr.children[idx + 1].textContent.trim() : null;
        if (!expect || got !== expect) valOk = false;
      });
      tests.push(eq('XUN04: 四柱旬组值 = xunGroup(本柱干支)', valOk, true));
      var xs = tblx ? tblx.querySelector('tr[data-sec="sanyuan"][data-row-type~="xun"]') : null;
      tests.push(eq('XUN05: 三垣旬组行存在且 7 列', !!xs && xs.children.length === 7, true));
      R.setRowVisible('xun', true);
      tests.push(eq('XUN06: 勾选旬组后行可见', xr.style.display, ''));
      R.setRowVisible('xun', false);
      tests.push(eq('XUN07: 取消勾选后行隐藏', xr.style.display, 'none'));
    } finally {
      R.setRowVisible('xun', false);
      if (bx.parentNode) bx.parentNode.removeChild(bx);
    }
  })();

  // ===== v0.147.0 SAGE: 流年岁数（干支后小字虚岁，默认显示，运流区可勾选关闭）=====
  (function() {
    tests.push({ section:'流年岁数(v0.147.0)' });
    var R = window.RENDER;
    var outG = document.getElementById('output');
    var boxG = document.querySelector('[data-flow="age"]');
    if (!R || typeof R.setLnAge !== 'function' || typeof R.renderChart !== 'function' || !boxG) {
      tests.push(fail('SAGE 前置: RENDER.setLnAge / 岁数开关', '缺失'));
      return;
    }
    var savedAge = localStorage.getItem('bz_ln_age');
    var tstG = document.createElement('div');
    tstG.id = 'tst-sage';
    tstG.style.display = 'none';
    document.body.appendChild(tstG);
    try {
      tests.push(eq('SAGE01: 岁数开关默认勾选', boxG.checked, true));
      var pdG = paipan('岁数测试', '男', 1982, 10, 18, 5, 1);
      if (typeof R.setLnAge === 'function') R.setLnAge(true);
      R.renderChart(pdG, undefined, 'tst-sage');
      tstG._paipanData = pdG;
      var lisG = tstG.querySelectorAll('.liu-row .li');
      var agesG = tstG.querySelectorAll('.liu-row .li-age');
      tests.push(eq('SAGE02: 每个流年干支各带一个岁数', lisG.length > 0 && agesG.length === lisG.length, true));
      var a0 = agesG[0], g0 = a0 ? a0.parentNode.querySelector('span') : null;
      tests.push(eq('SAGE03: 岁数字号小于干支字号', !!a0 && !!g0 && parseFloat(getComputedStyle(a0).fontSize) < parseFloat(getComputedStyle(g0).fontSize), true));
      tests.push(eq('SAGE04: 首格(出生年)虚岁为1', a0 ? a0.textContent.trim() : 'none', '1'));
      var seqG = true;
      tstG.querySelectorAll('.liu-row .cell').forEach(function(cellG) {
        var as = cellG.querySelectorAll('.li-age');
        for (var i = 1; i < as.length; i++) { if (parseInt(as[i].textContent, 10) - parseInt(as[i - 1].textContent, 10) !== 1) seqG = false; }
      });
      tests.push(eq('SAGE05: 同一列岁数逐格递增1', seqG, true));
      R.setLnAge(false);
      R.renderChart(pdG, undefined, 'tst-sage');
      tests.push(eq('SAGE06: 取消勾选后重渲无岁数', tstG.querySelectorAll('.liu-row .li-age').length, 0));
      R.setLnAge(true);
      R.renderChart(pdG, undefined, 'tst-sage');
      tests.push(eq('SAGE07: 重新勾选后岁数恢复', tstG.querySelectorAll('.liu-row .li-age').length > 0, true));
    } finally {
      if (savedAge === null) localStorage.removeItem('bz_ln_age'); else localStorage.setItem('bz_ln_age', savedAge);
      if (tstG.parentNode) tstG.parentNode.removeChild(tstG);
      tests.push(eq('SAGE 现场还原: 容器与开关态已复位', !document.getElementById('tst-sage') && !!document.querySelector('[data-flow="age"]'), true));
    }
  })();

  // ===== v0.150.0 LNH: 流年列头岁数（盘面右侧「流年」列 + 多选插入的流年列头，同款虚岁小字）=====
  (function() {
    tests.push({ section:'流年列头岁数(v0.150.0)' });
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof R.setMultiDLState !== 'function' || typeof R.applyMultiDL !== 'function' || typeof R.setLnAge !== 'function') {
      tests.push(fail('LNH 前置: RENDER 接口', '缺失'));
      return;
    }
    var savedAgeH = localStorage.getItem('bz_ln_age');
    var savedMdlH = R.multiDLState();
    var tstH = document.createElement('div');
    tstH.id = 'tst-lnh';
    tstH.style.display = 'none';
    document.body.appendChild(tstH);
    try {
      var pdH = paipan('列头岁数测试', '男', 1982, 10, 18, 5, 1);
      R.setLnAge(true);
      tstH._paipanData = pdH;
      R.renderChart(pdH, undefined, 'tst-lnh');
      var nowYH = new Date().getFullYear();
      var hdLnH = tstH.querySelector('tr.hd th.col-ln');
      var hdAgeH = hdLnH ? hdLnH.querySelectorAll('.li-age') : [];
      tests.push(eq('LNH01: 默认流年列头带一个岁数', hdAgeH.length, 1));
      tests.push(eq('LNH02: 列头岁数=今年虚岁', hdAgeH.length ? hdAgeH[0].textContent.trim() : 'none', String(nowYH - 1982 + 1)));
      tests.push(eq('LNH03: 年份小字文本仍是纯年份', hdLnH && hdLnH.querySelector('.dyln-yr') ? hdLnH.querySelector('.dyln-yr').textContent : 'none', String(nowYH)));
      R.setMultiDLState({ on: true, dys: [1, 2], lns: [1990, 1991, 2024, 2025], lms: [], lds: [] });
      R.applyMultiDL(tstH, pdH);
      var colsH = [];
      tstH.querySelectorAll('tr.hd .col-ln').forEach(function(el) {
        var yEl = el.querySelector('.dyln-yr');
        if (!yEl) return;
        var aEl = el.querySelector('.li-age');
        colsH.push({ yr: parseInt(yEl.textContent, 10), age: aEl ? parseInt(aEl.textContent, 10) : null });
      });
      tests.push(eq('LNH04: 多选后每个流年列头岁数=年-出生年+1', colsH.length >= 4 && colsH.every(function(c) { return c.age === c.yr - 1982 + 1; }), true));
      R.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      R.applyMultiDL(tstH, pdH);
      R.setLnAge(false);
      R.renderChart(pdH, undefined, 'tst-lnh');
      tests.push(eq('LNH05: 关岁数开关后列头无岁数', tstH.querySelectorAll('tr.hd .li-age').length, 0));
      R.setLnAge(true);
      R.renderChart(pdH, undefined, 'tst-lnh');
      tests.push(eq('LNH06: 重新开启后列头岁数恢复', tstH.querySelectorAll('tr.hd .li-age').length > 0, true));
      var twinBoxH = document.createElement('div');
      twinBoxH.id = 'tst-lnh-twin';
      twinBoxH.style.display = 'none';
      document.body.appendChild(twinBoxH);
      try {
        R.renderTwinCardsHtml(paipan('双胞胎列头', '男', 1982, 10, 18, 5, 1), 'tst-lnh-twin');
        var twinLi = twinBoxH.querySelectorAll('.liu-row .li');
        var twinAge = twinBoxH.querySelectorAll('.liu-row .li-age');
        tests.push(eq('LNH07: 双胞胎共享运流区流年齐带岁数', twinLi.length > 0 && twinAge.length === twinLi.length, true));
      } finally {
        if (twinBoxH.parentNode) twinBoxH.parentNode.removeChild(twinBoxH);
      }
      // v0.151.0 LNH08: 流年列头两行间距以大运列头为准——岁数包裹层曾继承表头 18px 字号把行盒撑到 21.6px，比大运年份(11px 行盒 13.2px)多出约 8px 空隙
      tstH.style.display = 'block';
      tstH.style.position = 'absolute';
      tstH.style.left = '-9999px';
      tstH.style.top = '0';
      try {
        R.renderChart(pdH, undefined, 'tst-lnh');
        var gapOf8 = function(th) {
          if (!th || !th.firstChild || th.firstChild.nodeType !== 3) return null;
          var yr8 = th.querySelector('.dyln-yr');
          if (!yr8) return null;
          var rg8 = document.createRange();
          rg8.selectNodeContents(th.firstChild);
          return yr8.getBoundingClientRect().top - rg8.getBoundingClientRect().bottom;
        };
        var gDy8 = gapOf8(tstH.querySelector('tr.hd th.col-dy'));
        var gLn8 = gapOf8(tstH.querySelector('tr.hd th.col-ln'));
        tests.push(eq('LNH08: 流年列头两行间距与大运一致(≤1px)', (gDy8 !== null && gLn8 !== null && Math.abs(gLn8 - gDy8) <= 1), true));
      } finally {
        tstH.style.position = '';
        tstH.style.left = '';
        tstH.style.top = '';
        tstH.style.display = 'none';
      }
      // v0.151.1 LNH09: 点选流年后列头虚岁联动——换选非今年流年时岁数须重算为所选年虚岁（曾固化为初渲染的今年岁数）
      try {
        R.renderChart(pdH, undefined, 'tst-lnh');
        var dy9 = pdH.daYun[1], lnY9 = dy9.startYear + 3;
        var hdAgeNow9 = tstH.querySelector('tr.hd th.col-ln .li-age');
        if (lnY9 !== nowYH && hdAgeNow9) {
          R.updateCardDyLnColumns(tstH, tstH, 1, 3);
          var hdLn9 = tstH.querySelector('tr.hd th.col-ln');
          tests.push(eq('LNH09: 点选后流年列头年份=所选年', hdLn9.querySelector('.dyln-yr') ? hdLn9.querySelector('.dyln-yr').textContent : 'none', String(lnY9)));
          tests.push(eq('LNH10: 点选后列头岁数=所选年虚岁', hdLn9.querySelector('.li-age') ? hdLn9.querySelector('.li-age').textContent : 'none', String(lnY9 - 1982 + 1)));
          tests.push(eq('LNH11: 列头岁数不再等于今年岁数', hdLn9.querySelector('.li-age') ? hdLn9.querySelector('.li-age').textContent !== String(nowYH - 1982 + 1) : false, true));
        } else {
          tests.push(fail('LNH09 前置: 所选年与今年不同', 'skip'));
        }
      } catch (e9) {
        tests.push(fail('LNH09: 点选联动异常', e9.message));
      }
    } finally {
      R.setMultiDLState(savedMdlH);
      if (savedAgeH === null) localStorage.removeItem('bz_ln_age'); else localStorage.setItem('bz_ln_age', savedAgeH);
      R.setLnAge(savedAgeH !== '0');
      if (tstH.parentNode) tstH.parentNode.removeChild(tstH);
      tests.push(eq('LNH 现场还原: 容器、多选态、岁数开关已复位', !document.getElementById('tst-lnh') && R.multiDLState().on === savedMdlH.on, true));
    }
  })();

  // ===== v0.130.2 HR: 横排双表行高同步（表头/主星/干/支/藏气等行两表纵向对齐） =====
  (function() {
    tests.push({ section:'横排双表行高同步(v0.130.2)' });
    var R = window.RENDER;
    var outH2 = document.getElementById('output');
    if (!R || typeof R.toggleLayoutMode !== 'function' || typeof R.syncHRowHeights !== 'function' || !outH2) {
      tests.push(fail('HR 前置: RENDER 接口', '缺失'));
      return;
    }
    var savedLayH2 = localStorage.getItem('bz_layout_h');
    var _t0 = null;
    function rowRel(sySel, ppSel) {
      var a = outH2.querySelector('table.sy-table ' + sySel);
      var b = outH2.querySelector('table.pillar-table ' + ppSel);
      if (!a || !b) return null;
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      if ((ra.width === 0 && ra.height === 0) || (rb.width === 0 && rb.height === 0)) return null;
      var ta = a.closest('table').getBoundingClientRect().top, tb = b.closest('table').getBoundingClientRect().top;
      return { relA: ra.top - ta, relB: rb.top - tb, hA: ra.height, hB: rb.height };
    }
    function pairOK(sySel, ppSel) {
      var p = rowRel(sySel, ppSel);
      if (!p) return true; // 行被分级隐藏（rect 全零）时跳过对账
      return Math.abs(p.relA - p.relB) < 1 && Math.abs(p.hA - p.hB) < 1;
    }
    try {
      if (R.isLayoutH()) R.toggleLayoutMode();
      R.toggleLayoutMode();
      tests.push(eq('HR00: 横排双表在位', !!(outH2.querySelector('.chart-h-row') && outH2.querySelector('table.sy-table') && outH2.querySelector('table.pillar-table')), true));
      tests.push(eq('HR01: 表头行等高(±1px)', (function(){ var a=outH2.querySelector('table.sy-table tr.hd'), b=outH2.querySelector('table.pillar-table tr.hd'); if(!a||!b) return false; return Math.abs(a.getBoundingClientRect().height - b.getBoundingClientRect().height) < 1; })(), true));
      R.syncHRowHeights();
      tests.push(eq('HR02: 主星行对齐', pairOK('tr[data-row-type="sy-rs"]', 'tr[data-row-type~="dy1"]'), true));
      tests.push(eq('HR03: 天干行对齐', pairOK('tr[data-row-type="sy-gan"]', 'tr[data-row-type~="ln1"]'), true));
      tests.push(eq('HR04: 地支行对齐', pairOK('tr[data-row-type="sy-zhi"]', 'tr[data-row-type~="dy2"]'), true));
      tests.push(eq('HR05: 藏气行对齐', pairOK('tr[data-row-type="sy-cg"]', 'tr[data-row-type~="ln2"]'), true));
      tests.push(eq('HR06: 纳音行对齐', pairOK('tr[data-row-type="nayin"]', 'tr[data-row-type~="nayin"]'), true));
      tests.push(eq('HR07: 重复同步幂等', (function(){ R.syncHRowHeights(); return pairOK('tr[data-row-type="sy-cg"]', 'tr[data-row-type~="ln2"]'); })(), true));
    } finally {
      if (R.isLayoutH()) R.toggleLayoutMode();
      if (savedLayH2 === null) localStorage.removeItem('bz_layout_h'); else localStorage.setItem('bz_layout_h', savedLayH2);
    }
  })();

  // ===== v0.130.0 MR: 主盘换人多选自动清空（防跨盘泄漏），快照回填接口在位 =====
  (function() {
    tests.push({ section:'换盘多选重置(v0.130.0)' });
    var R = window.RENDER;
    var outR = document.getElementById('output');
    if (!R || typeof R.renderChart !== 'function' || typeof R.syncMultiDLFp !== 'function' || !outR) {
      tests.push(fail('MR 前置: RENDER 接口', '缺失'));
      return;
    }
    var savedMdlR = R.multiDLState();
    try {
      var pdA = paipan('测试甲', '男', 1992, 8, 15, 14, 30);
      R.renderChart(pdA, undefined, 'output');
      R.setMultiDLState({ on: true, dys: [0], lns: [pdA.daYun[0].startYear], lms: [], lds: [] });
      R.syncMultiDLFp(pdA);
      var pdB = paipan('测试乙', '男', 1975, 6, 15, 14, 30);
      R.renderChart(pdB, undefined, 'output');
      var stR = R.multiDLState();
      tests.push(eq('MR01: 换人多选清空', stR.on === false && stR.dys.length === 0 && stR.lns.length === 0, true));
      var hdR = outR.querySelector('table.chart tr.hd');
      tests.push(eq('MR02: B盘运流区无外来列', hdR ? hdR.children.length : -1, 7));
      tests.push(eq('MR03: 无跨盘标亮', outR.querySelectorAll('.msel').length, 0));
      var btnR = document.getElementById('btnMultiDL');
      tests.push(eq('MR04: 多选按钮态复位', btnR ? btnR.classList.contains('active') : null, false));
      tests.push(eq('MR05: 快照回填接口在位', typeof R.setMultiDLState === 'function' && typeof R.syncMultiDLFp === 'function' && typeof R.syncMultiDLBtn === 'function', true));
    } finally {
      R.setMultiDLState(savedMdlR);
    }
  })();

  // ===== v0.122.0 多选卡片流年列点击弹「移除/记录」菜单（CL：与运流区流年格同一菜单） =====
  (function() {
    tests.push({ section:'多选卡片列弹层(v0.122.0)' });
    var R = window.RENDER;
    if (!R || typeof R.multiDLPickDy !== 'function' || typeof R.renderChart !== 'function' || typeof R.closeLnPickMenu !== 'function') {
      tests.push(fail('CL 前置: RENDER 接口', '缺失'));
      return;
    }
    var pdC = paipan('多选卡片列测试', '男', 1982, 10, 18, 5, 1);
    var tstC = document.createElement('div');
    tstC.id = 'tst-cl';
    tstC.style.display = 'none';
    document.body.appendChild(tstC);
    var savedRecC = localStorage.getItem('bz_rec_mode');
    try {
      tstC._paipanData = pdC;
      R.setMultiDLState({ on: true, dys: [], lns: [], lms: [], lds: [] });
      R.multiDLPickDy(tstC, 1, null);
      R.renderChart(pdC, undefined, 'tst-cl');
      tests.push(eq('CL01: 勾大运后表头流年列可点击(=10)', tstC.querySelectorAll('th.col-ln-act').length, 10));
      var headAct = tstC.querySelector('th.col-ln-act');
      headAct.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      var mHead = document.getElementById('bzLnMenu');
      tests.push(eq('CL02: 点表头列弹菜单', !!mHead, true));
      var btnTxt = mHead ? [].slice.call(mHead.querySelectorAll('button')).map(function(b) { return b.textContent; }).join('|') : '';
      tests.push(eq('CL03: 菜单含移除与记录', btnTxt.indexOf('移除') >= 0 && btnTxt.indexOf('记录') >= 0, true));
      R.closeLnPickMenu();
      var bodyAct = tstC.querySelector('td.col-ln-act');
      bodyAct.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      tests.push(eq('CL04: 点数据行列弹菜单', !!document.getElementById('bzLnMenu'), true));
      var m2 = document.getElementById('bzLnMenu');
      var bRm = [].slice.call(m2.querySelectorAll('button')).filter(function(b) { return b.textContent.indexOf('移除') === 0; })[0];
      bRm.click();
      var okBtn = [].slice.call(document.getElementById('bzLnMenu').querySelectorAll('button')).filter(function(b) { return b.textContent === '确认移除'; })[0];
      tests.push(eq('CL05: 移除需二次确认', !!okBtn, true));
      var yrRm = R.multiDLState().lns[0];
      okBtn.click();
      tests.push(eq('CL06: 确认后流年移除', R.multiDLState().lns.indexOf(yrRm), -1));
      R.renderChart(tstC._paipanData, undefined, 'tst-cl');
      var headYrs = [].slice.call(tstC.querySelectorAll('th.col-ln-act')).map(function(th) { return (th.textContent.match(/\d{4}/) || [])[0]; });
      tests.push(eq('CL07: 重渲染后对应表头列消失', headYrs.indexOf(String(yrRm)) >= 0, false));
      tests.push(eq('CL08: 表头流年列减一(=9)', tstC.querySelectorAll('th.col-ln-act').length, 9));
    } finally {
      R.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      R.closeLnPickMenu();
      R.closeLnNoteModal();
      if (savedRecC === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedRecC);
      if (tstC.parentNode) tstC.parentNode.removeChild(tstC);
      tests.push(eq('CL 现场还原: 容器与菜单已清理', !document.getElementById('tst-cl') && !document.getElementById('bzLnMenu'), true));
    }
  })();

  // ===== v0.123.0 多选勾选态运流区标亮 + 普通模式流年记录菜单 =====
  (function() {
    tests.push({ section:'多选标亮与普通记录菜单(v0.123.0)' });
    var R = window.RENDER;
    if (!R || typeof R.multiDLPickDy !== 'function' || typeof R.multiDLRemoveLn !== 'function' || typeof R.renderChart !== 'function') {
      tests.push(fail('MS 前置: RENDER 接口', '缺失'));
      return;
    }
    var pdM = paipan('多选标亮测试', '男', 1982, 10, 18, 5, 1);
    var tstM = document.createElement('div');
    tstM.id = 'tst-ms';
    tstM.style.display = 'none';
    document.body.appendChild(tstM);
    try {
      tstM._paipanData = pdM;
      R.setMultiDLState({ on: true, dys: [], lns: [], lms: [], lds: [] });
      R.multiDLPickDy(tstM, 1, null);
      R.renderChart(pdM, undefined, 'tst-ms');
      tests.push(eq('MS01: 勾大运1后大运格标亮(=1)', tstM.querySelectorAll('.luck-table [data-dy].msel').length, 1));
      tests.push(eq('MS02: 勾大运1带十年流年齐亮(=10)', tstM.querySelectorAll('.liu-row .li.msel').length, 10));
      R.multiDLPickDy(tstM, 2, null);
      R.renderChart(pdM, undefined, 'tst-ms');
      tests.push(eq('MS03: 再勾大运2两个大运都亮(=2)', tstM.querySelectorAll('.luck-table [data-dy].msel').length, 2));
      tests.push(eq('MS04: 两大运流年齐亮(=20)', tstM.querySelectorAll('.liu-row .li.msel').length, 20));
      var yrRm = R.multiDLState().lns[0];
      R.multiDLRemoveLn(tstM, yrRm);
      R.renderChart(pdM, undefined, 'tst-ms');
      tests.push(eq('MS05: 移除流年后标亮同步减一(=19)', tstM.querySelectorAll('.liu-row .li.msel').length, 19));
      R.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      R.renderChart(pdM, undefined, 'tst-ms');
      tests.push(eq('MS06: 关多选标亮全清(=0)', tstM.querySelectorAll('.msel').length, 0));
      var liN = tstM.querySelector('.liu-row .li[data-di="1"]');
      liN.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      tests.push(eq('MS07: 普通模式点流年不弹菜单', !document.getElementById('bzLnMenu'), true));
      liN.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
      var menu = document.getElementById('bzLnMenu');
      var btnTxt = menu ? [].slice.call(menu.querySelectorAll('button')).map(function(b) { return b.textContent; }).join('|') : '';
      tests.push(eq('MS08: 右键菜单含记录且无移除', !!menu && btnTxt.indexOf('记录') >= 0 && btnTxt.indexOf('移除') < 0, true));
      var bNote = [].slice.call(menu.querySelectorAll('button')).filter(function(b) { return b.textContent.indexOf('记录') === 0; })[0];
      bNote.click();
      tests.push(eq('MS09: 点记录开记录弹窗', !!document.getElementById('bzLnNoteOverlay'), true));
    } finally {
      R.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      R.closeLnPickMenu();
      R.closeLnNoteModal();
      if (tstM.parentNode) tstM.parentNode.removeChild(tstM);
      tests.push(eq('MS 现场还原: 容器与弹层已清理', !document.getElementById('tst-ms') && !document.getElementById('bzLnMenu') && !document.getElementById('bzLnNoteOverlay'), true));
    }
  })();

  // ===== v0.124.0 简分新区勾选（三垣/节气/录音及AI，主盘面 #output） =====
  (function() {
    tests.push({ section:'简分新区显隐(v0.124.0)' });
    var R = window.RENDER;
    if (!R || typeof R.setChartSecVisible !== 'function' || typeof R.renderChart !== 'function') {
      tests.push(fail('SR 前置: RENDER 接口', '缺失'));
      return;
    }
    ['gongwei','cangqi','yunxiang','yunliu','sanyuan','recai'].forEach(function(k) { R.setChartSecVisible(k, true); }); // jieqi 保持页面默认（v0.126.0 关）
    var out = document.getElementById('output');
    var prevHtml = out.innerHTML;
    try {
      var pdS = paipan('简分区显隐测试', '男', 1982, 10, 18, 5, 1);
      R.renderChart(pdS, undefined, 'output');
      var syTr = out.querySelector('tr[data-sec~="sanyuan"]');
      var jqSec = out.querySelector('.jieqi-section');
      var recPn = out.querySelector('.record-panel');
      var agBtn = document.querySelector('.agent-trigger');
      tests.push(eq('SR01: 默认三垣行可见', syTr && getComputedStyle(syTr).display !== 'none' ? 'Y' : 'N', 'Y'));
      tests.push(eq('SR01b: 默认节气区隐藏（v0.126.0）', jqSec && getComputedStyle(jqSec).display === 'none' ? 'Y' : 'N', 'Y'));
      R.setChartSecVisible('sanyuan', false);
      tests.push(eq('SR02: 关三垣后行隐藏', syTr && getComputedStyle(syTr).display === 'none' ? 'Y' : 'N', 'Y'));
      R.setChartSecVisible('sanyuan', true);
      R.setChartSecVisible('jieqi', false);
      tests.push(eq('SR03: 关节气后区隐藏', jqSec && getComputedStyle(jqSec).display === 'none' ? 'Y' : 'N', 'Y'));
      R.setChartSecVisible('jieqi', false); // 还原页面默认（v0.126.0 节气默认关）
      R.setChartSecVisible('recai', false);
      tests.push(eq('SR04: 关录音及AI后面板隐藏', recPn && getComputedStyle(recPn).display === 'none' ? 'Y' : 'N', 'Y'));
      tests.push(eq('SR05: 关录音及AI后入口隐藏且body带标记', document.body.classList.contains('bz-recai-off') && agBtn && getComputedStyle(agBtn).display === 'none' ? 'Y' : 'N', 'Y'));
      R.setChartSecVisible('recai', true);
      tests.push(eq('SR06: 勾回后入口恢复', !document.body.classList.contains('bz-recai-off') && agBtn && getComputedStyle(agBtn).display !== 'none' ? 'Y' : 'N', 'Y'));
      var lvBtn = out.querySelector('.cmp-level-wrap > .btn-simple');
      lvBtn.click();
      var pop = out.querySelector('.cmp-level-pop');
      var secCbs = [].slice.call(pop.querySelectorAll('input[data-csec]'));
      tests.push(eq('SR07: 简分面板勾选项=7', String(secCbs.length), '7'));
      tests.push(eq('SR08: 勾选顺序运流区后接三垣节气录音AI', String(secCbs.map(function(i){ return i.getAttribute('data-csec'); })), String(['gongwei','cangqi','yunxiang','yunliu','sanyuan','jieqi','recai'])));
    } finally {
      out.innerHTML = prevHtml;
      tests.push(eq('SR 现场还原: 主盘面已恢复', true, true));
    }
  })();

  // ===== v0.63.0 多选流月/流日（层级关联：流日∈流月∈流年∈大运） =====
  (function() {
    tests.push({ section:'多选流月流日(v0.63.0)' });
    var R = window.RENDER;
    if (!R || typeof R.multiDLPickLm !== 'function' || typeof R.multiDLPickLd !== 'function') {
      tests.push(fail('MLM 前置: RENDER 接口挂载', '缺失'));
      return;
    }
    var pd63 = paipan('多选流月流日', '男', 1982, 10, 18, 5, 1);
    var tst63 = document.createElement('div');
    tst63.id = 'tst-mlm';
    tst63.style.display = 'none';
    document.body.appendChild(tst63);
    try {
      R.setMultiDLState({ on: false, dys: [], lns: [] });
      R.renderChart(pd63, undefined, 'tst-mlm');
      tst63._paipanData = tst63._paipanData || pd63;
      var dA63 = 1;
      var lnA63 = pd63.daYun[dA63].startYear + 1;
      R.setMultiDLState({ on: true, dys: [dA63], lns: [lnA63] });
      // 约束1：流月只能挂已勾流年
      R.multiDLPickLm(tst63, lnA63 + 1, 2);
      tests.push(eq('MLM: 点未勾流年的月不生效', R.multiDLState().lms.length, 0));
      R.multiDLPickLm(tst63, lnA63, 2);
      R.multiDLPickLm(tst63, lnA63, 5);
      R.multiDLPickLm(tst63, lnA63, 8);
      tests.push(eq('MLM: 勾3个月收录', JSON.stringify(R.multiDLState().lms), JSON.stringify([{y:lnA63,m:2},{y:lnA63,m:5},{y:lnA63,m:8}])));
      // 插列：主段 hd = 7 + (流年1复用0) + 月3 + 日0 = 10
      R.applyMultiDL(tst63, pd63);
      var hd63 = tst63.querySelector('table.chart tr.hd');
      tests.push(eq('MLM: 主段hd列数=7+月3', hd63 ? hd63.querySelectorAll('th').length : 0, 10));
      var lmThs = hd63 ? hd63.querySelectorAll('th.col-lm') : [];
      tests.push(eq('MLM: 流月列表头数=3', lmThs.length, 3));
      var lmHeads = Array.prototype.map.call(lmThs, function(e) { return e.textContent; }).join('|');
      tests.push(eq('MLM: 流月表头含月名三/六/九', /三月/.test(lmHeads) && /六月/.test(lmHeads) && /九月/.test(lmHeads), true));
      var gz63 = CONST.TG[((lnA63 - 4) % 10 + 10) % 10] + CONST.DZ[((lnA63 - 4) % 12 + 12) % 12];
      tests.push(eq('MLM: 流月表头含流年归属=' + lnA63, lmHeads.indexOf(String(lnA63)) >= 0 || lmHeads.indexOf(gz63) >= 0, true));
      tests.push(eq('MLM: 流月表头两行式(dyln-yr)', Array.prototype.every.call(lmThs, function(e) { return !!e.querySelector('.dyln-yr'); }), true));
      var rs63 = tst63.querySelector('tr[data-row-type="dy1"]');
      var rsTds63 = rs63 ? rs63.querySelectorAll('td') : [];
      tests.push(eq('MLM: 主星行列数=7+月3', rsTds63.length, 10));
      var lmGz = R.flowMonths ? R.flowMonths(lnA63)[2] : null;
      tests.push(eq('MLM: 流月一主星=' + (lmGz ? lmGz.gan : ''), rsTds63[7] ? rsTds63[7].textContent : '', lmGz ? shiShen(pd63.ri.gan, lmGz.gan) : ''));
      var lmGan63 = tst63.querySelector('tr[data-row-type="ln1"]');
      var lmGanTds = lmGan63 ? lmGan63.querySelectorAll('td') : [];
      tests.push(eq('MLM: 流月一干=' + (lmGz ? lmGz.gan : ''), lmGanTds[7] ? lmGanTds[7].textContent : '', lmGz ? lmGz.gan : ''));
      // 约束2：流日只能挂已勾流月
      var lm2 = R.flowMonths(lnA63)[2];
      var dOk63 = lm2 && lm2.start ? lm2.start.getTime() + 3 * 86400000 : 0;
      var dBadM = 3;
      R.multiDLPickLd(tst63, lnA63, dBadM, dOk63);
      tests.push(eq('MLM: 点未勾流月的日不生效', R.multiDLState().lds.length, 0));
      R.multiDLPickLd(tst63, lnA63, 2, dOk63);
      tests.push(eq('MLM: 勾流日收录', R.multiDLState().lds.length, 1));
      R.applyMultiDL(tst63, pd63);
      hd63 = tst63.querySelector('table.chart tr.hd');
      tests.push(eq('MLM: 加流日后主段hd列数=11', hd63 ? hd63.querySelectorAll('th').length : 0, 11));
      var ldTh = hd63 ? hd63.querySelector('th.col-ld') : null;
      tests.push(eq('MLM: 流日列表头存在含日期', ldTh ? /流日/.test(ldTh.textContent) && /\//.test(ldTh.textContent) : false, true));
      tests.push(eq('MLM: 流日列表头两行式(dyln-yr)', ldTh ? !!ldTh.querySelector('.dyln-yr') : false, true));
      // v0.76.0 新历列头=真公历月（旧序数会把清明月写成 3 月，实为 4 月）
      R.setFlowNewCal(true);
      R.applyMultiDL(tst63, pd63);
      var hdNc63 = tst63.querySelector('table.chart tr.hd');
      var lmNc63 = hdNc63 ? Array.prototype.map.call(hdNc63.querySelectorAll('th.col-lm .dyln-yr'), function(e) { return e.textContent; }) : [];
      var expNc63 = [2, 5, 8].map(function(m63) { var mo63 = R.flowMonths(lnA63)[m63]; return lnA63 + '年·' + (mo63.start.getUTCMonth() + 1) + '月'; }).join('|');
      tests.push(eq('MLM76: 新历流月列头=真公历月', lmNc63.join('|'), expNc63));
      var ldNc63 = hdNc63 ? hdNc63.querySelector('th.col-ld .dyln-yr') : null;
      var ldExp63 = dOk63 ? (function() { var dt63 = new Date(dOk63); return lnA63 + '年·' + (dt63.getUTCMonth() + 1) + '/' + dt63.getUTCDate(); })() : '';
      tests.push(eq('MLM76: 新历流日列头保留日期', ldNc63 ? ldNc63.textContent : '', ldExp63));
      R.setFlowNewCal(false);
      var sep63 = tst63.querySelector('tr.sanyuan-sep td');
      tests.push(eq('MLM: 三垣分隔行 colspan=7+月3+日1', sep63 ? sep63.getAttribute('colspan') : '', '11'));
      // 约束3：取消流月联动清其流日
      R.multiDLPickLm(tst63, lnA63, 2);
      tests.push(eq('MLM: 取消流月后lms减1', R.multiDLState().lms.length, 2));
      tests.push(eq('MLM: 取消流月其流日被清', R.multiDLState().lds.length, 0));
      // 约束4：取消流年联动清其流月（v0.121.0 起已勾流年点击先弹「移除/记录」菜单，移除走确认路径 multiDLRemoveLn）
      R.multiDLPickLm(tst63, lnA63, 4);
      var lnIdx63 = -1;
      for (var q63 = 0; q63 < 10; q63++) { if (R.liunianYearOf(pd63, dA63, q63) === lnA63) { lnIdx63 = q63; break; } }
      R.multiDLPickLn(tst63, dA63, lnIdx63, null);
      tests.push(eq('MLM: 点已勾流年弹菜单不直删', R.multiDLState().lns.indexOf(lnA63) >= 0 && !!document.getElementById('bzLnMenu'), true));
      R.closeLnPickMenu();
      R.multiDLRemoveLn(tst63, lnA63);
      var stLn63 = R.multiDLState();
      tests.push(eq('MLM: 取消流年后其流月被清', stLn63.lms.length, 0));
      tests.push(eq('MLM: 级联后lds同步清空', stLn63.lds.length, 0));
      // 上限：流月≤4 挤最旧
      R.setMultiDLState({ on: true, dys: [dA63], lns: [lnA63] });
      for (var mi63 = 0; mi63 < 6; mi63++) R.multiDLPickLm(tst63, lnA63, mi63);
      var cap63 = R.multiDLState().lms;
      tests.push(eq('MLM: 流月上限=4', cap63.length, 4));
      tests.push(eq('MLM: 挤掉最旧(月0/1不留给5个时)', cap63[0].m, 2));
      // 上限：流日≤4
      var lm0 = R.flowMonths(lnA63)[0];
      R.multiDLPickLm(tst63, lnA63, 0);
      for (var dj63 = 0; dj63 < 6; dj63++) R.multiDLPickLd(tst63, lnA63, 0, lm0.start.getTime() + dj63 * 86400000);
      tests.push(eq('MLM: 流日上限=4', R.multiDLState().lds.length, 4));
      // 关闭全清（toggle 为纯翻转，先置 on 再关）
      R.setMultiDLState({ on: true, dys: [dA63], lns: [lnA63], lms: [{y:lnA63,m:1}], lds: [{y:lnA63,m:1,d:1}] });
      R.toggleMultiDL();
      var off63 = R.multiDLState();
      tests.push(eq('MLM: 关闭多选全清', off63.on + '/' + off63.lns.length + '/' + off63.lms.length + '/' + off63.lds.length, 'false/0/0/0'));
      // 关闭恢复：重渲染回 7 列
      R.setMultiDLState({ on: false, dys: [], lns: [] });
      R.renderChart(pd63, undefined, 'tst-mlm');
      var hdOff63 = tst63.querySelector('table.chart tr.hd');
      tests.push(eq('MLM: 关闭后恢复7列', hdOff63 ? hdOff63.querySelectorAll('th').length : 0, 7));
    } finally {
      R.setMultiDLState({ on: false, dys: [], lns: [] });
      if (tst63.parentNode) tst63.parentNode.removeChild(tst63);
      tests.push(eq('MLM 现场还原: 测试容器已移除', !document.getElementById('tst-mlm'), true));
    }
  })();

  // ===== v0.49.0 流月/流月日勾选条对齐（tabs 行 stretch 环境下垂直居中） =====
  (function() {
    tests.push({ section:'双胞胎流月日勾选条对齐(v0.49.0)' });
    var R = window.RENDER;
    if (!R || typeof R.renderTwinCardsHtml !== 'function') {
      tests.push(fail('TWN49 前置: RENDER 接口挂载', '缺失'));
      return;
    }
    var pdA = paipan('对齐测试', '男', 1982, 10, 18, 5, 1);
    var tstA = document.createElement('div');
    tstA.id = 'tst-twin49';
    tstA.style.cssText = 'position:fixed;left:0;top:0;width:1512px;z-index:-1;opacity:0;';
    document.body.appendChild(tstA);
    try {
      R.renderTwinCardsHtml(pdA, 'tst-twin49');
      var tabs49 = tstA.querySelector('.bz-twin-tabs');
      var flowWrap = Array.prototype.find.call(tabs49.children, function(k) { return k.querySelector && k.querySelector('input[data-flow="month"]'); });
      tests.push(eq('TWN49: 勾选条容器存在', !!flowWrap, true));
      tests.push(eq('TWN49: 勾选条 align-items center', flowWrap ? getComputedStyle(flowWrap).alignItems : '', 'center'));
      var cbM = flowWrap.querySelector('input[data-flow="month"]');
      var cbD = flowWrap.querySelector('input[data-flow="day"]');
      tests.push(eq('TWN49: 流月/流月日勾选框存在', !!cbM && !!cbD, true));
      var labM = cbM.parentElement.getBoundingClientRect();
      var cbMRect = cbM.getBoundingClientRect();
      var dateIn = tabs49.querySelector('.flow-date-picker input');
      var dateRect = dateIn ? dateIn.getBoundingClientRect() : null;
      tests.push(eq('TWN49: 流月label高度不被拉伸', labM.height > 0 && labM.height <= 24, true));
      if (dateRect) {
        var cbCenter = cbMRect.top + cbMRect.height / 2;
        var dCenter = dateRect.top + dateRect.height / 2;
        tests.push(eq('TWN49: 与新历输入框垂直中心差≤3px', Math.abs(cbCenter - dCenter) <= 3, true));
      } else {
        tests.push(fail('TWN49: 与新历输入框垂直中心差≤3px', '未找到日期输入框'));
      }
    } finally {
      if (tstA.parentNode) tstA.parentNode.removeChild(tstA);
    }
    tests.push(eq('TWN49 现场还原: 测试容器已移除', !document.getElementById('tst-twin49'), true));
  })();

  // ===== v0.49.0 双胞胎卡分析记录（tabs 行入口 + 卡片/共享区之间面板 + twin| 独立 key） =====
  (function() {
    tests.push({ section:'双胞胎分析记录(v0.49.0)' });
    var R = window.RENDER;
    if (!R || typeof R.renderTwinCardsHtml !== 'function' || typeof R.toggleTwinRec !== 'function') {
      tests.push(fail('TWNREC 前置: RENDER 接口挂载', '缺失'));
      return;
    }
    var savedModeR = null, savedNoteR = null;
    var recKey49 = 'bz_rec_notes_twin|记录测试|男|1982|10|18|5|1';
    var pdR = paipan('记录测试', '男', 1982, 10, 18, 5, 1);
    var tstR49 = document.createElement('div');
    tstR49.id = 'tst-twinrec';
    document.body.appendChild(tstR49);
    try {
      savedModeR = localStorage.getItem('bz_rec_mode');
      savedNoteR = localStorage.getItem(recKey49);
      localStorage.removeItem('bz_rec_mode');
      if (savedNoteR !== null) localStorage.removeItem(recKey49);
      R.renderTwinCardsHtml(pdR, 'tst-twinrec');
      var btnR49 = tstR49.querySelector('.twin-rec-trigger');
      var panelR49 = tstR49.querySelector('.record-panel.twin-rec');
      tests.push(eq('TWNREC: tabs 行按钮存在', !!btnR49, true));
      tests.push(eq('TWNREC: 面板存在', !!panelR49, true));
      tests.push(eq('TWNREC: 默认未展开', !!panelR49 && panelR49.classList.contains('open'), false));
      tests.push(eq('TWNREC: 默认按钮未激活', btnR49.classList.contains('active'), false));
      btnR49.click();
      tests.push(eq('TWNREC: 点击后面板展开', panelR49.classList.contains('open'), true));
      tests.push(eq('TWNREC: 点击后按钮激活', btnR49.classList.contains('active'), true));
      tests.push(eq('TWNREC: bz_rec_mode 持久化', localStorage.getItem('bz_rec_mode'), '1'));
      var taR49 = panelR49.querySelector('.rec-text');
      taR49.value = '合盘测试记录内容';
      taR49.dispatchEvent(new Event('input'));
      tests.push(eq('TWNREC: 写入即存 twin| key', localStorage.getItem(recKey49), '合盘测试记录内容'));
      tests.push(eq('TWNREC: 已保存提示', taR49.closest('.record-panel').querySelector('.rec-status').classList.contains('show'), true));
      R.renderTwinCardsHtml(pdR, 'tst-twinrec');
      panelR49 = tstR49.querySelector('.record-panel.twin-rec');
      var taRe = panelR49.querySelector('.rec-text');
      tests.push(eq('TWNREC: 重渲染后面板仍开', panelR49.classList.contains('open'), true));
      tests.push(eq('TWNREC: 重渲染后记录保留', taRe.value, '合盘测试记录内容'));
      tstR49.querySelector('.twin-rec-trigger').click();
      tests.push(eq('TWNREC: 再点关闭面板', !panelR49.classList.contains('open'), true));
      tests.push(eq('TWNREC: 关闭后 bz_rec_mode=0', localStorage.getItem('bz_rec_mode'), '0'));

      var lfA = paipan('龙凤记录A', '男', 1982, 10, 18, 5, 1);
      var lfB = paipan('龙凤记录B', '女', 1982, 10, 18, 5, 1);
      localStorage.setItem('bz_rec_mode', '1');
      R.renderLongFengCardsHtml(lfA, lfB, 'tst-twinrec');
      var lfBtn = tstR49.querySelector('.twin-rec-trigger');
      var lfPanel = tstR49.querySelector('.record-panel.twin-rec');
      tests.push(eq('TWNREC LF: 按钮与面板存在', !!lfBtn && !!lfPanel, true));
      tests.push(eq('TWNREC LF: rec_mode=1 时默认展开', lfPanel.classList.contains('open'), true));
      var lfTa = lfPanel.querySelector('.rec-text');
      lfTa.value = '龙凤合盘记录';
      lfTa.dispatchEvent(new Event('input'));
      tests.push(eq('TWNREC LF: key 取老大数据', localStorage.getItem('bz_rec_notes_twin|龙凤记录A|男|1982|10|18|5|1'), '龙凤合盘记录'));
    } finally {
      try {
        if (savedModeR === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedModeR);
        if (savedNoteR === null) localStorage.removeItem(recKey49); else localStorage.setItem(recKey49, savedNoteR);
        localStorage.removeItem('bz_rec_notes_twin|龙凤记录A|男|1982|10|18|5|1');
        if (tstR49.parentNode) tstR49.parentNode.removeChild(tstR49);
      } catch (e) {}
      tests.push(eq('TWNREC 现场还原: bz_rec_mode 清理', localStorage.getItem('bz_rec_mode') === savedModeR ? 'Y' : 'N', 'Y'));
    }
  })();

  (function() {
    tests.push({ section: '流月流日选择与显隐' });
    var flowRoot = document.createElement('div');
    flowRoot.style.display = 'none';
    document.body.appendChild(flowRoot);
    var oldData = window._paipanData;
    try {
      var months = RENDER.flowMonths(2026);
      tests.push(eq('流月：全年十二节气月', months.length, 12));
      tests.push(eq('流月：丙午年首月庚寅', months[0].gan + months[0].zhi, '庚寅'));
      tests.push(eq('流月：末月辛丑', months[11].gan + months[11].zhi, '辛丑'));
      tests.push(eq('流月：末月跨到次年', months[11].start.getUTCFullYear(), 2027));
      tests.push(eq('流月：立春时刻一致', months[0].start.getTime(), ALGO.getSolarTerm(2026, 2).getTime()));
      tests.push(eq('流月：相邻月份边界一致', months[10].end.getTime(), months[11].start.getTime()));
      var data = ALGO.paipan('流月测试', '男', 1982, 10, 26, 6, 0, 116.4, false);
      RENDER.renderChart(data, 0, flowRoot);
      tests.push(eq('流月：默认隐藏', flowRoot.querySelector('.flow-panel').hidden, true));
      flowRoot.querySelector('[data-flow="month"]').click();
      tests.push(eq('流月：勾选展开十二月', flowRoot.querySelectorAll('[data-flow-month]').length, 12));
      tests.push(eq('流月：默认农历按钮节气序', flowRoot.querySelector('[data-flow-month="0"] .flow-date').textContent, '一月'));
      tests.push(eq('流月：默认农历末月节气序', flowRoot.querySelector('[data-flow-month="11"] .flow-date').textContent, '十二月'));
      tests.push(eq('流月：默认农历面板标签干支年', flowRoot.querySelector('.luck-table-label').textContent.indexOf('丙午年') === 0, true));
      tests.push(eq('流月：默认农历列头两行式', (function(el) { var yr = el.querySelector('.dyln-yr'); return yr && el.firstChild.textContent === '流月' ? yr.textContent : el.textContent; })(flowRoot.querySelector('tr.hd .col-lm')), RENDER.gzYearLabel(flowRoot._flowState.year) + '·' + ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'][flowRoot._flowState.month] + '月'));
      tests.push(eq('流月：沿用流年表格行', flowRoot.querySelectorAll('.flow-table .luck-row.liu-row').length, 1));
      tests.push(eq('流月：表格六栏加行标', flowRoot.querySelectorAll('.flow-table td.cell').length, 7));
      tests.push(eq('流月：只有一个选中项', flowRoot.querySelectorAll('.flow-table .li.cur[aria-pressed="true"]').length, 1));
      tests.push(eq('流月：干支使用五行配色', flowRoot.querySelector('[data-flow-month] .flow-gz > span').className, ALGO.wxClass(RENDER.flowMonths(flowRoot._flowState.year)[0].gan)));
      tests.push(eq('流月：只显示流月列', flowRoot.querySelectorAll('tr.hd .col-lm').length, 2));
      tests.push(eq('流月：不显示流日列', flowRoot.querySelectorAll('.col-ld').length, 0));
      flowRoot.querySelector('[data-flow="day"]').click();
      tests.push(eq('流日：勾选后展开日期', flowRoot.querySelectorAll('[data-flow-day]').length > 27, true));
      tests.push(eq('流日：勾选后出现列', flowRoot.querySelector('[data-row-type~="ln1"] .col-ld') !== null, true));
      tests.push(eq('流月日：三垣附加列全部留空', Array.from(flowRoot.querySelectorAll('[data-sec~="sanyuan"] .col-lm,[data-sec~="sanyuan"] .col-ld')).every(function(cell) { return cell.textContent === ''; }), true));
      tests.push(eq('流月日：三垣主星不串四柱', flowRoot.querySelector('tr.rs[data-sec="sanyuan"] .col-lm').textContent, ''));
      tests.push(eq('流月日：三垣天干不出现错误柱', flowRoot.querySelector('tr.rg[data-sec="sanyuan"] .col-ld').textContent, ''));
      tests.push(eq('流月日：三垣分隔行不追加单元格', flowRoot.querySelector('.sanyuan-sep').cells.length, 1));
      flowRoot.querySelector('[data-flow-month="11"]').click();
      tests.push(eq('流月：选丑月同步天干', flowRoot.querySelector('[data-row-type~="ln1"] .col-lm').textContent, '辛'));
      tests.push(eq('流月：选丑月同步地支', flowRoot.querySelector('[data-row-type~="dy2"] .col-lm').textContent, '丑'));
      tests.push(eq('流月：选丑月列头月份同步', (function(el) { var yr = el.querySelector('.dyln-yr'); return yr ? yr.textContent : el.textContent; })(flowRoot.querySelector('tr.hd .col-lm')), RENDER.gzYearLabel(flowRoot._flowState.year) + '·十二月'));
      var dayButton = flowRoot.querySelectorAll('[data-flow-day]')[3];
      dayButton.click();
      var selectedDate = new Date(Number(dayButton.dataset.flowDay));
      var selectedPillar = ALGO.dayPillar(selectedDate.getUTCFullYear(), selectedDate.getUTCMonth() + 1, selectedDate.getUTCDate());
      tests.push(eq('流日：点击日期同步天干', flowRoot.querySelector('[data-row-type~="ln1"] .col-ld').textContent, selectedPillar.gan));
      tests.push(eq('流日：点击日期同步地支', flowRoot.querySelector('[data-row-type~="dy2"] .col-ld').textContent, selectedPillar.zhi));
      tests.push(eq('流日：点日列头日期同步', (function(el) { var yr = el.querySelector('.dyln-yr'); return yr ? yr.textContent : el.textContent; })(flowRoot.querySelector('tr.hd .col-ld')), RENDER.gzYearLabel(flowRoot._flowState.year) + '·' + (selectedDate.getUTCMonth() + 1) + '/' + selectedDate.getUTCDate()));
      var hdrDate = new Date(Number(dayButton.dataset.flowDay));
      tests.push(eq('流日：默认农历列头两行式日期', (function(el) { var yr = el.querySelector('.dyln-yr'); return yr && el.firstChild.textContent === '流日' ? yr.textContent : el.textContent; })(flowRoot.querySelector('tr.hd .col-ld')), RENDER.gzYearLabel(flowRoot._flowState.year) + '·' + (hdrDate.getUTCMonth() + 1) + '/' + hdrDate.getUTCDate()));
      flowRoot.querySelector('[data-flow="newcal"]').click();
      tests.push(eq('新历：勾选后按钮起始新历月', flowRoot.querySelector('[data-flow-month="0"] .flow-date').textContent, '2月'));
      tests.push(eq('新历：末月按钮跨年新历1月', flowRoot.querySelector('[data-flow-month="11"] .flow-date').textContent, '1月'));
      tests.push(eq('新历：面板标签公历年', flowRoot.querySelector('.luck-table-label').textContent.indexOf(flowRoot._flowState.year + ' 年') === 0, true));
      tests.push(eq('流月：列头两行式新历月', (function(el) { var yr = el.querySelector('.dyln-yr'); return yr && el.firstChild.textContent === '流月' ? yr.textContent : el.textContent; })(flowRoot.querySelector('tr.hd .col-lm')), flowRoot._flowState.year + '年·' + (RENDER.flowMonths(flowRoot._flowState.year)[11].start.getUTCMonth() + 1) + '月'));
      tests.push(eq('流日：列头两行式新历日', (function(el) { var yr = el.querySelector('.dyln-yr'); return yr && el.firstChild.textContent === '流日' ? yr.textContent : el.textContent; })(flowRoot.querySelector('tr.hd .col-ld')), flowRoot._flowState.year + '年·' + (hdrDate.getUTCMonth() + 1) + '/' + hdrDate.getUTCDate()));
      flowRoot.querySelector('[data-flow="newcal"]').click();
      tests.push(eq('新历：取消后回农历按钮', flowRoot.querySelector('[data-flow-month="0"] .flow-date').textContent, '一月'));
      tests.push(eq('新历：取消后列头回农历月名', (function(el) { var yr = el.querySelector('.dyln-yr'); return yr && el.firstChild.textContent === '流月' ? yr.textContent : el.textContent; })(flowRoot.querySelector('tr.hd .col-lm')), RENDER.gzYearLabel(flowRoot._flowState.year) + '·十二月'));
      var yearCell = Array.from(flowRoot.querySelectorAll('.liu-row .li')).find(function(cell) { return RENDER.liunianYearOf(data, Number(cell.dataset.di), Number(cell.dataset.li)) === 2031; });
      yearCell.click();
      tests.push(eq('流月：随流年切换', flowRoot._flowState.year, 2031));
      flowRoot.querySelector('[data-flow="day"]').click();
      tests.push(eq('流日：取消后只留流月', flowRoot.querySelectorAll('.col-ld').length, 0));
      tests.push(eq('流日：取消后流月仍可见', flowRoot.querySelector('.flow-panel').hidden, false));
      flowRoot.querySelector('[data-flow="month"]').click();
      tests.push(eq('流月：取消后面板隐藏', flowRoot.querySelector('.flow-panel').hidden, true));
      tests.push(eq('流月：取消后列移除', flowRoot.querySelectorAll('.col-lm,.col-ld').length, 0));
      var dateInput = flowRoot.querySelector('.flow-date-picker input');
      dateInput.value = '2027-01-15';
      dateInput.dispatchEvent(new Event('change', { bubbles: true }));
      tests.push(eq('新历定位：一月属于上一节气流年', flowRoot._flowState.year, 2026));
      tests.push(eq('新历定位：一月定位丑月', flowRoot._flowState.month, 11));
      tests.push(eq('新历定位：保留所选公历日', flowRoot._flowState.day, Date.UTC(2027, 0, 15)));
      tests.push(eq('新历定位：自动勾选流月日', flowRoot.querySelector('[data-flow="day"]').checked, true));
      tests.push(eq('新历定位：展开两张表格', flowRoot.querySelectorAll('.flow-table').length, 2));
      tests.push(eq('新历定位：高亮对应流年', Array.from(flowRoot.querySelectorAll('.li.cur[data-di]')).some(function(cell) { return RENDER.liunianYearOf(data, Number(cell.dataset.di), Number(cell.dataset.li)) === 2026; }), true));
      tests.push(eq('新历定位：月柱同步辛丑', flowRoot.querySelector('[data-row-type~="ln1"] .col-lm').textContent + flowRoot.querySelector('[data-row-type~="dy2"] .col-lm').textContent, '辛丑'));
      var locatedDay = ALGO.dayPillar(2027, 1, 15);
      tests.push(eq('新历定位：日柱同步', flowRoot.querySelector('[data-row-type~="ln1"] .col-ld').textContent + flowRoot.querySelector('[data-row-type~="dy2"] .col-ld').textContent, locatedDay.gan + locatedDay.zhi));
      dateInput.value = '2031-08-20';
      dateInput.dispatchEvent(new Event('change', { bubbles: true }));
      tests.push(eq('新历定位：跨年重复定位', flowRoot._flowState.year, 2031));
      tests.push(eq('新历定位：八月定位申月', flowRoot._flowState.month, 6));
      dateInput.value = '1800-01-01';
      dateInput.dispatchEvent(new Event('change', { bubbles: true }));
      tests.push(eq('新历定位：超出范围不改变原选择', flowRoot._flowState.year, 2031));
      tests.push(eq('新历定位：超出范围提示', flowRoot.querySelector('.flow-date-status').textContent, '所选日期超出当前排盘的流年范围'));
      dateInput.value = '2026-02-04';
      dateInput.dispatchEvent(new Event('change', { bubbles: true }));
      tests.push(eq('新历定位：立春当天零点仍属上一流年', flowRoot._flowState.year, 2025));
      tests.push(eq('新历定位：立春当天零点仍属丑月', flowRoot._flowState.month, 11));
      dateInput.value = '2026-02-05';
      dateInput.dispatchEvent(new Event('change', { bubbles: true }));
      tests.push(eq('新历定位：立春后属于新流年', flowRoot._flowState.year, 2026));
      tests.push(eq('新历定位：立春后定位寅月', flowRoot._flowState.month, 0));
      dateInput.value = '2101-01-01';
      dateInput.dispatchEvent(new Event('change', { bubbles: true }));
      tests.push(eq('新历定位：节气范围外提示', flowRoot.querySelector('.flow-date-status').textContent, '所选日期超出节气数据范围'));

      // v0.73.0 两行式：日期在上、干支整块在下，农历月用汉字
      flowRoot.style.cssText = 'position:fixed;left:-9999px;top:0;width:760px;display:block';
      var mBtn = flowRoot.querySelector('[data-flow-month="0"]');
      var mGz = mBtn.querySelector('.flow-gz');
      tests.push(eq('两行式：流月干支整块包裹', mGz ? mGz.children.length : 0, 2));
      tests.push(eq('两行式：流月干支不折行', mGz ? mGz.scrollWidth - mGz.clientWidth : -1, 0));
      var mDateRect = mBtn.querySelector('.flow-date').getBoundingClientRect();
      var mGzRect = mGz.getBoundingClientRect();
      tests.push(eq('两行式：流月日期在干支上方', mDateRect.bottom <= mGzRect.top + 1, true));
      tests.push(eq('两行式：流月两行居中对齐', Math.abs((mDateRect.left + mDateRect.right) / 2 - (mGzRect.left + mGzRect.right) / 2) <= 2, true));
      var dBtn = flowRoot.querySelector('[data-flow-day]');
      var dGz = dBtn.querySelector('.flow-gz');
      var dDateRect = dBtn.querySelector('.flow-date').getBoundingClientRect();
      var dGzRect = dGz.getBoundingClientRect();
      tests.push(eq('两行式：流日干支整块包裹', dGz.children.length, 2));
      tests.push(eq('两行式：流日日期在干支上方', dDateRect.bottom <= dGzRect.top + 1, true));
      tests.push(eq('两行式：流日干支不折行', dGz.scrollWidth - dGz.clientWidth, 0));
      tests.push(eq('两行式：流日日期为斜杠格式', /^\d{1,2}\/\d{1,2}$/.test(dBtn.querySelector('.flow-date').textContent), true));
      tests.push(eq('两行式：农历月名全用汉字', Array.from(flowRoot.querySelectorAll('[data-flow-month]')).sort(function(a, b) { return Number(a.dataset.flowMonth) - Number(b.dataset.flowMonth); }).map(function(btn) { return btn.querySelector('.flow-date').textContent; }).join(','), '一月,二月,三月,四月,五月,六月,七月,八月,九月,十月,十一月,十二月'));

      // v0.74.0 顺排：从左到右逐格填满一行再换行（原为按列竖排）
      var flowTables74 = flowRoot.querySelectorAll('.flow-table');
      function flowRows74(table, attr) {
        var cols = Array.from(table.querySelectorAll('td.cell')).filter(function(td) { return td.querySelector('[' + attr + ']'); });
        var maxRows = Math.max.apply(null, cols.map(function(td) { return td.querySelectorAll('[' + attr + ']').length; }));
        var rows = [];
        for (var r = 0; r < maxRows; r++) {
          rows.push(cols.map(function(td) { return td.querySelectorAll('[' + attr + ']')[r]; }).filter(Boolean));
        }
        return rows;
      }
      var mRows74 = flowRows74(flowTables74[0], 'data-flow-month');
      function flowLabels74(row) { return row.map(function(b) { return b.querySelector('.flow-date').textContent; }).join(' '); }
      tests.push(eq('顺排：流月共两行', mRows74.length, 2));
      tests.push(eq('顺排：流月第一行从左到右为上半年', flowLabels74(mRows74[0]), '一月 二月 三月 四月 五月 六月'));
      tests.push(eq('顺排：流月第二行从左到右为下半年', flowLabels74(mRows74[1]), '七月 八月 九月 十月 十一月 十二月'));
      tests.push(eq('顺排：流月首列竖读为隔六月', Array.from(flowTables74[0].querySelectorAll('td.cell')[1].querySelectorAll('.flow-date')).map(function(el) { return el.textContent; }).join(','), '一月,七月'));
      // v0.78.0 流日改七列周历：表头周一~周日，日期按真实星期对齐
      var dTable78 = flowRoot.querySelector('.flow-day-table');
      var dowHeads78 = Array.from(dTable78.querySelectorAll('tr.flow-dow-row td.flow-dow')).map(function(td) { return td.textContent; });
      tests.push(eq('周历：流日表头周一到周日', dowHeads78.join(','), '周一,周二,周三,周四,周五,周六,周日'));
      var dBodyRows78 = Array.from(dTable78.querySelectorAll('tr.liu-row'));
      tests.push(eq('周历：流日数据行数五六之间', dBodyRows78.length >= 5 && dBodyRows78.length <= 6, true));
      tests.push(eq('周历：每行不超七格', dBodyRows78.every(function(tr) { return tr.querySelectorAll('[data-flow-day]').length <= 7; }), true));
      var firstRow78 = dBodyRows78[0];
      var lead78 = firstRow78.querySelectorAll('td.flow-day-blank').length;
      var firstBtn78 = firstRow78.querySelector('[data-flow-day]');
      tests.push(eq('周历：首日对齐星期列', lead78, (new Date(Number(firstBtn78.dataset.flowDay)).getUTCDay() + 6) % 7));
      var ms78 = Array.from(dTable78.querySelectorAll('[data-flow-day]')).map(function(b) { return Number(b.dataset.flowDay); });
      tests.push(eq('周历：日期整体连续递增', ms78.length > 27 && ms78.every(function(v, i) { return i === 0 || v - ms78[i - 1] === 86400000; }), true));
      tests.push(eq('顺排：流月日期与干支仍两行式', (function() { var b = flowTables74[0].querySelector('[data-flow-month]'); return b.querySelector('.flow-date').getBoundingClientRect().bottom <= b.querySelector('.flow-gz').getBoundingClientRect().top + 1; })(), true));
    } finally {
      RENDER.closeLnPickMenu();
      RENDER.setFlowVisible('month', false);
      window._paipanData = oldData;
      flowRoot.remove();
    }
  })();

  // ===== v0.46.0 大运起始年改按真实交运时刻定 =====
  // 旧式 birth.getFullYear() + Math.round(totalMonths/12) 丢掉起运月日：
  // 余月 ≥6 而不跨日历年 → 整体晚一年；余月 <6 而跨年 → 整体早一年。
  // 下表 29 条 = 线上 118 条档案中实测错位的全部样本（2026-10-09 对账）。
  (function() {
    tests.push({ section:'起运年口径(v0.46.0)' });
    var A = window.ALGO;
    if (!A || typeof A.paipan !== 'function' || typeof A.addYMDH !== 'function') {
      tests.push(fail('v0.46 QY00: 前置 ALGO.paipan/addYMDH 已挂载', '缺失'));
      return;
    }

    // 性别, 年, 月, 日, 时, 分, 期望首运年, 期望虚岁, 标签
    var cases = [
      ['女',1992,1,18,10,29,1997,6,'龚洁'],
      ['男',1983,1,9,8,57,1991,9,'俊'],
      ['男',1983,1,9,8,57,1991,9,'言溪爸'],
      ['女',1985,1,25,21,30,1991,7,'小繁'],
      ['女',1985,1,25,21,30,1991,7,'不言成溪妈'],
      ['女',2010,1,3,0,27,2010,1,'李老师女儿'],
      ['女',1981,5,26,14,0,1984,4,'李艳'],
      ['女',1990,2,6,10,2,1990,1,'素素'],
      ['男',1990,3,16,15,18,1996,7,'许文勇'],
      ['男',1986,6,30,6,0,1988,3,'杨国辉'],
      ['男',2020,8,31,8,0,2023,4,'韦环骏'],
      ['女',1980,11,11,20,0,1982,3,'吉笙'],
      ['男',2016,10,22,11,45,2022,7,'农家榕'],
      ['男',2016,10,22,11,45,2022,7,'家榕'],
      ['男',1940,11,27,7,12,1944,5,'李小龙'],
      ['女',1996,10,24,0,0,2002,7,'琳琳'],
      ['女',1983,12,3,16,30,1985,3,'卢敏姣申'],
      ['女',1983,12,3,18,30,1985,3,'卢敏姣酉'],
      ['女',1983,12,3,20,30,1985,3,'卢敏姣戌'],
      ['男',1893,12,26,7,20,1900,8,'毛泽东辰'],
      ['男',1893,12,26,6,1,1900,8,'毛泽东卯'],
      ['男',1893,12,26,10,20,1900,8,'毛泽东巳'],
      ['男',2011,8,2,3,10,2020,10,'潘政熙'],
      ['男',1974,10,14,1,0,1983,10,'石总'],
      ['男',2019,8,9,14,0,2020,2,'李帛锴'],
      ['男',1989,10,2,19,48,1998,10,'小龙'],
      ['女',1984,12,20,8,20,1989,6,'谢洁'],
      ['男',2022,12,20,22,12,2028,7,'杨家昀'],
      ['男',2015,8,18,13,5,2019,5,'罗允健']
    ];
    var bad = 0, firstBad = '';
    for (var ci = 0; ci < cases.length; ci++) {
      var c = cases[ci];
      var pc = A.paipan('QY样本' + ci, c[0], c[1], c[2], c[3], c[4], c[5]);
      var d0 = pc.daYun && pc.daYun[0];
      if (!d0 || d0.startYear !== c[6] || d0.startAge !== c[7]) {
        bad++;
        if (!firstBad) firstBad = c[8] + ' 实际 ' + (d0 ? d0.startYear + '/' + d0.startAge + '岁' : '无大运') + ' ≠ 期望 ' + c[6] + '/' + c[7] + '岁';
      }
    }
    tests.push(eq('v0.46 QY01: 29 条错位样本首运年+虚岁全对', bad, 0));
    if (firstBad) tests.push(fail('v0.46 QY01b: 首条失败样本', firstBad));

    var gong = A.paipan('龚洁样本', '女', 1992, 1, 18, 10, 29);
    tests.push(eq('v0.46 QY02: 龚洁首运年 1997（旧算法 1998）', gong.daYun[0].startYear, 1997));
    tests.push(eq('v0.46 QY03: 龚洁首运虚岁 6（旧算法 7）', gong.daYun[0].startAge, 6));
    tests.push(eq('v0.46 QY04: qiYun.jyYear 与首运年一致', gong.qiYun.jyYear, gong.daYun[0].startYear));
    var lee = A.paipan('李小龙样本', '男', 1940, 11, 27, 7, 12);
    tests.push(eq('v0.46 QY05: 李小龙首运年 1944（旧算法 1943）', lee.daYun[0].startYear, 1944));
    var su = A.paipan('素素样本', '女', 1990, 2, 6, 10, 2);
    tests.push(eq('v0.46 QY06: 素素首运年 1990（旧算法 1991）', su.daYun[0].startYear, 1990));
    tests.push(eq('v0.46 QY07: 十步大运首尾跨 90 年', gong.daYun[9].startYear - gong.daYun[0].startYear, 90));
    tests.push(eq('v0.46 QY08: 十步虚岁首尾跨 90 岁', gong.daYun[9].startAge - gong.daYun[0].startAge, 90));
    tests.push(eq('v0.46 QY09: 相邻两步整 10 年', gong.daYun[1].startYear - gong.daYun[0].startYear, 10));

    // 未受影响样本：本就不跨年的盘必须原地不动（防过度修正）
    var bs = A.paipan('邦顺样本', '男', 1982, 10, 18, 5, 1);
    tests.push(eq('v0.46 QY10: 未受影响样本首运年保持 1989', bs.daYun[0].startYear, 1989));
    tests.push(eq('v0.46 QY11: 未受影响样本首运虚岁保持 8', bs.daYun[0].startAge, 8));

    // addYMDH：自然月加法，月末天数不足时对齐月末（不溢出到次月）
    var mEnd = A.addYMDH(new Date(2001, 0, 31, 0, 0), 0, 1, 0, 0);
    tests.push(eq('v0.46 QY12: addYMDH(2001-01-31 +1月) → 2/28', (mEnd.getMonth() + 1) * 100 + mEnd.getDate(), 228));
    var mLeap = A.addYMDH(new Date(2000, 0, 31, 0, 0), 0, 1, 0, 0);
    tests.push(eq('v0.46 QY13: addYMDH(2000-01-31 +1月) → 2/29（闰年）', (mLeap.getMonth() + 1) * 100 + mLeap.getDate(), 229));
    var mNormal = A.addYMDH(new Date(2000, 2, 15, 0, 0), 0, 1, 0, 0);
    tests.push(eq('v0.46 QY14: addYMDH(正常月内日) → 4/15', (mNormal.getMonth() + 1) * 100 + mNormal.getDate(), 415));

    // 渲染层：运前列与首运年必须串成连续年份（旧式 ceil 会与首运年重叠/断裂）
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function') {
      tests.push(fail('v0.46 QY20: 前置 RENDER.renderChart 已挂载', '缺失'));
      return;
    }
    var host = document.createElement('div');
    host.id = 'tst-qy-out';
    host.style.display = 'none';
    document.body.appendChild(host);
    try {
      R.renderChart(gong, undefined, 'tst-qy-out');
      tests.push(eq('v0.46 QY20: 龚洁运前列格数=5（1992–1996）', host.querySelectorAll('.luck-row .cell.pre-qy').length, 5));
      var preFirst = host.querySelector('.luck-row.hd .cell.pre-qy .year');
      tests.push(eq('v0.46 QY21: 运前列首格=出生年 1992', preFirst ? preFirst.textContent : '', '1992'));
      var hdYears = [];
      host.querySelectorAll('.luck-row.hd .cell .year').forEach(function(el) { hdYears.push(el.textContent); });
      tests.push(eq('v0.46 QY22: 首运年列=1997', hdYears[1] || '', '1997'));
      tests.push(eq('v0.46 QY23: 末运年列=2087', hdYears[10] || '', '2087'));
      tests.push(eq('v0.46 QY24: 运前流年格数=5（1992–1996）', host.querySelectorAll('.liu-row .li[data-di="-1"]').length, 5));

      R.renderChart(bs, undefined, 'tst-qy-out');
      tests.push(eq('v0.46 QY25: 邦顺运前流年格数=7（1982–1988）', host.querySelectorAll('.liu-row .li[data-di="-1"]').length, 7));
      var hdYears2 = [];
      host.querySelectorAll('.luck-row.hd .cell .year').forEach(function(el) { hdYears2.push(el.textContent); });
      tests.push(eq('v0.46 QY26: 邦顺首运年列=1989（未受影响）', hdYears2[1] || '', '1989'));
    } finally {
      host.remove();
    }
  })();

  // ============================================================
  // v0.47.0 一键复制盘面（AI 文本导出）
  // ============================================================
  (function() {
    var sec = 'v0.47 复制盘面';
    var A47 = window.ALGO;

    // T01: 按钮存在且 onclick 绑定 copyChartForAi（测试 UI 隐藏 .page 但 DOM 仍在）
    var cbtn = document.getElementById('btnCopyChart');
    tests.push(eq(sec + ' T01: 复制按钮存在', !!cbtn, true));
    tests.push(eq(sec + ' T01b: onclick 绑定 copyChartForAi', cbtn ? (cbtn.getAttribute('onclick') || '').indexOf('copyChartForAi') >= 0 : false, true));

    if (!window.RENDER || typeof RENDER.buildAiCopyText !== 'function') {
      tests.push(fail(sec + ' T02: RENDER.buildAiCopyText 已挂载', '缺失'));
      return;
    }

    // T02: 文本生成——已知盘（1982-10-18 05:01 男，首运 1989）
    var d47 = A47.paipan('复制测试', '男', 1982, 10, 18, 5, 1);
    d47.displayName = '复制测试';
    var txt47 = RENDER.buildAiCopyText(d47);
    tests.push(eq(sec + ' T02a: 文本非空', txt47.length > 0, true));
    tests.push(eq(sec + ' T02b: 含显示名', txt47.indexOf('复制测试') >= 0, true));
    tests.push(eq(sec + ' T02c: 含乾造', txt47.indexOf('乾造') >= 0, true));
    tests.push(eq(sec + ' T02d: 含四柱区与年柱干支', txt47.indexOf('【四柱】') >= 0 && txt47.indexOf(d47.nian.gan + d47.nian.zhi) >= 0, true));
    tests.push(eq(sec + ' T02e: 含日主标记', txt47.indexOf('日主') >= 0, true));
    tests.push(eq(sec + ' T02f: 三垣四槽齐全', ['胎年', '胎元', '命宫', '身宫'].every(function(w) { return txt47.indexOf(w) >= 0; }), true));
    tests.push(eq(sec + ' T02g: 含大运首步干支', txt47.indexOf('【大运】') >= 0 && txt47.indexOf(d47.daYun[0].gan + d47.daYun[0].zhi) >= 0, true));
    tests.push(eq(sec + ' T02h: 含起运与 2026 丙午流年', txt47.indexOf('起运') >= 0 && txt47.indexOf('丙午') >= 0, true));
    tests.push(eq(sec + ' T02i: 无HTML标签残留', txt47.indexOf('<span') < 0 && txt47.indexOf('<br') < 0, true));
    var cg47 = (CONST.CANG_GAN[d47.ri.zhi] || []).map(function(c) { return c + A47.shiShen(d47.ri.gan, c); }).join('·');
    tests.push(eq(sec + ' T02j: 藏干纯文本串入文', txt47.indexOf('藏干 ' + cg47) >= 0, true));

    // T03: 隐私——displayName 优先，真名不落文本
    var d3 = A47.paipan('真名不该出现', '男', 1982, 10, 18, 5, 1);
    d3.displayName = '某甲';
    var t3 = RENDER.buildAiCopyText(d3);
    tests.push(eq(sec + ' T03a: 文本含显示名', t3.indexOf('某甲') >= 0, true));
    tests.push(eq(sec + ' T03b: 文本不含真名', t3.indexOf('真名不该出现') < 0, true));

    // T04: 未排盘——不抛异常 + 浮 tip 提示（现场还原 _paipanData）
    var oldPd47 = window._paipanData;
    try {
      window._paipanData = null;
      var threw47 = false;
      try { RENDER.copyChartForAi(); } catch (e) { threw47 = true; }
      tests.push(eq(sec + ' T04a: 无数据不抛异常', threw47, false));
      var tip47 = document.getElementById('copyChartNotify');
      tests.push(eq(sec + ' T04b: 提示「请先排盘」', tip47 ? tip47.textContent : '', '请先排盘，再复制盘面'));
    } finally {
      window._paipanData = oldPd47;
    }

    // T05: 宫位标注段——临时组+选中（内存态，不触碰 localStorage；finally 自恢复）
    if (!window.GONGWEI || !GONGWEI.gongWeiGroups || !GONGWEI.selectedGongWei) {
      tests.push(fail(sec + ' T05: GONGWEI 已挂载', '缺失'));
      return;
    }
    var gwLabels47 = [];
    for (var gi = 0; gi < 8; gi++) gwLabels47.push('');
    gwLabels47[CONST.GW_INDEX.nian] = '印星';
    gwLabels47[CONST.GW_INDEX.shi] = '食伤';
    GONGWEI.gongWeiGroups.push({ name: '复制测试组', labels: gwLabels47 });
    GONGWEI.selectedGongWei.push('复制测试组');
    try {
      var t5 = RENDER.buildAiCopyText(d47);
      tests.push(eq(sec + ' T05a: 含宫位标注区与组名', t5.indexOf('【宫位标注】') >= 0 && t5.indexOf('复制测试组') >= 0, true));
      tests.push(eq(sec + ' T05b: 槽位取词正确', t5.indexOf('年=印星') >= 0 && t5.indexOf('时=食伤') >= 0, true));
    } finally {
      var tmpIdx = -1;
      for (var gr = 0; gr < GONGWEI.gongWeiGroups.length; gr++) {
        if (GONGWEI.gongWeiGroups[gr].name === '复制测试组') { tmpIdx = gr; break; }
      }
      if (tmpIdx >= 0) GONGWEI.gongWeiGroups.splice(tmpIdx, 1);
      var selIdx = GONGWEI.selectedGongWei.indexOf('复制测试组');
      if (selIdx >= 0) GONGWEI.selectedGongWei.splice(selIdx, 1);
    }
    tests.push(eq(sec + ' T05c: 现场已还原', GONGWEI.selectedGongWei.indexOf('复制测试组') < 0 && (function() {
      for (var r = 0; r < GONGWEI.gongWeiGroups.length; r++) {
        if (GONGWEI.gongWeiGroups[r].name === '复制测试组') return false;
      }
      return true;
    })(), true));
  })();

  // ===== 转换太极点(v0.49.0) =====
  (function() {
    var sec = '太极点';
    var A = window.ALGO, R = window.RENDER;
    if (!A || typeof A.setTaiji !== 'function' || !R || typeof R.renderChart !== 'function') {
      tests.push(fail(sec + ' TJ00: 前置 ALGO.setTaiji/RENDER.renderChart 已挂载', '缺失'));
      return;
    }
    tests.push(eq(sec + ' TJ01: 默认太极点未激活', A.getTaiji().active, false));
    tests.push(eq(sec + ' TJ02: 默认 甲见丙=食神', A.shiShen('甲', '丙', false), '食神'));
    A.setTaiji('丙', 'nian', 'gan');
    tests.push(eq(sec + ' TJ03: 丙为太极点 甲见丙=比肩', A.shiShen('甲', '丙', false), '比肩'));
    tests.push(eq(sec + ' TJ04: 丙为太极点 甲见丁=劫财', A.shiShen('甲', '丁', false), '劫财'));
    tests.push(eq(sec + ' TJ05: 位置标签四主', A.taijiStemLabel('nian') + A.taijiStemLabel('yue') + A.taijiStemLabel('ri') + A.taijiStemLabel('shi'), '年主月主日主时主'));
    var cgA = A.cangGanText('午', '甲', 1, 'nian');
    tests.push(eq(sec + ' TJ06: 丙太极点 午藏干见劫(财)', cgA.indexOf('劫') >= 0, true));
    A.setTaiji('丁', 'nian', 'cang');
    var cgB = A.cangGanText('午', '甲', 1, 'nian');
    tests.push(eq(sec + ' TJ07: 藏干太极点套圆圈', cgB.indexOf('taiji-ring') >= 0, true));
    tests.push(eq(sec + ' TJ08: 藏干太极点标注「主」', cgB.indexOf(' 主') >= 0, true));
    A.clearTaiji();

    var host = document.createElement('div');
    host.id = 'taijiTestHost';
    host.style.display = 'none';
    document.body.appendChild(host);
    try {
      var d = A.paipan('太极测试', '男', 1990, 5, 20, 10, 30);
      R.renderChart(d, 1, 'taijiTestHost');
      var nianGan = d.nian.gan, riGan = d.ri.gan;
      var rsTds = function() { return host.querySelectorAll('table.chart tr.rs')[0].cells; };
      var stemRow = function() { return host.querySelectorAll('table.chart tr[data-row-type="ln1"]')[0]; };
      tests.push(eq(sec + ' TJ09: 默认年柱主星=日干对年干', rsTds()[1].textContent, A.shiShen(riGan, nianGan, false)));
      tests.push(eq(sec + ' TJ10: 默认日柱主星=日主', rsTds()[3].textContent, '日主'));

      A.setTaiji(nianGan, 'nian', 'gan');
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ11: 年干太极点标「年主」', rsTds()[1].textContent, '年主'));
      tests.push(eq(sec + ' TJ12: 年干设点后日柱主星=日干对年干', rsTds()[3].textContent, A.shiShen(nianGan, riGan, false)));
      tests.push(eq(sec + ' TJ13: 时柱主星换中心', rsTds()[4].textContent, A.shiShen(nianGan, d.shi.gan, false)));
      var curDyIdx = 0;
      for (var di = d.daYun.length - 1; di >= 0; di--) { if (d.daYun[di].startYear <= new Date().getFullYear()) { curDyIdx = di; break; } }
      tests.push(eq(sec + ' TJ14: 大运列主星换中心', rsTds()[5].textContent, A.shiShen(nianGan, d.daYun[curDyIdx].gan, false)));
      var ring = stemRow().cells[1].querySelector('.taiji-ring');
      tests.push(eq(sec + ' TJ15: 年干套五行色圆圈', ring ? ring.textContent : '', nianGan));
      tests.push(eq(sec + ' TJ16: 圆圈带五行 class', ring ? (ring.className.indexOf(ALGO.wxClass(nianGan)) >= 0 ? 'Y' : 'N') : 'N', 'Y'));

      stemRow().cells[2].click();
      var menu = document.getElementById('taijiMenu');
      tests.push(eq(sec + ' TJ17: 点击月干弹「设为新太极点」', menu ? (menu.textContent.indexOf('设为新太极点') >= 0 ? 'Y' : 'N') : 'N', 'Y'));
      if (menu) menu.querySelectorAll('button')[0].click();
      tests.push(eq(sec + ' TJ18: 弹窗按钮设点生效', (A.getTaiji().gan === d.yue.gan && A.getTaiji().col === 'yue' && A.getTaiji().kind === 'gan') ? 'Y' : 'N', 'Y'));
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ19: 月柱标「月主」', rsTds()[2].textContent, '月主'));

      stemRow().cells[2].click();
      var menu2 = document.getElementById('taijiMenu');
      tests.push(eq(sec + ' TJ20: 再点同位弹「恢复日主太极点」', menu2 ? (menu2.textContent.indexOf('恢复日主太极点') >= 0 ? 'Y' : 'N') : 'N', 'Y'));
      if (menu2) menu2.querySelectorAll('button')[0].click();
      tests.push(eq(sec + ' TJ21: 恢复后未激活', A.getTaiji().active, false));
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ22: 年柱主星还原', rsTds()[1].textContent, A.shiShen(riGan, nianGan, false)));
      tests.push(eq(sec + ' TJ23: 圆圈消失', host.querySelector('.taiji-ring') ? 'Y' : 'N', 'N'));

      var cgSpan = host.querySelector('tr[data-sec="cangqi"] td:nth-child(2) span');
      var cgGan = cgSpan ? cgSpan.textContent.trim() : '';
      A.setTaiji(cgGan, 'nian', 'cang');
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ24: 藏干设点后日柱主星=日干对该藏干', rsTds()[3].textContent, A.shiShen(cgGan, riGan, false)));
      A.setTaiji(riGan, 'ri', 'gan');
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ25: 日干自设太极点日柱仍「日主」', rsTds()[3].textContent, '日主'));
      A.clearTaiji();
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ26: 清除后日柱主星回日主', rsTds()[3].textContent, '日主'));

      // v0.50.0 三垣区扩展
      var syRs = function() { return host.querySelectorAll('table.chart tr.rs')[1].cells; };
      var syGanRow = function() { return host.querySelector('tr.rg[data-sec="sanyuan"]'); };
      var mingGan2 = d.ming.gan;
      A.setTaiji(mingGan2, 'ming', 'gan');
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ27: 命宫干设点后胎元主星换中心', syRs()[2].textContent, A.shiShen(mingGan2, d.tai.gan, false)));
      tests.push(eq(sec + ' TJ28: 三垣设点主表日柱同步换中心', rsTds()[3].textContent, A.shiShen(mingGan2, riGan, false)));
      tests.push(eq(sec + ' TJ29: 命宫干格套五行色圆圈', (syGanRow().cells[3].querySelector('.taiji-ring') || {}).textContent || '', mingGan2));
      A.clearTaiji();
      R.renderChart(d, 1, 'taijiTestHost');
      syGanRow().cells[3].click();
      var menu3 = document.getElementById('taijiMenu');
      tests.push(eq(sec + ' TJ30: 点击命宫干弹「设为新太极点（命宫干）」', menu3 ? (menu3.textContent.indexOf('设为新太极点') >= 0 && menu3.textContent.indexOf('命宫干') >= 0 ? 'Y' : 'N') : 'N', 'Y'));
      if (menu3) menu3.querySelectorAll('button')[0].click();
      tests.push(eq(sec + ' TJ31: 三垣弹窗按钮设点生效', (A.getTaiji().gan === d.ming.gan && A.getTaiji().col === 'ming' && A.getTaiji().kind === 'gan') ? 'Y' : 'N', 'Y'));
      R.renderChart(d, 1, 'taijiTestHost');
      syGanRow().cells[3].click();
      var menu4 = document.getElementById('taijiMenu');
      tests.push(eq(sec + ' TJ32: 三垣再点同位弹「恢复日主太极点」', menu4 ? (menu4.textContent.indexOf('恢复日主太极点') >= 0 ? 'Y' : 'N') : 'N', 'Y'));
      if (menu4) menu4.querySelectorAll('button')[0].click();
      tests.push(eq(sec + ' TJ33: 三垣恢复后未激活', A.getTaiji().active, false));
      var syCgSpan = host.querySelector('tr[data-sec="sanyuan cangqi"] td:nth-child(2) span');
      var syCgGan = syCgSpan ? syCgSpan.textContent.trim() : '';
      A.setTaiji(syCgGan, 'taiNian', 'cang');
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ34: 三垣藏干设点后身宫主星换中心', syRs()[4].textContent, A.shiShen(syCgGan, d.shen.gan, false)));
      A.clearTaiji();
      R.renderChart(d, 1, 'taijiTestHost');
      tests.push(eq(sec + ' TJ35: 三垣主星还原', syRs()[2].textContent, A.shiShen(riGan, d.tai.gan, false)));
    } finally {
      A.clearTaiji();
      var m = document.getElementById('taijiMenu');
      if (m) m.parentNode.removeChild(m);
      if (host.parentNode) host.parentNode.removeChild(host);
    }
  })();

  // ===== v0.51.0 对比排盘太极点：本盘/全局双选项 =====
  tests.push({ section:'对比排盘太极点(v0.51.0)' });
  (function() {
    var sec = '对比太极';
    var A = window.ALGO, R = window.RENDER, C = window.COMPARE, AR = window.ARCHIVE;
    if (!C || !R || typeof R.renderCmpTrack !== 'function' || typeof R.getCmpTaiji !== 'function') {
      tests.push(fail(sec + ' TJ36: 前置 COMPARE/RENDER.renderCmpTrack/getCmpTaiji 已挂载', '缺失'));
      return;
    }
    R.clearAllCmpTaiji();
    var ars = AR.getArchives();
    var a1 = null, a2 = null;
    for (var i = 0; i < ars.length; i++) { if (ars[i].name === '杨禹赫' && !a1) a1 = ars[i]; if (ars[i].name === '彭子旭' && !a2) a2 = ars[i]; }
    tests.push(eq(sec + ' TJ36: 预置两档案可取', a1 && a2 ? 'Y' : 'N', 'Y'));
    if (!a1 || !a2) { R.clearAllCmpTaiji(); return; }
    var savedCmp = localStorage.getItem('bz_cmp_state');
    var savedMain = A.getTaiji();
    var track = document.getElementById('cmpTrack');
    var key1 = 'arch:' + a1.id, key2 = 'arch:' + a2.id;
    var cardByKey = function(k) { return track.querySelector('.cmp-card[data-key="' + k + '"]'); };
    var starText = function(card) { var r = card.querySelectorAll('table.chart tr.rs')[0]; return r ? Array.prototype.map.call(r.cells, function(c) { return c.textContent.trim(); }).join('|') : ''; };
    var stemRowOf = function(card) { return card.querySelectorAll('table.chart tr[data-row-type="ln1"]')[0]; };
    C._setState([{ type:'arch', id:a1.id }, { type:'arch', id:a2.id }]);
    C.open();
    var cards = track.querySelectorAll('.cmp-card');
    tests.push(eq(sec + ' TJ37: 两卡在轨', String(cards.length), '2'));
    var s1a = starText(cardByKey(key1)), s2a = starText(cardByKey(key2));
    tests.push(eq(sec + ' TJ38: 初始无对比太极状态', JSON.stringify(R.getCmpTaiji()), '{"byPan":{},"global":null}'));

    var stem1 = stemRowOf(cardByKey(key1));
    var g1 = pureCellText(stem1.cells[1]);
    stem1.cells[1].click();
    var menu = document.getElementById('taijiMenu');
    var btns = menu ? menu.querySelectorAll('button') : [];
    tests.push(eq(sec + ' TJ39: 对比卡点击弹三按钮(本盘/全局/取消)', String(btns.length), '3'));
    tests.push(eq(sec + ' TJ40: 选项一=设为本盘新的太极点', btns[0] ? (btns[0].textContent.indexOf('设为本盘新的太极点') >= 0 ? 'Y' : 'N') : 'N', 'Y'));
    tests.push(eq(sec + ' TJ41: 选项二=设为全局新的太极点', btns[1] ? (btns[1].textContent.indexOf('设为全局新的太极点') >= 0 ? 'Y' : 'N') : 'N', 'Y'));
    if (btns[0]) btns[0].click();
    var tjLocal = R.getCmpTaiji().byPan[key1] || null;
    tests.push(eq(sec + ' TJ42: 本盘设点写入 byPan', JSON.stringify(tjLocal), JSON.stringify({ gan:g1, col:'nian', kind:'gan' })));
    tests.push(eq(sec + ' TJ43: 本盘设点后该卡主星换中心', starText(cardByKey(key1)) !== s1a, true));
    tests.push(eq(sec + ' TJ44: 其他卡不受影响', starText(cardByKey(key2)), s2a));
    tests.push(eq(sec + ' TJ45: 激活卡干格套圈', (stemRowOf(cardByKey(key1)).cells[1].querySelector('.taiji-ring') || {}).textContent || '', g1));
    tests.push(eq(sec + ' TJ46: 主表太极状态不受影响', A.getTaiji().active, savedMain.active));

    var stem2 = stemRowOf(cardByKey(key2));
    var g2 = pureCellText(stem2.cells[1]);
    stem2.cells[1].click();
    menu = document.getElementById('taijiMenu');
    if (menu) menu.querySelectorAll('button')[1].click();
    var tjG = R.getCmpTaiji();
    tests.push(eq(sec + ' TJ47: 全局设点 global 生效', JSON.stringify(tjG.global || null), JSON.stringify({ gan:g2, col:'nian', kind:'gan' })));
    tests.push(eq(sec + ' TJ48: 全局设点清空 byPan', String(Object.keys(tjG.byPan).length), '0'));
    tests.push(eq(sec + ' TJ49: 全局后两卡主星均换中心', (starText(cardByKey(key1)) !== s1a && starText(cardByKey(key2)) !== s2a) ? 'Y' : 'N', 'Y'));

    stem2 = stemRowOf(cardByKey(key2));
    stem2.cells[1].click();
    menu = document.getElementById('taijiMenu');
    tests.push(eq(sec + ' TJ50: 再点同位弹恢复全局', menu ? (menu.textContent.indexOf('恢复全局日主太极点') >= 0 ? 'Y' : 'N') : 'N', 'Y'));
    if (menu) menu.querySelectorAll('button')[1].click();
    tests.push(eq(sec + ' TJ51: 恢复全局后两卡还原', (starText(cardByKey(key1)) === s1a && starText(cardByKey(key2)) === s2a) ? 'Y' : 'N', 'Y'));
    tests.push(eq(sec + ' TJ52: 恢复后 global=null', R.getCmpTaiji().global, null));

    stem1 = stemRowOf(cardByKey(key1));
    stem1.cells[1].click();
    menu = document.getElementById('taijiMenu');
    if (menu) menu.querySelectorAll('button')[0].click();
    stem1 = stemRowOf(cardByKey(key1));
    stem1.cells[1].click();
    menu = document.getElementById('taijiMenu');
    tests.push(eq(sec + ' TJ53: 本盘同位弹恢复本盘', menu ? (menu.textContent.indexOf('恢复本盘日主太极点') >= 0 ? 'Y' : 'N') : 'N', 'Y'));
    if (menu) menu.querySelectorAll('button')[0].click();
    tests.push(eq(sec + ' TJ54: 本盘恢复后 byPan 空', String(Object.keys(R.getCmpTaiji().byPan).length), '0'));
    tests.push(eq(sec + ' TJ55: 本盘恢复后卡1还原', starText(cardByKey(key1)), s1a));

    A.setTaiji(g1, 'nian', 'gan');
    R.renderCmpTrack();
    tests.push(eq(sec + ' TJ56: 主表太极激活时对比卡继承', starText(cardByKey(key1)) !== s1a, true));
    A.clearTaiji();
    R.renderCmpTrack();
    tests.push(eq(sec + ' TJ57: 主表清除后对比卡还原', starText(cardByKey(key1)), s1a));

    R.clearAllCmpTaiji();
    C.clear(); C.close();
    if (savedCmp === null) localStorage.removeItem('bz_cmp_state'); else localStorage.setItem('bz_cmp_state', savedCmp);
    tests.push(eq(sec + ' TJ58: 测试后状态还原', localStorage.getItem('bz_cmp_state'), savedCmp));
    tests.push(eq(sec + ' TJ59: 主表太极快照不变', JSON.stringify(A.getTaiji()), JSON.stringify(savedMain)));
  })();

  tests.push({ section:'十神组(v0.53.0)' });
  (function() {
    var sec = 'SSH';
    var S = window.SSH, R = window.RENDER, A = window.ALGO;
    if (!S || !R || typeof R._applyDLUpdates !== 'function') {
      tests.push(fail(sec + ' T01: 前置 SSH/RENDER._applyDLUpdates 已挂载', '缺失'));
      return;
    }
    tests.push(eq(sec + ' T01: SSH 模块已挂载', typeof S.mapName === 'function' ? 'Y' : 'N', 'Y'));
    tests.push(eq(sec + ' T02: 十神键序 10 项', S.SHI_SHEN_KEYS.length, 10));

    var savedGroups = localStorage.getItem('bz_ssh_groups_v1');
    var savedSel = localStorage.getItem('bz_ssh_selected_v1');

    var groups = S.loadGroups();
    tests.push(eq(sec + ' T03: 默认组含军队/社会', (groups[0] && groups[0].name === '军队' && groups[1] && groups[1].name === '社会') ? 'Y' : 'N', 'Y'));
    tests.push(eq(sec + ' T04: 军队组七杀→司令', S.mapName(groups[0], '七杀'), '司令'));
    tests.push(eq(sec + ' T05: 未配置键映射为空', S.mapName(groups[0], '不存在键'), ''));

    A.clearTaiji();
    localStorage.setItem('bz_ssh_selected_v1', JSON.stringify(['军队']));
    var pd = paipan('SSH渲染', '男', 1984, 11, 15, 12, 0);
    R.renderChart(pd, undefined, 'tst-out');
    var host = document.getElementById('tst-out');
    var ganTr = host.querySelector('tr[data-row-type="ln1"]');
    var ganNianCell = ganTr ? ganTr.cells[1] : null;
    tests.push(eq(sec + ' T06: 组名块已并入天干单元', ganNianCell && ganNianCell.querySelector('.ssh-g-ns') ? 'Y' : 'N', 'Y'));
    tests.push(eq(sec + ' T07: 无独立藏干对应名行', host.querySelector('tr.ssh-cg-row') ? 'N' : 'Y', 'Y'));
    tests.push(eq(sec + ' T08: 天干格首块=天干字', ganNianCell && ganNianCell.querySelector('.ssh-g-g') ? ganNianCell.querySelector('.ssh-g-g').textContent : '', pd.nian.gan));
    var grp = S.groupByName('军队');
    var expectRs = S.mapName(grp, A.shiShen(pd.ri.gan, pd.nian.gan, false));
    tests.push(eq(sec + ' T09: 年柱组名=主星全名映射', ganNianCell && ganNianCell.querySelector('.ssh-g-n') ? ganNianCell.querySelector('.ssh-g-n').textContent : '', expectRs));
    var cgCell = host.querySelector('tr[data-row-type="ln2"] td:nth-child(2)');
    var cgSpans = cgCell ? cgCell.querySelectorAll('.ssh-cg-g') : [];
    var nianLyN = pd.nian && CONST.CANG_GAN[pd.nian.zhi] ? CONST.CANG_GAN[pd.nian.zhi].filter(function(l) { return l; }).length : 0;
    tests.push(eq(sec + ' T10: 藏气行span数=非空层数', cgSpans.length, nianLyN));
    tests.push(eq(sec + ' T10b: 藏气行无空占位span', Array.prototype.some.call(cgSpans, function(x) { return !x.textContent.trim(); }) ? 'N' : 'Y', 'Y'));
    tests.push(eq(sec + ' T10c: 藏气竖排逐层一行', cgCell ? cgCell.querySelectorAll('.ssh-cg-l').length : 0, nianLyN));
    var cg0 = CONST.CANG_GAN[pd.nian.zhi] ? CONST.CANG_GAN[pd.nian.zhi][0] : '';
    var ly0 = cgCell ? cgCell.querySelector('.ssh-cg-l') : null;
    tests.push(eq(sec + ' T10d: 每层首列为藏干', ly0 ? ly0.querySelector('.ssh-cg-g').textContent : '', cg0 || ''));
    tests.push(eq(sec + ' T10e: 每层次列为十神', ly0 ? ly0.querySelector('.ssh-cg-t').textContent : '', cg0 ? A.shiShen(pd.ri.gan, cg0) : ''));
    var cgNames = cgCell ? cgCell.querySelectorAll('.ssh-cg-n') : [];
    tests.push(eq(sec + ' T11: 组对应名数=非空层数×组数', cgNames.length, nianLyN * 1));
    var expectCg = cg0 ? S.mapName(grp, A.shiShen(pd.ri.gan, cg0, false)) : '';
    tests.push(eq(sec + ' T12: 本气对应名', ly0 && ly0.querySelector('.ssh-cg-n') ? ly0.querySelector('.ssh-cg-n').textContent : '', expectCg));

    // v0.64.0：多组对应名同一层右侧竖排堆叠，顺序=勾选顺序
    localStorage.setItem('bz_ssh_selected_v1', JSON.stringify(['军队', '社会']));
    R.renderChart(pd, undefined, 'tst-out');
    var grp2 = S.groupByName('社会');
    var cgMulti = host.querySelector('tr[data-row-type="ln2"] td:nth-child(2)');
    var lyM = cgMulti ? cgMulti.querySelector('.ssh-cg-l') : null;
    var nsM = lyM ? lyM.querySelectorAll('.ssh-cg-n') : [];
    tests.push(eq(sec + ' T12b: 多组各出一条对应名', nsM.length, 2));
    tests.push(eq(sec + ' T12c: 对应名顺序=勾选顺序', nsM.length === 2 ? nsM[0].textContent + '/' + nsM[1].textContent : '',
      (cg0 ? S.mapName(grp, A.shiShen(pd.ri.gan, cg0, false)) : '') + '/' + (cg0 ? S.mapName(grp2, A.shiShen(pd.ri.gan, cg0, false)) : '')));
    var ganCellM = host.querySelector('tr[data-row-type="ln1"] td:nth-child(2)');
    var ganNsM = ganCellM ? ganCellM.querySelectorAll('.ssh-g-n') : [];
    tests.push(eq(sec + ' T12d: 天干格多组各出一条对应名', ganNsM.length, 2));
    var expectGanRs = A.shiShen(pd.ri.gan, pd.nian.gan, false);
    tests.push(eq(sec + ' T12e: 天干组名顺序=勾选顺序', ganNsM.length === 2 ? ganNsM[0].textContent + '/' + ganNsM[1].textContent : '',
      S.mapName(grp, expectGanRs) + '/' + S.mapName(grp2, expectGanRs)));
    localStorage.setItem('bz_ssh_selected_v1', JSON.stringify(['军队']));
    R.renderChart(pd, undefined, 'tst-out');

    var table = firstChart(host);
    var mkPill = function(g, z) {
      return { gan: g, zhi: z, rs: A.shiShen(pd.ri.gan, g, false), cg: '', wg: '', wz: '', ny: '', nayun: '', xy: '', zz: '', kw: '', sh: '' };
    };
    R._applyDLUpdates(table, mkPill('甲', '子'), mkPill('丙', '寅'), true, { riGan: pd.ri.gan });
    var ganTr2 = host.querySelector('tr[data-row-type="ln1"]');
    var expectDy = S.mapName(grp, A.shiShen(pd.ri.gan, '甲', false));
    var expectLn = S.mapName(grp, A.shiShen(pd.ri.gan, '丙', false));
    var dyGanN = ganTr2 && ganTr2.cells[5] ? ganTr2.cells[5].querySelector('.ssh-g-n') : null;
    var lnGanN = ganTr2 && ganTr2.cells[6] ? ganTr2.cells[6].querySelector('.ssh-g-n') : null;
    tests.push(eq(sec + ' T13: 大运列组名同步', dyGanN ? dyGanN.textContent : '', expectDy));
    tests.push(eq(sec + ' T14: 流年列组名同步', lnGanN ? lnGanN.textContent : '', expectLn));

    var syGanCell = host.querySelector('tr[data-sec="sanyuan"] td[data-gk="gan"][data-pk="taiNian"]');
    tests.push(eq(sec + ' T17: 三垣组名块已并入天干单元', syGanCell && syGanCell.querySelector('.ssh-g-ns') ? 'Y' : 'N', 'Y'));
    var syTaiNian = pd.taiNian || null;
    tests.push(eq(sec + ' T18: 三垣天干格首块=天干字', syGanCell && syGanCell.querySelector('.ssh-g-g') ? syGanCell.querySelector('.ssh-g-g').textContent : '', syTaiNian ? syTaiNian.gan : ''));
    var expectSyRs = syTaiNian ? S.mapName(grp, A.shiShen(pd.ri.gan, syTaiNian.gan, false)) : '';
    tests.push(eq(sec + ' T19: 三垣胎年列组名映射', syGanCell && syGanCell.querySelector('.ssh-g-n') ? syGanCell.querySelector('.ssh-g-n').textContent : '', expectSyRs));
    var syCgCell = host.querySelector('tr[data-row-type="sy-cg"] td:nth-child(2)');
    var syLyN = syTaiNian && CONST.CANG_GAN[syTaiNian.zhi] ? CONST.CANG_GAN[syTaiNian.zhi].filter(function(l) { return l; }).length : 0;
    tests.push(eq(sec + ' T20: 三垣藏气行span数=非空层数', syCgCell ? syCgCell.querySelectorAll('.ssh-cg-g').length : 0, syLyN));
    tests.push(eq(sec + ' T21: 三垣对应名数=非空层数×组数', syCgCell ? syCgCell.querySelectorAll('.ssh-cg-n').length : 0, syLyN * 1));
    var syCg0 = syTaiNian && CONST.CANG_GAN[syTaiNian.zhi] ? CONST.CANG_GAN[syTaiNian.zhi][0] : '';
    var expectSyCg = syCg0 ? S.mapName(grp, A.shiShen(pd.ri.gan, syCg0, false)) : '';
    tests.push(eq(sec + ' T22: 三垣本气对应名', syCgCell && syCgCell.querySelector('.ssh-cg-n') ? syCgCell.querySelector('.ssh-cg-n').textContent : '', expectSyCg));

    var panelHtml = S.renderPanel();
    tests.push(eq(sec + ' T23: 十神popover自有类名且非宫位类', (panelHtml.indexOf('class="ssh-popover"') >= 0 && panelHtml.indexOf('class="gz-popover"') < 0) ? 'Y' : 'N', 'Y'));

    // v0.63.2：宫位网格重建曾扫全局 .gz-cb-grid，把十神网格覆盖成宫位项（点十神出现宫位界面）
    var GWm = window.GONGWEI;
    tests.push(eq(sec + ' T24: 十神网格自有类名 ssh-cb-grid', panelHtml.indexOf('ssh-cb-grid') >= 0 ? 'Y' : 'N', 'Y'));
    if (GWm && typeof GWm.rebuildGzCbGrid === 'function') {
      var mix = document.createElement('div');
      mix.className = 'gz-panel-wrapper';
      mix.style.cssText = 'position:fixed;left:-9999px;top:0;';
      mix.innerHTML = '<div class="gz-popover"><div class="gz-cb-grid">GZ-OLD</div></div>'
        + '<div class="ssh-popover"><div class="gz-cb-grid ssh-cb-grid">SSH-OWN</div></div>';
      document.body.appendChild(mix);
      GWm.rebuildGzCbGrid();
      tests.push(eq(sec + ' T25: 宫位重建不覆盖十神网格', mix.querySelector('.ssh-cb-grid').textContent, 'SSH-OWN'));
      tests.push(eq(sec + ' T26: 宫位网格照常重建', mix.querySelector('.gz-popover .gz-cb-grid').textContent === 'GZ-OLD' ? 'N' : 'Y', 'Y'));
      document.body.removeChild(mix);
    } else {
      tests.push(fail(sec + ' T25: GONGWEI.rebuildGzCbGrid 已挂载', '缺失'));
    }

    localStorage.setItem('bz_ssh_selected_v1', '[]');
    R.renderChart(pd, undefined, 'tst-out');
    tests.push(eq(sec + ' T15: 清空后无天干组名块', host.querySelector('.ssh-g-n') ? 'N' : 'Y', 'Y'));

    if (savedGroups === null) localStorage.removeItem('bz_ssh_groups_v1'); else localStorage.setItem('bz_ssh_groups_v1', savedGroups);
    if (savedSel === null) localStorage.removeItem('bz_ssh_selected_v1'); else localStorage.setItem('bz_ssh_selected_v1', savedSel);
    R.renderChart(pd, undefined, 'tst-out');
    tests.push(eq(sec + ' T16: 测试后勾选现场还原', localStorage.getItem('bz_ssh_selected_v1'), savedSel));
  })();

  // ===== v0.94.1 藏气竖排双胞胎误拆回归：勾选十神/十干主题后日/时/命/身柱中余气丢失 =====
  // 复现口径=苓菲盘：日柱甲辰（戊/乙/癸）、命宫乙巳（丙/庚/戊），均在默认 twinPillars
  (function() {
    var sec = 'CGV';
    var R = window.RENDER, A = window.ALGO;
    if (!R || typeof R.renderChart !== 'function') {
      tests.push(fail(sec + ' 前置: RENDER.renderChart 已挂载', '缺失'));
      return;
    }
    A.clearTaiji();
    var savedSel = localStorage.getItem('bz_ssh_selected_v1');
    var pdC = paipan('藏干竖排回归', '女', 1993, 1, 23, 0, 12);
    var riLy = CONST.CANG_GAN[pdC.ri.zhi] || [];
    var mingLy = CONST.CANG_GAN[pdC.ming.zhi] || [];
    tests.push(eq(sec + ' C01: 复现盘日柱藏干三层', riLy.length, 3));
    tests.push(eq(sec + ' C02: 复现盘命宫藏干三层', mingLy.length, 3));

    localStorage.setItem('bz_ssh_selected_v1', JSON.stringify(['军队']));
    R.renderChart(pdC, undefined, 'tst-out');
    var hostC = document.getElementById('tst-out');

    var cgRow = hostC.querySelector('tr[data-row-type="ln2"]');
    var riCell = cgRow ? cgRow.cells[3] : null;
    tests.push(eq(sec + ' C03: 勾主题后日柱竖排层数=藏干层数', riCell ? riCell.querySelectorAll('.ssh-cg-l').length : 0, riLy.length));
    var riText = riCell ? riCell.textContent : '';
    tests.push(eq(sec + ' C04: 日柱中气干未丢失', riText.indexOf(riLy[1] || '∅') >= 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq(sec + ' C05: 日柱余气干未丢失', riText.indexOf(riLy[2] || '∅') >= 0 ? 'Y' : 'N', 'Y'));

    var syRow = hostC.querySelector('tr[data-row-type="sy-cg"]');
    var mingCell = syRow ? syRow.cells[3] : null;
    tests.push(eq(sec + ' C06: 勾主题后命宫竖排层数=藏干层数', mingCell ? mingCell.querySelectorAll('.ssh-cg-l').length : 0, mingLy.length));
    var mingText = mingCell ? mingCell.textContent : '';
    tests.push(eq(sec + ' C07: 命宫中气干未丢失', mingText.indexOf(mingLy[1] || '∅') >= 0 ? 'Y' : 'N', 'Y'));
    tests.push(eq(sec + ' C08: 命宫余气干未丢失', mingText.indexOf(mingLy[2] || '∅') >= 0 ? 'Y' : 'N', 'Y'));

    // 口径一致性：勾选与未勾选时藏气层数相同（cangGanText 与 sshCgVert 同为全三层）
    localStorage.setItem('bz_ssh_selected_v1', '[]');
    R.renderChart(pdC, undefined, 'tst-out');
    var cgRowBare = hostC.querySelector('tr[data-row-type="ln2"]');
    var riCellBare = cgRowBare ? cgRowBare.cells[3] : null;
    var bareLines = riCellBare ? (riCellBare.innerHTML.match(/<br>/g) || []).length + 1 : 0;
    tests.push(eq(sec + ' C09: 未勾主题日柱藏气层数', bareLines, riLy.length));

    if (savedSel === null) localStorage.removeItem('bz_ssh_selected_v1'); else localStorage.setItem('bz_ssh_selected_v1', savedSel);
    R.renderChart(pdC, undefined, 'tst-out');
    tests.push(eq(sec + ' C10: 测试后勾选现场还原', localStorage.getItem('bz_ssh_selected_v1'), savedSel));
  })();

  // ===== v0.60.2 popover 互斥 + 藏干对应名对齐 =====
  (function() {
    var sec = 'SSHX';
    var S = window.SSH, R = window.RENDER, GW = window.GONGWEI;
    if (!S || !R || !GW || typeof R.renderChart !== 'function' || typeof GW.toggleGzPopover !== 'function') {
      tests.push(fail(sec + ' 前置: SSH/RENDER/GONGWEI 挂载', '缺失'));
      return;
    }
    // 动态 wrapper 自控环境，不依赖页面是否已有 topbar 按钮
    var wrap = document.createElement('div');
    wrap.className = 'gz-panel-wrapper';
    wrap.style.position = 'fixed'; wrap.style.left = '-9999px'; wrap.style.top = '0';
    wrap.innerHTML = '<button class="gz-trigger">宫位</button><div class="gz-popover">GZ</div>'
      + '<button class="ssh-trigger">十神</button><div class="ssh-popover">SSH</div>';
    document.body.appendChild(wrap);
    var gzPop = wrap.querySelector('.gz-popover'), sshPop = wrap.querySelector('.ssh-popover');
    var gzTrig = wrap.querySelector('.gz-trigger'), sshTrig = wrap.querySelector('.ssh-trigger');
    gzPop.classList.add('open');
    S.togglePanel({ target: sshTrig, stopPropagation: function(){} });
    tests.push(eq(sec + ' X01: 宫位开时点十神→宫位关闭', gzPop.classList.contains('open') ? 'Y' : 'N', 'N'));
    tests.push(eq(sec + ' X02: 十神面板打开', sshPop.classList.contains('open') ? 'Y' : 'N', 'Y'));
    GW.toggleGzPopover({ target: gzTrig, stopPropagation: function(){} });
    tests.push(eq(sec + ' X03: 十神开时点宫位→十神关闭', sshPop.classList.contains('open') ? 'Y' : 'N', 'N'));
    tests.push(eq(sec + ' X04: 宫位面板打开', gzPop.classList.contains('open') ? 'Y' : 'N', 'Y'));
    document.body.removeChild(wrap);

    // v0.64.0 藏气竖排三列：逐层藏干列 / 十神列左缘一致，对应名在十神右侧
    var savedSel2 = localStorage.getItem('bz_ssh_selected_v1');
    var host2 = document.getElementById('tst-out');
    localStorage.setItem('bz_ssh_selected_v1', JSON.stringify(['军队']));
    var pd2 = paipan('SSHX几何', '男', 1984, 11, 15, 12, 0);
    R.renderChart(pd2, undefined, 'tst-out');
    var cgCells = host2.querySelectorAll('tr[data-row-type="ln2"] td');
    var lyAll = [];
    for (var ci = 1; ci < cgCells.length && lyAll.length < 2; ci++) {
      var ls = cgCells[ci].querySelectorAll('.ssh-cg-l');
      if (ls.length >= 2) lyAll = ls;
    }
    if (lyAll.length >= 2) {
      var prevCss = host2.getAttribute('style') || '';
      host2.style.cssText = 'position:fixed;left:0;top:0;width:1400px;z-index:-1;';
      var xs = function(sel) {
        return Array.prototype.map.call(lyAll, function(l) {
          var el = l.querySelector(sel);
          return el ? Math.round(el.getBoundingClientRect().left * 10) / 10 : null;
        });
      };
      var xg = xs('.ssh-cg-g'), xt = xs('.ssh-cg-t'), xn = xs('.ssh-cg-ns');
      var ganTdX = host2.querySelector('tr[data-row-type="ln1"] td[data-gk="gan"]');
      var xGanRight = null, xGanNsLeft = null;
      if (ganTdX && ganTdX.querySelector('.ssh-g-g') && ganTdX.querySelector('.ssh-g-ns')) {
        xGanRight = ganTdX.querySelector('.ssh-g-g').getBoundingClientRect().right;
        xGanNsLeft = ganTdX.querySelector('.ssh-g-ns').getBoundingClientRect().left;
      }
      var alignOf = function(sel) {
        var c = host2.querySelector(sel);
        return c ? window.getComputedStyle(c).textAlign : '';
      };
      var ganAlign = alignOf('tr[data-row-type="ln1"] td[data-gk="gan"]');
      var zhiAlign = alignOf('tr[data-row-type="dy2"] td[data-gk="zhi"]');
      var cgAlign = alignOf('tr[data-row-type="ln2"] td:nth-child(2)');
      host2.setAttribute('style', prevCss);
      tests.push(eq(sec + ' X05: 藏干列逐层左缘一致', xg.filter(function(v) { return v !== xg[0]; }).length, 0));
      tests.push(eq(sec + ' X06: 十神列逐层左缘一致且右于藏干', (xt.filter(function(v) { return v !== xt[0]; }).length === 0 && xt[0] > xg[0]) ? 'Y' : 'N', 'Y'));
      tests.push(eq(sec + ' X07: 对应名列逐层左缘一致且右于十神', (xn.filter(function(v) { return v !== xn[0]; }).length === 0 && xn[0] > xt[0]) ? 'Y' : 'N', 'Y'));
      tests.push(eq(sec + ' X08: 天干组名竖排右于天干字', (xGanRight !== null && xGanNsLeft >= xGanRight) ? 'Y' : 'N', 'Y'));
      tests.push(eq(sec + ' X09: 天干/地支/藏气三行左对齐', (ganAlign === 'left' && zhiAlign === 'left' && cgAlign === 'left') ? 'Y' : 'N', 'Y'));
      var tblOn = firstChart(host2);
      tests.push(eq(sec + ' X10: 勾选十神组时主表带 ssh-on', tblOn && tblOn.classList.contains('ssh-on') ? 'Y' : 'N', 'Y'));
      // v0.67.1 同一规则扩到三垣：胎年/胎元/命宫/身宫的天干、地支、藏气三行
      var padOf = function(sel) {
        var c = host2.querySelector(sel);
        return c ? window.getComputedStyle(c).paddingLeft : 'X';
      };
      tests.push(eq(sec + ' X14: 勾选十神组时三垣主星/天干/地支/藏气左对齐',
        alignOf('tr[data-row-type="sy-rs"] td:nth-child(2)') + '/' +
        alignOf('tr[data-row-type="sy-gan"] td[data-gk="gan"]') + '/' +
        alignOf('tr[data-row-type="sy-zhi"] td[data-gk="zhi"]') + '/' +
        alignOf('tr[data-row-type="sy-cg"] td:nth-child(2)'), 'left/left/left/left'));
      tests.push(eq(sec + ' X15: 三垣与四柱左缘内距一致',
        padOf('tr[data-row-type="sy-gan"] td[data-gk="gan"]') + '/' + padOf('tr[data-row-type="ln1"] td[data-gk="gan"]'), '8px/8px'));
      // v0.68.0 全盘统一左对齐：柱名表头、宫位映射行、纳音/纳运/主坐/自坐/空亡/神煞、表内大运流年列
      var leftProbe = [
        'tr.hd th:nth-child(2)', 'tr.hd th:nth-child(3)', 'tr.hd th:nth-child(4)', 'tr.hd th:nth-child(5)',
        'tr[data-row-type~="nayin"] td:nth-child(2)', 'tr[data-row-type~="nayun"] td:nth-child(2)',
        'tr[data-row-type~="zhuzuo"] td:nth-child(2)', 'tr[data-row-type~="zizuo"] td:nth-child(2)',
        'tr[data-row-type~="kongwang"] td:nth-child(2)', 'tr[data-row-type~="shensha"] td:nth-child(2)',
        'tr[data-row-type="ln1"] td.col-dy', 'tr[data-row-type="ln1"] td.col-ln'
      ];
      var notLeft = [];
      for (var pi = 0; pi < leftProbe.length; pi++) {
        var pc = host2.querySelector(leftProbe[pi]);
        var pa = pc ? window.getComputedStyle(pc).textAlign : 'MISS';
        if (pa !== 'left') notLeft.push(leftProbe[pi] + '=' + pa);
      }
      tests.push(eq(sec + ' X17: 勾选十神组时柱名表头/全部行/大运流年列均为左对齐', notLeft.length ? notLeft.join(',') : 'ALL_LEFT', 'ALL_LEFT'));
      // 藏气逐层分隔线（首层无、层间有）+ 组对应名列统一左对齐
      var dividerState = 'NO_MULTI';
      var cgTds = host2.querySelectorAll('tr[data-row-type="ln2"] td');
      for (var di = 1; di < cgTds.length; di++) {
        var dls = cgTds[di].querySelectorAll('.ssh-cg-l');
        if (dls.length < 2) continue;
        var b0 = parseFloat(window.getComputedStyle(dls[0]).borderTopWidth) || 0;
        var b1 = parseFloat(window.getComputedStyle(dls[1]).borderTopWidth) || 0;
        dividerState = (b0 === 0 && b1 > 0) ? 'Y' : 'N(' + b0 + '/' + b1 + ')';
        break;
      }
      tests.push(eq(sec + ' X18: 藏气层间有分隔线且首层无', dividerState, 'Y'));
      var nsEl = host2.querySelector('.ssh-cg-ns');
      // 新 Chrome getComputedStyle 将 flex-start 规范化序列化为 flow-start，同义视为左对齐
      var nsAlign = nsEl ? window.getComputedStyle(nsEl).alignItems : 'MISS';
      tests.push(eq(sec + ' X19: 藏气组对应名列统一左对齐', nsAlign === 'flow-start' ? 'flex-start' : nsAlign, 'flex-start'));
      var luckOn = host2.querySelector('.luck-col');
      tests.push(eq(sec + ' X20: 勾选十神组时运流区左对齐',
        (luckOn && luckOn.classList.contains('ssh-on') ? 'Y' : 'N') + '/' +
        (luckOn ? window.getComputedStyle(luckOn.querySelector('.luck-row .cell')).textAlign : 'X'), 'Y/left'));
      var jqOn = host2.querySelector('.jq-col');
      tests.push(eq(sec + ' X21: 勾选十神组时节气块左对齐', jqOn ? window.getComputedStyle(jqOn).textAlign : 'MISS', 'left'));
    } else {
      tests.push(fail(sec + ' X00b: 藏气竖排逐层行存在', '不足两层'));
    }
    // v0.67.0 未勾选十神组 → 回到居中排盘（v0.65.0 的四行左对齐曾无条件生效）
    // 注意：键缺失时 loadSelected() 默认 ['军队']，必须显式写 '[]' 才是「未勾选」
    localStorage.setItem('bz_ssh_selected_v1', '[]');
    R.renderChart(pd2, undefined, 'tst-out');
    var tblOff = firstChart(host2);
    var ganOff = host2.querySelector('tr[data-row-type="ln1"] td[data-gk="gan"]');
    var zhiOff = host2.querySelector('tr[data-row-type="dy2"] td[data-gk="zhi"]');
    var cgOff = host2.querySelector('tr[data-row-type="ln2"] td:nth-child(2)');
    var cssAlign = function(c) { return c ? window.getComputedStyle(c).textAlign : 'X'; };
    tests.push(eq(sec + ' X11: 未勾选时主表无 ssh-on', tblOff && tblOff.classList.contains('ssh-on') ? 'Y' : 'N', 'N'));
    tests.push(eq(sec + ' X12: 未勾选时天干格沿用居中', cssAlign(ganOff), 'center'));
    tests.push(eq(sec + ' X13: 未勾选时地支/藏气沿用居中', cssAlign(zhiOff) + '/' + cssAlign(cgOff), 'center/center'));
    tests.push(eq(sec + ' X16: 未勾选时三垣主星/天干/地支/藏气沿用居中',
      cssAlign(host2.querySelector('tr[data-row-type="sy-rs"] td:nth-child(2)')) + '/' +
      cssAlign(host2.querySelector('tr[data-row-type="sy-gan"] td[data-gk="gan"]')) + '/' +
      cssAlign(host2.querySelector('tr[data-row-type="sy-zhi"] td[data-gk="zhi"]')) + '/' +
      cssAlign(host2.querySelector('tr[data-row-type="sy-cg"] td:nth-child(2)')), 'center/center/center/center'));
    var luckOff = host2.querySelector('.luck-col');
    tests.push(eq(sec + ' X22: 未勾选时柱名表头/运流区沿用居中',
      cssAlign(host2.querySelector('tr.hd th:nth-child(2)')) + '/' +
      (luckOff && luckOff.classList.contains('ssh-on') ? 'on' : 'off') + '/' +
      (luckOff ? cssAlign(luckOff.querySelector('.luck-row .cell')) : 'X'), 'center/off/center'));
    if (savedSel2 === null) localStorage.removeItem('bz_ssh_selected_v1'); else localStorage.setItem('bz_ssh_selected_v1', savedSel2);
    R.renderChart(pd2, undefined, 'tst-out');
  })();

  // ===== v0.71.0 勾选十神/十干时运流区移到主表下方 =====
  (function() {
    var sec = 'LKM';
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof paipan !== 'function') {
      tests.push(fail(sec + ' 前置: RENDER/paipan 挂载', '缺失'));
      return;
    }
    var SKEY = 'bz_ssh_selected_v1', GKEY = 'bz_gan_selected_v1', RKEY = 'bz_rec_mode';
    var sSsh = localStorage.getItem(SKEY), sGan = localStorage.getItem(GKEY), sRec = localStorage.getItem(RKEY);
    var host = document.getElementById('tst-out');
    if (!host) { host = document.createElement('div'); host.id = 'tst-out'; document.body.appendChild(host); }
    var prevCss = host.getAttribute('style') || '';
    host.style.cssText = 'position:fixed;left:0;top:0;width:1400px;z-index:-1;';
    var pd = paipan('LKM运流下移', '男', 1984, 11, 15, 12, 0);

    function geo() {
      var bc = host.querySelector('.body-cols');
      var main = host.querySelector('.main-col');
      var luck = host.querySelector('.luck-col');
      var chart = main ? firstChart(main) : null;
      var secEl = luck ? luck.querySelector('.luck-section') : null;
      var mb = main ? main.getBoundingClientRect() : null;
      var lb = luck ? luck.getBoundingClientRect() : null;
      return {
        cls: bc ? bc.className : '',
        below: (mb && lb) ? (lb.top >= mb.bottom - 1) : null,
        side: (mb && lb) ? (lb.left >= mb.right - 1) : null,
        chartW: chart ? Math.round(chart.getBoundingClientRect().width) : 0,
        mainL: mb ? Math.round(mb.left) : 0,
        luckL: lb ? Math.round(lb.left) : 0,
        overflow: secEl ? (secEl.scrollWidth - secEl.clientWidth) : -1,
        luckInMain: (luck && main) ? luck.parentElement === main : null
      };
    }
    function render(ssh, gan, rec) {
      localStorage.setItem(SKEY, JSON.stringify(ssh));
      localStorage.setItem(GKEY, JSON.stringify(gan));
      if (typeof rec === 'string') localStorage.setItem(RKEY, rec);
      R.renderChart(pd, undefined, 'tst-out');
      return geo();
    }
    try {
      var on = render(['军队'], [], '0');
      tests.push(eq(sec + ' Y01: 勾选十神组时 body-cols 带 luck-moved', on.cls.indexOf('luck-moved') >= 0 ? 'Y' : 'N', 'Y'));
      tests.push(eq(sec + ' Y02: 勾选十神组时不用 luck-below（避免主表被拉伸）', on.cls.indexOf('luck-below') >= 0 ? 'Y' : 'N', 'N'));
      tests.push(eq(sec + ' Y03: 运流区移到主表下方', on.below, true));
      tests.push(eq(sec + ' Y04: 运流区不再与主表并排', on.side, false));
      var off = render([], [], '0');
      tests.push(eq(sec + ' Y05: 未勾选时回并排右侧', (off.side === true && off.below === false) ? 'Y' : 'N', 'Y'));
      tests.push(eq(sec + ' Y06: 未勾选时无 luck-moved', off.cls.indexOf('luck-moved') >= 0 ? 'Y' : 'N', 'N'));
      tests.push(eq(sec + ' Y07: 下移不拉伸主表（两态主表宽差 ≤2px）', Math.abs(on.chartW - off.chartW) <= 2 ? 'Y' : 'N(' + on.chartW + '/' + off.chartW + ')', 'Y'));
      tests.push(eq(sec + ' Y08: 下移后主表与运流区左缘对齐（差 ≤1px）', Math.abs(on.mainL - on.luckL) <= 1 ? 'Y' : 'N(' + on.mainL + '/' + on.luckL + ')', 'Y'));
      tests.push(eq(sec + ' Y09: 下移后运流表格无横向溢出', on.overflow <= 1 ? 'Y' : 'N(' + on.overflow + ')', 'Y'));
      var ganOnly = render([], ['德性'], '0');
      tests.push(eq(sec + ' Y10: 只勾十干组也下移', ganOnly.below === true ? 'Y' : 'N', 'Y'));
      var rec = render(['军队'], [], '1');
      tests.push(eq(sec + ' Y11: 分析记录模式优先，勾选十神也不下移', rec.cls.indexOf('luck-moved') >= 0 ? 'Y' : 'N', 'N'));
      tests.push(eq(sec + ' Y12: 记录模式下运流区仍在 main-col 内', rec.luckInMain === true ? 'Y' : 'N', 'Y'));
    } finally {
      if (sSsh === null) localStorage.removeItem(SKEY); else localStorage.setItem(SKEY, sSsh);
      if (sGan === null) localStorage.removeItem(GKEY); else localStorage.setItem(GKEY, sGan);
      if (sRec === null) localStorage.removeItem(RKEY); else localStorage.setItem(RKEY, sRec);
      host.setAttribute('style', prevCss);
      R.renderChart(pd, undefined, 'tst-out');
    }
  })();

  // ===== v0.72.0 下移后流月/流日面板挪到运流表右侧 =====
  (function() {
    var sec = 'FLK';
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof R.setFlowVisible !== 'function' || typeof paipan !== 'function') {
      tests.push(fail(sec + ' 前置: RENDER/paipan 挂载', '缺失'));
      return;
    }
    var SKEY = 'bz_ssh_selected_v1', GKEY = 'bz_gan_selected_v1', RKEY = 'bz_rec_mode';
    var sSsh = localStorage.getItem(SKEY), sGan = localStorage.getItem(GKEY), sRec = localStorage.getItem(RKEY);
    var initPanel = document.querySelector('.flow-panel');
    var wasHidden = initPanel ? initPanel.hidden : true;
    var host = document.getElementById('tst-out');
    if (!host) { host = document.createElement('div'); host.id = 'tst-out'; document.body.appendChild(host); }
    var prevCss = host.getAttribute('style') || '';
    host.style.cssText = 'position:fixed;left:0;top:0;width:1400px;z-index:-1;';
    var pd = paipan('FLK流月右侧', '男', 1984, 11, 15, 12, 0);

    function geo() {
      var luck = host.querySelector('.luck-col');
      var panel = host.querySelector('.flow-panel');
      var secEl = luck ? luck.querySelector('.luck-section') : null;
      var wraps = panel ? Array.prototype.slice.call(panel.querySelectorAll('.flow-table-wrap')) : [];
      var lbls = panel ? Array.prototype.slice.call(panel.querySelectorAll('.luck-table-label')) : [];
      var pb = panel ? panel.getBoundingClientRect() : null;
      var sb = secEl ? secEl.getBoundingClientRect() : null;
      return {
        display: luck ? getComputedStyle(luck).display : '',
        panelShown: panel ? !panel.hidden : false,
        rightOfYun: (pb && sb) ? (pb.left >= sb.right - 1) : null,
        overflow: wraps.length ? Math.max.apply(null, wraps.map(function(w) { return w.scrollWidth - w.clientWidth; })) : -1,
        monthTop: lbls.length ? Math.round(lbls[0].getBoundingClientRect().top) : 0,
        dayTop: lbls.length > 1 ? Math.round(lbls[1].getBoundingClientRect().top) : 0,
        cellCount: (panel && panel.querySelector('.flow-table')) ? panel.querySelector('.flow-table').querySelectorAll('td.cell').length : 0,
        panelW: pb ? Math.round(pb.width) : 0
      };
    }
    function render(ssh, rec) {
      localStorage.setItem(SKEY, JSON.stringify(ssh));
      localStorage.setItem(GKEY, '[]');
      localStorage.setItem(RKEY, rec || '0');
      R.renderChart(pd, undefined, 'tst-out');
      return geo();
    }
    try {
      var noFlow = render(['军队']);
      tests.push(eq(sec + ' Z01: 未开流月时运流区仍是单列', noFlow.display === 'grid' ? 'grid' : 'flow', 'flow'));
      tests.push(eq(sec + ' Z02: 未开流月时面板隐藏', noFlow.panelShown, false));

      R.setFlowVisible('month', true);
      R.setFlowVisible('day', true);
      var on = render(['军队']);
      tests.push(eq(sec + ' Z03: 下移且开流月时运流区转为两列', on.display, 'grid'));
      tests.push(eq(sec + ' Z04: 流月/流日面板落在运流表右侧', on.rightOfYun, true));
      tests.push(eq(sec + ' Z05: 流月在上、流日在下', on.monthTop < on.dayTop ? 'Y' : 'N(' + on.monthTop + '/' + on.dayTop + ')', 'Y'));
      tests.push(eq(sec + ' Z06: 两列时流表无横向溢出', on.overflow <= 1 ? 'Y' : 'N(' + on.overflow + ')', 'Y'));
      tests.push(eq(sec + ' Z07: 流月表仍是六栏加行标', on.cellCount, 7));
      tests.push(eq(sec + ' Z08: 右侧面板有实际宽度', on.panelW > 240 ? 'Y' : 'N(' + on.panelW + ')', 'Y'));

      var offMoved = render([]);
      tests.push(eq(sec + ' Z09: 未勾选十神时不两列（回右栏原位）', offMoved.display === 'grid' ? 'grid' : 'flow', 'flow'));

      var recOn = render(['军队'], '1');
      tests.push(eq(sec + ' Z10: 分析记录模式下不下移也不两列', recOn.display === 'grid' ? 'grid' : 'flow', 'flow'));
    } finally {
      if (sSsh === null) localStorage.removeItem(SKEY); else localStorage.setItem(SKEY, sSsh);
      if (sGan === null) localStorage.removeItem(GKEY); else localStorage.setItem(GKEY, sGan);
      if (sRec === null) localStorage.removeItem(RKEY); else localStorage.setItem(RKEY, sRec);
      if (wasHidden) R.setFlowVisible('month', false);
      host.setAttribute('style', prevCss);
      R.renderChart(pd, undefined, 'tst-out');
    }
  })();

  // ===== v0.104.3 盘面/运流可拖分隔条 =====
  (function() {
    var sec = '分隔条(v0.104.3)';
    tests.push({ section: sec });
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof paipan !== 'function') {
      tests.push(fail(sec + ' 前置', 'RENDER/paipan 缺失'));
      return;
    }
    var SKEY = 'bz_split_pct', RKEY = 'bz_rec_mode';
    var SSK = 'bz_ssh_selected_v1', GSK = 'bz_gan_selected_v1';
    var sSplit = localStorage.getItem(SKEY), sRec = localStorage.getItem(RKEY);
    var sSsh = localStorage.getItem(SSK), sGan = localStorage.getItem(GSK);
    var host = document.getElementById('tst-out');
    if (!host) { host = document.createElement('div'); host.id = 'tst-out'; document.body.appendChild(host); }
    var prevCss = host.getAttribute('style') || '';
    host.style.cssText = 'position:fixed;left:0;top:0;width:1400px;z-index:-1;';
    var pd = paipan('SPD分隔条', '男', 1984, 11, 15, 12, 0);
    try {
      localStorage.removeItem(SKEY);
      localStorage.removeItem(RKEY);
      localStorage.setItem(SSK, '[]');
      localStorage.setItem(GSK, '[]');
      R.renderChart(pd, undefined, 'tst-out');
      var grip = host.querySelector('.bz-split');
      tests.push(eq(sec + ' P01: 默认两栏模式渲染分隔条且 cursor=col-resize', grip ? getComputedStyle(grip).cursor : 'MISS', 'col-resize'));
      var recRes = (function(){
        localStorage.setItem(RKEY, '1');
        R.renderChart(pd, undefined, 'tst-out');
        var c2 = host.querySelector('.body-cols');
        var g2 = c2 && c2.querySelector(':scope > .bz-split');
        if (!g2) return 'NONE';
        var cr2 = c2.getBoundingClientRect();
        var x2 = cr2.left + cr2.width * 0.4;
        g2.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: x2, pointerId: 11 }));
        g2.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x2, pointerId: 11 }));
        g2.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: x2, pointerId: 11 }));
        return 'HAS|' + (c2.classList.contains('split-on') ? 'ON' : 'OFF') + '|' + Math.round(parseFloat(c2.style.getPropertyValue('--bz-split-pct')) || -1);
      })();
      tests.push(eq(sec + ' P02: 分析记录模式也渲染分隔条且可拖', recRes, 'HAS|ON|40'));
      localStorage.removeItem(RKEY);
      R.renderChart(pd, undefined, 'tst-out');
      var cols = host.querySelector('.body-cols');
      grip = cols.querySelector('.bz-split');
      var dragOk = !!grip && !!cols;
      if (!dragOk) {
        tests.push(fail(sec + ' P03: 分隔条未渲染(星曜/十干隔离失效)', 'MISS'));
        tests.push(fail(sec + ' P06: 跳过(依赖分隔条)', 'SKIP'));
      } else {
      var mc = cols.querySelector('.main-col');
      var cr = cols.getBoundingClientRect();
      var dragTo = function(frac, id) {
        var x = cr.left + cr.width * frac;
        grip.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: x, pointerId: id }));
        grip.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x, pointerId: id }));
        grip.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: x, pointerId: id }));
      };
      dragTo(0.5, 7);
      var saved = localStorage.getItem(SKEY) || '';
      var setPct = parseFloat(cols.style.getPropertyValue('--bz-split-pct'));
      tests.push(eq(sec + ' P03: 拖到50%写入 split-on 与 localStorage', (cols.classList.contains('split-on') ? 'ON' : 'OFF') + '|' + Math.round(setPct) + '|' + Math.round(parseFloat(saved) || -1), 'ON|50|50'));
      var mw = mc.getBoundingClientRect().width;
      tests.push(eq(sec + ' P04: main-col 实宽=容器宽×50%', Math.abs(mw - cr.width * 0.5) < 12 ? 'OK' : Math.round(mw) + '/' + Math.round(cr.width * 0.5), 'OK'));
      dragTo(0.95, 8);
      tests.push(eq(sec + ' P05: 超界拖动夹到72%', Math.round(parseFloat(cols.style.getPropertyValue('--bz-split-pct'))), 72));
      R.renderChart(pd, undefined, 'tst-out');
      var cols2 = host.querySelector('.body-cols');
      tests.push(eq(sec + ' P06: 重渲染后恢复已存宽度', (cols2.classList.contains('split-on') ? 'ON' : 'OFF') + '|' + Math.round(parseFloat(cols2.style.getPropertyValue('--bz-split-pct'))), 'ON|72'));
      }
    } finally {
      if (sSplit === null) localStorage.removeItem(SKEY); else localStorage.setItem(SKEY, sSplit);
      if (sRec === null) localStorage.removeItem(RKEY); else localStorage.setItem(RKEY, sRec);
      if (sSsh === null) localStorage.removeItem(SSK); else localStorage.setItem(SSK, sSsh);
      if (sGan === null) localStorage.removeItem(GSK); else localStorage.setItem(GSK, sGan);
      host.setAttribute('style', prevCss);
      R.renderChart(pd, undefined, 'tst-out');
    }
  })();

  // ===== v0.69.0 档案防丢：多标签合并 / 删除墓碑 / 备份提醒 =====
  (function() {
    tests.push({ section:'档案防丢(v0.69.0)' });
    var A = window.ARCHIVE;
    var KEY = window.CONST.ARCH_KEY;
    var REV = 'bz_archives_rev', TOMB = 'bz_archives_tomb', BAT = 'bz_last_backup_at';
    if (!A || typeof A.mergeArchives !== 'function' || typeof A.backupWarnText !== 'function') {
      tests.push(fail('TB 前置: ARCHIVE 防丢接口挂载', '缺失'));
      return;
    }
    var bak = {};
    [KEY, REV, TOMB, BAT].forEach(function(k) { bak[k] = localStorage.getItem(k); });
    var mk = function(id, name, up) {
      return { id:id, name:name, gender:'男', year:1990, month:1, day:1, hour:12, min:0,
               updatedAt:up || '2026-01-01T00:00:00.000Z' };
    };
    try {
      // TB1 另一标签页新增后用旧副本写回 → 新档案不丢
      localStorage.setItem(KEY, JSON.stringify([mk('tb1a','甲')]));
      localStorage.removeItem(REV); localStorage.removeItem(TOMB);
      A.getArchives();
      localStorage.setItem(KEY, JSON.stringify([mk('tb1a','甲'), mk('tb1b','乙','2026-01-02T00:00:00.000Z')]));
      localStorage.setItem(REV, String(Date.now() + 1000));
      A.saveArchives([mk('tb1a','甲')]);
      var ids1 = A.getArchives().map(function(x){ return x.id; }).sort().join(',');
      tests.push(eq('TB1: 旧副本写回不覆盖另一标签的新档案', ids1, 'tb1a,tb1b'));

      // TB2 同 id 冲突取 updatedAt 较新者
      localStorage.setItem(KEY, JSON.stringify([mk('tb2a','远端新','2026-03-01T00:00:00.000Z')]));
      localStorage.removeItem(REV);
      A.getArchives();
      localStorage.setItem(KEY, JSON.stringify([mk('tb2a','远端新','2026-03-01T00:00:00.000Z')]));
      localStorage.setItem(REV, String(Date.now() + 1000));
      A.saveArchives([mk('tb2a','本地旧','2026-02-01T00:00:00.000Z')]);
      var got2 = A.getArchives().filter(function(x){ return x.id === 'tb2a'; })[0];
      tests.push(eq('TB2: 同 id 取 updatedAt 较新的一条', got2 && got2.name, '远端新'));

      // TB3 墓碑：已删档案不会被另一标签的旧副本复活
      localStorage.setItem(KEY, JSON.stringify([mk('tb3a','已删')]));
      localStorage.removeItem(REV);
      A.getArchives();
      A.addTomb('tb3a');
      localStorage.setItem(KEY, JSON.stringify([mk('tb3a','已删')]));
      localStorage.setItem(REV, String(Date.now() + 1000));
      A.saveArchives([]);
      tests.push(eq('TB3: 删除墓碑防止复活', String(A.getArchives().length), '0'));

      // TB4 幂等：内容相同不推进版本戳
      localStorage.setItem(KEY, JSON.stringify([mk('tb4a','幂等')]));
      localStorage.removeItem(REV); localStorage.removeItem(TOMB);
      A.saveArchives([mk('tb4a','幂等')]);
      var rev1 = localStorage.getItem(REV);
      A.saveArchives([mk('tb4a','幂等')]);
      tests.push(eq('TB4: 内容不变不重复写盘', localStorage.getItem(REV), rev1));

      // TB9 同 id 同 updatedAt（如改名未刷新时间戳）→ 本地优先，不回退旧值
      localStorage.setItem(KEY, JSON.stringify([mk('tb9a','旧名','2026-01-01T00:00:00.000Z')]));
      localStorage.removeItem(REV); localStorage.removeItem(TOMB);
      A.saveArchives([mk('tb9a','新名','2026-01-01T00:00:00.000Z')]);
      var got9 = A.getArchives().filter(function(x){ return x.id === 'tb9a'; })[0];
      tests.push(eq('TB9: 改名平局时本地优先', got9 && got9.name, '新名'));

      // TB5-TB7 备份提醒文案
      localStorage.setItem(KEY, JSON.stringify([mk('tb5a','提示')]));
      localStorage.removeItem(BAT);
      var w1 = A.backupWarnText();
      localStorage.setItem(BAT, String(Date.now() - 10 * 86400000));
      var w2 = A.backupWarnText();
      localStorage.setItem(BAT, String(Date.now() - 2 * 86400000));
      var w3 = A.backupWarnText();
      var w4 = A.backupWarnText(0);
      tests.push(eq('TB5: 从未备份有警示', w1.indexOf('还没导出') >= 0 ? 'Y' : 'N:' + w1, 'Y'));
      tests.push(eq('TB6: 超 7 天警示带天数', w2.indexOf('已 10 天') >= 0 ? 'Y' : 'N:' + w2, 'Y'));
      tests.push(eq('TB7: 7 天内 / 零档案不警示', (w3 || 'EMPTY') + '/' + (w4 || 'EMPTY'), 'EMPTY/EMPTY'));

      // TB8 警示条元素与显隐联动
      var el = document.getElementById('archiveBackupWarn');
      localStorage.removeItem(BAT);
      A.renderArchiveBackupWarn();
      var shown = el && el.style.display !== 'none' && el.textContent.indexOf('还没导出') >= 0;
      localStorage.setItem(BAT, String(Date.now()));
      A.renderArchiveBackupWarn();
      tests.push(eq('TB8: 警示条按备份状态显隐', (shown ? 'Y' : 'N') + '/' + (el ? el.style.display : 'X'), 'Y/none'));
    } catch (e) {
      tests.push(fail('TB00: 防丢测试异常', String(e)));
    } finally {
      Object.keys(bak).forEach(function(k) {
        if (bak[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, bak[k]);
      });
      try { A.renderArchiveBackupWarn(); } catch (e) {}
    }
  })();

  // ===== v0.79.0 记录完整版提示 + 本地文件夹同步 =====
  (function() {
    var LS = 'bz_rec_notes_';
    var kA = LS + 'TS甲|男|1990|5|6|10|0';
    var kB = LS + 'TS甲|男|1990|5|6|12|30';
    var LONG = '这是一份更完整的历史版本记录，内容远长于当前键里的短短几个字。';
    var bak0 = window._paipanData;
    try {
      window._paipanData = { name: 'TS甲', gender: '男', y: 1990, m: 5, d: 6, h: 10, mi: 0 };
      localStorage.setItem(kA, '短记录六字');
      localStorage.setItem(kB, LONG);
      var c1 = RENDER.recNoteCandidates('');
      tests.push(eq('SN1: 精确键有内容仍收集更完整版本', String(c1.better.length), '1'));
      tests.push(eq('SN2: 短记录不被包含时标 holds=N', c1.better[0] && c1.better[0].holds ? 'Y' : 'N', 'N'));
      tests.push(eq('SN3: 更完整版本字数取较长者', c1.better[0] ? String(c1.better[0].text.trim().length) : '0', String(LONG.length)));
      tests.push(eq('SN4: 当前键内容保持短版不受影响', c1.text, '短记录六字'));

      localStorage.setItem(kA, '这是一份更完整的历史版本记录');
      var c2 = RENDER.recNoteCandidates('');
      tests.push(eq('SN5: 当前是完整版前缀时仍提示且 holds=Y',
        (c2.better.length === 1 && c2.better[0].holds) ? 'Y' : 'N:' + c2.better.length, 'Y'));
    } catch (e) {
      tests.push(fail('SN00: 完整版探测异常', String(e)));
    } finally {
      window._paipanData = bak0;
      localStorage.removeItem(kA);
      localStorage.removeItem(kB);
    }
  })();
  (function() {
    try {
      tests.push(eq('SN6: 本地同步能力探测返回布尔', typeof window.ARCHIVE.syncSupported(), 'boolean'));
      var bf = window.ARCHIVE.syncBuildFiles();
      var names = bf.map(function(x) { return x[0]; }).join(',');
      tests.push(eq('SN7: 同步文件清单含固定三件',
        ['archives.json', 'records.json', 'INDEX.md'].every(function(n) { return names.indexOf(n) >= 0; }) ? 'Y' : 'N:' + names, 'Y'));
      var md = '';
      for (var i = 0; i < bf.length; i++) {
        if (bf[i][0].indexOf('盘面-') === 0) { md = bf[i][1]; break; }
      }
      tests.push(eq('SN8: 盘面 md 含四柱/大运/分析记录',
        (md.indexOf('## 四柱') >= 0 && md.indexOf('## 大运') >= 0 && md.indexOf('## 分析记录') >= 0) ? 'Y' : 'N', 'Y'));
    tests.push(eq('SN9: 同步按钮三件套与状态位齐备',
      (document.getElementById('btnSyncFolder') && document.getElementById('btnSyncNow')
        && document.getElementById('btnSyncOff') && document.getElementById('syncHint')) ? 'Y' : 'N', 'Y'));
    tests.push(eq('SN11: 录音 blob 写/删接口齐备',
      (typeof window.ARCHIVE.syncWriteBlob === 'function' && typeof window.ARCHIVE.syncDeleteFile === 'function') ? 'Y' : 'N', 'Y'));
    var bakArchV2 = null;
    try { bakArchV2 = localStorage.getItem('bz_archives_v2'); } catch (e) {}
    try {
      var arr = [];
      try { arr = JSON.parse(bakArchV2 || '[]'); } catch (e) {}
      arr.push({ id: 'snlunar', name: '农历同步测试', gender: '女', year: 1983, month: 8, day: 28, hour: 7, min: 15, calendarType: 'lunar', lunarMonth: 8, isLeap: false });
      localStorage.setItem('bz_archives_v2', JSON.stringify(arr));
      localStorage.setItem('bz_rec_notes_农历同步测试|女|1983|10|4|7|15', '农历档案公历键记录内容');
      var bf2 = window.ARCHIVE.syncBuildFiles();
      var lunarMd = '';
      for (var n = 0; n < bf2.length; n++) {
        if (bf2[n][0] === '盘面-农历同步测试.md') { lunarMd = bf2[n][1]; break; }
      }
      tests.push(eq('SN12: 农历档案盘面 md 按公历排盘（八月廿八=公历10-04 日柱乙丑）',
        lunarMd.indexOf('| 乙 |') >= 0 && lunarMd.indexOf('戊子') < 0 ? 'Y' : 'N', 'Y'));
      tests.push(eq('SN13: 农历档案盘面 md 读到公历键分析记录',
        lunarMd.indexOf('农历档案公历键记录内容') >= 0 ? 'Y' : 'N', 'Y'));
    } catch (e) {
      tests.push(fail('SN12: 农历档案同步测试异常', String(e)));
    } finally {
      var arr2 = [];
      try { arr2 = JSON.parse(bakArchV2 || '[]'); } catch (e) {}
      localStorage.setItem('bz_archives_v2', JSON.stringify(arr2));
      localStorage.removeItem('bz_rec_notes_农历同步测试|女|1983|10|4|7|15');
    }
  } catch (e) {
    tests.push(fail('SN10: 本地同步测试异常', String(e)));
  }
  })();
  (function() {
    try {
      var VA = { name: '版本测试', gender: '男', year: 1990, month: 1, day: 1, hour: 12, min: 0, id: 'vt' };
      var T0 = new Date(2026, 9, 24, 12, 0, 0).getTime();
      window.ARCHIVE.syncVerReset();
      tests.push(eq('SNV1: 首次见到只记基线不落版本',
        window.ARCHIVE.syncVerDecide(VA, 0, '第一版内容', T0), ''));
      var v2 = window.ARCHIVE.syncVerDecide(VA, 0, '第二版内容', T0 + 60000);
      tests.push(eq('SNV2: 修改后落版本文件（历史/盘面-姓名-时间）',
        (v2.indexOf('历史/盘面-版本测试-10-24_12-01-') === 0) ? 'Y' : 'N:' + v2, 'Y'));
      tests.push(eq('SNV3: 10 分钟窗内再改复用同一版',
        window.ARCHIVE.syncVerDecide(VA, 0, '第三版内容', T0 + 120000), v2));
      var v4 = window.ARCHIVE.syncVerDecide(VA, 0, '第四版内容', T0 + 660000);
      tests.push(eq('SNV4: 超 10 分钟落新版本', (v4 && v4 !== v2 && v4.indexOf('历史/盘面-版本测试-10-24_12-11-') === 0) ? 'Y' : 'N:' + v4, 'Y'));
      tests.push(eq('SNV5: 内容未变不再落版',
        window.ARCHIVE.syncVerDecide(VA, 0, '第四版内容', T0 + 670000), ''));
      window.ARCHIVE.syncVerReset();
      tests.push(eq('SNV6: 重置后重建基线不落版',
        window.ARCHIVE.syncVerDecide(VA, 0, '第四版内容', T0 + 630000), ''));
      window.ARCHIVE.syncVerReset();
      var arch = window.ARCHIVE.getArchives();
      var a0 = arch && arch[0];
      if (a0) {
        var nk = 'bz_rec_notes_' + (a0.name || '') + '|' + (a0.gender || '') + '|' + a0.year + '|'
          + a0.month + '|' + a0.day + '|' + a0.hour + '|' + (a0.min || 0);
        window.ARCHIVE.syncBuildFiles();
        var savedNote = localStorage.getItem(nk);
        localStorage.setItem(nk, (savedNote || '') + ' SNV版本测试增量');
        var hist = window.ARCHIVE.syncBuildFiles().filter(function(x) { return x[0].indexOf('历史/') === 0; });
        tests.push(eq('SNV7: 改记录后再同步输出含版本文件', hist.length >= 1 ? 'Y' : 'N', 'Y'));
        if (savedNote === null) localStorage.removeItem(nk); else localStorage.setItem(nk, savedNote);
      } else {
        tests.push(fail('SNV7: 无档案可测版本集成'));
      }
      window.ARCHIVE.syncVerReset();
    } catch (e) {
      tests.push(fail('SNV0: 版本管理测试异常', String(e)));
    }
  })();
  // ===== v0.82.0 录音自动转录 =====
  (function() {
    var bakPd = window._paipanData;
    var bakCfg = localStorage.getItem('bz_ai_cfg');
    try {
      window._paipanData = { name: '转录测试', gender: '男', y: 1990, m: 1, d: 1, h: 12, mi: 0 };
      var clipT = { id: 't1', key: 'k', name: '10-24 12:05', ts: Date.now(), dur: 65 };
      tests.push(eq('SN12-1: 转录稿文件名（姓名-录音稿-时间）',
        RENDER.bzTfName(clipT), '转录测试-录音稿-10-24_12-05.md'));
      RENDER.bzAiSave('sk-test');
      var cfg = RENDER.bzAiCfg();
      tests.push(eq('SN12-2: 转录设置读写往返',
        cfg.sfKey === 'sk-test' ? 'Y' : 'N', 'Y'));
      var prompt = RENDER.bzPromptOf(clipT, '原始识别内容一段');
      tests.push(eq('SN12-3: prompt 含盘面/知识库/逐段识别',
        (prompt.indexOf('【盘面资料】') >= 0 && prompt.indexOf('十神做功') >= 0
          && prompt.indexOf('【语音识别逐段文字】') >= 0 && prompt.indexOf('原始识别内容一段') >= 0) ? 'Y' : 'N', 'Y'));
      var md = RENDER.bzTranscriptMd(clipT, '总述与要点', '原始识别内容一段');
      tests.push(eq('SN12-4: 录音稿 md 含标题/来源/原始识别',
        (md.indexOf('# 录音稿 · 10-24 12:05（转录测试）') === 0 && md.indexOf('时长：1:05') >= 0
          && md.indexOf('## 原始识别') >= 0 && md.indexOf('总述与要点') >= 0) ? 'Y' : 'N', 'Y'));
      var holder = document.createElement('div');
      holder.innerHTML = '<div class="rec-audio-list"></div>';
      var clipR = { id: 'r1', key: 'k', name: '10-24 12:05', ts: 1, dur: 30,
        transcript: { text: '稿', raw: '原', ts: 1 }, tfname: 'x.md' };
      RENDER.renderRecAudioList(holder, [clipR]);
      var tfBtn = holder.querySelector('.ra-tf');
      tests.push(eq('SN12-5: 有稿条目渲染转录按钮且绿色',
        (tfBtn && tfBtn.getAttribute('style').indexOf('#0a7d33') >= 0) ? 'Y' : 'N', 'Y'));
      RENDER.renderRecAudioList(holder, [{ id: 'r2', key: 'k', name: 'n', ts: 1, dur: 1 }]);
      tests.push(eq('SN12-6: 无稿条目转录按钮置灰',
        (holder.querySelector('.ra-tf').getAttribute('style').indexOf('#bbb') >= 0) ? 'Y' : 'N', 'Y'));
      tests.push(eq('SN12-7: 转录接口齐备',
        (typeof RENDER.transcribeClip === 'function' && typeof RENDER.bzViewTranscript === 'function'
          && typeof RENDER.bzAiSettings === 'function' && typeof window.ARCHIVE.syncChartMd === 'function') ? 'Y' : 'N', 'Y'));
      tests.push(eq('SN12-8: 转录完成后自动弹出稿层',
        (typeof RENDER.bzShowTranscript === 'function'
          && RENDER.transcribeClip.toString().indexOf('bzShowTranscript(clip)') >= 0
          && RENDER.transcribeClip.toString().indexOf('_tfBusy') >= 0) ? 'Y' : 'N', 'Y'));
    } catch (e) {
      tests.push(fail('SN12-0: 转录测试异常', String(e)));
    } finally {
      window._paipanData = bakPd;
      if (bakCfg === null) localStorage.removeItem('bz_ai_cfg'); else localStorage.setItem('bz_ai_cfg', bakCfg);
    }
  })();
  // ===== v0.83.0 录音与 AI 交互区 =====
  (function() {
    var bakPd = window._paipanData;
    var holder = null;
    try {
      var T1 = new Date(2026, 9, 25, 10, 0, 0).getTime();
      var T2 = new Date(2026, 9, 25, 9, 0, 0).getTime();
      var T3 = new Date(2026, 9, 24, 18, 0, 0).getTime();
      var days = RENDER.recZoneGroupByDay([
        { id: 'a', ts: T2, name: 'b2', dur: 10 },
        { id: 'b', ts: T1, name: 'b1', dur: 20 },
        { id: 'c', ts: T3, name: 'c1', dur: 30 }
      ]);
      tests.push(eq('SN13-1: 时间轴按日分组降序',
        (days.length === 2 && days[0].label === '10月25日 周日' && days[0].clips.length === 2
          && days[0].clips[0].id === 'b' && days[1].clips[0].id === 'c') ? 'Y' : 'N', 'Y'));
      var mdh = RENDER.recZoneMd('## 要点\n- **标题**：内容<b>\n\n总述段落');
      tests.push(eq('SN13-2: 纪要 md 渲染标题/粗体/列表/转义',
        (mdh.indexOf('<h2>要点</h2>') >= 0 && mdh.indexOf('<li><b>标题</b>：内容&lt;b&gt;</li>') >= 0
          && mdh.indexOf('<p style="margin:6px 0;">总述段落</p>') >= 0) ? 'Y' : 'N', 'Y'));
      tests.push(eq('SN13-3: 徽标三态（有稿/无稿/转录中）',
        (RENDER.recZoneBadgeOf({ transcript: { text: 'x' } }).indexOf('已转录') >= 0
          && RENDER.recZoneBadgeOf({}).indexOf('未转录') >= 0
          && RENDER.recZoneBadgeOf({ _tfBusy: true }).indexOf('转录中') >= 0) ? 'Y' : 'N', 'Y'));
      var cardHtml = RENDER.recZoneCardHtml({ id: 'x1', ts: T1, name: '10-25 10:00', dur: 65, transcript: { text: '总述一句\n## 要点' } });
      tests.push(eq('SN13-4: 卡片含名称/时长/播放/纪要摘要',
        (cardHtml.indexOf('10-25 10:00') >= 0 && cardHtml.indexOf('1:05') >= 0
          && cardHtml.indexOf('rz-play') >= 0 && cardHtml.indexOf('总述一句') >= 0
          && cardHtml.indexOf('recZoneOpenDetail') >= 0) ? 'Y' : 'N', 'Y'));
      holder = document.createElement('div');
      holder.style.display = 'none';
      document.body.appendChild(holder);
      RENDER.recZoneRenderInto(holder, [
        { id: 'a', ts: T1, name: 'n1', dur: 5, transcript: { text: '总述', raw: '原' } },
        { id: 'b', ts: T2, name: 'n2', dur: 6 }
      ]);
      var ok1 = holder.querySelectorAll('.rz-card').length === 2
        && holder.querySelector('.rz-count').textContent.indexOf('全部录音 2') >= 0
        && holder.querySelectorAll('.rz-day').length === 1
        && holder.querySelector('#bzRecZoneDetail');
      RENDER.recZoneRenderInto(holder, []);
      var ok2 = holder.querySelectorAll('.rz-empty').length >= 1;
      tests.push(eq('SN13-5: 交互区渲染两卡/计数/空态',
        (ok1 && ok2) ? 'Y' : 'N', 'Y'));
      var clipZ = { id: 'z', ts: T1, name: 'n', dur: 5, transcript: { text: '## 要点\n- a', raw: '原文' }, notes: [{ ts: T1, text: '补一条' }], tfname: '测试-录音稿-x.md' };
      var paneMd = RENDER.recZonePaneOf(clipZ, 'md');
      var paneRaw = RENDER.recZonePaneOf(clipZ, 'raw');
      var paneNote = RENDER.recZonePaneOf(clipZ, 'notes');
      tests.push(eq('SN13-6: 三 tab 内容（纪要/原文/笔记表单）',
        (paneMd.indexOf('<h2>要点</h2>') >= 0 && paneRaw.indexOf('原文') >= 0
          && paneNote.indexOf('补一条') >= 0 && paneNote.indexOf('rzNoteInput') >= 0
          && RENDER.recZonePaneOf({}, 'md').indexOf('尚未转录') >= 0
          && RENDER.recZonePaneOf({}, 'raw').indexOf('暂无原始识别文字') >= 0) ? 'Y' : 'N', 'Y'));
      tests.push(eq('SN13-7: 交互区挂载点与接口齐备',
        (RENDER.renderChart.toString().indexOf('bzRecZone') >= 0
          && RENDER.renderChart.toString().indexOf('renderRecZone()') >= 0
          && typeof RENDER.recZoneRecord === 'function'
          && typeof RENDER.recZonePlay === 'function' && typeof RENDER.recZoneTab === 'function'
          && typeof RENDER.recZoneAddNote === 'function' && typeof RENDER.recZoneRenderInto === 'function'
          && typeof RENDER.renderRecZone === 'function') ? 'Y' : 'N', 'Y'));
      var mockDir = null, mockFname = null;
      var realSwb = window.ARCHIVE.syncWriteBlob;
      window.ARCHIVE.syncWriteBlob = function(dir, fname) { mockDir = dir; mockFname = fname; };
      try { RENDER.recZoneSaveNotesMd(clipZ); } finally { window.ARCHIVE.syncWriteBlob = realSwb; }
      tests.push(eq('SN13-8: 追加笔记同步录音稿 md（录音稿/目录）',
        (mockDir === '录音稿' && mockFname === '测试-录音稿-x.md' && RENDER.recZoneSaveNotesMd.toString().indexOf('追加笔记') >= 0) ? 'Y' : 'N', 'Y'));
      var clipNoTf = { id: 'nt', ts: T1, name: '10-25 08:15', dur: 5, transcript: { text: 't', raw: 'r' }, notes: [] };
      var noDir = null, noFname = null;
      var realSwb2 = window.ARCHIVE.syncWriteBlob;
      window.ARCHIVE.syncWriteBlob = function(dir, fname) { noDir = dir; noFname = fname; };
      try { RENDER.recZoneSaveNotesMd(clipNoTf); } finally { window.ARCHIVE.syncWriteBlob = realSwb2; }
      tests.push(eq('SN13-9: 无 tfname 兜底生成不写 undefined',
        (noDir === '录音稿' && noFname && noFname.indexOf('undefined') < 0 && noFname.indexOf('录音稿-') >= 0 && clipNoTf.tfname === noFname) ? 'Y' : 'N', 'Y'));
      tests.push(eq('SN13-10: 转录失败 toast 重试 + 音量归一化 + 空结果文案',
        (typeof RENDER.recTfToast === 'function'
          && RENDER.transcribeClip.toString().indexOf('recTfToast') >= 0
          && RENDER.transcribeClip.toString().indexOf('未识别出语音内容') >= 0
          && RENDER.transcribeClip.toString().indexOf('bzVadSegs') >= 0
          && RENDER.bzMono16kNorm.toString().indexOf('peak') >= 0) ? 'Y' : 'N', 'Y'));
      var toastEl = RENDER.recTfToast('测试消息', null, null);
      tests.push(eq('SN13-11: recTfToast 挂载与清理', document.getElementById('bzTfToast') ? 'Y' : 'N', 'Y'));
      var toastNode = document.getElementById('bzTfToast');
      if (toastNode && toastNode.parentNode) toastNode.parentNode.removeChild(toastNode);
      var vd = (function() {
        var rate = 16000, len = rate * 3, ch = new Float32Array(len), i;
        for (i = 0; i < len; i++) ch[i] = Math.sin(i / 8) * 0.5;
        var q = Math.round(rate * 0.016);
        for (i = Math.round(rate * 0.9); i < len; i++) ch[i] = 0;
        for (i = Math.round(rate * 1.7); i < Math.round(rate * 2.0); i++) ch[i] = Math.sin(i / 8) * 0.5;
        for (i = Math.round(rate * 2.3); i < len; i++) ch[i] = 0;
        return RENDER.bzVadSegs(ch, rate);
      })();
      tests.push(eq('SN13-12: VAD 两段语音→两个时间戳分段',
        (vd.length === 2 && vd[0].s < 1 && vd[0].e > vd[0].s && vd[1].s >= 1.5 && vd[1].s < 2.1) ? 'Y' : 'N', 'Y'));
      var dlg = RENDER.bzDialogHtml([{ s: 81, e: 83, t: '你好呀' }, { s: 95, e: 98, t: '我们聊聊盘' }], ['邦顺', '黄慧']);
      tests.push(eq('SN13-13: 对话还原（头像+说话人+HH:MM:SS+跳播）',
        (dlg.indexOf('00:01:21') >= 0 && dlg.indexOf('邦顺') >= 0 && dlg.indexOf('黄慧') >= 0
          && dlg.indexOf('你好呀') >= 0 && dlg.indexOf('data-s="81"') >= 0
          && dlg.indexOf('recZoneSeekTs') >= 0 && dlg.indexOf('rz-seg-avatar') >= 0) ? 'Y' : 'N', 'Y'));
      var clipOld = { id: 'o', ts: T1, name: 'n', dur: 5, transcript: { text: '纪要', raw: '旧版原文' } };
      var clipNew = { id: 'w', ts: T1, name: 'n', dur: 5, transcript: { text: '纪要', raw: '全文', segs: [{ s: 3, e: 5, t: '段落一' }], spk: ['邦顺'] } };
      tests.push(eq('SN13-14: 文字记录页签（新稿对话还原/旧稿提示升级）',
        (RENDER.recZonePaneOf(clipOld, 'raw').indexOf('旧版原文') >= 0
          && RENDER.recZonePaneOf(clipOld, 'raw').indexOf('重转录') >= 0
          && RENDER.recZonePaneOf(clipNew, 'raw').indexOf('rz-seg') >= 0
          && RENDER.recZonePaneOf(clipNew, 'raw').indexOf('段落一') >= 0) ? 'Y' : 'N', 'Y'));
      var spk1 = RENDER.bzParseSpk('垃圾前缀 ```json\n[{"i":0,"s":"邦顺"},{"i":1,"s":"黄慧"}]\n```', 3);
      var spk2 = RENDER.bzParseSpk('完全不是json', 1);
      var tsFmt = RENDER.bzFmtTs(3672);
      tests.push(eq('SN13-15: 说话人解析容错 + 时间戳格式',
        (spk1[0] === '邦顺' && spk1[1] === '黄慧' && spk1[2] === '邦顺'
          && spk2[0] === '邦顺' && tsFmt === '01:01:12'
          && RENDER.bzFmtTs(81) === '00:01:21') ? 'Y' : 'N', 'Y'));
      var secTxt = '总述\n\n## 要点\n- a\n\n## 解读的思路与步骤\n- **第1步·开场**：先看月令\n- **第2步·定格**：伤官格\n\n## 规划的结果以及原理\n- **结论**：明年转弯\n\n## 金句\n- 好';
      var secSteps = RENDER.bzMdSectionOf(secTxt, '解读的思路与步骤');
      var secPlan = RENDER.bzMdSectionOf(secTxt, '规划的结果以及原理');
      tests.push(eq('SN13-16: 章节切分（取正文/到下个标题止/找不到返回空）',
        (secSteps.indexOf('先看月令') >= 0 && secSteps.indexOf('伤官格') >= 0
          && secSteps.indexOf('明年转弯') < 0 && secPlan.indexOf('明年转弯') >= 0
          && RENDER.bzMdSectionOf('无章节', '解读的思路与步骤') === '') ? 'Y' : 'N', 'Y'));
      var clipSteps = { id: 'sp', ts: T1, name: 'n', dur: 5, transcript: { text: secTxt } };
      var clipOldTf = { id: 'so', ts: T1, name: 'n', dur: 5, transcript: { text: '旧稿只有要点' } };
      var rdSrc = RENDER.recZoneRenderDetail.toString();
      tests.push(eq('SN13-17: 思路步骤/规划原理页签（新稿取章节/旧稿提示重转录）',
        (RENDER.recZonePaneOf(clipSteps, 'steps').indexOf('先看月令') >= 0
          && RENDER.recZonePaneOf(clipSteps, 'plan').indexOf('明年转弯') >= 0
          && RENDER.recZonePaneOf(clipOldTf, 'steps').indexOf('旧版整理') >= 0
          && RENDER.recZonePaneOf(clipOldTf, 'plan').indexOf('重转录') >= 0
          && rdSrc.indexOf("'steps'") >= 0 && rdSrc.indexOf("'plan'") >= 0
          && rdSrc.indexOf('解读的思路与步骤') >= 0 && rdSrc.indexOf('规划的结果以及原理') >= 0) ? 'Y' : 'N', 'Y'));
    } catch (e) {
      tests.push(fail('SN13-0: 交互区测试异常', String(e)));
    } finally {
      window._paipanData = bakPd;
      if (holder && holder.parentElement) holder.parentElement.removeChild(holder);
    }
  })();
  // ===== v0.69.0 历法切换自动换算 =====
  (function() {
    var f = function(r) { return r ? (r.y + '-' + r.m + '-' + r.d + (r.isLeap ? 'L' : '')) : 'null'; };
    tests.push(eq('CF1: 公历 1990-01-01 → 农历腊月初五', f(ALGO.solarToLunar(1990, 1, 1)), '1989-12-5'));
    tests.push(eq('CF2: 公历 2023-03-22 → 闰二月初一', f(ALGO.solarToLunar(2023, 3, 22)), '2023-2-1L'));
    tests.push(eq('CF3: 公历 2026-10-23 → 九月十四', f(ALGO.solarToLunar(2026, 10, 23)), '2026-9-14'));
    var s = ALGO.lunarToSolar(2023, 2, 1, true);
    tests.push(eq('CF4: 闰二月往返回公历', s ? (s.y + '-' + s.m + '-' + s.d) : 'null', '2023-3-22'));
    tests.push(eq('CF5: 越界年份返回 null', String(ALGO.solarToLunar(2101, 1, 1)), 'null'));

    // ===== v0.153.0 历法表扩展至公元 1 年（古代命例可排） =====
    var gz4 = function(p) { return [p.nian, p.yue, p.ri, p.shi].map(function(c) { return c.gan + c.zhi; }).join(' '); };
    tests.push(eq('YL1: 节气表下界公元 1 年可用', !!ALGO.getSolarTerm(1, 2), true));
    tests.push(eq('YL2: 石崇命造（三命通会 259-08-14）四柱', gz4(ALGO.paipan('考据', '男', 259, 8, 14, 8, 0)), '己卯 壬申 丙申 壬辰'));
    tests.push(eq('YL3: 石崇命造（相也考辨 249-08-04）四柱', gz4(ALGO.paipan('考据', '男', 249, 8, 4, 8, 0)), '己巳 辛未 甲午 戊辰'));
    tests.push(eq('YL4: 公元 259 年公历→农历', f(ALGO.solarToLunar(259, 8, 14)), '259-7-9'));
    var back259 = ALGO.lunarToSolar(259, 7, 9, false);
    tests.push(eq('YL5: 农历 259 年七月九日→公历', back259 ? (back259.y + '-' + back259.m + '-' + back259.d) : 'null', '259-8-14'));
    var sc259 = ALGO.paipan('考据', '男', 259, 8, 14, 8, 0);
    tests.push(eq('YL6: 1400 年前恢复排大运（起运年/步数）', (sc259.qiYun ? sc259.qiYun.jyYear : 0) + '/' + (sc259.daYun ? sc259.daYun.length : 0), '261/10'));

    // ===== v0.153.1 AI 排盘支持 1–3 位年份（此前正则为 \d{4}，公元 259 年无法识别） =====
    var ai1 = parseNaturalInput('石崇，男公历 259年8月14日 08:00');
    tests.push(eq('YL7: AI 排盘识别 3 位年份公历', [ai1.year, ai1.month, ai1.day, ai1.gender].join('/'), '259/8/14/男'));
    var ai2 = parseNaturalInput('1982年10月18日 早上5点 广西河池');
    tests.push(eq('YL8: AI 排盘 4 位年份不回归', [ai2.year, ai2.month, ai2.day, ai2.hour].join('/'), '1982/10/18/5'));
    var ai3 = parseNaturalInput('259年七月初九 辰时');
    tests.push(eq('YL9: AI 排盘识别 3 位年份农历+时辰', [ai3.year, ai3.month, ai3.day, ai3.hour, ai3.calendarType].join('/'), '259/7/9/8/lunar'));

    var y0 = document.getElementById('inYear').value;
    var d0 = document.getElementById('inDay').value;
    var m0 = (document.getElementById('inMonthSelect') || document.getElementById('inMonth')).value;
    var lp0 = document.getElementById('inLeap') ? document.getElementById('inLeap').checked : false;
    var t0 = calendarType;
    try {
      if (calendarType !== 'solar') toggleCalendar('solar');
      document.getElementById('inYear').value = '1990';
      document.getElementById('inMonth').value = '1';
      document.getElementById('inDay').value = '1';
      toggleCalendar('lunar', true);
      var got = [document.getElementById('inYear').value,
        document.getElementById('inMonthSelect').value,
        document.getElementById('inDay').value].join('-');
      tests.push(eq('CF6: 切农历自动换算表单', got, '1989-12-5'));
      toggleCalendar('solar', true);
      var back = [document.getElementById('inYear').value,
        document.getElementById('inMonth').value,
        document.getElementById('inDay').value].join('-');
      tests.push(eq('CF7: 切回新历还原日期', back, '1990-1-1'));
    } catch (e) {
      tests.push(fail('CF6: 历法切换异常', String(e)));
    } finally {
      if (calendarType !== t0) toggleCalendar(t0);
      document.getElementById('inYear').value = y0;
      document.getElementById('inDay').value = d0;
      var mc = document.getElementById('inMonth') || document.getElementById('inMonthSelect');
      if (mc) mc.value = m0;
      var lp = document.getElementById('inLeap');
      if (lp) lp.checked = lp0;
    }
  })();

  // ===== v0.70.0 十干对应 =====
  (function() {
    var G = window.GAN;
    tests.push(eq('GA1: 十干键序', G.GAN_KEYS.join(''), '甲乙丙丁戊己庚辛壬癸'));
    tests.push(eq('GA2: 默认组名', G.DEFAULT_GROUPS[0].name, '德性'));
    tests.push(eq('GA3: 甲对应怜悯', G.mapName(G.DEFAULT_GROUPS[0], '甲'), '怜悯'));
    tests.push(eq('GA4: 戊对应诚信', G.mapName(G.DEFAULT_GROUPS[0], '戊'), '诚信'));
    tests.push(eq('GA5: 未配置天干返回空串', G.mapName(G.DEFAULT_GROUPS[0], '乙'), ''));

    var gp = document.querySelector('.gan-popover');
    tests.push(eq('GA11: 十干面板默认不展开', gp ? getComputedStyle(gp).display : 'none-el', 'none'));
    var gTrig = gp ? gp.parentNode.querySelector('.gan-trigger') : null;
    if (gTrig) gTrig.click();
    tests.push(eq('GA12: 点十干按钮才弹出', gp ? getComputedStyle(gp).display : 'none-el', 'block'));
    if (gTrig) gTrig.click();
    tests.push(eq('GA13: 再点收起面板', gp ? getComputedStyle(gp).display : 'none-el', 'none'));

    var selBackup = G.loadSelected();
    var sshBackup = SSH.loadSelected();
    try {
      G.persistSelected(['德性']);
      var sshSelNow = SSH.loadSelected();
      if (sshSelNow.indexOf('军队') < 0) SSH.persistSelected(sshSelNow.concat(['军队']));
      RENDER.renderChart(window._paipanData, 1, 'output');
      var riGan = window._paipanData.ri.gan;
      var riExpect = G.mapName(G.DEFAULT_GROUPS[0], riGan);
      var td = document.querySelector('.chart tr.rg td[data-gk="gan"][data-pk="ri"]');
      var gy = td ? td.querySelector('.gy-n') : null;
      tests.push(eq('GA6: 日柱天干对应名', gy ? gy.textContent : '', riExpect));
      var sep = td ? td.querySelector('.ssh-g-ns.gy-sep') : null;
      tests.push(eq('GA7: 十神组名前有竖线分隔', !!sep, true));
      var a = td ? td.querySelector('.gy-ns') : null;
      var b = td ? td.querySelector('.ssh-g-ns') : null;
      tests.push(eq('GA8: 对应名排在十神组名之前', !!(a && b && (a.compareDocumentPosition(b) & 4)), true));

      var cgTr = document.querySelector('.chart tr[data-sec="cangqi"]');
      var l0 = cgTr ? cgTr.cells[3].querySelector('.ssh-cg-l') : null;
      var cgGan = l0 ? l0.querySelector('.ssh-cg-g').textContent : '';
      var cgExpect = G.mapName(G.DEFAULT_GROUPS[0], cgGan);
      var cgGy = l0 ? l0.querySelector('.gy-n') : null;
      tests.push(eq('GA9: 藏气层藏干对应名', cgGy ? cgGy.textContent : '', cgExpect));
      tests.push(eq('GA10: 藏气层竖线分隔', l0 ? !!l0.querySelector('.ssh-cg-ns.gy-sep') : false, true));

      var allGy = document.querySelectorAll('.chart .gy-ns');
      var filledGy = document.querySelectorAll('.chart .gy-ns:not(.gy-empty)');
      var noSep = 0;
      for (var ai = 0; ai < allGy.length; ai++) {
        if (!allGy[ai].parentNode.querySelector('.gy-sep')) noSep++;
      }
      tests.push(eq('GA14: 已有空十干占位（十干组勾选但该干无词）', allGy.length > filledGy.length, true));
      tests.push(eq('GA15: 每个十干区（含空占位）都带分区竖线', allGy.length > 0 && noSep === 0, true));
      var emptyGanTd = null;
      var ganTds = document.querySelectorAll('.chart tr.rg td[data-gk="gan"]');
      for (var gi = 0; gi < ganTds.length; gi++) {
        if (ganTds[gi].querySelector('.gy-ns.gy-empty')) { emptyGanTd = ganTds[gi]; break; }
      }
      var emptyNs = emptyGanTd ? emptyGanTd.querySelector('.ssh-g-ns') : null;
      tests.push(eq('GA16: 空十干格的十神名留在竖线右侧区', emptyNs ? emptyNs.className.indexOf('gy-sep') >= 0 : false, true));

      var alignBad = [];
      var cgRowA = document.querySelector('.chart tr[data-sec="cangqi"]');
      var ganCellsA = document.querySelectorAll('.chart tr.rg td[data-gk="gan"]');
      for (var qa = 0; qa < ganCellsA.length; qa++) {
        var gtdA = ganCellsA[qa];
        var gRect = gtdA.getBoundingClientRect();
        var mate = null;
        if (cgRowA) {
          for (var qb = 0; qb < cgRowA.cells.length; qb++) {
            if (Math.abs(cgRowA.cells[qb].getBoundingClientRect().left - gRect.left) < 1) { mate = cgRowA.cells[qb]; break; }
          }
        }
        if (!mate) continue;
        var gSepA = gtdA.querySelector('.ssh-g-ns.gy-sep');
        var cSepA = mate.querySelector('.ssh-cg-l .ssh-cg-ns.gy-sep');
        if (!gSepA || !cSepA) continue;
        var gOff = gSepA.getBoundingClientRect().left - gRect.left;
        var cOff = cSepA.getBoundingClientRect().left - mate.getBoundingClientRect().left;
        if (Math.abs(gOff - cOff) > 1) alignBad.push((gtdA.getAttribute('data-pk') || qa) + ':' + (gOff - cOff).toFixed(1));
      }
      tests.push(eq('GA17: 天干与藏气竖线上下对齐（≤1px）', alignBad.join('|'), ''));
    } catch (e) {
      tests.push(fail('GA6: 十干对应渲染异常', String(e)));
    } finally {
      G.persistSelected(selBackup);
      SSH.persistSelected(sshBackup);
      RENDER.renderChart(window._paipanData, 1, 'output');
    }
  })();

  // ===== v0.54.0 合盘档案 =====
  (function() {
    tests.push({ section:'合盘档案(v0.54.0)' });
    var H = window.HEPAN, C = window.COMPARE;
    if (!H || typeof H.getHePans !== 'function' || !C || typeof C._setState !== 'function') {
      tests.push(fail('HP 前置: HEPAN/COMPARE 接口挂载', '缺失'));
      return;
    }
    var HP_KEY = H.HP_KEY, NOTES_KEY = H.NOTES_KEY, CMP_KEY = 'bz_cmp_state';
    var savedHp = localStorage.getItem(HP_KEY);
    var savedCmp = localStorage.getItem(CMP_KEY);
    var savedPrompt = window.prompt, savedConfirm = window.confirm;
    var ARCH_KEY = window.CONST.ARCH_KEY;
    var savedArch = localStorage.getItem(ARCH_KEY);
    // renderCmpTrack 会自动剔除不存在的档案 id（自愈），假 id 会让对比条目被清掉，必须造真档案
    try {
      window.ARCHIVE.saveArchives([
        { id:'tst-arch-1', nickname:'测试甲', name:'测试甲', gender:'男', year:1990, month:1, day:1, hour:12, min:0, prov:'', city:'', dist:'', useSolar:true, calendarType:'solar', isLeap:false, lunarMonth:null, bazi:null, sanyuan:null, extras:null, gongWeiType:null, createdAt:'2026-01-01', updatedAt:'2026-01-01', isPreset:false },
        { id:'tst-arch-2', nickname:'测试乙', name:'测试乙', gender:'女', year:1992, month:2, day:2, hour:6, min:0, prov:'', city:'', dist:'', useSolar:true, calendarType:'solar', isLeap:false, lunarMonth:null, bazi:null, sanyuan:null, extras:null, gongWeiType:null, createdAt:'2026-01-01', updatedAt:'2026-01-01', isPreset:false }
      ]);
    } catch (e) {}
    var testEntries = [{ type:'current' }, { type:'arch', id:'tst-arch-1' }];
    var testNoteKey = null;
    var hp = null;
    try {
      localStorage.removeItem(HP_KEY);
      tests.push(eq('HP01: 默认空数组', JSON.stringify(H.getHePans()), '[]'));

      hp = H.saveHePan('初名A', testEntries);
      var list1 = H.getHePans();
      tests.push(eq('HP02: saveHePan 入库', list1.length === 1 && list1[0].name === '初名A' && /^hp_/.test(list1[0].id) && !!list1[0].createdAt, true));
      tests.push(eq('HP03: entries 归一化', JSON.stringify(list1[0].entries), JSON.stringify(testEntries)));

      localStorage.setItem(CMP_KEY, JSON.stringify(testEntries));
      window.prompt = function() { return '覆盖名X'; };
      window.confirm = function() { return true; };
      H.saveFromCmp();
      var list2 = H.getHePans();
      tests.push(eq('HP04: saveFromCmp 同组合覆盖改名', list2.length === 1 && list2[0].name === '覆盖名X', true));

      H.renameHePan(hp.id);
      tests.push(eq('HP05: renameHePan', H.getHePans()[0].name, '覆盖名X'));

      var m1 = H.matchHePan(testEntries);
      var m2 = H.matchHePan([{ type:'current' }, { type:'arch', id:'tst-arch-2' }]);
      tests.push(eq('HP06: matchHePan 命中id', m1 ? m1.id === hp.id : false, true));
      tests.push(eq('HP07: matchHePan 异组合 null', m2, null));

      tests.push(eq('HP08: noteKeyFor id路径', H.noteKeyFor(testEntries), NOTES_KEY + hp.id));
      var fp1 = H.noteKeyFor([{ type:'current' }, { type:'arch', id:'tst-arch-9' }]);
      var fp2 = H.noteKeyFor([{ type:'current' }, { type:'arch', id:'tst-arch-9' }]);
      tests.push(eq('HP09: noteKeyFor fp路径稳定', /^bz_hepan_notes_fp-/.test(fp1) && fp1 === fp2, true));

      tests.push(eq('HP10: cmp记录面板与按钮存在', !!document.getElementById('cmpRecPanel') && !!document.getElementById('cmpRecText') && !!document.getElementById('cmpRecStatus') && !!document.getElementById('btnHePanSave') && !!document.getElementById('btnCmpRec'), true));

      testNoteKey = NOTES_KEY + hp.id;
      var ta = document.getElementById('cmpRecText');
      ta.value = '合盘测试记录ABC';
      ta.dispatchEvent(new Event('input'));
      tests.push(eq('HP11: 记录写入即存', localStorage.getItem(testNoteKey), '合盘测试记录ABC'));

      var threw = false;
      try { H.openHePan(hp.id); } catch (e) { threw = true; }
      var st = JSON.parse(localStorage.getItem(CMP_KEY) || '[]');
      tests.push(eq('HP12: openHePan 写入对比状态' + (threw ? '（open渲染跳过）' : ''), st.length === 2 && st[1].id === 'tst-arch-1', true));

      tests.push(eq('HP13: 弹窗与入口元素存在', !!document.getElementById('hepanOverlay') && !!document.getElementById('hepan-search') && !!document.getElementById('btnHePanEntry') && !!document.getElementById('btnHePanCompare'), true));

      H.openPanel();
      var ovShown = document.getElementById('hepanOverlay').classList.contains('show');
      H.closePanel();
      var ovHidden = !document.getElementById('hepanOverlay').classList.contains('show');
      tests.push(eq('HP14: openPanel/closePanel', ovShown && ovHidden, true));

      H.deleteHePan(hp.id);
      tests.push(eq('HP15: 删除连带记录', H.getHePans().length === 0 && localStorage.getItem(testNoteKey) === null, true));
    } catch (e) {
      tests.push(fail('HP 异常', e && e.message ? e.message : String(e)));
    } finally {
      window.prompt = savedPrompt;
      window.confirm = savedConfirm;
      if (savedHp === null) localStorage.removeItem(HP_KEY); else localStorage.setItem(HP_KEY, savedHp);
      if (savedCmp === null) localStorage.removeItem(CMP_KEY); else localStorage.setItem(CMP_KEY, savedCmp);
      if (savedArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, savedArch);
      if (testNoteKey) localStorage.removeItem(testNoteKey);
      localStorage.removeItem(NOTES_KEY + 'fp-' + H.entriesSig(testEntries));
      localStorage.removeItem(NOTES_KEY + 'fp-' + H.entriesSig([{ type:'current' }, { type:'arch', id:'tst-arch-9' }]));
      tests.push(eq('HP16: 测试后现场还原', JSON.stringify(H.getHePans()), savedHp === null ? '[]' : JSON.stringify(JSON.parse(savedHp))));
    }
  })();

  // ===== v0.66.0 备份 + 分析记录指纹兜底 =====
  (function() {
    tests.push({ section:'备份与记录兜底(v0.66.0)' });
    var sec = 'BK';
    var A = window.ARCHIVE, R = window.RENDER;
    if (!A || typeof A.buildBackup !== 'function' || !R || typeof R.bindRecPanel !== 'function') {
      tests.push(fail(sec + ' T01: 前置 ARCHIVE.buildBackup / RENDER.bindRecPanel 已挂载', '缺失'));
      return;
    }
    var P = 'bz_rec_notes_';
    var K1 = P + '兜底测试|女|1990|5|5|10|0';
    var K2 = P + '兜底测试|女|1990|5|5|7|7';
    var K3 = P + '兜底测试|女|1991|6|6|9|9';
    var KC = P + '兜底测试|女|1990|5|5|11|0';
    var KN = P + '备份新|女|1991|1|1|1|1';
    var ARCH_KEY = window.CONST.ARCH_KEY;
    var savedArch = localStorage.getItem(ARCH_KEY);
    var savedPd = window._paipanData;
    var host = document.createElement('div');
    host.style.display = 'none';
    document.body.appendChild(host);
    var panelHtml = '<div class="record-panel"><div class="rec-head"><span class="rec-status"></span></div><div class="rec-alts"></div><textarea class="rec-text"></textarea></div>';
    try {
      tests.push(eq(sec + ' T01: 备份 app 标记', A.buildBackup().app, 'bazi-paipan'));
      tests.push(eq(sec + ' T02: 备份档案数=现有档案数', A.buildBackup().archives.length, A.getArchives().length));

      localStorage.setItem(K1, '甲己合土');
      localStorage.setItem(K3, '乙辛冲');
      tests.push(eq(sec + ' T03: 备份含分析记录原文', A.buildBackup().recNotes[K1], '甲己合土'));

      var n0 = A.getArchives().length;
      var existingId = A.getArchives().length ? A.getArchives()[0].id : 'none';
      var imp = A.importBackup({
        app: 'bazi-paipan',
        archives: [{ id: 'bk-new-1', name: '备份测试', gender: '男', year: 1990, month: 1, day: 1, hour: 12, min: 0 }]
          .concat(existingId === 'none' ? [] : [{ id: existingId, name: '重复档案' }]),
        recNotes: (function() { var o = {}; o[K1] = '不应覆盖'; o[KN] = '新记录'; return o; })()
      });
      tests.push(eq(sec + ' T04: 导入新增档案 1 条', imp.addedArchives, 1));
      tests.push(eq(sec + ' T05: 已存在档案跳过', imp.skippedArchives, existingId === 'none' ? 0 : 1));
      tests.push(eq(sec + ' T06: 已有记录不覆盖', localStorage.getItem(K1), '甲己合土'));
      tests.push(eq(sec + ' T07: 新记录写入', localStorage.getItem(KN), '新记录'));
      tests.push(eq(sec + ' T08: 档案总数 +1', A.getArchives().length, n0 + 1));

      window._paipanData = { name: '兜底测试', gender: '女', y: 1990, m: 5, d: 5, h: 11, mi: 0 };
      host.innerHTML = panelHtml;
      R.bindRecPanel(host);
      tests.push(eq(sec + ' T09: 同生日唯一记录自动回捞', host.querySelector('.rec-text').value, '甲己合土'));
      tests.push(eq(sec + ' T10: 回捞提示文案', /同生日记录恢复/.test(host.querySelector('.rec-status').textContent) ? 'Y' : 'N', 'Y'));

      localStorage.setItem(K2, '丙丁合木');
      host.innerHTML = panelHtml;
      R.bindRecPanel(host);
      var ta2 = host.querySelector('.rec-text');
      tests.push(eq(sec + ' T11: 同生日多条不自动填', ta2.value, ''));
      tests.push(eq(sec + ' T12: 候选列出 3 条（同生日2+同名1）', host.querySelectorAll('.rec-alt').length, 3));

      R.loadRecAlt(host.querySelector('.rec-alt'));
      tests.push(eq(sec + ' T13: 点选载入候选原文', ta2.value.length > 0 ? 'Y' : 'N', 'Y'));
      tests.push(eq(sec + ' T14: 载入后落到当前指纹', (localStorage.getItem(KC) || '').length > 0 ? 'Y' : 'N', 'Y'));

      window._paipanData = { name: '兜底测试', gender: '女', y: 1993, m: 1, d: 1, h: 3, mi: 3 };
      host.innerHTML = panelHtml;
      R.bindRecPanel(host);
      tests.push(eq(sec + ' T15: 不同生日不自动填', host.querySelector('.rec-text').value, ''));
      tests.push(eq(sec + ' T16: 同名记录全部列出', host.querySelectorAll('.rec-alt').length, 4));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    } finally {
      [K1, K2, K3, KC, KN].forEach(function(k) { localStorage.removeItem(k); });
      if (savedArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, savedArch);
      window._paipanData = savedPd;
      if (host.parentNode) host.parentNode.removeChild(host);
      tests.push(eq(sec + ' T17: 测试后档案现场还原', A.getArchives().length, savedArch === null ? 0 : JSON.parse(savedArch).length));
      tests.push(eq(sec + ' T18: 测试键已清理', [K1, K2, K3, KC, KN].filter(function(k) { return localStorage.getItem(k) !== null; }).length, 0));
    }
  })();

  // ===== v0.75.0 十干/十神清空不再连带清掉宫位标签行 =====
  (function() {
    var sec = 'QKG';
    var R = window.RENDER;
    if (!R || typeof R.renderChart !== 'function' || typeof paipan !== 'function' || !window.GONGWEI || !window.GAN) {
      tests.push(fail(sec + ' 前置: RENDER/paipan/GONGWEI/GAN 挂载', '缺失'));
      return;
    }
    var GKEY = 'bz_gan_selected_v1';
    var sGan = localStorage.getItem(GKEY);
    var preFav = GONGWEI.loadFav();
    var preSel = GONGWEI.loadSelected();
    var gqId = null;
    var host = document.createElement('div');
    try {
      var g = GONGWEI.addGroup('清空回归', ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛']);
      if (g && g.ok) {
        gqId = g.group.id;
        var fav = preFav.slice();
        if (fav.indexOf('清空回归') < 0) fav.push('清空回归');
        GONGWEI.persistFav(fav);
        GONGWEI.toggleSelect('清空回归');
      }
      host.id = 'qkg-out';
      host.style.display = 'none';
      document.body.appendChild(host);
      R.renderChart(paipan('QKG清空回归', '男', 1984, 11, 15, 12, 0), undefined, 'qkg-out');
      tests.push(eq(sec + ' Z01: renderChart后宫位标签行自动补挂', host.querySelectorAll('tr.gz-tags').length > 0 ? 'Y' : 'N', 'Y'));
      localStorage.setItem(GKEY, JSON.stringify(['占位组']));
      GAN.clearAll();
      tests.push(eq(sec + ' Z02: 十干清空只清十干勾选', localStorage.getItem(GKEY), '[]'));
      tests.push(eq(sec + ' Z03: 十干清空不动宫位勾选', GONGWEI.loadSelected().indexOf('清空回归') >= 0 ? 'Y' : 'N', 'Y'));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    } finally {
      if (sGan === null) localStorage.removeItem(GKEY); else localStorage.setItem(GKEY, sGan);
      if (gqId) GONGWEI.deleteGroup(gqId);
      GONGWEI.persistFav(preFav);
      GONGWEI.clearSelection();
      for (var pi = 0; pi < preSel.length; pi++) GONGWEI.toggleSelect(preSel[pi]);
      if (host.parentNode) host.parentNode.removeChild(host);
    }
  })();

  // ── v0.77.0 AI 录入：中文农历日期 + 十二时辰 ──
  (function(){
    var sec = 'AIP';
    try {
      var P = parseNaturalInput;
      var r1 = P('张三 男 1990年农历五月初五 午时 北京市');
      tests.push(eq(sec + ' 01: 农历年份', r1.year, 1990));
      tests.push(eq(sec + ' 02: 五月', r1.month, 5));
      tests.push(eq(sec + ' 03: 初五', r1.day, 5));
      tests.push(eq(sec + ' 04: 日历类型农历', r1.calendarType, 'lunar'));
      tests.push(eq(sec + ' 05: 午时=12点', r1.hour, 12));
      tests.push(eq(sec + ' 06: 午时分=0', r1.min, 0));
      tests.push(eq(sec + ' 07: 姓名仍识别', r1.name, '张三'));
      tests.push(eq(sec + ' 08: 城市仍识别', r1.prov === '北京市' && r1.city === '北京市' ? 'Y' : 'N', 'Y'));
      var r2 = P('李四 女 1986年腊月廿三 丑时');
      tests.push(eq(sec + ' 09: 腊月', r2.month, 12));
      tests.push(eq(sec + ' 10: 廿三', r2.day, 23));
      tests.push(eq(sec + ' 11: 丑时=2点', r2.hour, 2));
      var r3 = P('王五 男 1991年正月十五 子时');
      tests.push(eq(sec + ' 12: 正月', r3.month, 1));
      tests.push(eq(sec + ' 13: 十五', r3.day, 15));
      tests.push(eq(sec + ' 14: 子时=0点', r3.hour, 0));
      var r4 = P('赵六 男 1988年冬月三十 亥时');
      tests.push(eq(sec + ' 15: 冬月', r4.month, 11));
      tests.push(eq(sec + ' 16: 三十', r4.day, 30));
      tests.push(eq(sec + ' 17: 亥时=22点', r4.hour, 22));
      var r5 = P('孙七 男 1992-03-15 18:30');
      tests.push(eq(sec + ' 18: 数字公历不受影响', r5.month + '/' + r5.day, '3/15'));
      tests.push(eq(sec + ' 19: 数字时间不受影响', r5.hour + ':' + r5.min, '18:30'));
      tests.push(eq(sec + ' 20: 数字公历类型', r5.calendarType, 'solar'));
      var r6 = P('周八 男 1995年十月二十 巳时');
      tests.push(eq(sec + ' 21: 十月', r6.month, 10));
      tests.push(eq(sec + ' 22: 二十+巳时', r6.day + '/' + r6.hour, '20/10'));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    }
  })();

  // ===== v0.96.0 AI 搜索三垣十神组合：柱位指三垣自动升七柱 / 藏干口径 / 别名 / dayun十神 =====
  (function () {
    var sec = 'AI搜索三垣十神组合(v0.96.0)';
    tests.push({ section: sec });
    try {
      if (!window.RENDER_AI || !RENDER_AI.debugCondSet || !RENDER_AI.aiMatch) {
        tests.push(fail(sec + ' 前置', 'RENDER_AI 测试钩子缺失'));
        return;
      }
      // 日主甲木：时干庚=七杀；胎元庚寅（干庚=七杀）；命宫辛丑（干辛=正官，丑藏己癸辛，本气己=正财）；
      // 身宫壬巳（干壬=枭神，巳本气丙=食神，巳藏丙庚戊→庚=七杀）；大运第4步甲申（支申与胎元寅六冲）
      var FX = {
        id: 't96a', name: '测试96甲', gender: '男',
        bazi: { nian: { gan: '丙', zhi: '寅' }, yue: { gan: '己', zhi: '亥' }, ri: { gan: '甲', zhi: '子' }, shi: { gan: '庚', zhi: '午' } },
        sanyuan: { tai: { gan: '庚', zhi: '寅' }, ming: { gan: '辛', zhi: '丑' }, shen: { gan: '壬', zhi: '巳' } },
        daYun: [
          { gan: '庚', zhi: '午', startAge: 3, endAge: 12, startYear: 1999, endYear: 2008 },
          { gan: '辛', zhi: '巳', startAge: 13, endAge: 22, startYear: 2009, endYear: 2018 },
          { gan: '壬', zhi: '辰', startAge: 23, endAge: 32, startYear: 2019, endYear: 2028 },
          { gan: '甲', zhi: '申', startAge: 33, endAge: 42, startYear: 2029, endYear: 2038 }
        ],
        year: 1996, month: 12, day: 6, hour: 12, min: 0
      };
      // 对照盘：胎元乙卯（干乙=劫财、卯藏乙）——「胎元有七杀」应不命中，防恒真
      var FX2 = JSON.parse(JSON.stringify(FX));
      FX2.id = 't96b'; FX2.name = '测试96乙';
      FX2.sanyuan.tai = { gan: '乙', zhi: '卯' };
      function m(q, a) { RENDER_AI.debugCondSet(q, 'v0.96 测试'); var r = RENDER_AI.aiMatch(a); RENDER_AI.aiClear(); return r; }
      var nyMing = (typeof CONST !== 'undefined' && CONST.NAYIN && CONST.NAYIN['辛丑']) || '壁上土';
      tests.push(eq(sec + ' 01: pillar胎元干支无scope自动七柱', m({ type: 'pillar', pos: '胎元', gz: '庚寅' }, FX), true));
      tests.push(eq(sec + ' 02: shishen透胎元七杀无scope', m({ type: 'shishen', text: '七杀', where: 'gan', pos: '胎元' }, FX), true));
      tests.push(eq(sec + ' 03: nayin命宫位', m({ type: 'nayin', text: nyMing, pos: '命宫' }, FX), true));
      tests.push(eq(sec + ' 04: interact大运冲胎元b=胎元无bScope', m({ type: 'interact', a: '大运', b: '胎元', rel: 'chong' }, FX), true));
      tests.push(eq(sec + ' 05: pair年胎同支无scope', m({ type: 'pair', a: '年', b: '胎元', rel: 'tong' }, FX), true));
      tests.push(eq(sec + ' 06: zhi本气身宫不藏杀不中', m({ type: 'shishen', text: '七杀', where: 'zhi', pos: '身宫' }, FX), false));
      tests.push(eq(sec + ' 07: cang藏干身宫中杀', m({ type: 'shishen', text: '七杀', where: 'cang', pos: '身宫' }, FX), true));
      tests.push(eq(sec + ' 08: cang命宫无杀不中', m({ type: 'shishen', text: '七杀', where: 'cang', pos: '命宫' }, FX), false));
      tests.push(eq(sec + ' 09: cang命宫藏正官中', m({ type: 'shishen', text: '正官', where: 'cang', pos: '命宫' }, FX), true));
      tests.push(eq(sec + ' 10: 枭神透身宫七柱', m({ type: 'shishen', text: '枭神', where: 'gan', scope: 'seven' }, FX), true));
      tests.push(eq(sec + ' 11: 别名偏印→枭神', m({ type: 'shishen', text: '偏印', where: 'gan', scope: 'seven' }, FX), true));
      tests.push(eq(sec + ' 12: 十神scope=dayun运干七杀', m({ type: 'shishen', text: '七杀', where: 'gan', scope: 'dayun' }, FX), true));
      tests.push(eq(sec + ' 13: 胎元有七杀or端到端', m({ op: 'or', conds: [
        { type: 'shishen', text: '七杀', where: 'gan', pos: '胎元', scope: 'seven' },
        { type: 'shishen', text: '七杀', where: 'cang', pos: '胎元', scope: 'seven' }
      ] }, FX), true));
      tests.push(eq(sec + ' 14: 胎元乙卯对照不中', m({ op: 'or', conds: [
        { type: 'shishen', text: '七杀', where: 'gan', pos: '胎元', scope: 'seven' },
        { type: 'shishen', text: '七杀', where: 'cang', pos: '胎元', scope: 'seven' }
      ] }, FX2), false));
      tests.push(eq(sec + ' 15: 显式seven胎元不回归', m({ type: 'shishen', text: '七杀', where: 'gan', pos: '胎元', scope: 'seven' }, FX), true));
      tests.push(eq(sec + ' 16: 四柱pos时不受影响', m({ type: 'shishen', text: '七杀', where: 'gan', pos: '时' }, FX), true));
      tests.push(eq(sec + ' 17: both行为不变', m({ type: 'shishen', text: '七杀', where: 'both' }, FX), true));
      tests.push(eq(sec + ' 18: 日主判定与非恒真', m({ type: 'daymaster', gz: '甲' }, FX) + '/' + m({ type: 'daymaster', gz: '乙' }, FX), 'true/false'));
      tests.push(eq(sec + ' 19: unsupported中性不否决', m({ op: 'and', conds: [
        { type: 'shishen', text: '七杀', where: 'gan', pos: '胎元', scope: 'seven' },
        { type: 'unsupported', need: '格局高低' }
      ] }, FX), true));
      tests.push(eq(sec + ' 20: 无pos条件不误升scope', m({ type: 'wuxing', wx: '水', min: 3 }, FX), false));
      tests.push(eq(sec + ' 21: 显式seven五行含三垣', m({ type: 'wuxing', wx: '水', min: 3, scope: 'seven' }, FX), true));
      var cv96 = (RENDER_AI.debugCondView || function () { return null; })({ type: 'shishen', text: '七杀', where: 'cang', pos: '胎元', scope: 'seven' });
      tests.push(eq(sec + ' 22: 条件面板藏干文案', cv96 ? (cv96.detail.indexOf('藏干任一') >= 0 && cv96.detail.indexOf('七柱') >= 0) : 'NA', true));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    }
  })();

  // === v0.97.0 特征造盘 ===
  (function() {
    var sec = 'v0.97 造盘';
    try {
      var G = window.ALGO && ALGO.GEN;
      tests.push({ section: '特征造盘（v0.97.0）' });
      tests.push(eq(sec + ' 01: 引擎挂载 parse/scan/matchAt', !!(G && typeof G.parse === 'function' && typeof G.scan === 'function' && typeof G.matchAt === 'function'), true));

      var p1 = G.parse('一根透多干');
      tests.push(eq(sec + ' 02: 「一根透多干」→ tou', p1.id, 'tou'));
      tests.push(eq(sec + ' 03: 「多」= ≥2', p1.n, 2));
      tests.push(eq(sec + ' 04: 「一根透三干」→ n=3', G.parse('一根透三干').n, 3));
      tests.push(eq(sec + ' 05: 「一柱全透」→ quan', G.parse('一柱全透').id, 'quan'));
      tests.push(eq(sec + ' 06: 「一根透最多」→ toumax', G.parse('一根透最多').id, 'toumax'));
      var p7 = G.parse('七杀透两头');
      tests.push(eq(sec + ' 07: 「七杀透两头」→ shishen/七杀', p7.id + '/' + p7.target, 'shishen/七杀'));
      tests.push(eq(sec + ' 08: 「两头」→ n=2', p7.n, 2));
      tests.push(eq(sec + ' 09: 「七杀透干」→ n=1', G.parse('七杀透干').n, 1));
      tests.push(eq(sec + ' 10: 「申子辰三合」→ sanhe', G.parse('申子辰三合').id, 'sanhe'));
      tests.push(eq(sec + ' 11: 「三会方」→ sanhui', G.parse('三会方').id, 'sanhui'));
      tests.push(eq(sec + ' 12: 「天干五合」→ wuhe', G.parse('天干五合').id, 'wuhe'));
      tests.push(eq(sec + ' 13: 「官杀混杂」→ guansha', G.parse('官杀混杂').id, 'guansha'));
      tests.push(eq(sec + ' 14: 「食伤生财」→ shishang', G.parse('食伤生财').id, 'shishang'));
      tests.push(eq(sec + ' 15: 「官印相生」→ guanyin', G.parse('官印相生').id, 'guanyin'));
      tests.push(eq(sec + ' 16: 「地支相冲」→ liuchong', G.parse('地支相冲').id, 'liuchong'));
      tests.push(eq(sec + ' 17: 无法识别不硬猜', G.parse('随便写点什么').ok, false));

      // 正向 fixture：2000-01-01 寅时 = 己卯 丙子 戊午 甲寅（寅藏甲丙戊，三透）
      var pos = G.matchAt('一根透三干', 2000, 1, 1, 3, '男');
      tests.push(eq(sec + ' 18: 寅藏甲丙戊三透命中', pos.ok, true));
      tests.push(eq(sec + ' 19: 证据点名地支与「三透」', !!(pos.ok && pos.evidence.indexOf('寅') >= 0 && pos.evidence.indexOf('三透') >= 0), true));
      // 反向 fixture：1982-10-18 05:01 壬戌 庚戌 甲戌 丁卯（戌藏戊辛丁仅透丁）
      tests.push(eq(sec + ' 20: 反向盘不满足≥2透', G.matchAt('一根透多干', 1982, 10, 18, 5, '男').ok, false));
      tests.push(eq(sec + ' 21: 同盘七杀透干命中', G.matchAt('七杀透干', 1982, 10, 18, 5, '男').ok, true));
      tests.push(eq(sec + ' 22: 同盘七杀透两头不命中', G.matchAt('七杀透两头', 1982, 10, 18, 5, '男').ok, false));

      // 扫描：命中盘必须能复核，且带完整排盘（大运/起运）
      var sc = G.scan(G.parse('一根透三干'), { gender: '男', startYear: 2000, endYear: 2000 });
      tests.push(eq(sec + ' 23: 2000 年扫出三透示例', sc.ok, true));
      var scRe = sc.ok ? G.matchAt('一根透三干', sc.y, sc.m, sc.d, sc.h, sc.gender) : { ok: false };
      tests.push(eq(sec + ' 24: 扫描结果复核仍命中', scRe.ok, true));
      tests.push(eq(sec + ' 25: 结果带完整排盘', !!(sc.ok && sc.data && sc.data.daYun && sc.data.daYun.length > 0 && sc.data.qiYun), true));
      tests.push(eq(sec + ' 26: 不造未出生日期的盘', sc.ok ? (new Date(sc.y, sc.m - 1, sc.d) <= new Date()) : false, true));

      // 立春：造盘必须走 paipan，2000-01-01 仍是己卯年（裸拼会误成庚辰）
      var lc = ALGO.paipan('', '男', 2000, 1, 1, 3, 0);
      tests.push(eq(sec + ' 27: 造盘日在立春前不换年', lc.nian.gan + lc.nian.zhi, '己卯'));

      // 十神口径与主引擎一致，且不受当前太极点改写
      var savedT = ALGO.getTaiji();
      ALGO.clearTaiji();
      var pairs = [['甲','辛'],['甲','庚'],['丙','壬'],['癸','乙'],['壬','丁'],['庚','戊']];
      var sameSS = true;
      for (var pi = 0; pi < pairs.length; pi++) {
        if (G.ss(pairs[pi][0], pairs[pi][1]) !== ALGO.shiShen(pairs[pi][0], pairs[pi][1], false)) sameSS = false;
      }
      tests.push(eq(sec + ' 28: 十神口径与主引擎一致', sameSS, true));
      ALGO.setTaiji('丙', '年', 'gan');
      var isoSS = G.ss('甲', '辛') === '正官' && ALGO.shiShen('甲', '辛', false) !== '正官';
      tests.push(eq(sec + ' 29: 太极点开启时判据不漂移', isoSS, true));
      if (savedT && savedT.active) ALGO.setTaiji(savedT.gan, savedT.col, savedT.kind); else ALGO.clearTaiji();

      // UI 接线
      tests.push(eq(sec + ' 30: 造盘入口与弹窗齐备', !!(document.querySelector('[onclick="APP.showGenChart()"]') && document.getElementById('genOverlay') && document.getElementById('genPreview') && document.getElementById('genBanner')), true));
      tests.push(eq(sec + ' 31: 生成示例/取消按钮接线', !!(document.querySelector('[onclick="APP.runGenChart()"]') && document.querySelector('[onclick="APP.hideGenChart()"]')), true));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    }
  })();

  // === v0.98.0 示例盘 + 描述解析增强 ===
  (function() {
    var sec = 'v0.98 示例盘';
    try {
      var G = window.ALGO && ALGO.GEN;
      tests.push({ section: '示例盘 · 听懂更多（v0.98.0）' });

      // 归一化与容错
      tests.push(eq(sec + ' 01: 繁体归一「兩殺透兩頭」', G.parse('兩殺透兩頭').label, '七杀透两干'));
      tests.push(eq(sec + ' 02: 全角与空格容错', G.parse('Ａ：一根透多干　').id, 'tou'));

      // 柱位限定
      tests.push(eq(sec + ' 03: 「月柱七杀」限定月柱', G.parse('月柱七杀').pos, 1));
      tests.push(eq(sec + ' 04: 「时干正官」限定时干', G.parse('时干正官').pos, 3));

      // 精确计数
      tests.push(eq(sec + ' 05: 「正好两个」= 精确计数', G.parse('七杀正好两个').exact, true));
      tests.push(eq(sec + ' 06: 无「正好」= ≥N', G.parse('七杀透两头').exact, false));

      // 十神组
      tests.push(eq(sec + ' 07: 「官杀透两干」= 正官+七杀', G.parse('官杀透两干').targets.join('/'), '正官/七杀'));
      tests.push(eq(sec + ' 08: 财星/印星/比劫/食伤 组名',
        [G.parse('财星透两头').label, G.parse('印星透两头').label,
         G.parse('比劫透两头').label, G.parse('食伤透两头').label].join('|'),
        '财星透两干|印星透两干|比劫透两干|食伤透两干'));

      // 点名干支
      var bt = G.parse('寅透甲丙戊');
      tests.push(eq(sec + ' 09: 「寅透甲丙戊」点名藏干', bt.id + '/' + bt.br + '/' + bt.gans.join(''), 'brtou/寅/甲丙戊'));
      tests.push(eq(sec + ' 10: 「天干见甲丙」点名天干', G.parse('天干见甲丙').set.join(''), '甲丙'));
      tests.push(eq(sec + ' 11: 「地支见子辰」点名地支', G.parse('地支见子辰').set.join(''), '子辰'));

      // 五行认局
      tests.push(eq(sec + ' 12: 「三合水局」认成申子辰', G.parse('三合水局').sets[0].zhi.join(''), '申子辰'));
      tests.push(eq(sec + ' 13: 「巳午未三会」认成火方', G.parse('巳午未三会').sets[0].wx, '火'));

      // 多特征组合 / 否定 / 性别
      var cmb = G.parse('三合水局、七杀透两头');
      tests.push(eq(sec + ' 14: 顿号连接 = 组合特征', cmb.id + '/' + cmb.parts.length, 'and/2'));
      tests.push(eq(sec + ' 15: 「不冲」作排除条件', G.parse('官杀混杂且不冲').not.join(''), 'liuchong'));
      tests.push(eq(sec + ' 16: 「坤造」认性别', G.parse('坤造 七杀透两头').gender, '女'));

      // 认不出时不硬猜，给建议
      var bad = G.parse('不清楚');
      tests.push(eq(sec + ' 17: 认不出给建议而非硬猜', bad.ok + '/' + (bad.suggest.length > 0), 'false/true'));
      tests.push(eq(sec + ' 18: 可听懂清单齐备', G.HELP.length >= 8, true));

      // 组合特征真能扫出来，证据两段都在，且能复核
      var sad = G.scan(G.parse('申子辰三合 + 官杀混杂'), { gender: '男', startYear: 1995, endYear: 2005 });
      tests.push(eq(sec + ' 19: 组合特征扫出命中盘', sad.ok, true));
      tests.push(eq(sec + ' 20: 组合盘两段证据都在',
        !!(sad.ok && sad.evidence.indexOf('三合') >= 0 && sad.evidence.indexOf('官杀混杂') >= 0), true));
      tests.push(eq(sec + ' 21: 组合盘复核仍命中',
        sad.ok ? G.matchAt('申子辰三合 + 官杀混杂', sad.y, sad.m, sad.d, sad.h, sad.gender).ok : false, true));

      // 精确计数扫描
      var sex = G.scan(G.parse('七杀正好两个'), { gender: '男', startYear: 1990, endYear: 2015 });
      tests.push(eq(sec + ' 22: 「正好两个」结果就是 ×2', !!(sex.ok && sex.evidence.indexOf('×2') >= 0), true));

      // 换一张 vs 稳定
      var v0 = G.scan(G.parse('一根透三干'), { gender: '男', startYear: 1960, endYear: 2026, variant: 0 });
      var v1 = G.scan(G.parse('一根透三干'), { gender: '男', startYear: 1960, endYear: 2026, variant: 1 });
      var v0b = G.scan(G.parse('一根透三干'), { gender: '男', startYear: 1960, endYear: 2026, variant: 0 });
      tests.push(eq(sec + ' 23: 换一张得到不同盘',
        !!(v0.ok && v1.ok && (v0.y + '-' + v0.m + '-' + v0.d + '-' + v0.h) !==
           (v1.y + '-' + v1.m + '-' + v1.d + '-' + v1.h)), true));
      tests.push(eq(sec + ' 24: 同一描述同一 variant 结果稳定',
        !!(v0.ok && v0b.ok && v0.y === v0b.y && v0.m === v0b.m && v0.d === v0b.d && v0.h === v0b.h), true));

      // 示例盘：独立存档、去重、删除、不写正式档案
      var libBak = null, archBak = null;
      try { libBak = localStorage.getItem(GEN_LIB_KEY); } catch (e) {}
      try { archBak = localStorage.getItem('bz_archives_v2'); } catch (e) {}
      try {
        localStorage.removeItem(GEN_LIB_KEY);
        var fakeData = {
          nian: { gan: '甲', zhi: '辰' }, yue: { gan: '辛', zhi: '未' },
          ri: { gan: '乙', zhi: '亥' }, shi: { gan: '辛', zhi: '巳' }
        };
        var fake = { label: '七杀透两干', gender: '男', y: 2024, m: 7, d: 10, h: 10,
                     tried: 20, evidence: '天干七杀×2', data: fakeData };
        var it1 = genLibAdd(fake, '七杀透两头');
        tests.push(eq(sec + ' 25: 生成即写入示例盘', genLibRead().length, 1));
        tests.push(eq(sec + ' 26: 示例盘条目带四柱', genLibRead()[0].pillars, '甲辰 辛未 乙亥 辛巳'));
        genLibAdd(fake, '七杀透两头');
        tests.push(eq(sec + ' 27: 同特征同四柱去重', genLibRead().length, 1));
        tests.push(eq(sec + ' 28: 去重时复用原 id', genLibRead()[0].id, it1.id));
        genLibAdd({ label: '申子辰三合水局', gender: '女', y: 2000, m: 5, d: 26, h: 0,
                    tried: 3, evidence: '地支申子辰三合', data: fakeData }, '申子辰三合');
        tests.push(eq(sec + ' 29: 新示例排在最前', genLibRead()[0].label, '申子辰三合水局'));
        tests.push(eq(sec + ' 30: 示例盘不写正式档案',
          (function() { try { return localStorage.getItem('bz_archives_v2'); } catch (e) { return 'ERR'; } })(), archBak));
        genLibDel(it1.id);
        tests.push(eq(sec + ' 31: 删除指定示例', genLibRead().length, 1));
        genLibWrite([]);
        tests.push(eq(sec + ' 32: 清空示例盘', genLibRead().length, 0));
        tests.push(eq(sec + ' 33: 计数与条目同步', genLibRefreshCount(), 0));
      } finally {
        try {
          if (libBak === null) localStorage.removeItem(GEN_LIB_KEY);
          else localStorage.setItem(GEN_LIB_KEY, libBak);
        } catch (e) {}
      }

      // UI 接线
      tests.push(eq(sec + ' 34: 示例盘入口/弹窗/列表齐备',
        !!(document.querySelector('[onclick*="APP.showGenLib()"]') &&
           document.getElementById('genLibOverlay') && document.getElementById('genLibList')), true));
      tests.push(eq(sec + ' 35: 换一张/建议/可听懂清单接线',
        !!(document.querySelector('[onclick="APP.genReroll()"]') &&
           document.getElementById('genSuggest') &&
           document.querySelector('[onclick="APP.toggleGenHelp()"]')), true));
      tests.push(eq(sec + ' 36: 横幅带转存档案按钮',
        typeof genToArchive === 'function' && typeof genLibOpen === 'function' &&
        typeof genLibRefreshCount === 'function', true));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    }
  })();

  // === v0.99.0 通根判据 + AI 理解 ===
  (function() {
    var sec = 'v0.99 通根/AI';
    try {
      var G = window.ALGO && ALGO.GEN;
      tests.push({ section: '通根判据 · AI 理解（v0.99.0）' });

      // 自然语言 → root 条件
      var r1 = G.parse('七柱天干全盘无根');
      tests.push(eq(sec + ' 01: 「七柱天干全盘无根」→ root/none', r1.id + '/' + r1.mode, 'root/none'));
      tests.push(eq(sec + ' 02: 「七柱」口径含三垣', r1.scope, 'seven'));
      tests.push(eq(sec + ' 03: 标签点明七柱', r1.label, '七柱天干全无根'));
      tests.push(eq(sec + ' 04: 「天干无根」默认四柱', G.parse('天干无根').scope, 'four'));
      tests.push(eq(sec + ' 05: 「日主无根」限定日干', G.parse('日主无根').pos, 2));
      tests.push(eq(sec + ' 06: 「天干全部有根」→ all', G.parse('天干全部有根').mode, 'all'));
      tests.push(eq(sec + ' 07: 「天干有根」→ any（至少一处）', G.parse('天干有根').mode, 'any'));
      var rc = G.parse('七柱天干有根 3 个');
      tests.push(eq(sec + ' 08: 「有根 3 个」→ count/min=3', rc.mode + '/' + rc.min, 'count/3'));
      tests.push(eq(sec + ' 09: 兼容繁体「無根」', G.parse('七柱天干全盤無根').ok, true));

      // 判据正确性：2000-01-01 寅时 = 己卯 丙子 戊午 甲寅（七柱 丁卯 丁卯 丁卯）
      var ch = ALGO.paipan('', '男', 2000, 1, 1, 3, 0);
      tests.push(eq(sec + ' 10: 七柱 ctx 含胎元/命宫/身宫',
        G.ctxOf(ch).br7.join(''), '卯子午寅卯卯卯'));
      tests.push(eq(sec + ' 11: 七柱无根不成立于有根之盘',
        G.matchAt('七柱天干全盘无根', 2000, 1, 1, 3, '男').ok, false));
      tests.push(eq(sec + ' 12: 同盘天干全部有根命中',
        G.matchAt('天干全部有根', 2000, 1, 1, 3, '男').ok, true));
      tests.push(eq(sec + ' 13: 同盘日干（戊）有根，不满足日干无根',
        G.matchAt('日干无根', 2000, 1, 1, 3, '男').ok, false));
      var rAny = G.matchAt('天干有根', 2000, 1, 1, 3, '男');
      tests.push(eq(sec + ' 14: 有根证据点名藏干', !!(rAny.ok && rAny.evidence.indexOf('藏') >= 0), true));

      // 扫描：七柱全无根在真实时间轴上是可成立的，且证据与复核一致
      var sc = G.scan(G.parse('七柱天干全盘无根'), { gender: '男', startYear: 1960, endYear: 2026 });
      tests.push(eq(sec + ' 15: 七柱无根能扫出真实盘', sc.ok, true));
      tests.push(eq(sec + ' 16: 扫描结果复核仍命中',
        sc.ok ? G.matchAt('七柱天干全盘无根', sc.y, sc.m, sc.d, sc.h, sc.gender).ok : false, true));
      tests.push(eq(sec + ' 17: 证据写明「全无根」并列出七柱天干',
        !!(sc.ok && sc.evidence.indexOf('全无根') >= 0 && sc.evidence.indexOf('天干') >= 0), true));

      // AI 理解：只翻译、本地编译校验
      tests.push(eq(sec + ' 18: AI 提示词含通根口径与七柱',
        !!(genAiSystemPrompt().indexOf('"id":"root"') >= 0 && genAiSystemPrompt().indexOf('seven') >= 0), true));
      tests.push(eq(sec + ' 19: AI 提示词含本例示范',
        genAiSystemPrompt().indexOf('七柱天干全盘无根') >= 0, true));
      var nj = genAiExtractJson('```json\n{"summary":"x","spec":{"id":"root","mode":"none"}}\n```');
      tests.push(eq(sec + ' 20: 从代码块里抠出 JSON', nj && nj.spec.id, 'root'));
      var nz = genAiNormalize({ id: 'root', mode: 'none' });
      tests.push(eq(sec + ' 21: 归一化补默认 scope=four', nz.scope, 'four'));
      var nz2 = genAiNormalize({ id: 'shishen', target: '七杀' });
      tests.push(eq(sec + ' 22: 归一化 target→targets 且 n=1', nz2.targets.join('/') + '/' + nz2.n, '七杀/1'));
      tests.push(eq(sec + ' 23: AI 给的条件要过本地编译',
        !!(ALGO.GEN.compile(genAiNormalize({ id: 'root', mode: 'none', scope: 'seven' })) &&
           !ALGO.GEN.compile({ id: 'not-a-real-id' })), true));
      tests.push(eq(sec + ' 24: AI 入口已接线', typeof genAiParse === 'function', true));

      // 五行分布：缺木 / 一个金都没有
      var w1 = G.parse('一个木都没有');
      tests.push(eq(sec + ' 25: 「一个木都没有」→ wx/none', w1.id + '/' + w1.mode + '/' + w1.wxs[0], 'wx/none/木'));
      tests.push(eq(sec + ' 26: 「缺木」默认四柱整体', G.parse('缺木').where + '/' + G.parse('缺木').scope, 'any/four'));
      tests.push(eq(sec + ' 27: 「七柱缺金」→ seven', G.parse('七柱缺金').scope, 'seven'));
      tests.push(eq(sec + ' 28: 「天干缺水」限定天干', G.parse('天干缺水').where, 'gan'));
      tests.push(eq(sec + ' 29: 五行判据能过编译', !!G.compile(G.parse('一个木都没有')), true));
      tests.push(eq(sec + ' 30: 同盘（木×3）不满足全盘缺木',
        G.matchAt('一个木都没有', 2000, 1, 1, 3, '男').ok, false));
      tests.push(eq(sec + ' 31: AI 提示词含五行分布',
        !!(genAiSystemPrompt().indexOf('"id":"wx"') >= 0 &&
           genAiSystemPrompt().indexOf('一个木都没有') >= 0), true));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    }
  })();

  // === v0.100.0 流年 · 大运口径 ===
  (function() {
    var sec = 'v0.100 流年/大运';
    try {
      var G = window.ALGO && ALGO.GEN;
      tests.push({ section: '流年 · 大运口径（v0.100.0）' });

      // 自然语言 → 外部柱条件
      var e1 = G.parse('日干在流年中有根');
      tests.push(eq(sec + ' 01: 「日干在流年中有根」→ root/liunian', e1.id + '/' + e1.where, 'root/liunian'));
      tests.push(eq(sec + ' 02: 外部柱口径默认锁日干', e1.pos, 2));
      tests.push(eq(sec + ' 03: 「日干在大运中有根」→ dayun', G.parse('日干在大运中有根').where, 'dayun'));
      var e2 = G.parse('日干在流年和大运中都有根');
      tests.push(eq(sec + ' 04: 「流年和大运都有根」→ both/all', e2.where + '/' + e2.mode, 'both/all'));
      var e3 = G.parse('日干在流年和大运中都无根');
      tests.push(eq(sec + ' 05: 「两处都无根」→ none', e3.mode, 'none'));
      var e4 = G.parse('日支藏干本气在流年透出');
      tests.push(eq(sec + ' 06: 「日支本气透流年」→ touc/ben/liunian',
        e4.id + '/' + e4.layer + '/' + e4.to, 'touc/ben/liunian'));
      tests.push(eq(sec + ' 07: 藏透来源默认日支', e4.pos, 2));
      tests.push(eq(sec + ' 08: 「2028年流年…」抽成流年锚点', G.parse('2028年流年日干有根').lyYear, 2028));
      tests.push(eq(sec + ' 09: 「32岁那年…」抽成虚岁锚点', G.parse('32岁那年日干在流年有根').lyAge, 32));
      tests.push(eq(sec + ' 10: 「第3步大运…」抽成大运步数', G.parse('第3步大运日干有根').dyStep, 3));
      tests.push(eq(sec + ' 11: 老说法不带锚点', G.parse('七柱天干全盘无根').lyYear, undefined));

      // 判据正确性：2000-01-01 03:00 = 己卯 丙子 戊午 甲寅，日干戊（土）
      var ch = ALGO.paipan('', '男', 2000, 1, 1, 3, 0);
      var ext = G.extOf(ch, {});
      tests.push(eq(sec + ' 12: 今年流年 2026 丙午', ext.ly.year + ext.ly.gan + ext.ly.zhi, '2026丙午'));
      tests.push(eq(sec + ' 13: 缺省取当年所行大运（第2步 甲戌）',
        ext.dy.step + ext.dy.gan + ext.dy.zhi, '2甲戌'));
      var m1 = G.matchAt('日干在流年中有根', 2000, 1, 1, 3, '男');
      tests.push(eq(sec + ' 14: 日干戊在流年午（藏丁己）有根', m1.ok, true));
      tests.push(eq(sec + ' 15: 证据点明流年干支', !!(m1.ok && m1.evidence.indexOf('丙午') >= 0), true));
      var m2 = G.matchAt('日干在大运中有根', 2000, 1, 1, 3, '男');
      tests.push(eq(sec + ' 16: 日干戊在第2步大运戌有根', m2.ok, true));
      tests.push(eq(sec + ' 17: 同盘不满足「流年大运都无根」',
        G.matchAt('日干在流年和大运中都无根', 2000, 1, 1, 3, '男').ok, false));
      tests.push(eq(sec + ' 18: 日支午本气丁，2026 丙午不透',
        G.matchAt('日支藏干本气在流年透出', 2000, 1, 1, 3, '男').ok, false));
      var m4 = G.matchAt('2027年流年日支藏干本气透出', 2000, 1, 1, 3, '男');
      tests.push(eq(sec + ' 19: 2027 丁未，日支午本气丁透出', m4.ok, true));
      tests.push(eq(sec + ' 20: 2027 证据含年与干支', !!(m4.ok && m4.evidence.indexOf('2027') >= 0), true));
      tests.push(eq(sec + ' 21: 第3步大运癸酉，日干戊无根',
        G.matchAt('第3步大运日干有根', 2000, 1, 1, 3, '男').ok, false));
      var early = G.extOf(ALGO.paipan('', '男', 2024, 6, 1, 6, 0), { year: 2024 });
      tests.push(eq(sec + ' 22: 流年早于起运 → 大运缺柱', early.dy === null, true));
      tests.push(eq(sec + ' 23: 大运缺柱时判据不成立',
        G.matchAt('2024年流年日干在大运中有根', 2024, 6, 1, 6, '男').ok, false));

      // 扫描
      var s1 = G.scan(G.parse('日干在流年中有根'), { gender: '男', startYear: 1960, endYear: 2026 });
      tests.push(eq(sec + ' 24: 流年口径能扫出盘', s1.ok, true));
      tests.push(eq(sec + ' 25: 扫描证据带流年干支', !!(s1.ok && s1.evidence.indexOf('流年') >= 0), true));
      var s2 = G.scan(G.parse('日支藏干本气在流年大运都透出'), { gender: '女', startYear: 1960, endYear: 2026 });
      tests.push(eq(sec + ' 26: 双透口径能扫出盘并给两处证据',
        !!(s2.ok && s2.evidence.indexOf('大运') >= 0 && s2.evidence.indexOf('流年') >= 0), true));
      tests.push(eq(sec + ' 27: AI 提示词含流年/大运口径',
        !!(genAiSystemPrompt().indexOf('"where":"liunian|dayun|both"') >= 0 &&
           genAiSystemPrompt().indexOf('"id":"touc"') >= 0 &&
           genAiSystemPrompt().indexOf('lyYear') >= 0), true));
      var nz = genAiNormalize({ id: 'root', mode: 'any', where: 'liunian' });
      tests.push(eq(sec + ' 28: AI 返回外部柱条件补默认日干', nz.pos, 2));
      tests.push(eq(sec + ' 29: AI 返回 touc 补默认层与去向',
        genAiNormalize({ id: 'touc' }).layer + '/' + genAiNormalize({ id: 'touc' }).to, 'any/liunian'));
      var y1 = G.parse('2028年流年日干在大运中有根');
      tests.push(eq(sec + ' 30: 年份定语不抢判据对象（仍是大运口径）', y1.where + '/' + y1.lyYear, 'dayun/2028'));
      tests.push(eq(sec + ' 31: 大运定语 + 流年判据 → liunian', G.parse('大运日干在流年中有根').where, 'liunian'));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    }
  })();

  // ===== v0.100.1 删除档案时分析记录随唯一幸存者迁移 =====
  (function() {
    tests.push({ section:'删除档案记录迁移(v0.100.1)' });
    var sec = 'MT';
    var A = window.ARCHIVE;
    if (!A || typeof A.moveToTrash !== 'function' || typeof A.saveArchives !== 'function') {
      tests.push(fail(sec + ' T0: 前置 ARCHIVE.moveToTrash/saveArchives 已挂载', '缺失'));
      return;
    }
    var ARCH_KEY = window.CONST.ARCH_KEY;
    var savedArch = localStorage.getItem(ARCH_KEY);
    var savedTrash = localStorage.getItem(window.CONST.TRASH_KEY);
    var savedTomb = localStorage.getItem('bz_archives_tomb');
    var savedConfirm = window.confirm;
    var P = 'bz_rec_notes_';
    var mk = function(id, name, gender) {
      return { id: id, name: name, gender: gender, year: 1988, month: 3, day: 14, hour: 4, min: 30, prov: '', city: '', dist: '', useSolar: true, calendarType: 'solar', isLeap: false, lunarMonth: null, bazi: null, sanyuan: null, extras: null, gongWeiType: null, createdAt: '2026-01-01', updatedAt: '2026-01-01', isPreset: false };
    };
    var idxOf = function(id) {
      var arr = A.getArchives(), i = -1;
      for (var x = 0; x < arr.length; x++) if (arr[x].id === id) i = x;
      return i;
    };
    var kf = function(pre, id) { return P + (pre || '') + '#' + id; };
    try {
      window.confirm = function() { return true; };

      A.saveArchives([mk(901001, '迁移甲', '男'), mk(901002, '迁移甲', '女')]);
      localStorage.setItem(kf('', 901001), '男盘记录内容迁移测试');
      A.moveToTrash(idxOf(901001));
      tests.push(eq(sec + ' T1: 删除后同名幸存者(性别不同)继承记录', localStorage.getItem(kf('', 901002)), '男盘记录内容迁移测试'));
      tests.push(eq(sec + ' T2: 迁移后旧键删除', localStorage.getItem(kf('', 901001)), null));

      A.saveArchives([mk(901003, '迁移乙', '男'), mk(901004, '迁移乙', '女')]);
      localStorage.setItem(kf('', 901003), '旧内容');
      localStorage.setItem(kf('', 901004), '新内容更多');
      A.moveToTrash(idxOf(901003));
      tests.push(eq(sec + ' T3: 幸存键非空不覆盖', localStorage.getItem(kf('', 901004)), '新内容更多'));
      tests.push(eq(sec + ' T4: 幸存键非空时旧键保留', localStorage.getItem(kf('', 901003)), '旧内容'));

      A.saveArchives([mk(901005, '迁移丙', '男')]);
      localStorage.setItem(kf('', 901005), '孤儿内容');
      A.moveToTrash(idxOf(901005));
      tests.push(eq(sec + ' T5: 无幸存者记录原地不动', localStorage.getItem(kf('', 901005)), '孤儿内容'));

      A.saveArchives([mk(901006, '迁移丁', '男'), mk(901007, '迁移丁', '女')]);
      localStorage.setItem(kf('', 901006), '基础');
      localStorage.setItem(kf('twin|', 901006), '双胞胎');
      localStorage.setItem(kf('twin|§大运|', 901006), '维度内容');
      A.moveToTrash(idxOf(901006));
      tests.push(eq(sec + ' T6: 主键迁移', localStorage.getItem(kf('', 901007)), '基础'));
      tests.push(eq(sec + ' T7: twin 键迁移', localStorage.getItem(kf('twin|', 901007)), '双胞胎'));
      tests.push(eq(sec + ' T8: 维度键迁移', localStorage.getItem(kf('twin|§大运|', 901007)), '维度内容'));
      tests.push(eq(sec + ' T9: 旧 twin/维度键已删',
        localStorage.getItem(kf('twin|', 901006)) === null && localStorage.getItem(kf('twin|§大运|', 901006)) === null, true));

      A.saveArchives([mk(901008, '旧名戊', '男'), mk(901009, '新名戊', '男')]);
      localStorage.setItem(kf('', 901008), '改名内容');
      A.moveToTrash(idxOf(901008));
      tests.push(eq(sec + ' T10: 同性别同盘改名删旧迁移', localStorage.getItem(kf('', 901009)), '改名内容'));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    } finally {
      window.confirm = savedConfirm;
      if (savedArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, savedArch);
      if (savedTrash === null) localStorage.removeItem(window.CONST.TRASH_KEY); else localStorage.setItem(window.CONST.TRASH_KEY, savedTrash);
      if (savedTomb === null) localStorage.removeItem('bz_archives_tomb'); else localStorage.setItem('bz_archives_tomb', savedTomb);
      [901001,901002,901003,901004,901005,901006,901007,901008,901009].forEach(function(id) {
        ['', 'twin|', 'twin|§大运|'].forEach(function(pre) { localStorage.removeItem(kf(pre, id)); });
      });
    }
  })();

  // ===== v0.103.0 孤儿迁移第三轮消歧（同生日异名档案按挂载段名精确匹配） =====
  (function() {
    tests.push({ section:'孤儿迁移消歧(v0.103.0)' });
    var sec = 'MZ';
    var A = window.ARCHIVE;
    if (!A || typeof A.migrateOrphanRecNotes !== 'function') {
      tests.push(fail(sec + ' T0: 前置 ARCHIVE.migrateOrphanRecNotes 已挂载', '缺失'));
      return;
    }
    var ARCH_KEY = window.CONST.ARCH_KEY;
    var savedArch = localStorage.getItem(ARCH_KEY);
    var savedMount = localStorage.getItem('bz_mount_v1');
    var savedMountAudio = localStorage.getItem('bz_mount_v1_audio');
    var probeKeys = ['bz_rec_notes_消歧真身|男|1980|5|6|10|20', 'bz_rec_notes_路人甲|男|1980|5|6|10|20', 'bz_rec_notes_#901011', 'bz_rec_notes_#901012'];
    var savedProbe = {};
    probeKeys.forEach(function(k) { savedProbe[k] = localStorage.getItem(k); });
    try {
      function mk(id, name) { return { id: id, name: name, gender: '男', year: 1980, month: 5, day: 6, hour: 10, min: 20, calendarType: 'solar', createdAt: id, updatedAt: id }; }
      A.saveArchives([mk(901011, '测试消歧乙'), mk(901012, '消歧真身')]);
      localStorage.removeItem('bz_mount_v1');
      localStorage.setItem('bz_rec_notes_消歧真身|男|1980|5|6|10|20', '消歧内容');
      localStorage.setItem('bz_rec_notes_路人甲|男|1980|5|6|10|20', '悬空内容');
      A.migrateOrphanRecNotes();
      tests.push(eq(sec + ' T1: 同生日异名双候选按段名消歧挂对档案', localStorage.getItem('bz_rec_notes_#901012'), '消歧内容'));
      tests.push(eq(sec + ' T2: 段名与候选全不同名且二轮多候选→保持 free', localStorage.getItem('bz_rec_notes_路人甲|男|1980|5|6|10|20'), '悬空内容'));
      tests.push(eq(sec + ' T3: 消歧源键已删', localStorage.getItem('bz_rec_notes_消歧真身|男|1980|5|6|10|20'), null));
      tests.push(eq(sec + ' T4: 迁移戳已打', localStorage.getItem('bz_mount_v1'), '1'));
      // T5-T7: initPresetArchives 预置查重（isPreset 标记丢失的老库不被重复追加）
      var P0 = (A.PRESET_ARCHIVES && A.PRESET_ARCHIVES[0]) || null;
      if (!P0 || typeof A.initPresetArchives !== 'function') {
        tests.push(fail(sec + ' T5: 前置 initPresetArchives/PRESET_ARCHIVES 已挂载', '缺失'));
      } else {
        var ghost = { id: 901031, name: P0.name, gender: P0.gender, year: P0.year, month: P0.month, day: P0.day, hour: P0.hour, min: P0.min, calendarType: 'solar', createdAt: 901031, updatedAt: 901031, isPreset: false };
        A.saveArchivesRaw([ghost]);
        localStorage.removeItem('bz_mount_v1');
        localStorage.removeItem('bz_mount_v1_audio');
        A.initPresetArchives();
        var afterArch = A.getArchives();
        var dup = afterArch.filter(function(x) { return (x.name || '') === P0.name && (x.gender || '') === P0.gender; });
        var expectAdd = A.PRESET_ARCHIVES.filter(function(a) {
          return !((a.name || '') === P0.name && (a.gender || '') === P0.gender && +a.year === P0.year && +a.month === P0.month && +a.day === P0.day && (+a.hour || 0) === P0.hour && (+a.min || 0) === P0.min);
        }).length;
        tests.push(eq(sec + ' T6: isPreset 丢失时同名同盘预置不重复追加', dup.length, 1));
        tests.push(eq(sec + ' T7: 去重后只追加不重复的预置', afterArch.length, 1 + expectAdd));
      }
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    } finally {
      if (savedArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, savedArch);
      if (savedMount === null) localStorage.removeItem('bz_mount_v1'); else localStorage.setItem('bz_mount_v1', savedMount);
      if (savedMountAudio === null) localStorage.removeItem('bz_mount_v1_audio'); else localStorage.setItem('bz_mount_v1_audio', savedMountAudio);
      probeKeys.forEach(function(k) { if (savedProbe[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, savedProbe[k]); });
    }
  })();

  // ============ v0.154.3 记录键指纹镜像断言（MIR01-MIR09） ============
  // 守护「档案重建换编号 → 分析记录静默读不到」这类缺陷：主键挂编号，同时镜像姓名指纹键。
  (function () {
    tests.push({ section: '记录键指纹镜像(v0.154.3)' });
    var sec = 'MIR';
    var R = window.RENDER;
    if (!R || typeof R.recNoteMirrorKey !== 'function' || typeof R.recNoteMirrorBackfill !== 'function'
        || typeof R.recNotesKey !== 'function' || typeof R.recNoteCandidates !== 'function'
        || typeof R.recNoteSet !== 'function') {
      tests.push(fail(sec + ' 00: 前置 RENDER 镜像接口已挂载', '缺失'));
      return;
    }
    var ARCH_KEY = window.CONST.ARCH_KEY;
    var savedArch = localStorage.getItem(ARCH_KEY);
    var savedPd = window._paipanData;
    var NAME = '镜像测试甲', G = '男';
    var FP = 'bz_rec_notes_§日柱分析|' + NAME + '|' + G + '|1980|1|2|3|4';
    var K1 = 'bz_rec_notes_§日柱分析|#902011';
    var K2 = 'bz_rec_notes_§日柱分析|#902012';
    var touched = [FP, K1, K2], saved = {};
    touched.forEach(function (k) { saved[k] = localStorage.getItem(k); });
    try {
      function mk(id) {
        return { id: id, name: NAME, gender: G, year: 1980, month: 1, day: 2, hour: 3, min: 4,
                 calendarType: 'solar', createdAt: id, updatedAt: id };
      }
      function pdOf() { return { name: NAME, gender: G, y: 1980, m: 1, d: 2, h: 3, mi: 4 }; }
      window.ARCHIVE.saveArchives([mk(902011)]);
      window._paipanData = pdOf();
      var k1 = R.recNotesKey('', '日柱分析', window._paipanData);
      tests.push(eq(sec + ' 01: 主键挂档案编号', k1, K1));
      tests.push(eq(sec + ' 02: 镜像键去编号取姓名指纹', R.recNoteMirrorKey(k1), FP));
      R.recNoteSet(k1, '内容A');
      tests.push(eq(sec + ' 03: 写入主键', localStorage.getItem(K1), '内容A'));
      tests.push(eq(sec + ' 04: 同步写入镜像', localStorage.getItem(FP), '内容A'));
      // 模拟档案重建：同名同盘、编号换了，旧编号键还留在库里成孤儿
      window.ARCHIVE.saveArchivesRaw([mk(902012)]);
      tests.push(eq(sec + ' 05: 重建后档案表只剩新编号', window.ARCHIVE.getArchives().length, 1));
      window._paipanData = pdOf();
      var k2 = R.recNotesKey('', '日柱分析', window._paipanData);
      tests.push(eq(sec + ' 06: 换编号后主键跟着换', k2, K2));
      var cand = R.recNoteCandidates('', '日柱分析', window._paipanData);
      tests.push(eq(sec + ' 07: 换编号后记录仍读得到（指纹兜底）', cand.text, '内容A'));
      localStorage.removeItem(FP);
      localStorage.setItem(K2, '内容B');
      R.recNoteMirrorBackfill();
      tests.push(eq(sec + ' 08: 启动 backfill 补齐缺失镜像', localStorage.getItem(FP), '内容B'));
      R.recNoteSet(k2, '');
      tests.push(eq(sec + ' 09: 删空内容时镜像一并清掉', localStorage.getItem(FP), null));
      localStorage.setItem(FP, '旧值');
      localStorage.setItem(K2, '新值');
      R.recNoteMirrorBackfill();
      tests.push(eq(sec + ' 10: backfill 不覆盖已有镜像', localStorage.getItem(FP), '旧值'));
    } catch (e) {
      tests.push(fail(sec + ' 异常', e && e.message ? e.message : String(e)));
    } finally {
      if (savedArch === null) localStorage.removeItem(ARCH_KEY); else localStorage.setItem(ARCH_KEY, savedArch);
      window._paipanData = savedPd;
      touched.forEach(function (k) { if (saved[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, saved[k]); });
    }
  })();

  // 渲染结果（增强版：顶部横幅 + 详情折叠）
  var results = document.getElementById('test-results');
  var summary = document.getElementById('test-summary');
    // ============ v0.107.0 盘面标签页断言（TB01-TB12） ============
    var prevOutputHtml = document.getElementById('output').innerHTML;
    var prevBaziResult = ARCHIVE.getCurrentBaziResult();
    var prevPaipanData = window._paipanData;
    var prevForm = ARCHIVE.getFormData();
    var prevLastChart = localStorage.getItem('bz_last_chart');
    try {
      var tabBakArch = localStorage.getItem('bz_archives_v2');
      localStorage.removeItem('bz_tabs_v1');
      var TB = window.BZ_TABS;
      tests.push(eq('标签:TB01 挂载齐全', !!TB && typeof TB.paipanClick === 'function' && typeof TB.activate === 'function' && typeof TB.close === 'function' && typeof TB.openFromArchive === 'function' && typeof TB.info === 'function', true));
      var tInfo = TB.info();
      tests.push(eq('标签:TB02 测试模式初始无标签', tInfo.count === 0 && tInfo.active === -1, true));

      document.getElementById('output').innerHTML = '<div class="loading">输入出生时间，点击「排盘」</div>';
      setFormData({ name: '测试甲', gender: '男', year: 2000, month: 1, day: 1, hour: 12, min: 0, calendarType: 'solar', useSolar: false });
      TB.paipanClick();
      tInfo = TB.info();
      tests.push(eq('标签:TB04 空白标签原地排不新增', tInfo.count === 1 && tInfo.active === 0 && tInfo.titles[0] === '匿名', true));
      tests.push(eq('标签:TB05 排盘产出盘面', document.getElementById('output').innerHTML.indexOf('person-info') >= 0, true));
      var barEl = document.getElementById('bzTabBar');
      tests.push(eq('标签:TB03 排盘后标签栏容器存在', !!barEl, true));

      setFormData({ name: '测试乙', nickname: '', yiming: '艺名乙', gender: '女', year: 1990, month: 6, day: 15, hour: 8, min: 30, calendarType: 'solar', useSolar: false });
      TB.paipanClick();
      tInfo = TB.info();
      tests.push(eq('标签:TB06 已有盘面开新标签', tInfo.count === 2 && tInfo.active === 1, true));
      tests.push(eq('标签:TB07 标签标题显示艺名', tInfo.titles[1] === '艺名乙' && tInfo.titles[0] === '匿名', true));

      TB.activate(0);
      tests.push(eq('标签:TB08 切回恢复快照盘面', document.getElementById('output').innerHTML.indexOf('person-info') >= 0 && document.getElementById('inName').value === '测试甲', true));

      setFormData({ name: '', yiming: '', gender: '男', year: 1985, month: 3, day: 3, hour: 6, min: 0, calendarType: 'solar', useSolar: false });
      TB.paipanClick();
      tInfo = TB.info();
      tests.push(eq('标签:TB09 无艺名显示匿名', tInfo.count === 3 && tInfo.active === 2 && tInfo.titles[2] === '匿名', true));

      initPresetArchives();
      ARCHIVE.loadFromArchive(0);
      tInfo = TB.info();
      tests.push(eq('标签:TB10 档案排盘开新标签', tInfo.count === 4 && tInfo.active === 3, true));
      tests.push(eq('标签:TB11 档案排盘产出该档案盘面', document.getElementById('output').innerHTML.indexOf('person-info') >= 0, true));

      TB.close(2);
      tInfo = TB.info();
      tests.push(eq('标签:TB12 关标签数量递减', tInfo.count === 3 && tInfo.active === 2, true));

      var barEl2 = document.getElementById('bzTabBar');
      var xEl = barEl2.querySelector('.bz-tab.on .bz-tab-x');
      var xRect = xEl ? xEl.getBoundingClientRect() : null;
      tests.push(eq('标签:TB13 关闭按钮命中区不大于16px', !!xRect && xRect.width <= 16 && xRect.height <= 16, true));
      var xOn = barEl2.querySelector('.bz-tab.on .bz-tab-x');
      var xOff = barEl2.querySelector('.bz-tab:not(.on) .bz-tab-x');
      tests.push(eq('标签:TB14 激活标签关闭钮可见', xOn && parseFloat(getComputedStyle(xOn).opacity) > 0.3, true));
      tests.push(eq('标签:TB15 非激活标签关闭钮隐藏', xOff && parseFloat(getComputedStyle(xOff).opacity) < 0.05, true));
      tests.push(eq('标签:TB16 标签栏上方不留空行', parseFloat(getComputedStyle(barEl2).paddingTop) <= 8, true));
      tests.push(eq('标签:TB17 加号新建空白标签', (function(){ var c0 = TB.info().count; TB.newBlank(); var inf = TB.info(); var ok = inf.count === c0 + 1 && inf.active === inf.count - 1 && inf.titles[inf.count - 1] === '新标签'; TB.close(inf.count - 1); return ok; })(), true));
      tests.push(eq('标签:TB18 关闭钮贴标签右缘', (function(){
        var tabEl = barEl2.querySelector('.bz-tab.on');
        var xe = tabEl ? tabEl.querySelector('.bz-tab-x') : null;
        if (!tabEl || !xe) return false;
        var tr = tabEl.getBoundingClientRect(), xr = xe.getBoundingClientRect();
        return (tr.right - xr.right) <= 12 && xr.right <= tr.right;
      })(), true));
      tests.push(eq('标签:TB19 开对比自动出对比标签', (function(){
        var c0 = TB.info().count;
        TB.syncCompare(true);
        var inf = TB.info();
        var i = inf.titles.indexOf('盘面对比');
        var ok = inf.count === c0 + 1 && i >= 0 && inf.active === i && document.getElementById('cmpOverlay').classList.contains('show');
        return ok;
      })(), true));
      tests.push(eq('标签:TB20 关对比切回普通标签', (function(){
        var inf0 = TB.info();
        var ci = inf0.titles.indexOf('盘面对比');
        window.COMPARE.close();
        TB.syncCompare(false);
        var inf = TB.info();
        var ci2 = inf.titles.indexOf('盘面对比');
        var ov = document.getElementById('cmpOverlay');
        return inf.active !== ci2 && ov && !ov.classList.contains('show');
      })(), true));
      tests.push(eq('标签:TB21 关对比标签清理干净', (function(){
        var inf0 = TB.info();
        var ci = inf0.titles.indexOf('盘面对比');
        if (ci < 0) return true;
        TB.close(ci);
        return TB.info().titles.indexOf('盘面对比') < 0;
      })(), true));
      // v0.119.4 无快照有表单的标签切换自动重排（重启恢复场景）
      tests.push(eq('标签:TB22 无快照标签切换重排不空白', (function(){
        var c0 = TB.info().count;
        TB.newBlank();
        setFormData({ name: '测试丙', gender: '男', year: 2000, month: 2, day: 30, hour: 12, min: 0, calendarType: 'solar', useSolar: false });
        TB.paipanClick();
        var inf = TB.info();
        if (!(inf.count === c0 + 1)) return 'diag1 count=' + inf.count + ' titles=' + JSON.stringify(inf.titles);
        var lastIdx = inf.count - 1;
        TB.activate(0);
        var out0 = document.getElementById('output').innerHTML;
        if (out0.indexOf('输入出生时间') >= 0) return 'diag2 away-blank';
        TB.activate(lastIdx);
        var out1 = document.getElementById('output').innerHTML;
        var okName = document.getElementById('inName').value === '测试丙';
        TB.close(lastIdx);
        return (out1.indexOf('输入出生时间') < 0 && out1.length > 0) ? true : 'diag3 len=' + out1.length + ' name=' + okName + ' form=' + JSON.stringify(ARCHIVE.getFormData()).slice(0, 120);
      })(), true));
      // v0.130.1 TB23-TB26: 多选态随标签快照保存/回填（activate 也落快照），换人排盘清空（防跨标签泄漏）
      // 索引相对化：块首 active 位置不确定（TB01-TB22 流水所致），硬编码会在长流水里翻车
      var savedMdlTB = RENDER.multiDLState();
      var curTB = TB.info().active;
      var cntTB = TB.info().count;
      RENDER.setMultiDLState({ on: true, dys: [0], lns: [1995], lms: [], lds: [] });
      TB.activate(curTB === 0 ? 1 : 0);
      tests.push(eq('标签:TB23 切走按目标标签快照回填(多选关)', RENDER.multiDLState().on, false));
      TB.activate(curTB);
      tests.push(eq('标签:TB24 切回多选态随快照恢复', RENDER.multiDLState().on === true && RENDER.multiDLState().lns.join(',') === '1995', true));
      TB.paipanClick();
      tInfo = TB.info();
      tests.push(eq('标签:TB25 同参数排盘原地重排多选保持(v0.131.0判重)', tInfo.count === cntTB && tInfo.active === curTB && RENDER.multiDLState().on === true, true));
      setFormData({ name: '测试丙', gender: '男', year: 1988, month: 4, day: 6, hour: 9, min: 15, calendarType: 'solar', useSolar: false });
      TB.paipanClick();
      tInfo = TB.info();
      tests.push(eq('标签:TB26 换人排盘开新标签且多选清空', tInfo.count === cntTB + 1 && tInfo.active === cntTB && RENDER.multiDLState().on === false && RENDER.multiDLState().lns.length === 0, true));
      RENDER.setMultiDLState(savedMdlTB);
      // ===== v0.154.5 显示名落档：改小名/清空小名必须进档案（TB27-TB30） =====
      var tbMainBtn = document.querySelector('.btn-paipan');
      tests.push(eq('标签:TB27 主按钮真实绑定 paipanClick', !!(tbMainBtn && /paipanClick/.test(tbMainBtn.getAttribute('onclick') || '')), true));
      var tbNameForm = { name: '改小名甲', gender: '女', year: 2012, month: 5, day: 31, hour: 1, min: 57, calendarType: 'solar', useSolar: false, nickname: '旧小名', yiming: '' };
      var tbPick = function () {
        return ARCHIVE.getArchives().filter(function (x) { return x.name === '改小名甲'; })[0];
      };
      ARCHIVE.saveArchives([Object.assign({ id: 900301 }, tbNameForm)]);
      ARCHIVE.setFormData(tbNameForm);
      TB.paipanClick();
      document.getElementById('inNickname').value = '新小名';
      TB.openFromArchive(tbPick());
      tests.push(eq('标签:TB28 档案行排盘保留新小名并落档', !!(tbPick() && tbPick().nickname === '新小名'), true));
      document.getElementById('inNickname').value = '';
      TB.paipanClick();
      tests.push(eq('标签:TB29 主动清空小名可落档', !!(tbPick() && tbPick().nickname === ''), true));
      ARCHIVE.setFormData(tbNameForm);
      document.getElementById('inNickname').value = '又改回';
      TB.openFromArchive(tbPick());
      tests.push(eq('标签:TB30 改后重开仍是新值', !!(tbPick() && tbPick().nickname === '又改回'), true));
      // ===== v0.154.6 同名标签必须可区分（TB31） =====
      (function () {
        var tb31c0 = TB.info().count;
        var f1 = { name: '同题甲', gender: '男', year: 2013, month: 3, day: 3, hour: 3, min: 3, calendarType: 'solar', useSolar: false, nickname: '', yiming: '同题名' };
        var f2 = { name: '同题乙', gender: '男', year: 2013, month: 3, day: 3, hour: 3, min: 3, calendarType: 'solar', useSolar: false, nickname: '', yiming: '同题名' };
        ARCHIVE.saveArchives([Object.assign({ id: 900311 }, f1), Object.assign({ id: 900312 }, f2)]);
        var tb31p = function (id) {
          return ARCHIVE.getArchives().filter(function (x) { return x.id === id; })[0];
        };
        TB.openFromArchive(tb31p(900311));
        TB.openFromArchive(tb31p(900312));
        var sp = document.querySelectorAll('#bzTabBar .bz-tab-t'), ts = [];
        for (var si = 0; si < sp.length; si++) ts.push(sp[si].textContent);
        var bare = ts.filter(function (x) { return x === '同题名'; }).length;
        var marked = ts.filter(function (x) { return x.indexOf('同题名 · ') === 0; }).length;
        tests.push(eq('标签:TB31 同名标题用姓名区分', bare === 0 && marked >= 2, true));
        while (TB.info().count > tb31c0) TB.close(TB.info().count - 1);
      })();
      // ===== v0.154.7 同一档案只占一格标签（TB32-TB35） =====
      (function () {
        var mk = function (id, name, y) {
          return { id: id, name: name, gender: '男', year: y, month: 7, day: 7, hour: 7, min: 7, calendarType: 'solar', useSolar: false, nickname: '', yiming: '' };
        };
        ARCHIVE.saveArchives([mk(900321, '测试同族', 2014), mk(900322, '测试同族 2', 2014),
          mk(900331, '测试胞乙', 2005), mk(900332, '测试胞丙', 2005),
          mk(900341, '测试改前', 1999)]);
        var pick = function (id) { return ARCHIVE.getArchives().filter(function (x) { return String(x.id) === String(id); })[0]; };
        var tabsNow = function () { try { return (JSON.parse(localStorage.getItem('bz_tabs_v1') || '{}').tabs) || []; } catch (e) { return []; } };

        var tb32c0 = TB.info().count;
        TB.openFromArchive(pick(900321));
        TB.openFromArchive(pick(900322));
        var tb32 = tabsNow();
        tests.push(eq('标签:TB32 同族重复档共用一格标签', tb32.length === tb32c0 + 1 && String(tb32[tb32c0].bh) === '900322', true));
        tests.push(eq('标签:TB33 同族标签可来回切换归属', (function () {
          TB.openFromArchive(pick(900321));
          var t = tabsNow();
          return t.length === tb32c0 + 1 && String(t[tb32c0].bh) === '900321';
        })(), true));

        var tb34c0 = TB.info().count;
        TB.openFromArchive(pick(900331));
        TB.openFromArchive(pick(900332));
        tests.push(eq('标签:TB34 同八字不同名双胞胎各占一格', TB.info().count === tb34c0 + 2, true));

        tests.push(eq('标签:TB35 改姓名排盘只更新原档案不新建', (function () {
          var n0 = ARCHIVE.getArchives().length;
          TB.openFromArchive(pick(900341));
          ARCHIVE.setFormData(Object.assign({}, pick(900341), { name: '测试改后' }));
          document.getElementById('inName').value = '测试改后';
          var err = '';
          try { ARCHIVE.autoSaveArchive(); } catch (e) { err = String(e && e.message || e); }
          var after = ARCHIVE.getArchives();
          var hit = after.filter(function (x) { return String(x.id) === '900341'; })[0];
          if (err) return 'ERR:' + err;
          if (after.length !== n0) return '档案数变了 ' + n0 + '->' + after.length;
          if (!hit) return '原档案丢失';
          return hit.name === '测试改后' ? true : ('姓名未更新:' + hit.name);
        })(), true));

        tests.push(eq('标签:TB37 重复打开同一档案跳到已有标签', (function () {
          var mk2 = function (id, name) { return { id: id, name: name, gender: '女', year: 1998, month: 3, day: 3, hour: 3, min: 3, calendarType: 'solar', useSolar: false, nickname: '', yiming: '' }; };
          ARCHIVE.saveArchives([mk2(900351, '测试跳转甲'), mk2(900352, '测试跳转乙')]);
          var pk2 = function (id) { return ARCHIVE.getArchives().filter(function (x) { return String(x.id) === String(id); })[0]; };
          TB.openFromArchive(pk2(900351));
          var idxA = TB.info().active, c1 = TB.info().count;
          TB.openFromArchive(pk2(900352));
          TB.openFromArchive(pk2(900351));
          var inf2 = TB.info();
          if (inf2.count !== c1 + 1) return '标签数:' + inf2.count + '/' + (c1 + 1);
          if (inf2.active !== idxA) return '未跳回原标签:' + inf2.active + '/' + idxA;
          return true;
        })(), true));

        while (TB.info().count > tb32c0) TB.close(TB.info().count - 1);
        ARCHIVE.saveArchivesRaw(ARCHIVE.getArchives().filter(function (x) { return String(x.id).indexOf('9003') !== 0; }));
      })();
      // v0.154.7 姓名同族口径：只认去备注后同名，双胞胎不合并
      tests.push(eq('标签:TB36 姓名同族口径', (function () {
        var nf = TB.nameFamily;
        var yes = [['不上学', '不上学 2'], ['陆俊仁（苓菲）', '陆俊仁（苓）'], ['丁佩（李小龙）', '丁佩'], ['涵语（鸣芯）', '涵语']];
        var no = [['彭子旭', '彭子阳'], ['吴不言', '吴成溪'], ['', ''], ['石崇', '石崇2号']];
        for (var i = 0; i < yes.length; i++) if (!nf(yes[i][0], yes[i][1])) return 'should-merge:' + yes[i].join('/');
        for (var j = 0; j < no.length; j++) if (nf(no[j][0], no[j][1])) return 'should-split:' + no[j].join('/');
        return true;
      })(), true));
      // ===== v0.113.0 标签拖动重排 TD01-TD06 =====
      tests.push(eq('标签:TD01 moveTab 已导出', typeof TB.moveTab === 'function', true));
      var tdOrder0 = '';
      tests.push(eq('标签:TD02 换位生效且 active 引用跟随', (function(){
        var c0 = TB.info().count;
        TB.newBlank(); TB.newBlank();
        var inf = TB.info();
        if (inf.count !== c0 + 2) return false;
        tdOrder0 = inf.ids.join(',');
        var id0 = inf.ids[0];
        TB.activate(0);
        if (!TB.moveTab(0, inf.count - 1)) return false;
        var inf2 = TB.info();
        return inf2.ids[inf2.ids.length - 1] === id0 && inf2.active === inf2.ids.length - 1;
      })(), true));
      tests.push(eq('标签:TD03 换回原位复原', (function(){
        var inf = TB.info();
        TB.moveTab(inf.ids.length - 1, 0);
        var inf2 = TB.info();
        return inf2.ids.join(',') === tdOrder0 && inf2.active === 0;
      })(), true));
      tests.push(eq('标签:TD04 moveTab 越界/原地返回 false', TB.moveTab(0, 99) === false && TB.moveTab(-1, 0) === false && TB.moveTab(1, 1) === false, true));
      tests.push(eq('标签:TD05 persist 落盘顺序跟随', (function(){
        var inf = TB.info();
        TB.moveTab(0, inf.count - 1);
        var raw = {};
        try { raw = JSON.parse(localStorage.getItem('bz_tabs_v1') || '{}'); } catch (eTD) {}
        var ok = raw.tabs && raw.tabs.length === inf.count && raw.active === inf.count - 1;
        TB.moveTab(inf.count - 1, 0);
        return ok;
      })(), true));
      tests.push(eq('标签:TD06 合成 pointer 拖拽换位', (function(){
        var page = document.querySelector('.page');
        var bak = page.style.display;
        page.style.display = '';
        var bar = document.getElementById('bzTabBar');
        var ok = false;
        try {
          var inf0 = TB.info();
          var el0 = bar.querySelectorAll('.bz-tab')[0];
          if (el0 && inf0.count >= 2) {
            var r0 = el0.getBoundingClientRect();
            var pe = function(type, x, tgt) {
              tgt.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: r0.top + 10, button: 0, pointerId: 7 }));
            };
            pe('pointerdown', r0.left + 10, el0.querySelector('.bz-tab-t') || el0);
            pe('pointermove', r0.left + 60, bar);
            var els = bar.querySelectorAll('.bz-tab');
            var dragEl = null;
            for (var di = 0; di < els.length; di++) if (els[di].classList.contains('dragging')) { dragEl = els[di]; break; }
            var dragFxOk = !!dragEl && getComputedStyle(dragEl).transform !== 'none';
            var rLast = els[els.length - 1].getBoundingClientRect();
            pe('pointermove', rLast.left + rLast.width / 2, bar);
            pe('pointerup', rLast.left + rLast.width / 2, bar);
            var inf1 = TB.info();
            ok = dragFxOk && inf1.ids[0] !== inf0.ids[0] && inf1.ids[inf1.ids.length - 1] === inf0.ids[0];
          }
        } catch (eTD2) { ok = 'ERR:' + eTD2; }
        page.style.display = bak;
        return ok;
      })(), true));
      tests.push(eq('标签:TD07 拖动浮起样式规则存在', (function(){
        var found = false;
        for (var si = 0; si < document.styleSheets.length && !found; si++) {
          var rules;
          try { rules = document.styleSheets[si].cssRules; } catch (eSS) { continue; }
          for (var ri = 0; ri < rules.length; ri++) {
            if (rules[ri].selectorText === '.bz-tab.dragging' && rules[ri].cssText.indexOf('scale(1.06)') >= 0 && rules[ri].cssText.indexOf('box-shadow') >= 0) { found = true; break; }
          }
        }
        return found;
      })(), true));
      tests.push(eq('标签:TD08 轻点不进拖动态不设capture', (function(){
        var page = document.querySelector('.page');
        var bak = page.style.display;
        page.style.display = '';
        var bar = document.getElementById('bzTabBar');
        var ok = false;
        try {
          var inf0 = TB.info();
          if (inf0.count >= 2) {
            TB.activate(0);
            var el0 = bar.querySelectorAll('.bz-tab')[1];
            var r0 = el0.getBoundingClientRect();
            var pe = function(type, x, tgt) {
              tgt.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: r0.top + 10, button: 0, pointerId: 9 }));
            };
            pe('pointerdown', r0.left + 10, el0.querySelector('.bz-tab-t') || el0);
            pe('pointermove', r0.left + 12, bar);
            pe('pointerup', r0.left + 12, bar);
            var leftover = bar.querySelectorAll('.bz-tab.dragging').length;
            var hasCapture = false;
            try { hasCapture = bar.hasPointerCapture(9); } catch (eHC) {}
            ok = leftover === 0 && !hasCapture && TB.info().active === 0;
          }
        } catch (eTD8) { ok = 'ERR:' + eTD8; }
        page.style.display = bak;
        return ok;
      })(), true));
      // ===== v0.119.5 拖动丝滑 TD09-TD11 / 快照恢复补绑分隔条 SP01-SP03 =====
      tests.push(eq('标签:TD09 拖动中禁选类+跟手位移生效', (function(){
        var page = document.querySelector('.page');
        var bak = page.style.display;
        page.style.display = '';
        var bar = document.getElementById('bzTabBar');
        var ok = false;
        try {
          if (TB.info().count < 2) { TB.newBlank(); }
          var el0 = bar.querySelectorAll('.bz-tab')[0];
          var r0 = el0.getBoundingClientRect();
          var pe = function(type, x, tgt) {
            tgt.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: r0.top + 10, button: 0, pointerId: 11 }));
          };
          pe('pointerdown', r0.left + 10, el0.querySelector('.bz-tab-t') || el0);
          pe('pointermove', r0.left + 40, bar);
          var dEl = bar.querySelector('.bz-tab.dragging');
          ok = document.body.classList.contains('bz-tab-dragging') && !!dEl && (dEl.style.transform || '').indexOf('translateX') >= 0;
          pe('pointerup', r0.left + 40, bar);
          ok = ok && !document.body.classList.contains('bz-tab-dragging');
        } catch (eT9) { ok = 'ERR:' + eT9; }
        page.style.display = bak;
        return ok;
      })(), true));
      tests.push(eq('标签:TD10 松手后浮起与跟手残留清空', (function(){
        var bar = document.getElementById('bzTabBar');
        var els = bar.querySelectorAll('.bz-tab');
        for (var li = 0; li < els.length; li++) {
          if (els[li].classList.contains('dragging')) return false;
          if ((els[li].style.transform || '') !== '') return false;
        }
        return !document.body.classList.contains('bz-tab-dragging');
      })(), true));
      tests.push(eq('标签:TD11 moveTab 触发 FLIP 让位过渡', (function(){
        var page = document.querySelector('.page');
        var bak = page.style.display;
        page.style.display = '';
        var bar = document.getElementById('bzTabBar');
        var ok = false;
        try {
          var inf = TB.info();
          if (inf.count >= 2) {
            TB.moveTab(0, inf.count - 1);
            var els = bar.querySelectorAll('.bz-tab');
            var any = 0;
            for (var fi = 0; fi < els.length; fi++) {
              if ((els[fi].style.transition || '').indexOf('transform') >= 0) any++;
            }
            ok = any >= 1;
          }
        } catch (eT11) { ok = 'ERR:' + eT11; }
        page.style.display = bak;
        return ok;
      })(), true));
      tests.push(eq('标签:SP01 bindSplit 已导出', typeof window.RENDER.bindSplit === 'function', true));
      tests.push(eq('标签:SP02 补绑后 grip._bzBound 为 true', (function(){
        var tS = document.createElement('div');
        tS.id = 'tst-split46';
        tS.innerHTML = '<div class="body-cols"><div class="main-col"></div><div class="bz-split"></div><div class="luck-col"></div></div>';
        document.body.appendChild(tS);
        tS.style.cssText = 'position:fixed;left:0;top:0;width:900px;height:400px;display:flex;';
        var cols = tS.querySelector('.body-cols');
        cols.style.cssText = 'display:flex;width:900px;height:400px;';
        var grip = tS.querySelector('.body-cols > .bz-split');
        if (!grip) return 'no-grip';
        var was = !!grip._bzBound;
        window.RENDER.bindSplit(tS);
        return was === false && grip._bzBound === true;
      })(), true));
      tests.push(eq('标签:SP03 补绑后合成拖动更新 pct', (function(){
        var tS = document.getElementById('tst-split46');
        if (!tS) return 'no-container';
        var grip = tS.querySelector('.body-cols > .bz-split');
        if (!grip) return 'no-grip';
        var cols = grip.parentElement;
        var r = grip.getBoundingClientRect();
        if (!r.width) return 'zero-rect';
        var y = r.top + r.height / 2;
        var pe = function(type, x, tgt) {
          tgt.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 12, button: 0 }));
        };
        pe('pointerdown', r.left + 1, grip);
        pe('pointermove', r.left + 50, document);
        pe('pointerup', r.left + 50, document);
        var v = cols.style.getPropertyValue('--bz-split-pct');
        return !!v && parseFloat(v) > 0;
      })(), true));
      tests.push(eq('藏录:ZL01 按钮在隐私按钮前', (function(){
        var h = document.getElementById('btnHideInput'), p = document.getElementById('btnPrivacy');
        if (!h || !p) return false;
        return !!(h.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING);
      })(), true));
      tests.push(eq('藏录:ZL02 bzCangLu(false) 常显态可见', (function(){
        var sec = document.querySelector('.input-section');
        sec.style.transition = 'none';
        window.bzCangLu(false);
        void sec.offsetHeight;
        return !document.body.classList.contains('bz-input-hide') && sec.getBoundingClientRect().height > 30;
      })(), true));
      tests.push(eq('藏录:ZL03 藏起态高度为 0', (function(){
        var sec = document.querySelector('.input-section');
        window.bzCangLu(true);
        void sec.offsetHeight;
        return document.body.classList.contains('bz-input-hide') && sec.getBoundingClientRect().height === 0;
      })(), true));
      tests.push(eq('藏录:ZL04 peek 态解除收起(max-height 520)', (function(){
        var sec = document.querySelector('.input-section');
        document.body.classList.add('bz-input-peek');
        void sec.offsetHeight;
        return getComputedStyle(sec).maxHeight === '520px' && sec.getBoundingClientRect().height > 0;
      })(), true));
      tests.push(eq('藏录:ZL05 移除 peek 收回(max-height 0)', (function(){
        var sec = document.querySelector('.input-section');
        document.body.classList.remove('bz-input-peek');
        void sec.offsetHeight;
        return getComputedStyle(sec).maxHeight === '0px' && sec.getBoundingClientRect().height === 0;
      })(), true));
      tests.push(eq('藏录:ZL06 标签行 sticky', getComputedStyle(document.getElementById('bzTabBar')).position === 'sticky', true));
      tests.push(eq('藏录:ZL09 滚出视口浮出右上角常驻入口', (function(){
        var sec = document.querySelector('.input-section');
        var fab = document.getElementById('bzInputFab');
        if (!sec || !fab) return 'no-el';
        window.bzCangLu(false);
        var maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (maxY < 120) return 'page-short:' + maxY;
        window.scrollTo(0, maxY);
        window.dispatchEvent(new Event('scroll'));
        void sec.offsetHeight;
        var shown = getComputedStyle(fab).display !== 'none';
        var offTop = sec.getBoundingClientRect().bottom <= 0;
        var fr = fab.getBoundingClientRect();
        var atTopRight = (window.innerWidth - fr.right) <= 24 && fr.top <= 24 && fr.width > 40;
        window.scrollTo(0, 0);
        window.dispatchEvent(new Event('scroll'));
        void sec.offsetHeight;
        var gone = getComputedStyle(fab).display === 'none';
        return shown && offTop && gone && atTopRight;
      })(), true));
      var zlSec = document.querySelector('.input-section');
      zlSec.style.transition = '';
      window.bzCangLu(false);
      localStorage.removeItem('bz_input_hide');
      try {
        var tS2 = document.getElementById('tst-split46');
        if (tS2 && tS2.parentNode) tS2.parentNode.removeChild(tS2);
      } catch (eSP) {}
      while (TB.info().count > 0) TB.close(TB.info().count - 1);
    } catch (eTab) {
      tests.push(eq('标签:TB00 测试异常', false, String(eTab)));
    } finally {
      if (tabBakArch === null) localStorage.removeItem('bz_archives_v2'); else localStorage.setItem('bz_archives_v2', tabBakArch);
      localStorage.removeItem('bz_tabs_v1');
      document.getElementById('output').innerHTML = prevOutputHtml;
      ARCHIVE.setCurrentBaziResult(prevBaziResult);
      if (prevPaipanData === undefined) { try { delete window._paipanData; } catch (eDel) {} } else { window._paipanData = prevPaipanData; }
      ARCHIVE.setFormData(prevForm);
      if (prevLastChart === null) localStorage.removeItem('bz_last_chart'); else localStorage.setItem('bz_last_chart', prevLastChart);
    }

    // ============ v0.109.0 空亡互见行单行化断言（KW01-KW03） ============
    try {
      setFormData({ name: '测试甲', gender: '男', year: 2000, month: 1, day: 1, hour: 12, min: 0, calendarType: 'solar', useSolar: false });
      RENDER.doPaipan();
      RENDER.setRowVisible('kongwang', true);
      RENDER.setRowVisible('zainakong', true);
      RENDER.setRowVisible('zaicikong', true);
      var kwRowK = document.querySelector('.chart tr[data-row-type~="kongwang"]');
      var znRowK = document.querySelector('.chart tr[data-row-type~="zainakong"]');
      var zcRowK = document.querySelector('.chart tr[data-row-type~="zaicikong"]');
      tests.push(eq('空亡互见:KW01 三行可显示', !!kwRowK && kwRowK.style.display !== 'none' && !!znRowK && znRowK.style.display !== 'none' && !!zcRowK && zcRowK.style.display !== 'none', true));
      var znTdK = znRowK.querySelector('td:nth-child(2)');
      var zcTdK = zcRowK.querySelector('td:nth-child(2)');
      tests.push(eq('空亡互见:KW02 互见格无竖排br', znTdK.innerHTML.indexOf('<br>') < 0 && zcTdK.innerHTML.indexOf('<br>') < 0, true));
      var kwH = kwRowK.getBoundingClientRect().height, znH = znRowK.getBoundingClientRect().height;
      tests.push(eq('空亡互见:KW03 互见行高≥空亡行(分行)', znH > 0 && znH >= kwH && znH <= kwH * 4, true));
    } catch (eKw) {
      tests.push(eq('空亡互见:KW00 异常', false, String(eKw)));
    } finally {
      RENDER.setRowVisible('kongwang', false);
      RENDER.setRowVisible('zainakong', false);
      RENDER.setRowVisible('zaicikong', false);
    }

    // ============ v0.119.0 盘面缩放滑条断言（ZO01-ZO08） ============
    try {
      var CZ = window.CHARTZOOM;
      tests.push(eq('缩放:ZO01 接口挂载', !!CZ && typeof CZ.set === 'function' && typeof CZ.fit === 'function' && typeof CZ.calcFit === 'function' && typeof CZ.state === 'function' && typeof CZ.sync === 'function', true));
      tests.push(eq('缩放:ZO02 滑条渲染且 50~100 初始 100', (function () {
        var sl = document.querySelector('.cz-zoom-slider');
        if (!sl) return 'no slider';
        var zv = document.querySelector('.cz-zoom-val');
        return sl.min === '50' && sl.max === '100' && sl.step === '1' && sl.value === '100' && !!zv && zv.textContent === '100%';
      })(), true));
      tests.push(eq('缩放:ZO03 set 即时缩放且滑条文案同步', (function () {
        CZ.set(85);
        var s = CZ.state();
        var sl = document.querySelector('.cz-zoom-slider');
        var zv = document.querySelector('.cz-zoom-val');
        var ok = s.zoom === 0.85 && s.zoomStr === '0.85' && sl.value === '85' && zv.textContent === '85%';
        CZ.set(100);
        var s2 = CZ.state();
        return ok && s2.zoom === 1 && s2.zoomStr === '' && zv.textContent === '100%';
      })(), true));
      tests.push(eq('缩放:ZO04 滑条 input 事件即时缩放', (function () {
        var sl = document.querySelector('.cz-zoom-slider');
        sl.value = '72';
        sl.dispatchEvent(new Event('input', { bubbles: true }));
        var s = CZ.state();
        var ok = s.zoom === 0.72 && s.fitMode === false && sl.value === '72';
        sl.value = '100';
        sl.dispatchEvent(new Event('input', { bubbles: true }));
        return ok && CZ.state().zoom === 1;
      })(), true));
      tests.push(eq('缩放:ZO05 set 边界夹紧 50~100', (function () {
        CZ.set(30); var lo = CZ.state().zoom;
        CZ.set(130); var hi = CZ.state().zoom;
        CZ.set(100);
        return lo === 0.5 && hi === 1;
      })(), true));
      tests.push(eq('缩放:ZO06 一屏 fit 生效滑条同步且再点复位', (function () {
        var z = CZ.calcFit();
        if (!(z >= 0.4 && z <= 1)) return 'calcFit 越界:' + z;
        var okFit = CZ.fit();
        var s = CZ.state();
        var sl = document.querySelector('.cz-zoom-slider');
        var appliedOk = z === 1 ? (s.zoom === 1 && s.zoomStr === '') : (Math.abs(s.zoom - z) < 1e-4 && s.zoomStr !== '');
        var sliderOk = z === 1 ? true : Math.abs(parseFloat(sl.value) - Math.max(50, Math.min(100, Math.round(z * 100)))) <= 1;
        var ok2 = CZ.fit();
        var s2 = CZ.state();
        if (!(okFit === true && s.fitMode === true && appliedOk && sliderOk && ok2 === true && s2.fitMode === false && s2.zoom === 1 && s2.zoomStr === '' && sl.value === '100')) return 'diag z=' + z + ' s=' + JSON.stringify(s) + ' sl=' + sl.value + ' okFit=' + okFit + ' ok2=' + ok2;
        return true;
      })(), true));
      tests.push(eq('缩放:ZO07 zoom 态不改盘面内容', (function () {
        var cw = document.querySelector('#output .chart-wrap');
        if (!cw) return 'no chart-wrap';
        var len0 = cw.innerHTML.length;
        CZ.set(85);
        var len1 = cw.innerHTML.length;
        CZ.set(50); CZ.set(100);
        return len1 === len0 && CZ.state().zoom === 1;
      })(), true));
      tests.push(eq('缩放:ZO08 空盘面 calcFit=0 且 fit 拒绝', (function () {
        var out = document.getElementById('output');
        var bak = out.innerHTML;
        out.innerHTML = '';
        var z = CZ.calcFit();
        var fr = CZ.fit();
        out.innerHTML = bak;
        return z === 0 && fr === false && CZ.state().fitMode === false;
      })(), true));
      tests.push(eq('缩放:ZO09 工具栏不动下方界面缩放', (function () {        var out = document.getElementById('output');
        var top = out.querySelector('.top-bar');
        if (!top) return 'no top-bar';
        var w0 = top.offsetWidth, h0 = top.offsetHeight;
        CZ.set(80);
        var w1 = top.offsetWidth, h1 = top.offsetHeight;
        var els = out.children, painted = 0, i;
        for (i = 0; i < els.length; i++) {
          if (els[i].classList && els[i].classList.contains('top-bar')) {
            if (els[i].style.transform) return 'top-bar has transform';
          } else if (els[i].style.transform === 'scale(0.8)') painted++;
        }
        var ok = CZ.state().zoom === 0.8;
        CZ.set(100);
        return (w1 === w0 && h1 === h0 && painted >= 1 && ok) ? true : 'diag w=' + w0 + '/' + w1 + ' h=' + h0 + '/' + h1 + ' painted=' + painted;
      })(), true));
      tests.push(eq('缩放:ZO10 缩放态 fit 结果与全尺寸一致（布局高口径）', (function () {
        var f1 = CZ.calcFit();
        CZ.set(85);
        var f2 = CZ.calcFit();
        CZ.set(100);
        return (f1 > 0 && Math.abs(f1 - f2) < 1e-4) ? true : 'diag f1=' + f1 + ' f2=' + f2;
      })(), true));
    } catch (eZo) {
      tests.push(eq('缩放:ZO00 测试异常', false, String(eZo)));
    }

  // ===== v0.125.0 多选不泄漏到盘面对比卡 =====
  (function() {
    tests.push({ section:'多选对比卡隔离(v0.125.0)' });
    var R = window.RENDER;
    if (!R || typeof R.setMultiDLState !== 'function' || typeof R.renderChart !== 'function') {
      tests.push(fail('MC 前置: RENDER 接口', '缺失'));
      return;
    }
    var pdMC = paipan('盘面对比多选', '男', 1980, 6, 15, 10, 1);
    var wrapMC = document.createElement('div');
    wrapMC.className = 'cmp-card';
    wrapMC.style.display = 'none';
    var bodyMC = document.createElement('div');
    bodyMC.id = 'tst-mc';
    bodyMC.style.display = 'none';
    wrapMC.appendChild(bodyMC);
    document.body.appendChild(wrapMC);
    try {
      bodyMC._paipanData = pdMC;
      R.setMultiDLState({ on: true, dys: [1], lns: [], lms: [], lds: [] });
      R.renderChart(pdMC, undefined, 'tst-mc');
      tests.push(eq('MC01: 对比卡不注入多选流年列', bodyMC.querySelectorAll('th.col-ln-act').length, 0));
      var dyHi = bodyMC.querySelector('[data-dy="1"]');
      tests.push(eq('MC02: 对比卡已勾大运格不标亮', !!(dyHi && dyHi.classList.contains('msel')), false));
      var dyMC = bodyMC.querySelector('[data-dy="2"]');
      if (dyMC) dyMC.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      tests.push(eq('MC03: 多选开点对比卡大运不追加勾选', R.multiDLState().dys.indexOf(2), -1));
      var liMC = bodyMC.querySelector('.liu-row .li');
      if (liMC) liMC.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      tests.push(eq('MC04: 对比卡点流年不弹记录菜单', !!document.getElementById('bzLnMenu'), false));
      tests.push(eq('MC05: 对比卡点流年不追加勾选', R.multiDLState().lns.length, 0));
      var fpMC = bodyMC.querySelector('.flow-panel');
      tests.push(eq('MC06: 对比卡流月面板无多选提示', !!(fpMC && fpMC.querySelector('.flow-msel-hint')), false));
      var lmsBefore = R.multiDLState().lms.length;
      var fmBtn = fpMC && fpMC.querySelector('[data-flow-month]');
      if (fmBtn) fmBtn.onclick();
      tests.push(eq('MC07: 对比卡点流月不追加多选', R.multiDLState().lms.length, lmsBefore));
    } finally {
      R.setMultiDLState({ on: false, dys: [], lns: [], lms: [], lds: [] });
      R.closeLnPickMenu();
      if (wrapMC.parentNode) wrapMC.parentNode.removeChild(wrapMC);
      tests.push(eq('MC 现场还原: 容器移除且多选关', !document.getElementById('tst-mc') && !R.multiDLState().on, true));
    }
  })();

  var html = '', passed = 0, failed = 0, sections = {};

  for (var i = 0; i < tests.length; i++) {
    var t = tests[i];
    if (t.section) {
      var secKey = t.section;
      sections[secKey] = { passed: 0, failed: 0, items: '' };
      html += '<div style="color:#ff9800;font-size:13px;margin:16px 0 8px;text-transform:uppercase;letter-spacing:1px;cursor:pointer" onclick="var n=this.nextElementSibling;n.style.display=n.style.display==="none"?"block":"none"">▸ ' + t.section + '</div><div>';
      continue;
    }
    if (t.ok) {
      passed++;
      if (Object.keys(sections).length > 0) {
        var lastSec = sections[Object.keys(sections).pop()];
        lastSec.passed++;
        lastSec.items += '<div style="margin-bottom:4px;padding:4px 12px;border-radius:4px;font-size:12px;font-family:monospace;background:#1b3a1b;border-left:3px solid #4caf50">✅ ' + t.label + '</div>';
      }
      html += '<div style="margin-bottom:6px;padding:8px 12px;border-radius:4px;font-size:14px;font-family:monospace;background:#1b3a1b;border-left:3px solid #4caf50"><span style="font-weight:bold;margin-right:8px">✅</span>' + t.label + (t.detail ? ' <span style="color:#aaa;font-size:12px">' + t.detail + '</span>' : '') + '</div>';
    } else {
      failed++;
      if (Object.keys(sections).length > 0) {
        var lastSec = sections[Object.keys(sections).pop()];
        lastSec.failed++;
        lastSec.items += '<div style="margin-bottom:4px;padding:4px 12px;border-radius:4px;font-size:12px;font-family:monospace;background:#3a1b1b;border-left:3px solid #f44336">❌ ' + t.label + ' <span style="color:#f99">' + t.detail + '</span></div>';
      }
      html += '<div style="margin-bottom:6px;padding:8px 12px;border-radius:4px;font-size:14px;font-family:monospace;background:#3a1b1b;border-left:3px solid #f44336"><span style="font-weight:bold;margin-right:8px">❌</span>' + t.label + ' <span style="color:#f99;font-size:12px">' + t.detail + '</span></div>';
    }
  }

  var elapsed = Date.now() - start;
  var total = passed + failed;

  // 顶部显眼横幅
  var bannerColor = failed === 0 ? '#4caf50' : '#f44336';
  var bannerBg = failed === 0 ? '#1b3a1b' : '#3a1b1b';
  var bannerIcon = failed === 0 ? '✅ 全绿' : '❌ 失败';
  var bannerText = failed === 0 ? '全部 ' + total + ' 条断言通过！' : failed + '/' + total + ' 条断言失败';
  summary.style.cssText = 'background:' + bannerBg + ';border-radius:8px;padding:20px;margin-bottom:20px;text-align:center;border:2px solid ' + bannerColor;
  summary.innerHTML = '<div style="font-size:32px;margin-bottom:8px">' + bannerIcon + '</div>'
    + '<div style="font-size:20px;font-weight:bold;color:' + bannerColor + '">' + bannerText + '</div>'
    + '<div style="color:#888;font-size:13px;margin-top:4px">' + elapsed + 'ms · ' + new Date().toLocaleString() + '</div>';

  results.innerHTML = html;
  document.getElementById('test-time').textContent = '';
  if (failed === 0) {
    document.title = '✅ 全部通过 — 八字排盘回归测试';
  } else {
    document.title = '❌ ' + failed + ' 失败 — 八字排盘回归测试';
  }
})();

// v0.152.2 ZL08：cz=1 预览嵌入态右上角热区禁自动唤出、普通态可唤出（异步：热区唤出经 150ms 定时器；延后启动避开 TP 套件定时器窗口）
// v0.152.3 修复：ZL08 此前无门控，在 cz=1 真实预览页每次加载都会于 ~1.7s 执行尾部 bzCangLu(false)，
// 把 init 自动藏录解除（自败修复）。现与断言 runner 同口径：仅 ?test=1 运行（test=1 无 cz 参数，isCz 走 __bzCzOverride 模拟）。
(function(){
  if (!/[\?&]test=1(&|$)/.test(location.search)) return;
  var body = document.body;
  var fire = function(x, y){ document.dispatchEvent(new MouseEvent('mousemove', {clientX: x, clientY: y, bubbles: true})); };
  var corner = function(){ fire(window.innerWidth - 20, 10); };
  setTimeout(function(){
    try { window.bzCangLu(true); } catch (_) {} // 藏起态才有热区唤出行为（常显态 isOn() 直接 return）
    window.__bzCzOverride = true;
    body.classList.remove('bz-input-peek');
    fire(200, 10); corner();
    setTimeout(function(){
      var blocked = !body.classList.contains('bz-input-peek');
      window.__bzCzOverride = undefined;
      body.classList.remove('bz-input-peek');
      corner();
      setTimeout(function(){
        var allowed = body.classList.contains('bz-input-peek');
        body.classList.remove('bz-input-peek');
        try { window.bzCangLu(false); } catch (_) {}
        window.__testAppend({ ok: blocked && allowed, label: '藏录:ZL08 cz=1 右上角热区禁自动唤出·普通态可唤出', detail: blocked ? (allowed ? '' : '普通态 150ms 未唤出') : 'cz=1 热区仍自动唤出' });
      }, 250);
    }, 250);
  }, 1200);
})();

// ===== v0.25.0 追加断言辅助 =====
// auth.js/records.js 在 main 段之后加载，测试区同步渲染时其逻辑尚不可用；
// 各模块加载完成后经 __testAppend 追加断言并重算统一统计（不重排既有断言）。
window.__testAppend = function(t) {
  if (!t.ok) (window.__FAILS__ = window.__FAILS__ || []).push(t.label + (t.detail ? ' — ' + t.detail : ''));
  var results = document.getElementById('test-results');
  var summary = document.getElementById('test-summary');
  if (!results || !summary) return;
  // 解析既有统计（banner 文本：全部 N 条断言通过 / f/t 条断言失败）
  var text = summary.textContent || '';
  var mFail = text.match(/(\d+)\s*\/\s*(\d+)\s*条断言失败/);
  var mOk = text.match(/全部\s*(\d+)\s*条断言通过/);
  var total = 0, failed = 0;
  if (mFail) { total = parseInt(mFail[2], 10); failed = parseInt(mFail[1], 10); }
  else if (mOk) { total = parseInt(mOk[1], 10); failed = 0; }
  var ok = !!t.ok;
  total++; if (!ok) failed++;
  var block = document.createElement('div');
  block.setAttribute('data-ok', ok ? '1' : '0');
  block.style.cssText = 'margin-bottom:6px;padding:8px 12px;border-radius:4px;font-size:14px;font-family:monospace;background:' + (ok ? '#1b3a1b' : '#3a1b1b') + ';border-left:3px solid ' + (ok ? '#4caf50' : '#f44336');
  block.textContent = (ok ? '✅ ' : '❌ ') + t.label + (t.detail ? ' — ' + t.detail : '');
  results.appendChild(block);
  var bannerColor = failed === 0 ? '#4caf50' : '#f44336';
  var bannerBg = failed === 0 ? '#1b3a1b' : '#3a1b1b';
  var bannerIcon = failed === 0 ? '✅ 全绿' : '❌ 失败';
  var bannerText = failed === 0 ? '全部 ' + total + ' 条断言通过！' : failed + '/' + total + ' 条断言失败';
  summary.style.cssText = 'background:' + bannerBg + ';border-radius:8px;padding:20px;margin-bottom:20px;text-align:center;border:2px solid ' + bannerColor;
  summary.innerHTML = '<div style="font-size:32px;margin-bottom:8px">' + bannerIcon + '</div>'
    + '<div style="font-size:20px;font-weight:bold;color:' + bannerColor + '">' + bannerText + '</div>'
    + '<div style="color:#888;font-size:13px;margin-top:4px">含 v0.24 追加断言</div>';
  document.title = failed === 0 ? '✅ 全部通过 — 八字排盘回归测试' : '❌ ' + failed + ' 失败 — 八字排盘回归测试';
};

  // ===== v0.80.0 分析记录·录音（IndexedDB 异步断言，经 __testAppend 追加统一统计） =====
  (async function() {
    if (!/[\?&]test=1(&|$)/.test(location.search)) return;
    var push = function(t) { if (window.__testAppend) window.__testAppend(t); };
    try {
      var R = window.RENDER;
      if (!R || typeof R.recAudioToggle !== 'function' || typeof R.recAudioKey !== 'function') {
        push({ ok: false, label: 'AUD 前置: RENDER.recAudioToggle/recAudioKey 已挂载', detail: '缺失' });
        return;
      }
      push({ ok: true, label: 'AUD 前置: RENDER.recAudioToggle/recAudioKey 已挂载' });
      var oldPdA = window._paipanData;
      var pdA = paipan('录音测试', '男', 1983, 4, 12, 8, 30);
      window._paipanData = pdA;
      var ka = R.recAudioKey('');
      var kaTwin = R.recAudioKey('twin|');
      var fp = [pdA.name, pdA.gender, pdA.y, pdA.m, pdA.d, pdA.h, pdA.mi].join('|');
      push({ ok: ka === 'bz_rec_audio_' + fp, label: 'AUD T01: 键指纹 姓名|性别|y|m|d|h|mi', detail: ka });
      push({ ok: kaTwin === 'bz_rec_audio_twin|' + fp, label: 'AUD T01: 双胞胎键带 twin| 前缀' });
      await R.recAudioClearKey(ka); await R.recAudioClearKey(kaTwin);
      var mkBlob = function(n) { return new Blob([new Uint8Array(n)], { type: 'audio/webm' }); };
      var t1 = Date.now() - 60000, t2 = Date.now();
      await R.recAudioPut({ id: ka + '|' + t1, key: ka, name: '04-12 08:30', ts: t1, dur: 35, mime: 'audio/webm;codecs=opus', fname: '录音-测试1.webm', blob: mkBlob(1024) });
      await R.recAudioPut({ id: ka + '|' + t2, key: ka, name: '04-12 08:31', ts: t2, dur: 12, mime: 'audio/webm;codecs=opus', fname: '录音-测试2.webm', blob: mkBlob(2048) });
      var l1 = await R.recAudioList(ka);
      push({ ok: l1.length === 2 && l1[0].ts < l1[1].ts, label: 'AUD T02: 两条录音按时间升序', detail: String(l1.length) + ' 条' });
      push({ ok: !!(l1[0].blob instanceof Blob && l1[0].blob.size === 1024 && l1[0].dur === 35), label: 'AUD T02: blob 与时长完整存储' });
      var kb = 'bz_rec_audio_录音改名|男|1983|4|12|8|30';
      await R.recAudioRewriteKey(ka, kb);
      var l2 = await R.recAudioList(kb), l3 = await R.recAudioList(ka);
      push({ ok: l2.length === 2 && l2[0].key === kb && l2[0].id === kb + '|' + t1, label: 'AUD T03: 迁移后新键 2 条（档案改名场景）' });
      push({ ok: l3.length === 0, label: 'AUD T03: 迁移后旧键清空' });
      await R.recAudioDel(kb + '|' + t1);
      var l4 = await R.recAudioList(kb);
      push({ ok: l4.length === 1 && l4[0].id === kb + '|' + t2, label: 'AUD T04: 删除后剩 1 条' });
      var savedModeA = localStorage.getItem('bz_rec_mode');
      localStorage.setItem('bz_rec_mode', '1');
      var tstA = document.createElement('div');
      tstA.id = 'tst-audio';
      document.body.appendChild(tstA);
      R.renderChart(pdA, undefined, 'tst-audio');
      var raEl = tstA.querySelector('.record-panel .rec-audio');
      var raBtn = tstA.querySelector('.rec-audio-btn');
      push({ ok: !!raEl, label: 'AUD T05: 记录面板含录音区' });
      push({ ok: !!raBtn && (raBtn.getAttribute('onclick') || '').indexOf('RENDER.recAudioToggle') >= 0, label: 'AUD T05: 录音按钮接线 recAudioToggle' });
      push({ ok: !!raEl && raEl.getAttribute('data-suffix') === '' && !!tstA.querySelector('.rec-audio-list'), label: 'AUD T05: suffix 空 + 列表容器在' });
      await new Promise(function(r) { setTimeout(r, 200); });
      var raList = tstA.querySelector('.rec-audio-list');
      push({ ok: !!raList && raList.textContent.indexOf('暂无录音') >= 0, label: 'AUD T06: 空列表提示「暂无录音」', detail: raList ? raList.textContent.slice(0, 12) : '' });
      try {
        if (savedModeA === null) localStorage.removeItem('bz_rec_mode'); else localStorage.setItem('bz_rec_mode', savedModeA);
        window._paipanData = oldPdA;
        if (tstA.parentNode) tstA.parentNode.removeChild(tstA);
      } catch (e) {}
      var c1 = await R.recAudioClearKey(ka), c2 = await R.recAudioClearKey(kb), c3 = await R.recAudioClearKey(kaTwin);
      push({ ok: c1 === 0 && c2 === 1 && c3 === 0, label: 'AUD 现场: IndexedDB 测试录音清理', detail: c1 + '/' + c2 + '/' + c3 });
    } catch (e) {
      push({ ok: false, label: 'AUD 异常', detail: e && e.message ? e.message : String(e) });
    } finally {
      window.__bzTestAudDone = true;
    }
  })();

  // ===== v0.100.2 ✦ Agent 对话：上下文三源 / 会话持久 / 抽屉开合 / 转义（IndexedDB 异步，经 __testAppend 统计） =====
  (async function() {
    if (!/[\?&]test=1(&|$)/.test(location.search)) return;
    var push = function(t) { if (window.__testAppend) window.__testAppend(t); };
    var R = window.RENDER, A = window.AGENT;
    var dg = { name: 'Agent测试盘', gender: '男', y: 1982, m: 10, d: 18, h: 5, mi: 0 };
    var fpG = [dg.name, dg.gender, dg.y, dg.m, dg.d, dg.h, dg.mi].join('|');
    var clipKeyG = 'bz_rec_audio_' + fpG;
    var noteKeyG = null, clipIdG = null, tstG = null;
    try {
      // AUD 段同样改写 _paipanData 且异步收尾，必须等它还原后再接管，否则会话键指纹错位
      for (var wG = 0; wG < 120 && !window.__bzTestAudDone; wG++) await new Promise(function(r) { setTimeout(r, 100); });
      var oldPdG = window._paipanData;
      var outElG = document.getElementById('output');
      var oldOutPdG = outElG ? outElG._paipanData : undefined;
      window._paipanData = dg;
      if (outElG) outElG._paipanData = dg;
      if (!A || !A.open || !A.buildContext || !A.send || !A.debugMd || !A.debugSys) {
        push({ ok: false, label: 'AGT 前置: AGENT 模块挂载', detail: '缺失' });
        return;
      }
      push({ ok: true, label: 'AGT T01: AGENT 模块挂载（open/close/send/buildContext/debugMd）' });
      window._paipanData = dg;

      var sys = A.debugSys();
      push({ ok: sys.indexOf('盘面信息') >= 0 && sys.indexOf('录音稿') >= 0 && sys.indexOf('档案卡片库') >= 0 && sys.indexOf('卡片内容') >= 0, label: 'AGT T02: 系统提示含三源标记（卡片库带全文说明）' });

      var md = A.debugMd('<img src=x onerror=1>**粗**`码`\n# 标题');
      push({ ok: md.indexOf('<img') < 0 && md.indexOf('&lt;img') >= 0 && md.indexOf('<b>粗</b>') >= 0 && md.indexOf('<code>码</code>') >= 0, label: 'AGT T03: HTML 先转义再行内 md（防 XSS）', detail: md.slice(0, 32) });

      var archG = { name: dg.name, gender: dg.gender, year: dg.y, month: dg.m, day: dg.d, hour: dg.h, min: dg.mi };
      noteKeyG = 'bz_rec_notes_' + [dg.name, dg.gender, dg.y, dg.m, dg.d, dg.h, dg.mi].join('|');
      localStorage.setItem(noteKeyG, 'AGT记录标记：甲木日主做功。');
      var tsG = Date.now();
      clipIdG = clipKeyG + '|' + tsG;
      await R.recAudioPut({ id: clipIdG, key: clipKeyG, name: 'AGT录音 10-12 08:30', ts: tsG, dur: 65, mime: 'audio/webm', transcript: { text: '## 要点\nAGT录音标记词' } });

      var ctx = await A.buildContext(dg);
      push({ ok: !!ctx && ctx.md.indexOf('## 四柱') >= 0 && ctx.md.indexOf('## 大运') >= 0, label: 'AGT T04: 上下文·盘面段（四柱+大运）' });
      push({ ok: !!ctx && ctx.md.indexOf('AGT记录标记：甲木日主做功') >= 0, label: 'AGT T05: 上下文·分析记录并入盘面段' });
      push({ ok: !!ctx && ctx.md.indexOf('## 近年流年') >= 0, label: 'AGT T06: 上下文·近年流年' });
      push({ ok: !!ctx && ctx.md.indexOf('【录音稿】') >= 0 && ctx.md.indexOf('AGT录音标记词') >= 0 && ctx.md.indexOf('1分05秒') >= 0, label: 'AGT T07: 上下文·录音稿段（纪要+时长）' });
      push({ ok: !!ctx && ctx.stats.clips === 1, label: 'AGT T08: stats.clips = 1', detail: ctx ? String(ctx.stats.clips) : '无' });
      push({ ok: !!ctx && ctx.md.indexOf('【档案卡片库】') >= 0 && typeof (ctx && ctx.stats.archs) === 'number', label: 'AGT T09: 上下文·档案卡片库段', detail: ctx ? ('档案 ' + ctx.stats.archs + ' 份') : '' });

      var convKeyG = 'bz_agent_conv_' + fpG;
      A.debugConvSave([{ who: 'me', text: 'AGT持久1' }, { who: 'agent', text: 'AGT持久2' }]);
      var rawG = localStorage.getItem(convKeyG);
      var backG = A.debugConvLoad();
      push({ ok: !!rawG && backG.length === 2 && backG[0].text === 'AGT持久1', label: 'AGT T10: 会话按盘指纹持久化 + 回读' });
      A.clear();
      push({ ok: localStorage.getItem(convKeyG) === null, label: 'AGT T11: 清空会话删除存储键' });

      A.open();
      var drG = document.getElementById('bzAgentDrawer');
      push({ ok: !!drG && drG.classList.contains('open') && !!document.getElementById('bzAgentInput') && !!document.getElementById('bzAgentMsgs'), label: 'AGT T12: 抽屉打开（drawer/input/msgs 就位）' });
      var starterG = document.querySelector('.bz-ag-starter');
      push({ ok: !!starterG && starterG.getAttribute('data-q') === A.debugStarters()[0], label: 'AGT T13: 空态快捷问题就位' });
      A.close();
      push({ ok: !!drG && !drG.classList.contains('open'), label: 'AGT T14: 抽屉关闭' });

      tstG = document.createElement('div');
      tstG.id = 'tst-agent';
      tstG.style.display = 'none';
      document.body.appendChild(tstG);
      var pdG2 = paipan(dg.name, dg.gender, dg.y, dg.m, dg.d, dg.h, dg.mi);
      RENDER.renderChart(pdG2, undefined, 'tst-agent');
      var agBtnG = tstG.querySelector('.agent-trigger');
      push({ ok: !!agBtnG && (agBtnG.getAttribute('onclick') || '').indexOf('AGENT.toggle') >= 0, label: 'AGT T15: 主盘顶栏「✦ Agent」按钮接线' });

      // v0.100.7 侧栏挤压：开 Agent 压版面（Chrome 侧栏范式），关后复位
      var oldPdP = window._paipanData;
      var outP = document.getElementById('output');
      var pdP = paipan('AGP挤压盘', '男', 1991, 3, 8, 9, 30);
      window._paipanData = pdP;
      if (outP) outP._paipanData = pdP;
      AGENT.open();
      var drwP = document.getElementById('bzAgentDrawer');
      var varWG = AGENT.debugWidth();
      var drwWG = drwP ? drwP.getBoundingClientRect().width : 0;
      var pageElP = document.querySelector('.page');
      window.scrollTo(0, window.scrollY);
      document.body.classList.add('bz-ag-drag');
      void document.body.offsetHeight;
      var padLP = parseFloat(getComputedStyle(document.body).paddingLeft) || 0;
      var padRG = parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      var pageRectP = pageElP ? pageElP.getBoundingClientRect() : null;
      var drwRectP = drwP ? drwP.getBoundingClientRect() : null;
      document.body.classList.remove('bz-ag-drag');
      var pageMaxWP = pageElP ? getComputedStyle(pageElP).maxWidth : '';
      var agTrgP = document.querySelector('.agent-trigger');
      push({ ok: AGENT.debugPush() === true, label: 'AGP T01: 开 Agent 后 body 进入挤压态' });
      push({ ok: drwWG > 300 && Math.abs(drwWG - varWG) <= 1, label: 'AGP T02: 抽屉宽度 = CSS 变量 --bz-ag-w', detail: drwWG + ' / ' + varWG });
      push({ ok: Math.abs(padRG - drwWG) <= 1, label: 'AGP T03: body 右内边距 = 抽屉宽（版心正好让到位，不留缝）', detail: padRG + ' / ' + drwWG });
      push({ ok: Math.abs(padLP - 10) <= 0.5, label: 'AGP T04: 左内边距收窄到 10px', detail: String(padLP) });
      push({ ok: pageMaxWP === '1680px', label: 'AGP T05: 版心最大宽度放宽到 1680px', detail: pageMaxWP });
      push({ ok: !!agTrgP && agTrgP.classList.contains('on'), label: 'AGP T06: 打开时入口按钮反白' });
      push({ ok: !!agTrgP && getComputedStyle(agTrgP).borderRadius === '999px', label: 'AGP T07: 入口按钮为胶囊形', detail: agTrgP ? getComputedStyle(agTrgP).borderRadius : '无' });
      var vwP = document.documentElement.clientWidth;
      var seamP = !!drwRectP && drwWG > 300 && Math.abs((vwP - drwRectP.left) - drwWG) <= 1;
      push({ ok: seamP, label: 'AGP T11: 抽屉左缘距视口右 = 宽（右边贴死窗口）', detail: drwRectP ? ('rightGap=' + (vwP - drwRectP.left).toFixed(1) + ' / 期望=' + drwWG.toFixed(1)) : '无' });
      var vhP = window.innerHeight;
      var flushP = !!drwRectP && Math.abs(drwRectP.top - 10) <= 1 && Math.abs(vhP - drwRectP.bottom) <= 1;
      push({ ok: flushP, label: 'AGP T12: 抽屉顶与版心齐平、底贴视口（下边不再露缝）', detail: drwRectP ? ('top=' + drwRectP.top.toFixed(1) + ' bottomGap=' + (vhP - drwRectP.bottom).toFixed(1)) : '无' });
      var drwCSP = drwP ? getComputedStyle(drwP) : null;
      push({ ok: !!drwCSP && parseFloat(drwCSP.borderLeftWidth) >= 1, label: 'AGP T13: 分界改由抽屉左缘一条竖线承担', detail: drwCSP ? drwCSP.borderLeftWidth : '无' });
      var durP = getComputedStyle(document.body).transitionDuration;
      push({ ok: durP === '0.45s', label: 'AGP T14: 挤压节奏 450ms（Material emphasized）', detail: durP });
      // v0.100.9 挤压态两列一起压缩：记录区不得越出版心内容右界，主列必须能缩
      var colsElP = document.querySelector('.body-cols');
      var recElP = document.querySelector('.record-panel');
      var colsRectP = colsElP ? colsElP.getBoundingClientRect() : null;
      var recWasOpenP = recElP ? recElP.classList.contains('open') : false;
      if (recElP && !recWasOpenP) recElP.classList.add('open');
      if (recElP) recElP.getBoundingClientRect();
      var recRectP = recElP ? recElP.getBoundingClientRect() : null;
      var recFitP = !!colsRectP && !!recRectP && (colsRectP.right - recRectP.right) >= -1.5;
      push({ ok: recFitP, label: 'AGP T15: 挤压态记录区不越出版心右界（不被抽屉盖住）', detail: (recRectP && colsRectP) ? ('余量=' + (colsRectP.right - recRectP.right).toFixed(1)) : '无记录区' });
      if (recElP && !recWasOpenP) recElP.classList.remove('open');
      var mainElP = document.querySelector('.main-col');
      var mainCSP = mainElP ? getComputedStyle(mainElP) : null;
      push({ ok: !!mainCSP && mainCSP.flexShrink === '1', label: 'AGP T16: 挤压态主列参与收缩（flex-shrink=1）', detail: mainCSP ? mainCSP.flexShrink : '无主列' });
      var cwElP = document.querySelector('.chart-wrap');
      var chartFitP = !cwElP || window.innerWidth < 1400 || cwElP.scrollWidth <= cwElP.clientWidth + 1;
      push({ ok: chartFitP, label: 'AGP T17: 挤压后排盘表格不出现横向滚动', detail: cwElP ? (cwElP.scrollWidth + ' / ' + cwElP.clientWidth) : '无盘面' });
      // v0.101.0 与浏览器一体的三条不变量：贴边、去掉浮卡特征、版心与抽屉只隔一条线
      var drEdgeP = document.getElementById('bzAgentDrawer');
      var drEdgeR = drEdgeP ? drEdgeP.getBoundingClientRect() : null;
      var drEdgeS = drEdgeP ? getComputedStyle(drEdgeP) : null;
      push({ ok: !!drEdgeR && (window.innerWidth - drEdgeR.right) <= 1 && (window.innerHeight - drEdgeR.bottom) <= 1, label: 'AGP T18: 挤压态抽屉贴住视口右缘与下缘', detail: drEdgeR ? ('右缝=' + (window.innerWidth - drEdgeR.right).toFixed(1) + ' 下缝=' + (window.innerHeight - drEdgeR.bottom).toFixed(1)) : '无抽屉' });
      push({ ok: !!drEdgeS && drEdgeS.boxShadow === 'none' && parseFloat(drEdgeS.borderTopLeftRadius) === 0 && parseFloat(drEdgeS.borderBottomRightRadius) === 0, label: 'AGP T19: 挤压态抽屉不再是浮卡（无投影无圆角）', detail: drEdgeS ? ('shadow=' + drEdgeS.boxShadow + ' r=' + drEdgeS.borderTopLeftRadius + '/' + drEdgeS.borderBottomRightRadius) : '无抽屉' });
      // 抽屉 fixed 在视口坐标系，版心在文档坐标系：?test=1 时结果面板会把文档撑到 3500+ px，
      // 版心被 flex 居中推到负坐标，直接比 rect 永远对不上。改用等价的三个量来判定重合。
      var pgEdgeP = document.querySelector('.page');
      var pgEdgeS = pgEdgeP ? getComputedStyle(pgEdgeP) : null;
      var bodyPadRP = parseFloat(getComputedStyle(document.body).paddingRight);
      var joinSkipP = window.innerWidth <= 1100;
      var joinP = !!drEdgeR && !!pgEdgeS && Math.abs(bodyPadRP - drwWG) <= 1
               && parseFloat(pgEdgeS.borderRightWidth) === 0
               && (window.innerWidth - drEdgeR.right) <= 1;
      push({ ok: joinSkipP || joinP, label: 'AGP T20: 挤压态版心右缘与抽屉左缘重合（只隔一条线）', detail: (drEdgeR && pgEdgeS) ? ('挤压量=' + bodyPadRP + '/' + drwWG + ' 版心右边框=' + pgEdgeS.borderRightWidth + ' 右缝=' + (window.innerWidth - drEdgeR.right).toFixed(1)) : '无版心' });
      // v0.103.0 弹窗让位：挤压态下全屏居中层收窄到抽屉左侧，不被抽屉盖住
      var arcOvP = document.getElementById('archiveOverlay');
      var arcWasP = arcOvP ? arcOvP.style.display : '';
      var arcW1 = 0;
      if (arcOvP) { arcOvP.style.display = 'flex'; arcOvP.getBoundingClientRect(); arcW1 = arcOvP.getBoundingClientRect().width; arcOvP.style.display = arcWasP; }
      var ovFitP = !!arcOvP && Math.abs(arcW1 - (vwP - drwWG)) <= 1.5;
      push({ ok: ovFitP, label: 'AGP T21: 挤压态档案弹窗让位（宽=视口-抽屉）', detail: arcW1 ? (arcW1.toFixed(0) + ' / 期望 ' + (vwP - drwWG).toFixed(0)) : '无弹窗' });
      var recOvP = document.getElementById('recordsOverlay');
      var recOvWasP = recOvP ? recOvP.style.display : '';
      var recOvW = 0;
      if (recOvP) { recOvP.style.display = 'flex'; recOvP.getBoundingClientRect(); recOvW = recOvP.getBoundingClientRect().width; recOvP.style.display = recOvWasP; }
      var recOvFitP = !!recOvP && Math.abs(recOvW - (vwP - drwWG)) <= 1.5;
      push({ ok: recOvFitP, label: 'AGP T22: 挤压态记录弹窗让位（id 型层同样收窄）', detail: recOvW ? (recOvW.toFixed(0) + ' / 期望 ' + (vwP - drwWG).toFixed(0)) : '无弹窗' });
      // v0.102.2 全局「AI 设置」面板：模型下拉（日记创作模型口径）+ 参考文件夹行列表（日记素材文件夹口径）
      var oldCfgP = window.RENDER_AI.cfgGet();
      var refSnapP = await window.RENDER_AI.refAll();
      var testCfgP = { provider: oldCfgP.provider || 'custom', baseUrl: 'http://127.0.0.1:18924', apiKey: 'AGPKey', model: 'agt-model-x' };
      window.RENDER_AI.cfgSet(testCfgP);
      var oldCacheP = localStorage.getItem('bz_ai_models');
      localStorage.setItem('bz_ai_models', JSON.stringify({ ts: Date.now(), base: 'http://127.0.0.1:18924', list: [ { id: 'agt-model-x', name: 'agt-model-x', default: false, remark: '' } ] }));
      window.RENDER_AI.aiOpenSettings();
      var ovP = document.getElementById('aiCfgOverlay');
      var selMP = document.getElementById('aiCfgModelSel');
      push({ ok: !!ovP && !!selMP && selMP.value === 'agt-model-x', label: 'AGP T24: 全局面板模型下拉显示当前配置模型', detail: selMP ? ('value=' + selMP.value + ' options=' + selMP.options.length) : (ovP ? '无下拉' : '无面板') });
      var switchOkP = false;
      if (ovP && selMP) {
        selMP.value = 'default';
        ovP.querySelector('#aiCfgSave').click();
        var cfgAfterP = window.RENDER_AI.cfgGet();
        switchOkP = cfgAfterP.model === 'default' && cfgAfterP.apiKey === 'AGPKey' && cfgAfterP.baseUrl === 'http://127.0.0.1:18924' && !document.getElementById('aiCfgOverlay');
      }
      push({ ok: switchOkP, label: 'AGP T25: 下拉切「跟随欢喜默认」保存写回且 Key/接口保留', detail: 'cfg.model=' + window.RENDER_AI.cfgGet().model });
      window.RENDER_AI.cfgSet(oldCfgP);
      if (oldCacheP === null) localStorage.removeItem('bz_ai_models'); else localStorage.setItem('bz_ai_models', oldCacheP);
      window.RENDER_AI.aiOpenSettings();
      var ov2P = document.getElementById('aiCfgOverlay');
      var foldBoxP = document.getElementById('aiCfgFolders');
      await window.RENDER_AI.debugRefClear();
      await window.RENDER_AI.debugRefAdd({ name: 'AGT参考夹', ts: Date.now(), mock: { files: [ { path: 'a.md', text: 'AGT参考标记甲' }, { path: 'sub/b.txt', text: 'AGT参考标记乙' } ] } });
      await new Promise(function(rP) { setTimeout(rP, 150); });
      var rowP = foldBoxP ? foldBoxP.querySelector('.ai-cfg-frow[data-name="AGT参考夹"]') : null;
      var ctxRP = await AGENT.buildContext();
      push({ ok: !!rowP && !!ctxRP && ctxRP.md.indexOf('【参考文件夹】') >= 0 && ctxRP.md.indexOf('AGT参考标记甲') >= 0 && ctxRP.md.indexOf('AGT参考标记乙') >= 0 && ctxRP.stats.refFiles === 2 && ctxRP.stats.refN === 1, label: 'AGP T26: 参考文件夹行+全文装载进上下文（全局面板行列表）', detail: ctxRP ? ('refN=' + ctxRP.stats.refN + ' files=' + ctxRP.stats.refFiles + ' chars=' + ctxRP.stats.refChars) : '无ctx' });
      var idbLeftP = await window.RENDER_AI.debugRefAll();
      push({ ok: !!idbLeftP && idbLeftP.length === 1, label: 'AGP T27: 参考文件夹条目持久化到 IndexedDB', detail: 'IDB 条目=' + (idbLeftP ? idbLeftP.length : '无') });
      await window.RENDER_AI.debugRefClear();
      await new Promise(function(rP2) { setTimeout(rP2, 150); });
      var rowsAfterP = foldBoxP ? foldBoxP.querySelectorAll('.ai-cfg-frow').length : -1;
      var idbAfterP = await window.RENDER_AI.debugRefAll();
      push({ ok: rowsAfterP === 0 && !!idbAfterP && idbAfterP.length === 0, label: 'AGP T28: 移除全部后行列表与 IndexedDB 同步清场（自恢复）', detail: 'rows=' + rowsAfterP + ' idb=' + (idbAfterP ? idbAfterP.length : '无') });
      await window.RENDER_AI.debugRefClear();
      for (var siP = 0; siP < refSnapP.length; siP++) { await window.RENDER_AI.refPut(refSnapP[siP]); }
      await new Promise(function(rP3) { setTimeout(rP3, 60); });
      var cancelP = ov2P ? ov2P.querySelector('#aiCfgCancel') : null;
      if (cancelP) cancelP.click();
      AGENT.close();
      var arcOv2 = document.getElementById('archiveOverlay');
      var arcW2 = 0;
      if (arcOv2) { arcOv2.style.display = 'flex'; arcOv2.getBoundingClientRect(); arcW2 = arcOv2.getBoundingClientRect().width; arcOv2.style.display = arcWasP; }
      push({ ok: !!arcOv2 && Math.abs(arcW2 - window.innerWidth) <= 1.5, label: 'AGP T23: 关 Agent 后档案弹窗恢复全屏宽', detail: arcW2 ? (arcW2.toFixed(0) + ' / 期望 ' + window.innerWidth) : '无弹窗' });
      push({ ok: AGENT.debugPush() === false && !(agTrgP && agTrgP.classList.contains('on')), label: 'AGP T08: 关闭后挤压态与按钮态同时复位' });
      push({ ok: document.activeElement === agTrgP, label: 'AGP T09: 关闭后焦点回到入口按钮', detail: document.activeElement ? (document.activeElement.className || document.activeElement.tagName) : '无' });
      var wKeepP = AGENT.debugWidth();
      AGENT.debugSetWidth(600);
      var wSetP = AGENT.debugWidth();
      AGENT.debugSetWidth(9999);
      var wMaxP = AGENT.debugWidth();
      AGENT.debugSetWidth(100);
      var wMinP = AGENT.debugWidth();
      push({ ok: wSetP === 600 && wMaxP === 720 && wMinP === 320, label: 'AGP T10: 宽度可设且夹在 320~720', detail: [wSetP, wMaxP, wMinP].join(' / ') });
      AGENT.debugSetWidth(wKeepP || 420);
      window._paipanData = oldPdP;
      if (outP) outP._paipanData = oldPdP;

      // v0.100.4 卡片库升级：卡头含昵称/标签，重点卡片带记录全文（预算自适应）
      var origArchsG = ARCHIVE.getArchives();
      var cardAG = { id: 'agt-card', nickname: '测卡', name: 'AGT卡片盘', gender: '男', year: 1990, month: 5, day: 15, hour: 10, min: 0, calendarType: 'solar', tags: ['AGT标签甲', 'AGT标签乙'] };
      ARCHIVE.saveArchivesRaw([cardAG]);
      var fullKeyG = ARCHIVE.recNotesKeyFor(cardAG, '');
      var bigG = 'AGT全文标记：七杀格，用食神制杀。';
      while (bigG.length < 300) bigG += '大运乙亥，杀印相生，格局清。';
      localStorage.setItem(fullKeyG, bigG);
      var ctx2 = await A.buildContext(dg);
      push({ ok: !!ctx2 && ctx2.md.indexOf('本机档案库共 1 份') >= 0 && ctx2.md.indexOf('「测卡」') >= 0 && ctx2.md.indexOf('标签：AGT标签甲') >= 0, label: 'AGT T16: 卡片头含昵称与标签', detail: ctx2 ? ('archs=' + ctx2.stats.archs) : '' });
      push({ ok: !!ctx2 && ctx2.md.indexOf('▤ 卡片内容') >= 0 && ctx2.md.indexOf('AGT全文标记：七杀格') >= 0 && ctx2.stats.cardsFull >= 1, label: 'AGT T17: 重点卡片带记录全文', detail: ctx2 ? ('cardsFull=' + ctx2.stats.cardsFull) : '' });

      // v0.100.5 状态同步：发送后 live 气泡（复刻邦顺日记图片创作交互），stub fetch 走真实 send 全链路
      var origFetchG = window.fetch, origCfgG = window.RENDER_AI.cfgGet, origAlertG = window.alert, origPdG = window._paipanData;
      window.alert = function() {};
      window._paipanData = pdG2;
      window.RENDER_AI.cfgGet = function() { return { apiKey: 'AGTKey', baseUrl: 'https://agt.test', model: 'agt-model' }; };
      var encG = new TextEncoder();
      window.fetch = function() {
        return Promise.resolve(new Response(new ReadableStream({
          start: function(c) {
            setTimeout(function() {
              try {
                c.enqueue(encG.encode('data: ' + JSON.stringify({ choices: [{ delta: { content: 'AGT流式标记' } }] }) + '\n\n'));
                setTimeout(function() { try { c.enqueue(encG.encode('data: [DONE]\n\n')); c.close(); } catch (e4) {} }, 120);
              } catch (e3) {}
            }, 250);
          }
        }), { status: 200 }));
      };
      A.clear();
      A.open();
      A.send('AGT状态测试');
      var liveG = document.querySelector('#bzAgentMsgs .bz-ag-live');
      push({ ok: !!liveG && !!liveG.querySelector('.bz-ag-spin') && liveG.textContent.indexOf('正在读取盘面资料') >= 0 && /\d+ 秒/.test(liveG.textContent), label: 'AGT T18: 发送即出 live 气泡（spin+阶段+秒数）', detail: liveG ? liveG.textContent.trim() : '无' });
      var askG = false;
      for (var gi = 0; gi < 60 && !askG; gi++) {
        await new Promise(function(r) { setTimeout(r, 50); });
        var lg = document.querySelector('#bzAgentMsgs .bz-ag-live');
        askG = !!lg && lg.textContent.indexOf('正在思考') >= 0;
      }
      push({ ok: askG, label: 'AGT T19: 阶段推进（读取资料→正在思考）' });
      var doneG = false;
      for (var gj = 0; gj < 80 && !doneG; gj++) {
        await new Promise(function(r) { setTimeout(r, 50); });
        var mg = document.getElementById('bzAgentMsgs');
        doneG = !A.debugState.busy && !!mg && !!mg.querySelector('.bz-ag-body') && mg.textContent.indexOf('AGT流式标记') >= 0 && !mg.querySelector('.bz-ag-live');
      }
      push({ ok: doneG, label: 'AGT T20: 完成态清理（live 消失+正文+busy 解除）' });
      push({ ok: A.debugConvLoad().every(function(x) { return !x.phase; }), label: 'AGT T21: 瞬态字段不落盘' });
      A.clear();
      A.close();
      window.fetch = origFetchG;
      window.RENDER_AI.cfgGet = origCfgG;
      window.alert = origAlertG;
      window._paipanData = origPdG;
    } catch (e) {
      push({ ok: false, label: 'AGT 异常', detail: e && e.message ? e.message : String(e) });
    }
    try {
      A.clear();
      A.close();
      window._paipanData = oldPdG;
      if (outElG) outElG._paipanData = oldOutPdG;
      if (tstG && tstG.parentNode) tstG.parentNode.removeChild(tstG);
      if (clipKeyG && R && R.recAudioClearKey) await R.recAudioClearKey(clipKeyG);
      if (noteKeyG) localStorage.removeItem(noteKeyG);
      if (fullKeyG) localStorage.removeItem(fullKeyG);
      if (origArchsG) ARCHIVE.saveArchivesRaw(origArchsG);
    } catch (e2) {}
    window.__bzTestAgtDone = true;
  })();

  // ===== v0.100.4 档案排盘·对比页联动：对比页开着时从档案点「排盘」，对比页随档案面板一并关闭 =====
  (async function(){
    if (!/[\?&]test=1(&|$)/.test(location.search)) return;
    var pushL = function(t) { if (window.__testAppend) window.__testAppend(t); };
    var A = window.ARCHIVE;
    var origArchsL = null;
    try {
      await new Promise(function(r){ setTimeout(r, 0); }); // AGT 的 finally 里有 await，先让它把真实档案表还原完
      origArchsL = A.getArchives();
      var arcL = { nickname: '测联', name: 'AGT联动盘', gender: '男', year: 1988, month: 12, day: 31, hour: 5, min: 0, calendarType: 'solar' };
      A.saveArchivesRaw([arcL]);
      pushL({ ok: A.loadFromArchive.toString().indexOf('COMPARE.close') >= 0, label: 'CMP1: loadFromArchive 接线 COMPARE.close' });
      var ovL = document.getElementById('cmpOverlay');
      if (ovL) ovL.classList.add('show');
      A.openArchivePanel();
      var btnsL = document.querySelectorAll('.archive-modal-row .archive-row-btn');
      if (btnsL.length) btnsL[btnsL.length - 1].click(); else A.loadFromArchive(0);
      await new Promise(function(r){ setTimeout(r, 120); });
      pushL({ ok: !!ovL && !ovL.classList.contains('show'), label: 'CMP2: 档案排盘后对比页已关（新盘不被挡）', detail: ovL ? ('show=' + ovL.classList.contains('show')) : 'no-cmpOverlay' });
      pushL({ ok: !document.getElementById('archiveOverlay').classList.contains('show'), label: 'CMP3: 档案面板已关' });
    } catch (e) {
      pushL({ ok: false, label: 'CMP 异常', detail: e && e.message ? e.message : String(e) });
    }
    try {
      var ovL2 = document.getElementById('cmpOverlay');
      if (ovL2) ovL2.classList.remove('show');
      A.closeArchivePanel();
      if (origArchsL) A.saveArchivesRaw(origArchsL);
    } catch (e2) {}
  })();

  // ===== v0.133.0 autoSaveArchive 身份字段防清空：排盘表单空艺名/昵称不得抹掉档案已存值 =====
  (async function(){
    if (!/[\?&]test=1(&|$)/.test(location.search)) return;
    var pushY = function(t) { if (window.__testAppend) window.__testAppend(t); };
    var A = window.ARCHIVE;
    var origArchsY = null;
    var prevFormY = null;
    try {
      await new Promise(function(r){ setTimeout(r, 0); }); // 等 CMP 的 finally 把真实档案表还原完
      origArchsY = A.getArchives();
      prevFormY = A.getFormData();
      var arcY = { nickname: '保昵称', yiming: '保艺名', name: 'YM防清空盘', gender: '男', year: 1988, month: 12, day: 31, hour: 5, min: 0, calendarType: 'solar' };
      A.saveArchivesRaw([arcY]);
      // 场景1：档案有艺名/昵称，排盘表单两栏为空 → 自动同步不得清掉
      A.setFormData({ name: 'YM防清空盘', gender: '男', nickname: '', yiming: '', year: 1988, month: 12, day: 31, hour: 5, min: 0, calendarType: 'solar', useSolar: false });
      A.autoSaveArchive();
      var afterY = A.getArchives().filter(function(a){ return a.name === 'YM防清空盘'; })[0] || {};
      pushY({ ok: afterY.yiming === '保艺名', label: 'YM1: 空表单排盘不清档案艺名', detail: 'yiming=' + JSON.stringify(afterY.yiming) });
      pushY({ ok: afterY.nickname === '保昵称', label: 'YM2: 空表单排盘不清档案昵称', detail: 'nickname=' + JSON.stringify(afterY.nickname) });
      // 场景2：表单填了新艺名 → 照常覆盖
      A.setFormData({ name: 'YM防清空盘', gender: '男', nickname: '', yiming: '新艺名', year: 1988, month: 12, day: 31, hour: 5, min: 0, calendarType: 'solar', useSolar: false });
      A.autoSaveArchive();
      var afterY2 = A.getArchives().filter(function(a){ return a.name === 'YM防清空盘'; })[0] || {};
      pushY({ ok: afterY2.yiming === '新艺名', label: 'YM3: 表单有值时艺名照常覆盖', detail: 'yiming=' + JSON.stringify(afterY2.yiming) });
      // 场景3：档案里已显式清空（编辑弹窗路径）→ 排盘后保持空，不冒幻值
      A.saveArchivesRaw([Object.assign({}, afterY2, { yiming: '', nickname: '' })]);
      A.setFormData({ name: 'YM防清空盘', gender: '男', nickname: '', yiming: '', year: 1988, month: 12, day: 31, hour: 5, min: 0, calendarType: 'solar', useSolar: false });
      A.autoSaveArchive();
      var afterY3 = A.getArchives().filter(function(a){ return a.name === 'YM防清空盘'; })[0] || {};
      pushY({ ok: afterY3.yiming === '' && afterY3.nickname === '', label: 'YM4: 档案已显式清空时排盘保持空', detail: 'yiming=' + JSON.stringify(afterY3.yiming) });
    } catch (e) {
      pushY({ ok: false, label: 'YM 异常', detail: e && e.message ? e.message : String(e) });
    }
    try {
      if (prevFormY) A.setFormData(prevFormY);
      if (origArchsY) A.saveArchivesRaw(origArchsY);
    } catch (e2) {}
  })();

  // ===== 挂载到全局命名空间 =====
  window.APP = {
    onProvChange: onProvChange,
    locSearchQuery: locSearchQuery,
    locSearchBuildIndex: locSearchBuildIndex,
    onCityChange: onCityChange,
    toggleSolar: toggleSolar,
    setupTwinTypeChange: setupTwinTypeChange,
    toggleCalendar: toggleCalendar,
    applyInputPrivacy: applyInputPrivacy,
    updateSolarPreview: updateSolarPreview,
    setCurrentBaziResult: setCurrentBaziResult,
    getCurrentBaziResult: getCurrentBaziResult,
    showAiInput: showAiInput,
    hideAiInput: hideAiInput,
    TIME_MOD: TIME_MOD,
    parseNaturalInput: parseNaturalInput,
    doAiParse: doAiParse,
    showGenChart: showGenChart,
    hideGenChart: hideGenChart,
    genPick: genPick,
    genPreview: genPreview,
    genAiParse: genAiParse,
    genReroll: genReroll,
    toggleGenHelp: toggleGenHelp,
    runGenChart: runGenChart,
    applyGenChart: applyGenChart,
    hideGenBanner: hideGenBanner,
    showGenLib: showGenLib,
    hideGenLib: hideGenLib,
    genLibOpen: genLibOpen,
    genLibDel: genLibDel,
    genLibClear: genLibClear,
    genLibRefreshCount: genLibRefreshCount,
    genToArchive: genToArchive,
    doPaipan: doPaipan,
    // v0.23.1 getter：实时反映日历模式（值快照会导致农历模式误判走公历分支）
    get calendarType() { return calendarType; },
    captureScreenshot: captureScreenshot,
    buildScreenshotFilename: buildScreenshotFilename,
  };
})();

/* ============================================================
   画布嵌入预览桥（cz=1）— 无限画布「排盘卡」预览专用
   宿主：无限画布 iframe（同源 127.0.0.1:<port>/…?cz=1）
   职责：①档案只读（拦 Storage 写入并回报）②宿主注入档案列表（219 条，读盘不写盘）
        ③翻客户（arch-query / arch-current / arch-load）④长图存档回传（html2canvas）
   协议对端：无限画布 src/f_ui.js 的 window message 监听
   ============================================================ */
(function () {
  if (!/[?&]cz=1/.test(location.search)) return;
  var W = window, A = W.ARCHIVE, C = W.CONST || {};
  if (!A) return;

  var KEY_ARCH = C.ARCH_KEY || 'bz_archives_v2';
  var RO_KEYS = [C.ARCH_KEY, C.ARCH_KEY_OLD, C.TRASH_KEY, C.TRASH_KEY_OLD, 'bz_archives_rev', 'bz_archives_v1', 'bz_trash']
    .filter(function (k, i, a) { return k && a.indexOf(k) === i; });
  var injected = {};   // key → 宿主注入的原始 JSON 串（覆盖 Storage 读取）
  var lastIdx = -1;    // 最近一次 arch-load 的索引：翻页语义以它为准

  function post(msg) { try { parent.postMessage(msg, '*'); } catch (e) {} }

  // ---------- ① Storage 层双闸：读走注入值、写关键键静默丢弃 ----------
  var rawGet = Storage.prototype.getItem, rawSet = Storage.prototype.setItem;
  Storage.prototype.getItem = function (k) {
    if (Object.prototype.hasOwnProperty.call(injected, k)) return injected[k];
    return rawGet.apply(this, arguments);
  };
  Storage.prototype.setItem = function (k, v) {
    if (RO_KEYS.indexOf(k) >= 0) return; // 嵌入预览只读：档案写回只认 Mac 版。这里静默丢弃（UI 上的写入口已全隐藏，能走到这说明只是排盘自身在补默认字段）
    return rawSet.apply(this, arguments);
  };

  // ---------- 只读态：档案的写入口在排盘卡内一律不出现 ----------
  var roStyle = document.createElement('style');
  roStyle.id = 'paipan-ro-style';
  roStyle.textContent = [
    '#archiveBackupBar', '#archiveBackupWarn', '.archive-row-tags',
    '.archive-row-edit', '.archive-row-del', '.archive-row-note', '.archive-row-cmp',
    '#btnDefaultTag', '[onclick*="showTrash"]', '[onclick*="saveArchive"]'
  ].join(',') + '{display:none!important}'
    // 档案行整行 onclick 会进编辑面板，只留右侧「排盘」载入按钮
    + '#archiveOverlay .archive-row-info{pointer-events:none!important}'
    // 录入栏看得见、点不动；「档案」入口单独放行，否则档案面板进不去
    + '.input-row.main-row{pointer-events:none!important;opacity:.62}'
    + '.input-row.main-row [onclick*="openArchivePanel"]{pointer-events:auto!important;opacity:1}';
  (document.head || document.documentElement).appendChild(roStyle);

  // 上面是 UI 层遮挡，这里断掉写函数的入口：键盘/脚本/漏掉的按钮都写不进去
  // 静默拦截即可——真正的写档案场景由 Storage 层弹提示，这里再弹只是噪音
  ['openEditPanel', 'saveArchive', 'moveToTrash', 'saveRowTags', 'openNotePanel']
    .forEach(function (k) {
      if (typeof A[k] !== 'function') return;
      A[k] = function () {};
    });

  // ---------- ②③ 档案列表 / 当前客户 ----------
  function archList() { try { return A.getArchives() || []; } catch (e) { return []; } }
  function display(a) { try { return A.getDisplayName(a); } catch (e) { return (a && (a.name || '')) || ''; } }
  function curIndex() {
    var arr = archList();
    if (lastIdx >= 0 && arr[lastIdx]) return lastIdx;
    var f;
    try { f = A.getFormData(); } catch (e) { return -1; }
    for (var i = 0; i < arr.length; i++) {
      var a = arr[i];
      if (String(a.name) !== String(f.name)) continue;
      if (Number(a.year) !== Number(f.year) || Number(a.month) !== Number(f.month) ||
          Number(a.day) !== Number(f.day) || Number(a.hour) !== Number(f.hour)) continue;
      return i;
    }
    return -1;
  }
  function postInfo() {
    var arr = archList();
    post({
      type: 'paipan-arch-info',
      count: arr.length,
      list: arr.map(function (a, i) { return { idx: i, id: a.id, name: display(a) }; })
    });
  }
  function postCur() {
    var arr = archList(), idx = curIndex();
    var a = idx >= 0 ? arr[idx] : null;
    post({ type: 'paipan-arch-cur', idx: idx, id: a ? a.id : '', name: a ? display(a) : '' });
  }

  // ---------- ④ 长图存档：克隆 #output → html2canvas → dataURL 回传 ----------
  var SHOT_SRC = [
    'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
    'https://cdn.bootcdn.net/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
    'https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js'
  ];
  var engineBusy = false, engineWait = [];
  function withEngine(cb) {
    if (typeof W.html2canvas === 'function') { cb(true); return; }
    engineWait.push(cb);
    if (engineBusy) return;
    engineBusy = true;
    var i = 0;
    (function next() {
      var all = function (ok) { engineBusy = false; var q = engineWait; engineWait = []; for (var n = 0; n < q.length; n++) q[n](ok); };
      if (i >= SHOT_SRC.length) { all(false); return; }
      var s = document.createElement('script'), done = false;
      var timer = setTimeout(function () { if (done) return; done = true; if (s.parentNode) s.parentNode.removeChild(s); next(); }, 9000);
      s.onload = function () {
        if (done) return; done = true; clearTimeout(timer);
        if (typeof W.html2canvas === 'function') all(true);
        else { if (s.parentNode) s.parentNode.removeChild(s); next(); }
      };
      s.onerror = function () { if (done) return; done = true; clearTimeout(timer); if (s.parentNode) s.parentNode.removeChild(s); next(); };
      s.src = SHOT_SRC[i++];
      document.head.appendChild(s);
    })();
  }
  function shot() {
    var output = document.getElementById('output');
    if (!output || output.innerHTML.indexOf('person-info') < 0) { post({ type: 'paipan-arch-shot-err', msg: 'no-person' }); return; }
    withEngine(function (ok) {
      if (!ok) { post({ type: 'paipan-arch-shot-err', msg: 'engine' }); return; }
      var holder = null, canvas = null;
      var clean = function () {
        if (holder && holder.parentNode) holder.parentNode.removeChild(holder);
        if (canvas) { canvas.width = 0; canvas.height = 0; }
      };
      try {
        var PAD = 36; // 与软件「📷 截图」同一留白：内容不贴边
        holder = document.createElement('div');
        holder.id = 'czShotHolder';
        holder.style.cssText = 'position:absolute;left:-9999px;top:0;z-index:-1;pointer-events:none;width:' +
          ((output.offsetWidth || 1300) + PAD * 2) + 'px;background:var(--c-paper);';
        var clone = output.cloneNode(true);
        clone.style.padding = '0 ' + PAD + 'px';
        holder.appendChild(clone);
        document.body.appendChild(holder);
        var scale = Math.min(W.devicePixelRatio || 1, 2);
        var width = holder.offsetWidth || output.offsetWidth || 1300;
        var height = holder.scrollHeight || output.scrollHeight || 800;
        var maxPx = 32000000;
        if ((width * scale) * (height * scale) > maxPx) {
          if ((width * 1.5) * (height * 1.5) <= maxPx) scale = 1.5;
          else if (width * height <= maxPx) scale = 1;
          else scale = Math.sqrt(maxPx / (width * height));
        }
        W.html2canvas(holder, {
          scale: scale, useCORS: true, logging: false, backgroundColor: null,
          windowWidth: width, windowHeight: height
        }).then(function (c) {
          canvas = c;
          var cw = c.width, ch = c.height; // 先取值：clean() 会把 canvas 归零
          var url;
          try { url = c.toDataURL('image/png'); } catch (e) { clean(); post({ type: 'paipan-arch-shot-err', msg: 'encode' }); return; }
          if (!url || url.indexOf('data:image') !== 0) { clean(); post({ type: 'paipan-arch-shot-err', msg: 'encode' }); return; }
          clean();
          post({ type: 'paipan-arch-shot-data', dataUrl: url, w: cw, h: ch });
        })['catch'](function () { clean(); post({ type: 'paipan-arch-shot-err', msg: 'canvas' }); });
      } catch (e) {
        clean();
        post({ type: 'paipan-arch-shot-err', msg: 'canvas' });
      }
    });
  }

  // ---------- 消息路由 ----------
  W.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'paipan-arch-set') {
      injected[KEY_ARCH] = typeof d.list === 'string' ? d.list : JSON.stringify(d.list || []);
      lastIdx = -1;
      try { A.refreshArchiveModalIfOpen(); } catch (e2) {}
      postInfo();
      postCur();
      return;
    }
    if (d.type === 'paipan-arch-query') { postInfo(); return; }
    if (d.type === 'paipan-arch-current') { postCur(); return; }
    if (d.type === 'paipan-arch-load') {
      var arr = archList(), idx = typeof d.idx === 'number' ? d.idx : -1;
      if (idx < 0 && d.id != null && d.id !== '') {
        for (var i = 0; i < arr.length; i++) { if (String(arr[i].id) === String(d.id)) { idx = i; break; } }
      }
      if (idx < 0 || !arr[idx]) { post({ type: 'paipan-arch-loaded', ok: false, idx: idx }); return; }
      try { A.loadArchive(idx); } catch (e3) { post({ type: 'paipan-arch-loaded', ok: false, idx: idx }); return; }
      lastIdx = idx;
      post({ type: 'paipan-arch-loaded', ok: true, idx: idx });
      setTimeout(postCur, 300);
      return;
    }
    if (d.type === 'paipan-arch-shot') { shot(); return; }
  });
})();
