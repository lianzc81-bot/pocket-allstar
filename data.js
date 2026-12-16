// Core Data for 口袋全明星 v2.0 (100 Stars: 10 Original + 82 Active + 8 Legend | Single Uncapped Power)

export const POSITIONS = ['PG', 'SG', 'SF', 'PF', 'C'];

export const POSITION_NAMES = {
  PG: '控卫',
  SG: '分卫',
  SF: '小前',
  PF: '大前',
  C: '中锋',
};

export const ERAS = {
  original: { id: 'original', name: '原创', icon: '🌟', color: '#34d399' },
  active:   { id: 'active',   name: '现役', icon: '🏀', color: '#38bdf8' },
  legend:   { id: 'legend',   name: '历史', icon: '🏛️', color: '#fbbf24' },
};

// 10 Pullable Grades (C- to S) + Advanced SS & SSR | UNCAPPED single Power & per-level growth!
export const GRADES = [
  { id: 'C-',  rank: 0,  tier: 'c',   color: '#94a3b8', bg: '#283347', baseMult: 0.65,  lvGrowth: 4,   diamonds: 10,   sound: 'common' },
  { id: 'C',   rank: 1,  tier: 'c',   color: '#cbd5e1', bg: '#334155', baseMult: 0.85,  lvGrowth: 6,   diamonds: 16,   sound: 'common' },
  { id: 'C+',  rank: 2,  tier: 'c',   color: '#e2e8f0', bg: '#3b4a62', baseMult: 1.12,  lvGrowth: 9,   diamonds: 26,   sound: 'common' },
  { id: 'B-',  rank: 3,  tier: 'b',   color: '#7dd3fc', bg: '#0c4a6e', baseMult: 1.48,  lvGrowth: 13,  diamonds: 45,   sound: 'rare' },
  { id: 'B',   rank: 4,  tier: 'b',   color: '#38bdf8', bg: '#075985', baseMult: 1.95,  lvGrowth: 19,  diamonds: 70,   sound: 'rare' },
  { id: 'B+',  rank: 5,  tier: 'b',   color: '#22d3ee', bg: '#0e7490', baseMult: 2.55,  lvGrowth: 27,  diamonds: 105,  sound: 'rare' },
  { id: 'A-',  rank: 6,  tier: 'a',   color: '#d8b4fe', bg: '#4c1d95', baseMult: 3.30,  lvGrowth: 38,  diamonds: 170,  sound: 'epic' },
  { id: 'A',   rank: 7,  tier: 'a',   color: '#c084fc', bg: '#581c87', baseMult: 4.30,  lvGrowth: 52,  diamonds: 260,  sound: 'epic' },
  { id: 'A+',  rank: 8,  tier: 'a',   color: '#e879f9', bg: '#6b21a8', baseMult: 5.60,  lvGrowth: 72,  diamonds: 390,  sound: 'epic' },
  { id: 'S',   rank: 9,  tier: 's',   color: '#f59e0b', bg: '#78350f', baseMult: 7.60,  lvGrowth: 105, diamonds: 650,  sound: 'legendary' },
  { id: 'SS',  rank: 10, tier: 'ss',  color: '#fde047', bg: '#713f12', baseMult: 12.50, lvGrowth: 190, diamonds: 1800, sound: 'legendary', synthOnly: true },
  { id: 'SSR', rank: 11, tier: 'ssr', color: '#f472b6', bg: '#500724', baseMult: 20.50, lvGrowth: 340, diamonds: 4500, sound: 'holo', synthOnly: true },
];

export const GRADE_MAP = Object.fromEntries(GRADES.map(g => [g.id, g]));

// ================= HOT HAND STREAK TIERS =================
export const HOT_HAND_TIERS = [
  { minStreak: 0,  name: '热身', icon: '🏀', mult: 1.0, color: '#94a3b8' },
  { minStreak: 3,  name: '微温', icon: '✨', mult: 1.3, color: '#38bdf8' },
  { minStreak: 6,  name: '滚烫', icon: '🔥', mult: 1.8, color: '#fb923c' },
  { minStreak: 10, name: '神迹', icon: '⚡', mult: 2.5, color: '#fbbf24' },
  { minStreak: 15, name: '传奇', icon: '👑', mult: 3.5, color: '#f472b6' },
];

// Compact player builder (single uncapped Power architecture)
function mk(id, era, name, realName, title, pos, grade, num, base, style, skill, av) {
  const [skin, hair, hairColor, jersey, accent, acc = 'none', expr = 'focused'] = av;
  return {
    id, era, name, realName, title, pos, grade, num, base, style, skill,
    avatar: { skin, hair, hairColor, jersey, accent, acc, expr },
  };
}

// ================= 🌟 一、原创球员 ORIGINAL_PLAYERS (10名) =================
export const ORIGINAL_PLAYERS = [
  mk('pg_rookie', 'original', '公园小胖', '', '野球场发牌手', 'PG', 'C-', 1, 46, 'balanced', null, ['#f1c27d','buzz','#222','#475569','#cbd5e1','none','happy']),
  mk('pg_street', 'original', '甜水巷阿伟', '', '脚踝终结学徒', 'PG', 'B-', 3, 49, 'balanced', null, ['#d89b6b','cornrows','#1a1a1a','#0284c7','#ffffff','headband','smirk']),
  mk('sg_rookie', 'original', '地脚老王', '', '底角抽烟射手', 'SG', 'C',  6, 47, 'three',    null, ['#f5cfa0','spiky','#292524','#64748b','#f8fafc','none','focused']),
  mk('sg_dunker', 'original', '弹簧扣将', '', '罚球线风车手', 'SG', 'B-', 8, 49, 'dunk',     null, ['#d89b6b','fade','#1c1917','#dc2626','#111111','none','grin']),
  mk('sf_rookie', 'original', '铁柱',     '', '底角防守苦力', 'SF', 'C+', 12, 48, 'balanced', null, ['#c68642','buzz','#111','#4b5563','#9ca3af','none','focused']),
  mk('pf_rookie', 'original', '工地大壮', '', '卡位肌肉猛男', 'PF', 'C',  44, 47, 'dunk',     null, ['#e0ac69','buzz','#3f2e21','#52525b','#d4d4d8','none','happy']),
  mk('c_rookie',  'original', '勾手阿强', '', '两米一电线杆', 'C',  'C-', 55, 45, 'dunk',     null, ['#f1c27d','short','#222','#475569','#e2e8f0','none','happy']),
  mk('sf_hhw',    'original', '老胡',     '', '二中林黛玉',   'SF', 'S',  15, 52, 'three',    { name: '二中神射', type: 'three', trigger: 0.36, desc: '必中三分！得分 +35%、钞票 +40% 且连击 +2' }, ['#f5cfa0','slick','#18181b','#1d4ed8','#facc15','glasses','smirk']),
  mk('sg_hxy',    'original', '老霍',     '', '曾经控球过狗', 'SG', 'S',  1,  52, 'balanced', { name: '控球过狗', type: 'team_buff', trigger: 0.36, desc: '必中得分！每次出手加速关键时刻蓄能 +6%，触发时全队回体 +8%' }, ['#fce3cc','flattop','#18181b','#7f1d1d','#facc15','glasses','focused']),
  mk('pf_lzc',    'original', '老刀',     '', '单手摘篮板',   'PF', 'S',  10, 52, 'dunk',     { name: '单手摘板补扣', type: 'dunk', trigger: 0.36, desc: '任意队友打铁时，45% 概率飞身抢板补扣得分并保连不中断！' }, ['#f3c99b','frontspike','#18181b','#0284c7','#f8fafc','none','fierce']),
];

// ================= 🏀 二、现役球星 ACTIVE_PLAYERS (82名: PG×17, SG×17, SF×16, PF×16, C×16) =================
export const ACTIVE_PLAYERS = [
  // ---------- Active PG (17) ----------
  mk('pg_curry',   'active', '库日天',   '斯蒂芬·库里',           '超远三分之王',   'PG', 'S',  30, 54, 'three',    { name: 'Logo 超远三分', type: 'three', trigger: 0.38, desc: '连续命中 2 记三分后，下一球得分直接翻倍（×2）并爆发钞票雨！' }, ['#e0ac69','short','#3b2f2f','#1d4ed8','#facc15','mouthguard','grin']),
  mk('pg_luka',    'active', '胖七七',   '卢卡·东契奇',           '节奏魔术大师',   'PG', 'S',  77, 54, 'three',    { name: '慢三步后撤三分', type: 'three', trigger: 0.37, desc: '晃飞防守必中三分，钞票大幅提升' }, ['#f7d5b2','short','#7c5a3a','#1d4ed8','#e2e8f0','beard','smirk']),
  mk('pg_sga',     'active', '鸭梨',     '谢伊·吉尔杰斯-亚历山大', '中投丝滑杀手',   'PG', 'S',  2,  53, 'balanced', { name: '丝滑蛇形突破', type: 'inside', trigger: 0.37, desc: '稳定必中得分并拉高连击' }, ['#8d5524','cornrows','#111','#0284c7','#fb923c','none','smirk']),
  mk('pg_kyrie',   'active', '德鲁大叔', '凯里·欧文',             '篮筐魔术师',     'PG', 'A+', 11, 51, 'balanced', { name: '蝴蝶穿花拉杆', type: 'inside', trigger: 0.35, desc: '神仙拉杆必进且得分暴击' }, ['#9e6233','afro','#171717','#1e3a8a','#60a5fa','beard','smirk']),
  mk('pg_brunson', 'active', '大头',     '杰伦·布伦森',           '麦迪逊关键先生', 'PG', 'A+', 11, 51, 'balanced', { name: '大心脏抛投', type: 'clutch', trigger: 0.35, desc: '关键时刻必中，稳保连击' }, ['#8d5524','cornrows','#111','#1d4ed8','#f97316','headband','fierce']),
  mk('pg_ja',      'active', '腰王',     '贾·莫兰特',             '空中折叠飞人',   'PG', 'A+', 12, 51, 'dunk',     { name: '平框折叠隔扣', type: 'dunk', trigger: 0.35, desc: '滞空暴扣必进，震屏加分' }, ['#8b5228','cornrows','#111','#1e3a8a','#7dd3fc','none','fierce']),
  mk('pg_hali',    'active', '哈利',     '泰瑞斯·哈利伯顿',       '印城魔法指挥官', 'PG', 'A',  0,  50, 'three',    { name: '不看人三分', type: 'three', trigger: 0.34, desc: '飘逸三分必中并额外赚钞票' }, ['#c68642','fade','#111','#1e3a8a','#facc15','none','grin']),
  mk('pg_fox',     'active', '小狐狸',   '达龙·福克斯',           '联盟最快第一步', 'PG', 'A',  5,  50, 'balanced', { name: '闪电急停中投', type: 'inside', trigger: 0.34, desc: '闪电突破必进，冲分利器' }, ['#8d5524','fade','#111','#6b21a8','#e2e8f0','none','focused']),
  mk('pg_trae',    'active', '吹杨',     '特雷·杨',               '纽约市长三分手', 'PG', 'A',  11, 50, 'three',    { name: '冰冷超远三分', type: 'three', trigger: 0.34, desc: '超远干拔必进，点燃滚烫状态' }, ['#d89b6b','afro','#1f2937','#dc2626','#facc15','none','smirk']),
  mk('pg_dame',    'active', '利指导',   '达米安·利拉德',         '看表绝杀之王',   'PG', 'A',  0,  50, 'three',    { name: '戴表超远绝杀', type: 'clutch', trigger: 0.35, desc: '绝杀三分必中，得分暴击' }, ['#8b5228','buzz','#111','#15803d','#f8fafc','beard','fierce']),
  mk('pg_maxey',   'active', '马克西',   '泰瑞斯·马克西',         '费城微笑闪电',   'PG', 'A-', 0,  49, 'three',    { name: '高速反击三分', type: 'three', trigger: 0.32, desc: '闪电追身三分必中' }, ['#8d5524','cornrows','#111','#1d4ed8','#ef4444','none','grin']),
  mk('pg_lamelo',  'active', '三球',     '拉梅洛·鲍尔',           '华丽街头精灵',   'PG', 'A-', 1,  49, 'three',    { name: '单脚漂移三分', type: 'three', trigger: 0.32, desc: '花式三分必进，收益拉满' }, ['#e0ac69','afro','#292524','#0d9488','#a855f7','none','grin']),
  mk('pg_murray',  'active', '蓝箭',     '贾马尔·穆雷',           '季后赛大心脏',   'PG', 'B+', 27, 49, 'three',    { name: '箭矢后撤步', type: 'three', trigger: 0.30, desc: '关键中远投必中' }, ['#c68642','short','#111','#1e3a8a','#facc15','beard','focused']),
  mk('pg_cade',    'active', '状元CC',   '凯德·坎宁安',           '底特律核心控卫', 'PG', 'B+', 2,  49, 'balanced', null, ['#8d5524','afro','#111','#1d4ed8','#ef4444','beard','focused']),
  mk('pg_jrue',    'active', '假日哥',   '朱·霍勒迪',             '外线铁血大锁',   'PG', 'B',  4,  48, 'balanced', null, ['#7c4820','buzz','#111','#15803d','#f8fafc','headband','focused']),
  mk('pg_dlo',     'active', '水拉',     '丹吉洛·拉塞尔',         '冰血脉神经刀',   'PG', 'B-', 1,  48, 'three',    null, ['#c68642','cornrows','#111','#7e22ce','#facc15','none','smirk']),
  mk('pg_tj',      'active', '麦康奈尔', 'T.J.麦康奈尔',          '底线抢断精灵',   'PG', 'C+', 9,  47, 'balanced', null, ['#f7d5b2','short','#5c4033','#1e3a8a','#facc15','none','fierce']),

  // ---------- Active SG (17) ----------
  mk('sg_ant',      'active', '小狼王',   '安东尼·爱德华兹', '帮主真正的儿子', 'SG', 'S',  5,  54, 'dunk',     { name: '平框战斧隔扣', type: 'dunk', trigger: 0.37, desc: '起飞隔扣必进，震屏加分' }, ['#7c4820','short','#111','#1e3a8a','#4ade80','none','fierce']),
  mk('sg_booker',   'active', '美国杨坤', '德文·布克',       '70分教科书分卫', 'SG', 'S',  1,  53, 'three',    { name: '死光中投连击', type: 'three', trigger: 0.37, desc: '美如画跳投必中，连击飙升' }, ['#e6b88a','short','#1c1917','#6b21a8','#f97316','headband','smirk']),
  mk('sg_harden',   'active', '大胡子',   '詹姆斯·哈登',     '造犯规艺术大师', 'SG', 'A+', 13, 52, 'three',    { name: '后撤步3+1', type: 'foul', trigger: 0.36, desc: '稳定造犯规拿高分，永不断连' }, ['#8d5524','mohawk','#111','#b91c1c','#ffffff','bigbeard','smirk']),
  mk('sg_mitchell', 'active', '米球王',   '多诺万·米切尔',   '71分蜘蛛侠',     'SG', 'A+', 45, 51, 'dunk',     { name: '蜘蛛滑翔劈扣', type: 'dunk', trigger: 0.35, desc: '炸裂扣篮必进并加分' }, ['#7c4820','fade','#111','#7f1d1d','#facc15','beard','fierce']),
  mk('sg_brown',    'active', '爱笑的布朗', '杰伦·布朗',     '总决赛FMVP',     'SG', 'A+', 7,  51, 'dunk',     { name: '绿军铁血隔扣', type: 'dunk', trigger: 0.35, desc: '强硬突破必进，得分暴击' }, ['#7a4924','fade','#111','#15803d','#f8fafc','beard','fierce']),
  mk('sg_klay',     'active', '佛祖',     '克莱·汤普森',     '单节37分传奇',   'SG', 'A-', 11, 50, 'three',    { name: '佛光普照连射', type: 'three', trigger: 0.36, desc: '滚烫必中三分，瞬间 +2 连击' }, ['#e6b88a','short','#2c1e16','#1d4ed8','#facc15','headband','zen']),
  mk('sg_bane',     'active', '霸王龙',   '德斯蒙德·贝恩',   '肌肉炮台射手',   'SG', 'A-', 22, 49, 'three',    { name: '重炮底角三分', type: 'three', trigger: 0.32, desc: '强力三分必进' }, ['#c68642','buzz','#111','#1e3a8a','#7dd3fc','none','focused']),
  mk('sg_beal',     'active', '比尔',     '布拉德利·比尔',   '无死角得分机器', 'SG', 'B+', 3,  49, 'three',    null, ['#9b6334','buzz','#111','#6b21a8','#f97316','beard','focused']),
  mk('sg_lavine',   'active', '扣篮王',   '扎克·拉文',       '罚球线风车之王', 'SG', 'B+', 8,  49, 'dunk',     { name: '罚球线大风车', type: 'dunk', trigger: 0.31, desc: '华丽风车扣篮必进' }, ['#e6b88a','fade','#1f2937','#dc2626','#111111','none','grin']),
  mk('sg_herro',    'active', '歪嘴战神', '泰勒·希罗',       '迈阿密白人射手', 'SG', 'B+', 14, 49, 'three',    null, ['#f7d5b2','short','#5c4033','#991b1b','#111111','none','smirk']),
  mk('sg_reaves',   'active', '村曼巴',   '奥斯汀·里夫斯',   '落选秀逆袭传奇', 'SG', 'B',  15, 48, 'three',    null, ['#fce3cc','short','#4a3525','#7e22ce','#facc15','none','happy']),
  mk('sg_dwhite',   'active', '小白',     '德里克·怀特',     '冠军拼图盖帽王', 'SG', 'B',  9,  48, 'three',    null, ['#d89b6b','bald','#111','#15803d','#f8fafc','headband','focused']),
  mk('sg_jgreen',   'active', '风雪哥',   '杰伦·格林',       '休城飞天得分王', 'SG', 'B',  4,  48, 'dunk',     null, ['#d89b6b','spiky','#111','#dc2626','#f8fafc','none','grin']),
  mk('sg_cj',       'active', '麦科勒姆', 'C.J.麦科勒姆',    '中距离冷血杀手', 'SG', 'B-', 3,  48, 'three',    null, ['#c68642','short','#111','#0f172a','#ef4444','beard','focused']),
  mk('sg_poole',    'active', '茶哥',     '乔丹·普尔',       '场边Buff触发器', 'SG', 'C+', 13, 47, 'three',    null, ['#c68642','short','#111','#1d4ed8','#ef4444','none','smirk']),
  mk('sg_caruso',   'active', '秃曼巴',   '亚历克斯·卡鲁索', '一防拼命三郎',   'SG', 'C+', 9,  47, 'balanced', null, ['#f7d5b2','bald','#5c4033','#0284c7','#fb923c','headband','fierce']),
  mk('sg_bronny',   'active', '布朗尼',   '布朗尼·詹姆斯',   '父子同台新星',   'SG', 'C-', 9,  45, 'balanced', null, ['#9e6233','short','#111','#7e22ce','#facc15','none','happy']),

  // ---------- Active SF (16) ----------
  mk('sf_lebron',  'active', '小皇帝',   '勒布朗·詹姆斯',   '六边形战神',     'SF', 'S',  23, 55, 'dunk',     { name: '全能统帅劈扣', type: 'team_buff', trigger: 0.38, desc: '必中暴扣！触发后开启 5 秒全队统帅光环：全队得分 +30%、命中 +8%' }, ['#8b5228','short','#111','#facc15','#7e22ce','crown','fierce']),
  mk('sf_kd',      'active', '死神',     '凯文·杜兰特',     '立棍单打天花板', 'SF', 'S',  35, 55, 'three',    { name: '死神挥镰干拔', type: 'three', trigger: 0.38, desc: '无视一切命中惩罚与体力衰减！干拔三分必中且额外 +25% 得分' }, ['#7a4924','buzz','#111','#111827','#e5e7eb','beard','fierce']),
  mk('sf_tatum',   'active', '曼巴门徒', '杰森·塔图姆',     '波士顿冠军核心', 'SF', 'S',  0,  53, 'three',    { name: '撤步金鸡三分', type: 'three', trigger: 0.36, desc: '无解后撤三分必中，得分暴击' }, ['#c68642','buzz','#111','#15803d','#f8fafc','beard','focused']),
  mk('sf_kawhi',   'active', '机器人',   '科怀·伦纳德',     '终结者大手怪',   'SF', 'A+', 2,  52, 'balanced', { name: '死亡缠绕抢断', type: 'defense', trigger: 0.36, desc: '快攻暴扣，额外掠夺钞票' }, ['#8d5524','cornrows','#111','#991b1b','#f8fafc','none','zen']),
  mk('sf_pg',      'active', '泡椒',     '保罗·乔治',       '攻防一体摇摆人', 'SF', 'A',  13, 50, 'three',    { name: '横刀立马', type: 'three', trigger: 0.34, desc: '丝滑急停拔起必中，拉高连击' }, ['#b57b4c','fade','#18181b','#2563eb','#ef4444','beard','smirk']),
  mk('sf_jdub',    'active', '杰伦威',   '杰伦·威廉姆斯',   '雷霆全能二当家', 'SF', 'A',  8,  50, 'balanced', { name: '全能快攻暴扣', type: 'dunk', trigger: 0.33, desc: '攻守转换必中得分' }, ['#8d5524','afro','#111','#0284c7','#fb923c','none','grin']),
  mk('sf_wagner',  'active', '小瓦格纳', '弗朗茨·瓦格纳',   '德国欧步先锋',   'SF', 'A',  22, 50, 'balanced', { name: '大步欧洲步', type: 'inside', trigger: 0.33, desc: '大步上篮必进' }, ['#f7d5b2','short','#7c5a3a','#0284c7','#f8fafc','none','focused']),
  mk('sf_ingram',  'active', '莺歌',     '布兰登·英格拉姆', '小杜兰特长臂怪', 'SF', 'A-', 14, 49, 'balanced', null, ['#8b5228','cornrows','#111','#0f172a','#facc15','none','zen']),
  mk('sf_derozan', 'active', '中投王',   '德玛尔·德罗赞',   '古典中距离大师', 'SF', 'A-', 10, 49, 'balanced', { name: '绝杀后仰中投', type: 'clutch', trigger: 0.33, desc: '古典中投稳稳命中' }, ['#8b5228','cornrows','#111','#6b21a8','#111111','beard','fierce']),
  mk('sf_bridges', 'active', '大桥',     '米卡尔·布里奇斯', '联盟铁人全勤王', 'SF', 'B+', 25, 49, 'three',    null, ['#8b5228','buzz','#111','#1d4ed8','#f97316','none','happy']),
  mk('sf_og',      'active', 'OG大锁',   'OG·阿努诺比',     '顶级3D防守悍将', 'SF', 'B+', 8,  49, 'balanced', null, ['#6b3e1b','buzz','#111','#1d4ed8','#f97316','none','zen']),
  mk('sf_wiggins', 'active', '枸杞哥',   '安德鲁·威金斯',   '保温杯养生天才', 'SF', 'B',  22, 48, 'dunk',     null, ['#8b5228','cornrows','#111','#1d4ed8','#facc15','none','happy']),
  mk('sf_mpj',     'active', '小波特',   '小迈克尔·波特',   '两米零八高炮台', 'SF', 'B',  1,  48, 'three',    null, ['#e6b88a','short','#2c1e16','#1e3a8a','#facc15','none','focused']),
  mk('sf_kuminga', 'active', '苦命家',   '乔纳森·库明加',   '暴力弹簧前锋',   'SF', 'B-', 0,  48, 'dunk',     null, ['#6b3e1b','afro','#111','#1d4ed8','#facc15','none','fierce']),
  mk('sf_brooks',  'active', '恶汉',     '狄龙·布鲁克斯',   '联盟头号反派',   'SF', 'C+', 9,  47, 'balanced', null, ['#b57b4c','cornrows','#111','#dc2626','#f8fafc','beard','fierce']),
  mk('sf_tucker',  'active', '鞋王',     'P.J.塔克',        '底角硬汉老将',   'SF', 'C',  17, 46, 'three',    null, ['#7a4924','bald','#111','#1d4ed8','#ef4444','beard','fierce']),

  // ---------- Active PF (16) ----------
  mk('pf_giannis',  'active', '字母',     '扬尼斯·阿德托昆博', '两步跨越全场',   'PF', 'S',  34, 54, 'dunk',     { name: '三分线欧洲步暴扣', type: 'dunk', trigger: 0.38, desc: '连击越高越狂暴：每层连击扣篮额外 +5% 得分（最高 +60%）！' }, ['#6b3e1b','fade','#111','#15803d','#fef08a','headband','fierce']),
  mk('pf_banchero', 'active', '状元班',   '保罗·班凯罗',       '魔术重型新王',   'PF', 'A+', 5,  51, 'balanced', { name: '重装推土机强打', type: 'inside', trigger: 0.35, desc: '强硬碾压必中得分' }, ['#d89b6b','afro','#1f2937','#0284c7','#f8fafc','headband','fierce']),
  mk('pf_ad',       'active', '浓眉',     '安东尼·戴维斯',     '禁区蜘蛛网',     'PF', 'A+', 3,  53, 'dunk',     { name: '遮天排球大帽', type: 'defense', trigger: 0.36, desc: '反击空接暴扣，额外冲分' }, ['#9b6334','afro','#111','#7e22ce','#facc15','unibrow','fierce']),
  mk('pf_siakam',   'active', '西卡',     '帕斯卡尔·西亚卡姆', '禁区旋转小王子', 'PF', 'A',  43, 50, 'dunk',     { name: '极限转身挑篮', type: 'inside', trigger: 0.33, desc: '华丽陀螺转身必中' }, ['#6b3e1b','buzz','#111','#1e3a8a','#facc15','beard','grin']),
  mk('pf_chet',     'active', '独角兽',   '切特·霍姆格伦',     '雷霆长臂护框神', 'PF', 'S',  7,  52, 'three',    { name: '护框反击三分', type: 'three', trigger: 0.36, desc: '大帽后顺下必中三分' }, ['#fce3cc','short','#4a3525','#0284c7','#fb923c','beard','focused']),
  mk('pf_kat',      'active', '糖糖',     '卡尔-安东尼·唐斯',  '史上最准大个子', 'PF', 'A',  32, 50, 'three',    { name: '大个子超远炮', type: 'three', trigger: 0.34, desc: '空间大前必中三分' }, ['#c68642','short','#111','#1d4ed8','#f97316','beard','grin']),
  mk('pf_jimmy',    'active', '硬汉',     '吉米·巴特勒',       '季后赛黑八杀神', 'PF', 'A-', 22, 50, 'balanced', { name: '铁血造犯规强打', type: 'foul', trigger: 0.35, desc: '越关键越硬！必中并保连击' }, ['#8b5228','spiky','#111','#991b1b','#facc15','beard','fierce']),
  mk('pf_zion',     'active', '胖虎',     '锡安·威廉姆森',     '重型飞天坦克',   'PF', 'A-', 1,  49, 'dunk',     null, ['#8d5524','fade','#111','#0f172a','#ef4444','none','grin']),
  mk('pf_mobley',   'active', '莫布里',   '埃文·莫布里',       '克城机动扫荡者', 'PF', 'A-', 4,  49, 'dunk',     null, ['#7c4820','fade','#111','#7f1d1d','#facc15','none','focused']),
  mk('pf_scottie',  'active', '巴恩斯',   '斯科蒂·巴恩斯',     '多伦多全能怪',   'PF', 'A-', 4,  49, 'balanced', null, ['#6b3e1b','cornrows','#111','#dc2626','#111111','none','grin']),
  mk('pf_lauri',    'active', '芬兰司机', '劳里·马尔卡宁',     '北欧高炮台',     'PF', 'B+', 23, 49, 'three',    null, ['#fce3cc','short','#b08d57','#facc15','#111111','none','happy']),
  mk('pf_randle',   'active', '兰德尔',   '朱利叶斯·兰德尔',   '禁区推土机',     'PF', 'B+', 30, 49, 'dunk',     null, ['#8d5524','cornrows','#111','#1e3a8a','#4ade80','beard','fierce']),
  mk('pf_gordon',   'active', '无冕扣王', '阿隆·戈登',         '丹佛空接机器',   'PF', 'A+', 50, 50, 'dunk',     null, ['#c68642','cornrows','#111','#1e3a8a','#facc15','none','fierce']),
  mk('pf_draymond', 'active', '追梦',     '德雷蒙德·格林',     '弧顶发牌防守核', 'PF', 'A',  23, 49, 'balanced', null, ['#6b3e1b','buzz','#111','#1d4ed8','#facc15','beard','fierce']),
  mk('pf_kuzma',    'active', '库兹马',   '凯尔·库兹马',       '球场时尚潮男',   'PF', 'B-', 0,  47, 'three',    null, ['#d89b6b','spiky','#facc15','#dc2626','#1d4ed8','none','smirk']),
  mk('pf_pjwash',   'active', '华盛顿',   'P.J.华盛顿',        '抱胸硬气前锋',   'PF', 'C+', 25, 47, 'three',    null, ['#8b5228','fade','#111','#1d4ed8','#e2e8f0','none','focused']),

  // ---------- Active C (16) ----------
  mk('c_jokic',   'active', '五花肉',   '尼古拉·约基奇',         '三双中锋魔术师', 'C', 'S',  15, 55, 'balanced', { name: '中锋策应妙传', type: 'assist', trigger: 0.38, desc: '命中后立即妙传队友，免费触发 1 次额外必中进攻！' }, ['#f7d5b2','buzz','#6b4c35','#1e3a8a','#facc15','none','happy']),
  mk('c_wemby',   'active', '外星人',   '维克托·文班亚马',       '2米24降维打击',  'C', 'S',  1,  54, 'three',    { name: '外星人长臂护框', type: 'three', trigger: 0.38, desc: '每 3 次出手自动为全队生成 1 层免费打铁护盾，保连不断！' }, ['#9e6233','buzz','#111','#18181b','#e2e8f0','none','focused']),
  mk('c_embiid',  'active', '大帝',     '乔尔·恩比德',           '费城全能巨兽',   'C', 'S',  21, 52, 'balanced', { name: '大帝后仰中投', type: 'inside', trigger: 0.36, desc: '柔和手感必中，稳定高额冲分' }, ['#6b3e1b','fade','#111','#1d4ed8','#ef4444','beard','smirk']),
  mk('c_gobert',  'active', '法国铁塔', '鲁迪·戈贝尔',           '四届最佳防守',   'C', 'A',  27, 49, 'dunk',     null, ['#c68642','buzz','#1f2937','#1e40af','#4ade80','headband','focused']),
  mk('c_bam',     'active', '热巴',     '巴姆·阿德巴约',         '迈阿密铁血中锋', 'C', 'A',  13, 50, 'dunk',     { name: '铁血空接劈扣', type: 'dunk', trigger: 0.33, desc: '暴力空接必进' }, ['#6b3e1b','fade','#111','#991b1b','#111111','none','fierce']),
  mk('c_sabonis', 'active', '小萨',     '多曼塔斯·萨博尼斯',     '两双篮板永动机', 'C', 'A',  11, 50, 'dunk',     { name: '手递手顺下暴扣', type: 'inside', trigger: 0.33, desc: '强硬篮下必中得分' }, ['#f7d5b2','short','#5c4033','#6b21a8','#e2e8f0','beard','fierce']),
  mk('c_sengun',  'active', '小约基奇', '阿尔佩伦·申京',         '休城梦幻舞步',   'C', 'A-', 28, 49, 'dunk',     { name: '土耳其梦幻脚步', type: 'inside', trigger: 0.32, desc: '脚步戏耍必进' }, ['#f5cfa0','short','#2c1e16','#dc2626','#f8fafc','none','grin']),
  mk('c_kp',      'active', '波神',     '克里斯塔普斯·波尔津吉斯', '拉脱维亚高塔',   'C', 'A-', 8,  49, 'three',    { name: 'logo高炮三分', type: 'three', trigger: 0.32, desc: '2米21无视干扰必中三分' }, ['#fce3cc','short','#b08d57','#15803d','#f8fafc','none','focused']),
  mk('c_jjj',     'active', '3J',       '小贾伦·杰克逊',         '最佳防守空间塔', 'C', 'A-', 13, 49, 'three',    null, ['#7c4820','fade','#111','#1e3a8a','#7dd3fc','none','fierce']),
  mk('c_turner',  'active', '特纳',     '迈尔斯·特纳',           '盖帽三分两手抓', 'C', 'B+', 33, 49, 'three',    null, ['#7a4924','cornrows','#111','#1e3a8a','#facc15','none','focused']),
  mk('c_allen',   'active', '爆炸头',   '贾勒特·阿伦',           '克城吃饼大神',   'C', 'B+', 31, 49, 'dunk',     null, ['#7c4820','afro','#111','#7f1d1d','#facc15','none','happy']),
  mk('c_zubac',   'active', '祖尼尔',   '伊维察·祖巴茨',         '快船禁区巨锚',   'C', 'B',  40, 48, 'dunk',     null, ['#f7d5b2','short','#4a3525','#1d4ed8','#ef4444','beard','focused']),
  mk('c_lively',  'active', '莱夫利',   '德里克·莱夫利',         '达拉斯空接弹簧', 'C', 'B-', 2,  48, 'dunk',     null, ['#8b5228','afro','#111','#1d4ed8','#e2e8f0','none','grin']),
  mk('c_lopez',   'active', '大洛',     '布鲁克·洛佩兹',         '高塔护框射手',   'C', 'B-', 11, 48, 'three',    null, ['#f5cfa0','short','#2c1e16','#15803d','#f8fafc','beard','happy']),
  mk('c_looney',  'active', '卢姥爷',   '凯文·卢尼',             '勇士前板老黄牛', 'C', 'C+', 5,  47, 'dunk',     null, ['#7a4924','buzz','#111','#1d4ed8','#facc15','beard','zen']),
  mk('c_boban',   'active', '博班',     '博班·马扬诺维奇',       '站扣微笑巨人',   'C', 'C',  51, 46, 'dunk',     null, ['#fce3cc','short','#4a3525','#dc2626','#f8fafc','none','grin']),
];

// ================= 🏛️ 三、历史球员区 LEGEND_PLAYERS (8名 · 严格保持原有8人不动) =================
export const LEGEND_PLAYERS = [
  mk('pg_cp',     'legend', '老炮儿',   '克里斯·保罗',   '中投指挥官',     'PG', 'S',  3,  54, 'balanced', { name: '手术刀直塞', type: 'assist', trigger: 0.38, desc: '必中助飞保连击，本球钞票 +40%' }, ['#8d5524','short','#111','#ea580c','#fde047','headband','focused']),
  mk('pg_magic',  'legend', '魔术师',   '埃尔文·约翰逊', '表演时刻传奇',   'PG', 'S',  32, 54, 'balanced', { name: '不看人魔术妙传', type: 'team_buff', trigger: 0.40, desc: '连击 +2 且钞票翻倍' }, ['#7c4820','short','#111','#eab308','#7e22ce','crown','grin']),
  mk('sg_kobe',   'legend', '黑曼巴',   '科比·布莱恩特', '凌晨四点杀手',   'SG', 'S',  24, 55, 'balanced', { name: '曼巴时刻绝杀', type: 'clutch', trigger: 0.38, desc: '精英关最后 5 秒必中且得分直接翻倍（×2）！普通关绝技连击 +2' }, ['#9b6334','bald','#111','#7e22ce','#facc15','none','fierce']),
  mk('sg_mj',     'legend', '飞人',     '迈克尔·乔丹',   '篮球之神',       'SG', 'S',  23, 56, 'dunk',     { name: '篮球之神领域', type: 'dunk', trigger: 0.42, desc: '连击 ≥5 自动进入神之领域：必中、得分 +50% 且绝技触发翻倍！' }, ['#8b5228','bald','#111','#dc2626','#000000','tongue','fierce']),
  mk('c_howard',  'legend', '魔兽',     '德怀特·霍华德', '禁区超人',       'C',  'S',  12, 54, 'dunk',     { name: '超人单手劈扣', type: 'dunk', trigger: 0.38, desc: '亲吻篮筐暴力隔扣！高分冲刺' }, ['#6b3e1b','buzz','#111','#dc2626','#f8fafc','none','grin']),
  mk('pf_duncan', 'legend', '石佛',     '蒂姆·邓肯',     '历史第一大前锋', 'PF', 'S',  21, 55, 'dunk',     { name: '45度擦板教科书', type: 'inside', trigger: 0.40, desc: '100%稳健擦板必中，高额钞票' }, ['#b57b4c','short','#1f2937','#374151','#f9fafb','none','zen']),
  mk('c_shaq',    'legend', '大鲨鱼',   '沙奎尔·奥尼尔', '篮筐粉碎机',     'C',  'S',  34, 55, 'dunk',     { name: '禁区霸主隔扣', type: 'dunk', trigger: 0.38, desc: '扣篮无视一切内线封锁与强点减伤，并额外 +35% 毁灭得分！' }, ['#6b3e1b','bald','#111','#eab308','#7e22ce','beard','grin']),
  mk('c_yao',     'legend', '东方长城', '姚明',          '移动长城传奇',   'C',  'S',  11, 56, 'balanced', { name: '上海舞步天勾', type: 'inside', trigger: 0.42, desc: '柔和无解天勾必进！高分暴击' }, ['#f5cfa0','short','#111','#dc2626','#facc15','none','grin']),
];

export const PLAYERS = [...ORIGINAL_PLAYERS, ...ACTIVE_PLAYERS, ...LEGEND_PLAYERS];

export const PLAYER_MAP = Object.fromEntries(PLAYERS.map(p => [p.id, p]));

// ================= v3.0.0 FULL 10-SLOT VISUAL WEARABLE GEAR SYSTEM =================
export const GEAR_UNLOCK_POWER = 100;
export const BASE_GEAR_DROP_RATE = 0.08;

export const GEAR_SLOTS = [
  { id: 'headband', name: '发带',     short: '发带', icon: '🎗️', side: 'left'  },
  { id: 'goggles',  name: '护目镜',   short: '护目镜', icon: '🥽', side: 'left'  },
  { id: 'shirt',    name: '压缩内衬', short: '内衬', icon: '👕', side: 'left'  },
  { id: 'sleeve',   name: '护臂',     short: '护臂', icon: '🩹', side: 'left'  },
  { id: 'elbow',    name: '护肘',     short: '护肘', icon: '💪', side: 'left'  },
  { id: 'wrist',    name: '护腕',     short: '护腕', icon: '⌚', side: 'right' },
  { id: 'waist',    name: '护腰带',   short: '护腰', icon: '🥋', side: 'right' },
  { id: 'tights',   name: '紧身护腿', short: '护腿', icon: '🩳', side: 'right' },
  { id: 'pad',      name: '护膝',     short: '护膝', icon: '🛡️', side: 'right' },
  { id: 'shoes',    name: '战靴',     short: '战靴', icon: '👟', side: 'right' },
];

export const PLAIN_GEAR_ITEMS = {
  headband: { name: '基础发带', basePower: 34 },
  goggles:  { name: '基础护目镜', basePower: 35 },
  shirt:    { name: '基础内衬', basePower: 39 },
  sleeve:   { name: '基础护臂', basePower: 40 },
  elbow:    { name: '基础护肘', basePower: 36 },
  wrist:    { name: '基础护腕', basePower: 34 },
  waist:    { name: '基础护腰', basePower: 38 },
  tights:   { name: '基础护腿', basePower: 37 },
  pad:      { name: '基础护膝', basePower: 37 },
  shoes:    { name: '基础战靴', basePower: 42 },
};

export const GEAR_AFFIX_IDS = ['mamba', 'splash', 'dynasty', 'air'];
export const GEAR_FORGE_COSTS = [200, 350, 600, 1100, 2000, 3800, 7500, 15000, 32000, 70000];
export const GEAR_DIRECT_FORGE_RATE = 0.42;
export const GEAR_SYNTH_AFFIX_RATES = [0.22, 0.27, 0.32, 0.38, 0.44, 0.50, 0.58, 0.66, 0.74, 0.82];

export const GEAR_QUALITIES = [
  { id: 'C-', tier: 0, frame: 'c', name: 'C-级', color: '#94a3b8', bg: '#283347', mult: 0.75, weight: 22.0, sound: 'common' },
  { id: 'C',  tier: 1, frame: 'c', name: 'C级',  color: '#cbd5e1', bg: '#334155', mult: 1.00, weight: 19.0, sound: 'common' },
  { id: 'C+', tier: 2, frame: 'c', name: 'C+级', color: '#e2e8f0', bg: '#3b4a62', mult: 1.35, weight: 16.0, sound: 'common' },
  { id: 'B-', tier: 3, frame: 'b', name: 'B-级', color: '#7dd3fc', bg: '#0c4a6e', mult: 1.85, weight: 13.0, sound: 'rare' },
  { id: 'B',  tier: 4, frame: 'b', name: 'B级',  color: '#38bdf8', bg: '#075985', mult: 2.50, weight: 10.0, sound: 'rare' },
  { id: 'B+', tier: 5, frame: 'b', name: 'B+级', color: '#22d3ee', bg: '#0e7490', mult: 3.40, weight: 7.5,  sound: 'rare' },
  { id: 'A-', tier: 6, frame: 'a', name: 'A-级', color: '#d8b4fe', bg: '#4c1d95', mult: 4.70, weight: 5.2,  sound: 'epic' },
  { id: 'A',  tier: 7, frame: 'a', name: 'A级',  color: '#c084fc', bg: '#581c87', mult: 6.50, weight: 3.6,  sound: 'epic' },
  { id: 'A+', tier: 8, frame: 'a', name: 'A+级', color: '#e879f9', bg: '#6b21a8', mult: 9.00, weight: 2.3,  sound: 'epic' },
  { id: 'S',  tier: 9, frame: 's', name: 'S级',  color: '#fbbf24', bg: '#78350f', mult: 13.0, weight: 1.4,  sound: 'legendary' },
];

function buildSetItems(prefix, baseRules) {
  const mkItem = (slot, basePower, rule) => ({ name: `${prefix}${slot}`, basePower, ...rule });
  return {
    headband: mkItem('发带',   35, baseRules.r1),
    goggles:  mkItem('护目镜', 36, baseRules.r2),
    shirt:    mkItem('内衬',   40, baseRules.r3),
    sleeve:   mkItem('护臂',   42, baseRules.r2),
    elbow:    mkItem('护肘',   37, baseRules.r1),
    wrist:    mkItem('护腕',   35, baseRules.r2),
    waist:    mkItem('护腰',   39, baseRules.r3),
    tights:   mkItem('护腿',   38, baseRules.r1),
    pad:      mkItem('护膝',   38, baseRules.r3),
    shoes:    mkItem('战靴',   44, baseRules.r1),
  };
}

export const GEAR_SERIES = {
  mamba: {
    id: 'mamba', name: '曼巴套', icon: '🐍', color: '#fbbf24', accent: '#18181b', zoneName: '曼巴套',
    archetype: '精英关处决流',
    items: buildSetItems('曼巴', {
      r1: {
        ruleTag: '打铁补扣保连', ruleType: 'putback_save', ruleVals: [0.28, 0.34, 0.40, 0.46, 0.52, 0.58, 0.66, 0.74, 0.82, 0.92],
        ruleDesc: v => `打铁时有 ${Math.round(v * 100)}% 概率触发暴力补扣，直接保住连击不断！`,
      },
      r2: {
        ruleTag: '绝杀追击', ruleType: 'clutch_followup', ruleVals: [0.20, 0.25, 0.30, 0.36, 0.43, 0.50, 0.58, 0.66, 0.75, 0.86],
        ruleDesc: v => `命中后有 ${Math.round(v * 100)}% 概率免费追加 1 记必中绝杀！`,
      },
      r3: {
        ruleTag: '精英关杀手', ruleType: 'elite_dmg', ruleVals: [0.16, 0.22, 0.28, 0.34, 0.42, 0.50, 0.60, 0.70, 0.82, 0.95],
        ruleDesc: v => `20秒限时精英关中，该球星得分额外提升 +${Math.round(v * 100)}%！`,
      },
    }),
    tiers: [
      { need: 2,  desc: '2件套：自身能力 +22%，护具触发率 +12%', eff: { powerPct: 0.22, ruleBoost: 0.12 } },
      { need: 4,  desc: '4件套：自身能力 +45%，每连进 2 球倍率 +0.3x，精英关得分 +40%', eff: { powerPct: 0.45, zoneMamba: true, eliteBonus: 0.40 } },
      { need: 6,  desc: '6件套：全队能力 +22%，全队绝技触发率 +12%，精英关得分再 +35%', eff: { teamPowerPct: 0.22, teamSkill: 0.12, eliteBonus: 0.35 } },
      { need: 10, desc: '10件满套【👑曼巴终极神装】：自身能力 +100%，精英关得分翻倍！', eff: { powerPct: 1.00, eliteBonus: 0.85, zoneMamba: true } },
    ],
  },
  splash: {
    id: 'splash', name: '水花套', icon: '💦', color: '#38bdf8', accent: '#0c4a6e', zoneName: '水花套',
    archetype: '挂机三分印钞流',
    items: buildSetItems('水花', {
      r1: {
        ruleTag: '全员扔三分', ruleType: 'force_three', ruleVals: [0.22, 0.28, 0.35, 0.44, 0.54, 0.65, 0.78, 0.92, 1.08, 1.25],
        ruleDesc: v => `大幅提高三分出手率，命中三分额外 +${Math.round(v * 100)}% 钞票！`,
      },
      r2: {
        ruleTag: '一球双连击', ruleType: 'double_streak', ruleVals: [0.24, 0.30, 0.36, 0.43, 0.50, 0.58, 0.67, 0.76, 0.86, 0.96],
        ruleDesc: v => `命中三分有 ${Math.round(v * 100)}% 概率直接连击 +2！`,
      },
      r3: {
        ruleTag: '打铁护盾', ruleType: 'brick_shield', ruleVals: [1, 1, 1, 2, 2, 2, 2, 3, 3, 4],
        ruleDesc: v => `自带 ${v} 层护盾（自动恢复），打铁时免疫断连！`,
      },
    }),
    tiers: [
      { need: 2,  desc: '2件套：自身能力 +20%，三分钞票 +35%', eff: { powerPct: 0.20, threeCash: 0.35 } },
      { need: 4,  desc: '4件套：自身能力 +40%，滚烫状态三分双倍钞票，全队命中 +6%', eff: { powerPct: 0.40, zoneSplash: true, teamHit: 0.06 } },
      { need: 6,  desc: '6件套：全队能力 +20%，三分钞票再 +60%，全队命中再 +5%', eff: { teamPowerPct: 0.20, threeCash: 0.60, teamHit: 0.05 } },
      { need: 10, desc: '10件满套【👑水花终极神装】：自身能力 +95%，三分印钞再翻倍！', eff: { powerPct: 0.95, threeCash: 1.00, zoneSplash: true } },
    ],
  },
  dynasty: {
    id: 'dynasty', name: '铁血套', icon: '🛡️', color: '#f472b6', accent: '#500724', zoneName: '铁血套',
    archetype: '团队光环·寻宝流',
    items: buildSetItems('铁血', {
      r1: {
        ruleTag: '扣篮增伤', ruleType: 'dunk_boost', ruleVals: [0.12, 0.16, 0.20, 0.25, 0.31, 0.38, 0.45, 0.54, 0.64, 0.76],
        ruleDesc: v => `扣篮命中时，本球得分额外提升 +${Math.round(v * 100)}%！`,
      },
      r2: {
        ruleTag: '打铁吸金', ruleType: 'brick_cash', ruleVals: [0.6, 0.75, 0.9, 1.1, 1.3, 1.55, 1.8, 2.1, 2.45, 2.85],
        ruleDesc: v => `即便打铁也抢下前板赚取 ${Math.round(v * 100)}% 基准钞票！`,
      },
      r3: {
        ruleTag: '铁血保连', ruleType: 'keep_streak', ruleVals: [0.30, 0.36, 0.42, 0.49, 0.56, 0.63, 0.71, 0.79, 0.87, 0.95],
        ruleDesc: v => `断连时保留 ${Math.round(v * 100)}% 连击层数不归零！`,
      },
    }),
    tiers: [
      { need: 2,  desc: '2件套：自身能力 +20%，全队绝技触发率 +8%', eff: { powerPct: 0.20, teamSkill: 0.08 } },
      { need: 4,  desc: '4件套：全队能力 +25%，过关护具掉率 +4% 且高品质提升', eff: { powerPct: 0.25, teamPowerPct: 0.25, gearDropBonus: 0.04, zoneDynasty: true } },
      { need: 6,  desc: '6件套：全队能力再 +30%，过关护具掉率再 +5%', eff: { teamPowerPct: 0.30, gearDropBonus: 0.05 } },
      { need: 10, desc: '10件满套【👑铁血终极神装】：全队能力 +60%，护具寻宝掉率拉满！', eff: { powerPct: 0.90, teamPowerPct: 0.60, gearDropBonus: 0.08, zoneDynasty: true } },
    ],
  },
  air: {
    id: 'air', name: '飞人套', icon: '⚡', color: '#fb923c', accent: '#7c2d12', zoneName: '飞人套',
    archetype: '暴力扣篮·极速爆发流',
    items: buildSetItems('飞人', {
      r1: {
        ruleTag: '暴力战斧扣篮', ruleType: 'dunk_boost', ruleVals: [0.18, 0.24, 0.30, 0.38, 0.46, 0.56, 0.68, 0.80, 0.94, 1.10],
        ruleDesc: v => `扣篮得分大幅飙升 +${Math.round(v * 100)}%！`,
      },
      r2: {
        ruleTag: '空中连击追扣', ruleType: 'clutch_followup', ruleVals: [0.18, 0.23, 0.28, 0.34, 0.40, 0.48, 0.56, 0.65, 0.74, 0.85],
        ruleDesc: v => `命中后 ${Math.round(v * 100)}% 概率空中二次补扣追击！`,
      },
      r3: {
        ruleTag: '飞天保连', ruleType: 'putback_save', ruleVals: [0.25, 0.31, 0.37, 0.44, 0.51, 0.58, 0.66, 0.74, 0.82, 0.90],
        ruleDesc: v => `打铁时 ${Math.round(v * 100)}% 概率飞身补扣保连！`,
      },
    }),
    tiers: [
      { need: 2,  desc: '2件套：自身能力 +24%，全队命中率 +4%', eff: { powerPct: 0.24, teamHit: 0.04 } },
      { need: 4,  desc: '4件套：自身能力 +48%，护具触发率 +18%，全队绝技 +10%', eff: { powerPct: 0.48, ruleBoost: 0.18, teamSkill: 0.10 } },
      { need: 6,  desc: '6件套：全队能力 +26%，全队命中 +6%，精英关得分 +30%', eff: { teamPowerPct: 0.26, teamHit: 0.06, eliteBonus: 0.30 } },
      { need: 10, desc: '10件满套【👑飞人终极神装】：自身能力 +110%，全队能力 +35%！', eff: { powerPct: 1.10, teamPowerPct: 0.35, eliteBonus: 0.60 } },
    ],
  },
};

// ================= BONDS (获得全部成员即永久激活，无位置冲突！) =================
export const COMBOS = [
  {
    id: 'trio_bros',
    name: '传奇铁三角',
    icon: '🔥',
    tag: '原创专属',
    isSpecial: true,
    members: ['pf_lzc', 'sf_hhw', 'sg_hxy'],
    desc: '集齐老刀 + 老胡 + 老霍永久激活：全队得分能力翻倍（×2）+ 炫彩光环！',
    effect: { scoreBonus: 1.0 },
  },
  {
    id: 'splash',
    name: '水花雨神',
    icon: '💦',
    tag: '三分流',
    members: ['pg_curry', 'sg_klay'],
    desc: '拥有即激活：全队三分得分 +35%、三分钞票 +40%',
    effect: { threeScoreBonus: 0.35, threeCash: 0.40 },
  },
  {
    id: 'ok_duo',
    name: 'OK 紫金王朝',
    icon: '🏆',
    tag: '精英杀手',
    members: ['sg_kobe', 'c_shaq'],
    desc: '拥有即激活：限时精英关得分 +40%、全队能力值 +18%',
    effect: { eliteBonus: 0.40, powerPct: 0.18 },
  },
  {
    id: 'luka_kyrie',
    name: '达拉斯双核',
    icon: '⚡',
    tag: '高频技能',
    members: ['pg_luka', 'pg_kyrie'],
    desc: '拥有即激活：全队绝技触发率 +15%、出手攻速 +15%',
    effect: { skillChance: 0.15, speedBonus: 0.15 },
  },
  {
    id: 'celtics_jays',
    name: '绿军双探花',
    icon: '🍀',
    tag: '稳健保连',
    members: ['sf_tatum', 'sg_brown'],
    desc: '拥有即激活：全队能力值 +18%、打铁时 35% 概率保连不断',
    effect: { powerPct: 0.18, keepStreakChance: 0.35 },
  },
  {
    id: 'okc_young',
    name: '雷霆青年军',
    icon: '🌩️',
    tag: '刷钱寻宝',
    members: ['pg_sga', 'pf_chet', 'sf_jdub'],
    desc: '拥有即激活：全队钞票 +35%、稀世护具掉率 +2%',
    effect: { cash: 0.35, gearDropBonus: 0.02 },
  },
  {
    id: 'king_uncle',
    name: '骑士绝地逆转',
    icon: '👑',
    tag: '全能进攻',
    members: ['sf_lebron', 'pg_kyrie'],
    desc: '拥有即激活：全队能力值 +15%、绝技触发率 +10%',
    effect: { powerPct: 0.15, skillChance: 0.10 },
  },
  {
    id: 'mj_ant',
    name: '飞人血脉',
    icon: '🐐',
    tag: '得分爆发',
    members: ['sg_mj', 'sg_ant'],
    desc: '拥有即激活：全队能力值 +18%、全队得分 +20%',
    effect: { powerPct: 0.18, scoreBonus: 0.20 },
  },
  {
    id: 'lakers_duo',
    name: '紫金詹眉',
    icon: '💜',
    tag: '紫金统治',
    members: ['sf_lebron', 'pf_ad'],
    desc: '拥有即激活：全队能力值 +18%、精英关得分 +20%',
    effect: { powerPct: 0.18, eliteBonus: 0.20 },
  },
  {
    id: 'twin_towers',
    name: '东方魔兽双塔',
    icon: '🏯',
    tag: '双塔吸金',
    members: ['c_yao', 'c_howard'],
    desc: '拥有即激活：全队钞票 +30%、稀世护具掉率 +2%',
    effect: { cash: 0.30, gearDropBonus: 0.02 },
  },
  {
    id: 'french_wall',
    name: '法兰西禁飞区',
    icon: '🇫🇷',
    tag: '精准压制',
    members: ['c_wemby', 'c_gobert'],
    desc: '拥有即激活：全队命中率 +6%、精英关得分 +20%',
    effect: { hitBonus: 0.06, eliteBonus: 0.20 },
  },
  {
    id: 'suns_trio',
    name: '凤凰城三枪',
    icon: '☀️',
    tag: '火力全开',
    members: ['sf_kd', 'sg_booker', 'sg_beal'],
    desc: '拥有即激活：全队能力值 +20%、全队钞票 +20%',
    effect: { powerPct: 0.20, cash: 0.20 },
  },
];

// ================= REDEEM / GIFT CODES =================
export const REDEEM_CODES = {
  KDA666:      { label: '新手大礼包', cash: 2000 },
  NBA888:      { label: '全明星福利', cash: 5000 },
  VIP2026:     { label: '年度至尊礼', cash: 8888 },
  TIESANJIAO:  { label: '铁三角专属礼', cash: 15000 },
  GEAR999:     { label: '稀世护具礼盒', cash: 0, rareGear: true },
  CZ6666999:   { label: '百万金库码', cash: 1_000_000, repeatable: true },
};

// ================= UNIFIED 100-STAR ALL-STAR POOL (单包$120 / 十连$1000 / 百抽保底A+ / 球探等级) =================
export const PITY_THRESHOLD = 100;

// Progressive Scout Levels (Lv.1 -> Lv.10): more pulls permanently raise high-grade & S odds!
export const SCOUT_LEVELS = [
  { lv: 1,  minPulls: 0,    rateText: 'C 38% ｜ B 42% ｜ A 18% ｜ S 2%',    weights: { 'C-': 13, 'C': 13, 'C+': 12, 'B-': 15, 'B': 14, 'B+': 13, 'A-': 8.5, 'A': 5.8, 'A+': 3.7, 'S': 2.0 } },
  { lv: 2,  minPulls: 20,   rateText: 'C 34% ｜ B 43% ｜ A 20.5% ｜ S 2.5%', weights: { 'C-': 11, 'C': 12, 'C+': 11, 'B-': 15, 'B': 14, 'B+': 14, 'A-': 9.5, 'A': 6.6, 'A+': 4.4, 'S': 2.5 } },
  { lv: 3,  minPulls: 50,   rateText: 'C 30% ｜ B 43% ｜ A 24% ｜ S 3%',    weights: { 'C-': 9,  'C': 10, 'C+': 11, 'B-': 14, 'B': 15, 'B+': 14, 'A-': 11,  'A': 7.8, 'A+': 5.2, 'S': 3.0 } },
  { lv: 4,  minPulls: 100,  rateText: 'C 25% ｜ B 43% ｜ A 28.5% ｜ S 3.5%', weights: { 'C-': 7,  'C': 9,  'C+': 9,  'B-': 14, 'B': 14, 'B+': 15, 'A-': 12.5,'A': 9.5, 'A+': 6.5, 'S': 3.5 } },
  { lv: 5,  minPulls: 180,  rateText: 'C 20% ｜ B 42% ｜ A 34% ｜ S 4%',    weights: { 'C-': 5,  'C': 7,  'C+': 8,  'B-': 13, 'B': 14, 'B+': 15, 'A-': 14.5,'A': 11.5,'A+': 8.0, 'S': 4.0 } },
  { lv: 6,  minPulls: 300,  rateText: 'C 15% ｜ B 40% ｜ A 40.5% ｜ S 4.5%', weights: { 'C-': 3,  'C': 5,  'C+': 7,  'B-': 12, 'B': 13, 'B+': 15, 'A-': 16.5,'A': 14,  'A+': 10,  'S': 4.5 } },
  { lv: 7,  minPulls: 500,  rateText: 'C 10% ｜ B 37% ｜ A 48% ｜ S 5%',    weights: { 'C-': 2,  'C': 3,  'C+': 5,  'B-': 10, 'B': 12, 'B+': 15, 'A-': 19,  'A': 16.5,'A+': 12.5,'S': 5.0 } },
  { lv: 8,  minPulls: 800,  rateText: 'C 6% ｜ B 32% ｜ A 56.5% ｜ S 5.5%',  weights: { 'C-': 1,  'C': 2,  'C+': 3,  'B-': 8,  'B': 11, 'B+': 13, 'A-': 21.5,'A': 19.5,'A+': 15.5,'S': 5.5 } },
  { lv: 9,  minPulls: 1200, rateText: 'C 3% ｜ B 26% ｜ A 65% ｜ S 6%',     weights: { 'C-': 0.5,'C': 1,  'C+': 1.5,'B-': 6,  'B': 9,  'B+': 11, 'A-': 23.5,'A': 22.5,'A+': 19,  'S': 6.0 } },
  { lv: 10, minPulls: 2000, rateText: 'B 20% ｜ A 73% ｜ S 7% (满级无C卡)',  weights: { 'C-': 0,  'C': 0,  'C+': 0,  'B-': 4,  'B': 7,  'B+': 9,  'A-': 25,  'A': 25,  'A+': 23,  'S': 7.0 } },
];

export const PACKS = [
  {
    id: 'allstar_pool',
    kind: 'player',
    eras: ['original', 'active', 'legend'],
    currency: 'cash',
    name: '全明星百人卡池',
    subtitle: '🌟原创10 · 🏀现役82 · 🏛️历史8 全收录',
    rateHint: 'C 38% ｜ B 42% ｜ A 18% ｜ S 2%',
    cost: 120,
    tenCost: 1000,
    count: 1,
    unlockStage: 1,
    badge: '🎴 单包$120 · 十连$1000 · 百抽保底A+',
    color: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 52%, #d97706 100%)',
    gradeWeights: {
      'C-': 13, 'C': 13, 'C+': 12,
      'B-': 15, 'B': 14, 'B+': 13,
      'A-': 8.5, 'A': 5.8, 'A+': 3.7,
      'S': 2.0,
    },
  },
];

// ================= CODEX COLLECTION MILESTONES =================
export const CODEX_MILESTONES = [
  { count: 20,  label: '新星收集者', powerPct: 0.10, cashPct: 0.00, desc: '全队能力 +10%' },
  { count: 40,  label: '全明星球探', powerPct: 0.20, cashPct: 0.15, desc: '能力 +20% · 钞票 +15%' },
  { count: 60,  label: '联盟经理人', powerPct: 0.35, cashPct: 0.30, desc: '能力 +35% · 钞票 +30%' },
  { count: 80,  label: '名人堂收藏', powerPct: 0.55, cashPct: 0.50, desc: '能力 +55% · 钞票 +50%' },
  { count: 100, label: '百星大满贯', powerPct: 1.00, cashPct: 1.00, desc: '能力 +100% · 钞票 +100%' },
];

// ================= ELITE STAGE THEME BOSSES (EVERY 10TH STAGE) =================
export const ELITE_BOSSES = [
  {
    id: 'boss_gobert',
    playerId: 'c_gobert',
    name: '禁飞区·戈贝尔',
    icon: '🗼',
    modTag: '内线封锁：扣篮得分 -35%，三分得分 +25%',
    counterHint: '推荐：💦水花套 + 外线射手',
    dunkMult: 0.65,
    threeMult: 1.25,
    hitDelta: 0,
    cashMult: 1,
  },
  {
    id: 'boss_kawhi',
    playerId: 'sf_kawhi',
    name: '死亡缠绕·伦纳德',
    icon: '🖐️',
    modTag: '铁血窒息：全队命中率 -10%',
    counterHint: '推荐：🐍曼巴套 / 🛡️铁血套保连',
    dunkMult: 1,
    threeMult: 1,
    hitDelta: -0.10,
    cashMult: 1.15,
  },
  {
    id: 'boss_curry',
    playerId: 'pg_curry',
    name: '外线锁防·库日天',
    icon: '💦',
    modTag: '外线贴防：三分得分 -30%，扣篮得分 +35%',
    counterHint: '推荐：🛡️铁血套 + 扣篮猛将',
    dunkMult: 1.35,
    threeMult: 0.70,
    hitDelta: 0,
    cashMult: 1.15,
  },
  {
    id: 'boss_kobe',
    playerId: 'sg_kobe',
    name: '绝杀考验·黑曼巴',
    icon: '🐍',
    modTag: '关键时刻：前10秒得分 -20%，后10秒得分 +60%',
    counterHint: '推荐：🐍曼巴套（精英处决流）',
    dunkMult: 1,
    threeMult: 1,
    hitDelta: 0,
    clutchSplit: true,
    cashMult: 1.3,
  },
  {
    id: 'boss_mj',
    playerId: 'sg_mj',
    name: '总决赛魔王·飞人',
    icon: '👑',
    modTag: '王者威压：命中率 -6%，过关赏金 ×2 & 护具高品质概率提升',
    counterHint: '推荐：SS/SSR 主力 + 满套装',
    dunkMult: 1,
    threeMult: 1,
    hitDelta: -0.06,
    cashMult: 2.0,
    gearQualityBoost: true,
  },
];

// ================= MISSIONS =================
export const MISSIONS = [
  { id: 'm1', text: '撕 1 包球星卡', rewardCash: 180, rewardText: '$180', check: s => s.stats.packsOpened >= 1 },
  { id: 'm2', text: '任意球员升至 5 级', rewardCash: 450, rewardText: '$450', check: s => Object.values(s.roster).some(r => r.level >= 5) },
  { id: 'm3', text: '闯过第 3 关', rewardCash: 600, rewardText: '$600', check: s => s.stage >= 4 },
  { id: 'm4', text: '完成 1 次球员合成或进阶', rewardCash: 900, rewardText: '$900', check: s => (s.stats.playerSynthesized || 0) >= 1 || (s.stats.ssSynthesized || 0) >= 1 },
  { id: 'm5', text: '闯过第 5 关', rewardCash: 1500, rewardText: '$1.5K', check: s => s.stage >= 6 },
  { id: 'm6', text: '获得 1 件护具卡', rewardCash: 2400, rewardText: '$2.4K', check: s => s.stats.gearDropped >= 1 },
  { id: 'm7', text: '穿戴 1 件护具卡', rewardCash: 3600, rewardText: '$3.6K', check: (s, h) => h.equippedGearCount() >= 1 },
  { id: 'm8', text: '闯过第 10 关精英关', rewardCash: 8000, rewardText: '$8K', check: s => s.stage >= 11 },
];

// ================= 7-DAY SIGN-IN REWARDS =================
export const DAILY_SIGNIN_REWARDS = [
  { day: 1, icon: '💵', label: '$2,000',      cash: 2000,  tickets: 0, gear: 0, guaranteedS: false },
  { day: 2, icon: '🎟️', label: '抽卡券 ×3',   cash: 0,     tickets: 3, gear: 0, guaranteedS: false },
  { day: 3, icon: '🛡️', label: '护具礼盒 ×1', cash: 3000,  tickets: 0, gear: 1, guaranteedS: false },
  { day: 4, icon: '🎟️', label: '抽卡券 ×5',   cash: 0,     tickets: 5, gear: 0, guaranteedS: false },
  { day: 5, icon: '💰', label: '$15K + 护具', cash: 15000, tickets: 0, gear: 1, guaranteedS: false },
  { day: 6, icon: '🎫', label: '十连券 ×1',   cash: 0,     tickets: 10, gear: 0, guaranteedS: false },
  { day: 7, icon: '🌟', label: '必得 S 超巨', cash: 10000, tickets: 0, gear: 0, guaranteedS: true  },
];

// ================= DAILY TASKS & ACTIVITY CHESTS =================
export const DAILY_TASKS = [
  { id: 'dt_shots',   icon: '🏀', text: '累计命中 40 球',     statKey: 'shotsMade',    target: 40, act: 20, rewardText: '$3,000',     cash: 3000, tickets: 0 },
  { id: 'dt_stages',  icon: '🏁', text: '通过 5 个关卡',      statKey: 'stagesCleared', target: 5,  act: 20, rewardText: '抽卡券 ×2',  cash: 0,    tickets: 2 },
  { id: 'dt_pulls',   icon: '🎴', text: '抽取 10 张球星卡',   statKey: 'pulls',        target: 10, act: 20, rewardText: '$5,000',     cash: 5000, tickets: 0 },
  { id: 'dt_clutch',  icon: '🔥', text: '开启 2 次关键时刻',  statKey: 'clutchUsed',   target: 2,  act: 20, rewardText: '抽卡券 ×2',  cash: 0,    tickets: 2 },
  { id: 'dt_craft',   icon: '🔨', text: '合成或打造 1 次',    statKey: 'crafts',       target: 1,  act: 20, rewardText: '抽卡券 ×3',  cash: 0,    tickets: 3 },
];

export const DAILY_CHESTS = [
  { id: 'dc_30',  needAct: 30,  icon: '🎁', label: '30 活跃',  rewardText: '抽卡券 ×3',        cash: 2500,  tickets: 3, gear: 0 },
  { id: 'dc_60',  needAct: 60,  icon: '🧰', label: '60 活跃',  rewardText: '护具×1 + 券×3',    cash: 6000,  tickets: 3, gear: 1 },
  { id: 'dc_100', needAct: 100, icon: '👑', label: '100 活跃', rewardText: '十连券 + 稀世护具', cash: 15000, tickets: 10, gear: 1, highGear: true },
];

// ================= ROGUELIKE TACTIC CARDS (3-PICK-1 DRAFT EVERY 3 STAGES) =================
export const MAX_ACTIVE_TACTICS = 6;
export const TACTIC_CARDS = [
  {
    id: 'tc_run_gun', name: '跑轰三分雨', icon: '💦', rarity: 'rare', tag: '三分流',
    desc: '三分出手倾向 +25%，三分得分 +30%（命中率 -4%）',
    effect: { threeProb: 0.25, threeScore: 0.30, hitDelta: -0.04 },
  },
  {
    id: 'tc_paint_king', name: '禁区统治', icon: '💪', rarity: 'rare', tag: '扣篮流',
    desc: '扣篮得分 +45%，扣篮命中额外 +1 连击',
    effect: { dunkScore: 0.45, dunkExtraStreak: 1 },
  },
  {
    id: 'tc_laser_aim', name: '精准制导', icon: '🎯', rarity: 'common', tag: '稳健流',
    desc: '全队基础命中率 +10%，稳定连击不打铁',
    effect: { hitDelta: 0.10 },
  },
  {
    id: 'tc_fast_break', name: '闪电快攻', icon: '⚡', rarity: 'rare', tag: '攻速流',
    desc: '全队出手速度 +22%，所有进球钞票 +15%',
    effect: { speedBonus: 0.22, cashMult: 0.15 },
  },
  {
    id: 'tc_hot_killer', name: '滚烫杀手', icon: '🔥', rarity: 'rare', tag: '连击流',
    desc: '连击 ≥ 6 时全队得分 +35%',
    effect: { hotScoreBonus: 0.35 },
  },
  {
    id: 'tc_hero_ball', name: '巨星单打', icon: '👑', rarity: 'epic', tag: '核心流',
    desc: '队内最高战力球星绝技触发 +25%、得分 +40%',
    effect: { aceSkill: 0.25, aceScore: 0.40 },
  },
  {
    id: 'tc_clutch_gene', name: '关键先生', icon: '🐍', rarity: 'rare', tag: '爆发流',
    desc: '关键时刻持续 +2.5 秒，蓄能速度 +30%',
    effect: { clutchDur: 2.5, clutchChargeMult: 0.30 },
  },
  {
    id: 'tc_cash_printer', name: '球馆印钞机', icon: '💵', rarity: 'common', tag: '发育流',
    desc: '所有进球与过关钞票收益 +30%',
    effect: { cashMult: 0.30 },
  },
  {
    id: 'tc_iron_rebound', name: '铁血前板', icon: '🛡️', rarity: 'common', tag: '保连流',
    desc: '打铁时 35% 概率抢下前板保连不中断',
    effect: { keepStreak: 0.35 },
  },
  {
    id: 'tc_boss_slayer', name: '精英猎手', icon: '⚔️', rarity: 'epic', tag: '攻坚流',
    desc: '20 秒限时精英关全队得分 +38%',
    effect: { eliteScore: 0.38 },
  },
  {
    id: 'tc_team_ball', name: '团队篮球', icon: '🌟', rarity: 'epic', tag: '光环流',
    desc: '全队 5 人配合默契，整体能力值 +18%',
    effect: { teamPowerPct: 0.18 },
  },
  {
    id: 'tc_stamina_pro', name: '体能特训', icon: '🔋', rarity: 'common', tag: '轮换流',
    desc: '首发体力消耗 -35%，替补体力恢复 +45%',
    effect: { staminaDrainMult: -0.35, staminaRecovMult: 0.45 },
  },
  {
    id: 'tc_gambler_3', name: '赌徒三分', icon: '🎲', rarity: 'epic', tag: '高风险',
    desc: '三分得分 +60%、三分钞票 +40%（命中率 -8%）',
    effect: { threeScore: 0.60, threeCash: 0.40, hitDelta: -0.08 },
  },
  {
    id: 'tc_buzzer_beater', name: '读秒绝杀', icon: '🏆', rarity: 'epic', tag: '精英绝杀',
    desc: '精英关最后 8 秒全员必中且得分 +50%',
    effect: { buzzerBeater: true },
  },
  {
    id: 'tc_legend_aura', name: '传奇战术板', icon: '✨', rarity: 'epic', tag: '全能流',
    desc: '全队绝技触发率 +16%，护具词条触发率 +14%',
    effect: { skillChance: 0.16, ruleBoost: 0.14 },
  },
];

// ================= 30 NBA OPPONENT TEAMS (MATCHUP SYSTEM) =================
export const OPPONENT_TEAMS = [
  { id: 'lal', name: '紫金湖人', icon: '🟣', color: '#a855f7', strongPos: 'SF', weakPos: 'PG', styleTag: '锋线强攻' },
  { id: 'bos', name: '波士顿绿军', icon: '☘️', color: '#22c55e', strongPos: 'SG', weakPos: 'C',  styleTag: '双探花压制' },
  { id: 'gsw', name: '金州勇士', icon: '💛', color: '#facc15', strongPos: 'PG', weakPos: 'C',  styleTag: '外线三分雨' },
  { id: 'den', name: '丹佛掘金', icon: '⛏️', color: '#3b82f6', strongPos: 'C',  weakPos: 'SG', styleTag: '中锋策应' },
  { id: 'okc', name: '俄城雷霆', icon: '⚡', color: '#38bdf8', strongPos: 'PG', weakPos: 'PF', styleTag: '青春风暴' },
  { id: 'phx', name: '菲尼克斯太阳', icon: '☀️', color: '#f97316', strongPos: 'SG', weakPos: 'C',  styleTag: '中投死光' },
  { id: 'dal', name: '达拉斯独行侠', icon: '🐴', color: '#2563eb', strongPos: 'PG', weakPos: 'PF', styleTag: '后场双核' },
  { id: 'mil', name: '密尔沃基雄鹿', icon: '🦌', color: '#15803d', strongPos: 'PF', weakPos: 'SG', styleTag: '禁区怪物' },
  { id: 'phi', name: '费城76人', icon: '🔔', color: '#1d4ed8', strongPos: 'C',  weakPos: 'SF', styleTag: '内线巨兽' },
  { id: 'min', name: '明尼苏达森林狼', icon: '🐺', color: '#0ea5e9', strongPos: 'SG', weakPos: 'PG', styleTag: '双塔护筐' },
  { id: 'nyk', name: '纽约尼克斯', icon: '🗽', color: '#ea580c', strongPos: 'PG', weakPos: 'C',  styleTag: '铁血锡伯杜' },
  { id: 'mia', name: '迈阿密热火', icon: '🔥', color: '#dc2626', strongPos: 'SF', weakPos: 'PG', styleTag: '热火文化' },
  { id: 'mem', name: '孟菲斯灰熊', icon: '🐻', color: '#0284c7', strongPos: 'PG', weakPos: 'SF', styleTag: '暴力冲筐' },
  { id: 'lac', name: '洛杉矶快船', icon: '⛵', color: '#ef4444', strongPos: 'SF', weakPos: 'C',  styleTag: '锋线绞杀' },
  { id: 'sac', name: '萨克拉门托国王', icon: '👑', color: '#7c3aed', strongPos: 'PG', weakPos: 'PF', styleTag: '点亮光束' },
  { id: 'cle', name: '克利夫兰骑士', icon: '⚔️', color: '#991b1b', strongPos: 'SG', weakPos: 'SF', styleTag: '内外双核' },
  { id: 'orl', name: '奥兰多魔术', icon: '✨', color: '#2563eb', strongPos: 'PF', weakPos: 'PG', styleTag: '长人阵防守' },
  { id: 'ind', name: '印第安纳步行者', icon: '🏎️', color: '#eab308', strongPos: 'PG', weakPos: 'C',  styleTag: '极速炮轰' },
  { id: 'hou', name: '休斯顿火箭', icon: '🚀', color: '#dc2626', strongPos: 'C',  weakPos: 'PG', styleTag: '休城天赋团' },
  { id: 'sas', name: '圣安东尼奥马刺', icon: '🌵', color: '#94a3b8', strongPos: 'C',  weakPos: 'SG', styleTag: '遮天蔽日' },
  { id: 'nop', name: '新奥尔良鹈鹕', icon: '🦅', color: '#0f766e', strongPos: 'PF', weakPos: 'PG', styleTag: '重装冲击' },
  { id: 'atl', name: '亚特兰大老鹰', icon: '🦅', color: '#e11d48', strongPos: 'PG', weakPos: 'C',  styleTag: '挡拆外线' },
  { id: 'chi', name: '芝加哥公牛', icon: '🐂', color: '#b91c1c', strongPos: 'SG', weakPos: 'PF', styleTag: '中投快攻' },
  { id: 'bkn', name: '布鲁克林篮网', icon: '🌉', color: '#64748b', strongPos: 'SF', weakPos: 'C',  styleTag: '侧翼机动' },
  { id: 'tor', name: '多伦多猛龙', icon: '🦖', color: '#be123c', strongPos: 'PF', weakPos: 'SG', styleTag: '锋线转换' },
  { id: 'uta', name: '犹他爵士', icon: '🎷', color: '#ca8a04', strongPos: 'PF', weakPos: 'PG', styleTag: '高炮台体系' },
  { id: 'por', name: '波特兰开拓者', icon: '🌹', color: '#dc2626', strongPos: 'SG', weakPos: 'PF', styleTag: '后场乱战' },
  { id: 'cha', name: '夏洛特黄蜂', icon: '🐝', color: '#0d9488', strongPos: 'PG', weakPos: 'C',  styleTag: '华丽快打' },
  { id: 'was', name: '华盛顿奇才', icon: '🧙', color: '#1d4ed8', strongPos: 'SF', weakPos: 'C',  styleTag: '外线自由火' },
  { id: 'det', name: '底特律活塞', icon: '⚙️', color: '#2563eb', strongPos: 'PG', weakPos: 'SF', styleTag: '硬汉肉搏' },
];

// ================= DYNAMIC LINEUP SYSTEMS (STYLE / ERA SYNERGY) =================
export const LINEUP_SYSTEMS = [
  {
    id: 'sys_five_out', name: '五外炮轰', icon: '💦', color: '#38bdf8',
    condText: '首发 5 人中至少有 3 名「三分」风格球星',
    desc: '全队三分得分 +25% · 出手速度 +12%',
    progress: members => {
      const n = members.filter(m => m.player.style === 'three').length;
      return { cur: n, need: 3, text: `三分风格 ${n}/3` };
    },
    check: members => members.filter(m => m.player.style === 'three').length >= 3,
    effect: { threeScore: 0.25, speedBonus: 0.12 },
  },
  {
    id: 'sys_lob_city', name: '暴力空接', icon: '💪', color: '#fb923c',
    condText: '首发 5 人中至少有 3 名「扣篮」风格球星',
    desc: '全队扣篮得分 +32% · 打铁 20% 概率保连',
    progress: members => {
      const n = members.filter(m => m.player.style === 'dunk').length;
      return { cur: n, need: 3, text: `扣篮风格 ${n}/3` };
    },
    check: members => members.filter(m => m.player.style === 'dunk').length >= 3,
    effect: { dunkScore: 0.32, keepStreak: 0.20 },
  },
  {
    id: 'sys_balanced', name: '均衡全能', icon: '⚖️', color: '#4ade80',
    condText: '首发中同时包含「三分」「扣篮」「均衡」3 种风格各至少 1 人',
    desc: '全队能力值 +14% · 命中率 +6%',
    progress: members => {
      const s = new Set(members.map(m => m.player.style));
      const n = (s.has('three') ? 1 : 0) + (s.has('dunk') ? 1 : 0) + (s.has('balanced') ? 1 : 0);
      return { cur: n, need: 3, text: `风格种类 ${n}/3` };
    },
    check: members => {
      const s = new Set(members.map(m => m.player.style));
      return s.has('three') && s.has('dunk') && s.has('balanced');
    },
    effect: { teamPowerPct: 0.14, hitDelta: 0.06 },
  },
  {
    id: 'sys_street', name: '街头风暴', icon: '🌟', color: '#34d399',
    condText: '首发 5 人中至少有 2 名「原创」球星（左上角带原创标）',
    desc: '全队钞票收益 +25% · 绝技触发率 +12%',
    progress: members => {
      const n = members.filter(m => m.player.era === 'original').length;
      return { cur: n, need: 2, text: `原创球星 ${n}/2` };
    },
    check: members => members.filter(m => m.player.era === 'original').length >= 2,
    effect: { cashMult: 0.25, skillChance: 0.12 },
  },
  {
    id: 'sys_dynasty', name: '传奇王朝', icon: '🏛️', color: '#fbbf24',
    condText: '首发 5 人中至少有 2 名「历史传奇」球星（乔丹/科比/奥尼尔等）',
    desc: '精英关得分 +30% · 全队能力值 +12%',
    progress: members => {
      const n = members.filter(m => m.player.era === 'legend').length;
      return { cur: n, need: 2, text: `历史球星 ${n}/2` };
    },
    check: members => members.filter(m => m.player.era === 'legend').length >= 2,
    effect: { eliteScore: 0.30, teamPowerPct: 0.12 },
  },
];

// ================= v2.9.4 SEASON PLAYOFFS & CHAMPIONSHIP =================
export const SEASON_ROUNDS = [
  { idx: 0, id: 'regular',    name: '常规赛排位战', icon: '🏀', powerMult: 0.95, rewardCash: 5000,  tickets: 2, gear: 0 },
  { idx: 1, id: 'first_rnd',  name: '季后赛首轮',   icon: '⚔️', powerMult: 1.35, rewardCash: 9500,  tickets: 3, gear: 0 },
  { idx: 2, id: 'semis',      name: '分区半决赛',   icon: '🔥', powerMult: 1.85, rewardCash: 16000, tickets: 4, gear: 1 },
  { idx: 3, id: 'conf_final', name: '分区决赛',     icon: '⚡', powerMult: 2.50, rewardCash: 26000, tickets: 5, gear: 1 },
  { idx: 4, id: 'finals',     name: 'NBA 总决赛',   icon: '🏆', powerMult: 3.35, rewardCash: 50000, tickets: 10, gear: 1, isFinals: true },
];

// ================= v2.9.4 GRASSROOTS ORIGINAL PLAYER AWAKENING =================
export const ORIGINAL_AWAKEN_STAGES = [
  { stage: 1, label: '一阶觉醒', reqLv: 5,  cost: 3500,   powerBonus: 0.25 },
  { stage: 2, label: '二阶觉醒', reqLv: 12, cost: 18000,  powerBonus: 0.55 },
  { stage: 3, label: '三阶觉醒', reqLv: 20, cost: 85000,  powerBonus: 0.95 },
  { stage: 4, label: '传奇觉醒', reqLv: 30, cost: 350000, powerBonus: 1.50 },
];

export const ORIGINAL_AWAKEN_TITLES = {
  pf_lzc:    ['野球场老刀', '篮板收割机', '禁区统治者', '中国篮板王', '传奇·老刀'],
  sf_hhw:    ['二中林黛玉', '校队神射手', '省赛三分王', '绝杀书生',   '传奇·老胡'],
  sg_hxy:    ['曾经控球过狗', '脚踝终结者', '半场指挥官', '街球节奏大师', '传奇·老霍'],
  pg_rookie: ['公园小胖', '社区发牌手', '街头魔术师', '公园球王',   '传奇·小胖'],
  pg_street: ['甜水巷阿伟', '变向幽灵', '城市街球王', '脚踝收割机', '传奇·阿伟'],
  sg_rookie: ['地脚老王', '底角冷箭手', '野球神投手', '无解干拔王', '传奇·老王'],
  sg_dunker: ['弹簧扣将', '滑翔风车手', '篮筐轰炸机', '民间扣篮王', '传奇·弹簧'],
  sf_rookie: ['铁柱', '底角硬汉', '铜墙铁壁', '铁血大锁',         '传奇·铁柱'],
  pf_rookie: ['工地大壮', '重型卡位王', '禁区推土机', '力量巨兽',   '传奇·大壮'],
  c_rookie:  ['勾手阿强', '天勾学徒', '禁区摩天楼', '野球场姚明', '传奇·阿强'],
};
