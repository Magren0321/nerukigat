import type { GameCollectionRecord } from '@/components/collection/types';

// 在这里维护游戏记录：
// title 为名称，meta 为平台，note 为备注。
// 除 title 外，其余字段都可以省略。
// 页面严格按照本文件中的先后顺序展示。

export const gameRecords = [
  {
    title: '星露谷物语',
    meta: 'PC Steam',
  },

  // 生化危机
  {
    title: '生化危机 2：重制版',
    meta: 'PC Steam',
  },
  {
    title: '生化危机 3',
    meta: 'PC Steam',
  },
  {
    title: '生化危机 4：重制版',
    meta: 'PC Steam',
  },
  {
    title: '生化危机 7',
    meta: 'PC Steam',
  },
  {
    title: '生化危机：安魂曲',
    meta: 'PC Steam',
  },
  {
    title: '生化危机 8：村庄',
    meta: 'PC Steam',
  },

  // 女神异闻录
  {
    title: '女神异闻录 3 Reload',
    meta: 'PC Steam',

  },
  {
    title: '女神异闻录 5 皇家版',
    meta: 'PC Steam',
  },
  {
    title: '女神异闻录 5 乱战：魅影攻手',
    meta: 'PC Steam',
  },

  // 怪物猎人
  {
    title: '怪物猎人：荒野',
    meta: 'PC Steam',
  },
  {
    title: '怪物猎人：崛起',
    meta: 'PC Steam',
  },
  {
    title: '怪物猎人：世界',
    meta: 'PC Steam',
  },

  // 空洞骑士
  {
    title: '空洞骑士',
    meta: 'PC Steam',
  },
  {
    title: '空洞骑士：丝之歌',
    meta: 'PC Steam',
  },

  // 优先记录
  {
    title: '鬼武者：剑之道',
    meta: 'PC Steam',
  },
  {
    title: 'PRAGMATA',
    meta: 'PC Steam',
  },
  {
    title: '只狼：影逝二度',
    meta: 'PC Steam',
  },
  {
    title: '荒野大镖客：救赎 2',
    meta: 'PC Steam',
  },
  {
    title: '影之刃零',
    meta: 'PC Steam',
  },
  // RPG
  {
    title: '艾尔登法环',
    meta: 'PC Steam',
  },
  {
    title: '古剑奇谭三',
    meta: 'PC Steam',
  },
  {
    title: '黑神话：悟空',
    meta: 'PC Steam',
  },
  {
    title: '霍格沃茨之遗',
    meta: 'PC Steam',
  },
  {
    title: '赛博朋克 2077',
    meta: 'PC Steam',
  },
  {
    title: '巫师 3：狂猎',
    meta: 'PC Steam',
  },
  {
    title: '漫威蜘蛛侠：重制版',
    meta: 'PC Steam',
  },
  {
    title: '博德之门 3',
    meta: 'PC Steam',
  },

  // 死亡搁浅
  {
    title: '死亡搁浅 2：冥滩之上',
    meta: 'PC Steam',
  },
  {
    title: '死亡搁浅：导演剪辑版',
    meta: 'PC Steam',
  },

  // 饥荒
  {
    title: '饥荒',
    meta: 'PC Steam',
  },
  {
    title: '饥荒联机版',
    meta: 'PC Steam',
  },

  // 古墓丽影
  {
    title: '古墓丽影：崛起',
    meta: 'PC Steam',
  },
  {
    title: '古墓丽影',
    meta: 'PC Steam',
  },

  {
    title: '米塔 MiSide',
    meta: 'PC Steam',
  },
  {
    title: '魔法使之夜',
    meta: 'PC Steam',
  },
  {
    title: '情感反诈模拟器',
    meta: 'PC Steam',
  },
  {
    title: '双人成行',
    meta: 'PC Steam',
  },
  {
    title: '糖豆人',
    meta: 'PC Steam',
  },
  {
    title: '永劫无间',
    meta: 'PC Steam',
  },

  // 小小梦魇
  {
    title: '小小梦魇 2',
    meta: 'PC Steam',
  },
  {
    title: '小小梦魇',
    meta: 'PC Steam',
  },

  {
    title: '茶杯头',
    meta: 'PC Steam',
  },
  {
    title: '奥日与萤火意志',
    meta: 'PC Steam',
  },
  {
    title: 'Poly Bridge',
    meta: 'PC Steam',
  },

  // 刺客信条
  {
    title: '刺客信条 2',
    meta: 'PC Steam',
  },
  {
    title: '刺客信条：兄弟会',
    meta: 'PC Steam',
  },
  {
    title: '刺客信条：启示录',
    meta: 'PC Steam',
  },
  {
    title: '刺客信条 3',
    meta: 'PC Steam',
  },
  {
    title: '刺客信条 4：黑旗',
    meta: 'PC Steam',
  },
  {
    title: '刺客信条：奥德赛',
    meta: 'PC Steam',
  },

  // 第一人称射击
  {
    title: '彩虹六号：围攻',
    meta: 'PC Steam',
  },
  {
    title: '反恐精英 2',
    meta: 'PC Steam',
  },
  {
    title: '星际战甲',
    meta: 'PC Steam',
  },
  {
    title: '瓦罗兰特',
    meta: 'PC',
  },

  // Nintendo Switch
  {
    title: '宝可梦 剑',
    meta: 'Nintendo Switch',
  },
  {
    title: '宝可梦 紫',
    meta: 'Nintendo Switch',
  },
  {
    title: '宝可梦传说 阿尔宙斯',
    meta: 'Nintendo Switch',
  },
  {
    title: '塞尔达传说：旷野之息',
    meta: 'Nintendo Switch',
  },
  {
    title: '塞尔达传说：王国之泪',
    meta: 'Nintendo Switch',
  },
  {
    title: '喷射战士 3',
    meta: 'Nintendo Switch',
  },
  {
    title: '任天堂全明星大乱斗 特别版',
    meta: 'Nintendo Switch',
  },
  {
    title: '集合啦！动物森友会',
    meta: 'Nintendo Switch',
  },
  {
    title: '女神异闻录 5 皇家版',
    meta: 'Nintendo Switch',
  },
  {
    title: '超级马力欧创作家 2',
    meta: 'Nintendo Switch',
  },
  {
    title: '怪物猎人：崛起',
    meta: 'Nintendo Switch',
  },
  {
    title: '蔚蓝',
    meta: 'Nintendo Switch',
  },
  {
    title: '马里奥赛车8 豪华版',
    meta: 'Nintendo Switch',
  },
  {
    title: 'NBA 2K20',
    meta: 'Nintendo Switch',
  },
  {
    title: '胡闹厨房2',
    meta: 'Nintendo Switch',
  },
  {
    title: '舞力全开 2022',
    meta: 'Nintendo Switch',
  },
  {
    title: '人类：一败涂地',
    meta: 'Nintendo Switch',
  },
  {
    title: '逃生2',
    meta: 'Nintendo Switch',
  },
  {
    title: '八方旅人',
    meta: 'Nintendo Switch',
  },
  {
    title: '星之卡比 Wii 豪华版',
    meta: 'Nintendo Switch',
  },
] satisfies GameCollectionRecord[];
