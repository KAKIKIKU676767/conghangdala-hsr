/* ===================================================================
   从夯到拉 · 崩铁版 —— 数据集（自动生成）

   数据来源：米游社《崩坏：星穹铁道》WIKI（开拓者笔记）
     · 角色列表   https://act-api-takumi-static.mihoyo.com/common/blackboard/sr_wiki/v1/home/content/list?channel_id=18&app_sn=sr_wiki
     · 属性表     content_id=814（角色一览，含 属性/命途/星级/阵营/体型）
     · 角色详情   https://act-api-takumi-static.mihoyo.com/common/blackboard/sr_wiki/v1/content/info?content_id=...&app_sn=sr_wiki
   抓取日期：2026-12-15，共 105 位角色。

   说明：少数最新角色尚未进入《角色一览》属性表，其「体型」是按官方立绘 /
   既有形态推断的（流萤·末光、失乡客、开拓者·终末（女）、开拓者·终末（男）、艾莲、耀嘉音）。
   头像来自官方 WIKI（源图本身为 300×300），已转为本地 WebP，放在 assets/avatars/。
   另外生成的 js/avatars.js 内嵌同一批图片，只在 file:// 直接打开时加载，用来避免
   本地文件图片污染 canvas、导致分享图无法导出。
   想换主题：改 attrs 与 items，并重新生成 js/avatars.js（见 README）。
   =================================================================== */
(function (root) {
  root.DATASET = {
  "id": "hsr",
  "title": "星穹角色",
  "reportTitle": "崩铁XP报告",
  "shortTitle": "角色",
  "unit": "位",
  "datasetLabel": "选角色范围",
  "intro": "105 位《崩坏：星穹铁道》角色，从星穹列车到翁法罗斯。没有标准答案，只看你愿意为谁抽卡。",
  "credit": "角色头像与基础信息来自米游社《崩坏：星穹铁道》WIKI（开拓者笔记）· 数据截至 2026-12-15 · 爱好者制作的非官方工具",
  "attrs": [
    {
      "key": "element",
      "label": "属性",
      "code": "E",
      "values": [
        "物理",
        "火",
        "冰",
        "雷",
        "风",
        "量子",
        "虚数"
      ]
    },
    {
      "key": "path",
      "label": "命途",
      "code": "P",
      "values": [
        "毁灭",
        "巡猎",
        "智识",
        "同谐",
        "虚无",
        "存护",
        "丰饶",
        "记忆",
        "欢愉",
        "终末"
      ]
    },
    {
      "key": "rarity",
      "label": "星级",
      "code": "S",
      "values": [
        "五星",
        "四星"
      ]
    },
    {
      "key": "faction",
      "label": "阵营",
      "code": "F",
      "values": [
        "星穹列车",
        "仙舟「罗浮」",
        "翁法罗斯",
        "贝洛伯格",
        "星核猎手",
        "异界",
        "空间站「黑塔」",
        "星际和平公司",
        "二相乐园",
        "匹诺康尼",
        "仙舟「曜青」",
        "巡海游侠",
        "白日梦酒店",
        "博识学会",
        "纯美骑士团",
        "焚化工",
        "假面愚者",
        "猎犬家系",
        "流光忆庭",
        "无名域",
        "仙舟「玉阙」",
        "仙舟「朱明」",
        "银河",
        "自灭者"
      ]
    },
    {
      "key": "body",
      "label": "体型",
      "code": "B",
      "values": [
        "少女",
        "成男",
        "成女",
        "少年",
        "幼女"
      ]
    }
  ],
  "tierNames": [
    "夯",
    "顶级",
    "人上人",
    "NPC",
    "拉完了"
  ],
  "tierSubs": [
    "前 5%",
    "前 20%",
    "中上",
    "中下",
    "后 20%"
  ],
  "tierProps": [
    0.05,
    0.15,
    0.3,
    0.3,
    0.2
  ],
  "items": [
    {
      "id": "8902",
      "name": "流萤·末光",
      "img": "assets/avatars/8902.webp",
      "attrs": {
        "element": "火",
        "path": "终末",
        "rarity": "五星",
        "faction": "星核猎手",
        "body": "少女"
      }
    },
    {
      "id": "8901",
      "name": "失乡客",
      "img": "assets/avatars/8901.webp",
      "attrs": {
        "element": "物理",
        "path": "同谐",
        "rarity": "五星",
        "faction": "无名域",
        "body": "成男"
      }
    },
    {
      "id": "8900",
      "name": "开拓者·终末（女）",
      "img": "assets/avatars/8900.webp",
      "attrs": {
        "element": "风",
        "path": "终末",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少女"
      }
    },
    {
      "id": "8899",
      "name": "开拓者·终末（男）",
      "img": "assets/avatars/8899.webp",
      "attrs": {
        "element": "风",
        "path": "终末",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少年"
      }
    },
    {
      "id": "8174",
      "name": "艾莲",
      "img": "assets/avatars/8174.webp",
      "attrs": {
        "element": "冰",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "异界",
        "body": "少女"
      }
    },
    {
      "id": "8175",
      "name": "耀嘉音",
      "img": "assets/avatars/8175.webp",
      "attrs": {
        "element": "量子",
        "path": "同谐",
        "rarity": "五星",
        "faction": "异界",
        "body": "成女"
      }
    },
    {
      "id": "8099",
      "name": "星神★阿哈",
      "img": "assets/avatars/8099.webp",
      "attrs": {
        "element": "量子",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "银河",
        "body": "成女"
      }
    },
    {
      "id": "2300",
      "name": "黄泉",
      "img": "assets/avatars/2300.webp",
      "attrs": {
        "element": "雷",
        "path": "虚无",
        "rarity": "五星",
        "faction": "自灭者",
        "body": "成女"
      }
    },
    {
      "id": "1472",
      "name": "丹恒·饮月",
      "img": "assets/avatars/1472.webp",
      "attrs": {
        "element": "虚数",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "少年"
      }
    },
    {
      "id": "389",
      "name": "景元",
      "img": "assets/avatars/389.webp",
      "attrs": {
        "element": "雷",
        "path": "智识",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "成男"
      }
    },
    {
      "id": "7044",
      "name": "银狼LV.999",
      "img": "assets/avatars/7044.webp",
      "attrs": {
        "element": "虚数",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "星核猎手",
        "body": "少女"
      }
    },
    {
      "id": "6747",
      "name": "火花",
      "img": "assets/avatars/6747.webp",
      "attrs": {
        "element": "火",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "二相乐园",
        "body": "少女"
      }
    },
    {
      "id": "6746",
      "name": "爻光",
      "img": "assets/avatars/6746.webp",
      "attrs": {
        "element": "物理",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "仙舟「玉阙」",
        "body": "少女"
      }
    },
    {
      "id": "7935",
      "name": "真珠",
      "img": "assets/avatars/7935.webp",
      "attrs": {
        "element": "冰",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "星际和平公司",
        "body": "成女"
      }
    },
    {
      "id": "7155",
      "name": "千冶·刃",
      "img": "assets/avatars/7155.webp",
      "attrs": {
        "element": "火",
        "path": "虚无",
        "rarity": "五星",
        "faction": "星核猎手",
        "body": "成男"
      }
    },
    {
      "id": "7045",
      "name": "绯英",
      "img": "assets/avatars/7045.webp",
      "attrs": {
        "element": "物理",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "二相乐园",
        "body": "少女"
      }
    },
    {
      "id": "7725",
      "name": "砂金·戏浪",
      "img": "assets/avatars/7725.webp",
      "attrs": {
        "element": "量子",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "星际和平公司",
        "body": "成男"
      }
    },
    {
      "id": "6814",
      "name": "不死途",
      "img": "assets/avatars/6814.webp",
      "attrs": {
        "element": "雷",
        "path": "巡猎",
        "rarity": "五星",
        "faction": "二相乐园",
        "body": "成男"
      }
    },
    {
      "id": "7726",
      "name": "知更鸟·晴歌",
      "img": "assets/avatars/7726.webp",
      "attrs": {
        "element": "风",
        "path": "记忆",
        "rarity": "五星",
        "faction": "匹诺康尼",
        "body": "少女"
      }
    },
    {
      "id": "5108",
      "name": "风堇",
      "img": "assets/avatars/5108.webp",
      "attrs": {
        "element": "风",
        "path": "记忆",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "少女"
      }
    },
    {
      "id": "5737",
      "name": "丹恒·腾荒",
      "img": "assets/avatars/5737.webp",
      "attrs": {
        "element": "物理",
        "path": "存护",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "成男"
      }
    },
    {
      "id": "7500",
      "name": "远坂凛",
      "img": "assets/avatars/7500.webp",
      "attrs": {
        "element": "量子",
        "path": "智识",
        "rarity": "五星",
        "faction": "异界",
        "body": "少女"
      }
    },
    {
      "id": "7499",
      "name": "吉尔伽美什",
      "img": "assets/avatars/7499.webp",
      "attrs": {
        "element": "雷",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "异界",
        "body": "成男"
      }
    },
    {
      "id": "7484",
      "name": "姬子·启行",
      "img": "assets/avatars/7484.webp",
      "attrs": {
        "element": "火",
        "path": "智识",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "成女"
      }
    },
    {
      "id": "5583",
      "name": "刻律德菈",
      "img": "assets/avatars/5583.webp",
      "attrs": {
        "element": "风",
        "path": "同谐",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "幼女"
      }
    },
    {
      "id": "4917",
      "name": "那刻夏",
      "img": "assets/avatars/4917.webp",
      "attrs": {
        "element": "风",
        "path": "智识",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "成男"
      }
    },
    {
      "id": "2302",
      "name": "砂金",
      "img": "assets/avatars/2302.webp",
      "attrs": {
        "element": "虚数",
        "path": "存护",
        "rarity": "五星",
        "faction": "星际和平公司",
        "body": "成男"
      }
    },
    {
      "id": "5736",
      "name": "长夜月",
      "img": "assets/avatars/5736.webp",
      "attrs": {
        "element": "冰",
        "path": "记忆",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "少女"
      }
    },
    {
      "id": "5851",
      "name": "昔涟",
      "img": "assets/avatars/5851.webp",
      "attrs": {
        "element": "冰",
        "path": "记忆",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "少女"
      }
    },
    {
      "id": "5107",
      "name": "白厄",
      "img": "assets/avatars/5107.webp",
      "attrs": {
        "element": "物理",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "成男"
      }
    },
    {
      "id": "4608",
      "name": "缇宝",
      "img": "assets/avatars/4608.webp",
      "attrs": {
        "element": "量子",
        "path": "同谐",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "幼女"
      }
    },
    {
      "id": "4174",
      "name": "星期日",
      "img": "assets/avatars/4174.webp",
      "attrs": {
        "element": "虚数",
        "path": "同谐",
        "rarity": "五星",
        "faction": "匹诺康尼",
        "body": "成男"
      }
    },
    {
      "id": "3501",
      "name": "飞霄",
      "img": "assets/avatars/3501.webp",
      "attrs": {
        "element": "风",
        "path": "巡猎",
        "rarity": "五星",
        "faction": "仙舟「曜青」",
        "body": "成女"
      }
    },
    {
      "id": "6025",
      "name": "大丽花",
      "img": "assets/avatars/6025.webp",
      "attrs": {
        "element": "火",
        "path": "虚无",
        "rarity": "五星",
        "faction": "焚化工",
        "body": "成女"
      }
    },
    {
      "id": "4916",
      "name": "遐蝶",
      "img": "assets/avatars/4916.webp",
      "attrs": {
        "element": "量子",
        "path": "记忆",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "少女"
      }
    },
    {
      "id": "2674",
      "name": "流萤",
      "img": "assets/avatars/2674.webp",
      "attrs": {
        "element": "火",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "星核猎手",
        "body": "少女"
      }
    },
    {
      "id": "1712",
      "name": "藿藿",
      "img": "assets/avatars/1712.webp",
      "attrs": {
        "element": "风",
        "path": "丰饶",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "317",
      "name": "希儿",
      "img": "assets/avatars/317.webp",
      "attrs": {
        "element": "量子",
        "path": "巡猎",
        "rarity": "五星",
        "faction": "贝洛伯格",
        "body": "少女"
      }
    },
    {
      "id": "560",
      "name": "瓦尔特",
      "img": "assets/avatars/560.webp",
      "attrs": {
        "element": "虚数",
        "path": "虚无",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "成男"
      }
    },
    {
      "id": "7047",
      "name": "开拓者·欢愉（男）",
      "img": "assets/avatars/7047.webp",
      "attrs": {
        "element": "雷",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少年"
      }
    },
    {
      "id": "7046",
      "name": "开拓者·欢愉（女）",
      "img": "assets/avatars/7046.webp",
      "attrs": {
        "element": "雷",
        "path": "欢愉",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少女"
      }
    },
    {
      "id": "2526",
      "name": "波提欧",
      "img": "assets/avatars/2526.webp",
      "attrs": {
        "element": "物理",
        "path": "巡猎",
        "rarity": "五星",
        "faction": "巡海游侠",
        "body": "成男"
      }
    },
    {
      "id": "3732",
      "name": "乱破",
      "img": "assets/avatars/3732.webp",
      "attrs": {
        "element": "虚数",
        "path": "智识",
        "rarity": "五星",
        "faction": "巡海游侠",
        "body": "少女"
      }
    },
    {
      "id": "2087",
      "name": "花火",
      "img": "assets/avatars/2087.webp",
      "attrs": {
        "element": "量子",
        "path": "同谐",
        "rarity": "五星",
        "faction": "假面愚者",
        "body": "少女"
      }
    },
    {
      "id": "2082",
      "name": "黑天鹅",
      "img": "assets/avatars/2082.webp",
      "attrs": {
        "element": "风",
        "path": "虚无",
        "rarity": "五星",
        "faction": "流光忆庭",
        "body": "成女"
      }
    },
    {
      "id": "5582",
      "name": "海瑟音",
      "img": "assets/avatars/5582.webp",
      "attrs": {
        "element": "物理",
        "path": "虚无",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "少女"
      }
    },
    {
      "id": "4440",
      "name": "阿格莱雅",
      "img": "assets/avatars/4440.webp",
      "attrs": {
        "element": "雷",
        "path": "记忆",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "成女"
      }
    },
    {
      "id": "4175",
      "name": "忘归人",
      "img": "assets/avatars/4175.webp",
      "attrs": {
        "element": "火",
        "path": "虚无",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "3502",
      "name": "灵砂",
      "img": "assets/avatars/3502.webp",
      "attrs": {
        "element": "火",
        "path": "丰饶",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "5109",
      "name": "赛飞儿",
      "img": "assets/avatars/5109.webp",
      "attrs": {
        "element": "量子",
        "path": "虚无",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "少女"
      }
    },
    {
      "id": "4609",
      "name": "万敌",
      "img": "assets/avatars/4609.webp",
      "attrs": {
        "element": "虚数",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "翁法罗斯",
        "body": "成男"
      }
    },
    {
      "id": "4439",
      "name": "大黑塔",
      "img": "assets/avatars/4439.webp",
      "attrs": {
        "element": "冰",
        "path": "智识",
        "rarity": "五星",
        "faction": "空间站「黑塔」",
        "body": "少女"
      }
    },
    {
      "id": "1085",
      "name": "银狼",
      "img": "assets/avatars/1085.webp",
      "attrs": {
        "element": "量子",
        "path": "虚无",
        "rarity": "五星",
        "faction": "星核猎手",
        "body": "少女"
      }
    },
    {
      "id": "1298",
      "name": "卡芙卡",
      "img": "assets/avatars/1298.webp",
      "attrs": {
        "element": "雷",
        "path": "虚无",
        "rarity": "五星",
        "faction": "星核猎手",
        "body": "成女"
      }
    },
    {
      "id": "1708",
      "name": "镜流",
      "img": "assets/avatars/1708.webp",
      "attrs": {
        "element": "冰",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "1214",
      "name": "刃",
      "img": "assets/avatars/1214.webp",
      "attrs": {
        "element": "风",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "星核猎手",
        "body": "成男"
      }
    },
    {
      "id": "5339",
      "name": "Saber",
      "img": "assets/avatars/5339.webp",
      "attrs": {
        "element": "风",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "异界",
        "body": "少女"
      }
    },
    {
      "id": "5338",
      "name": "Archer",
      "img": "assets/avatars/5338.webp",
      "attrs": {
        "element": "量子",
        "path": "巡猎",
        "rarity": "五星",
        "faction": "异界",
        "body": "成男"
      }
    },
    {
      "id": "1873",
      "name": "真理医生",
      "img": "assets/avatars/1873.webp",
      "attrs": {
        "element": "虚数",
        "path": "巡猎",
        "rarity": "五星",
        "faction": "博识学会",
        "body": "成男"
      }
    },
    {
      "id": "3058",
      "name": "椒丘",
      "img": "assets/avatars/3058.webp",
      "attrs": {
        "element": "火",
        "path": "虚无",
        "rarity": "五星",
        "faction": "仙舟「曜青」",
        "body": "成男"
      }
    },
    {
      "id": "3056",
      "name": "云璃",
      "img": "assets/avatars/3056.webp",
      "attrs": {
        "element": "物理",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "仙舟「朱明」",
        "body": "少女"
      }
    },
    {
      "id": "2524",
      "name": "知更鸟",
      "img": "assets/avatars/2524.webp",
      "attrs": {
        "element": "物理",
        "path": "同谐",
        "rarity": "五星",
        "faction": "匹诺康尼",
        "body": "少女"
      }
    },
    {
      "id": "4442",
      "name": "开拓者·记忆（女）",
      "img": "assets/avatars/4442.webp",
      "attrs": {
        "element": "冰",
        "path": "记忆",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少女"
      }
    },
    {
      "id": "4441",
      "name": "开拓者·记忆（男）",
      "img": "assets/avatars/4441.webp",
      "attrs": {
        "element": "冰",
        "path": "记忆",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少年"
      }
    },
    {
      "id": "2675",
      "name": "翡翠",
      "img": "assets/avatars/2675.webp",
      "attrs": {
        "element": "量子",
        "path": "智识",
        "rarity": "五星",
        "faction": "星际和平公司",
        "body": "成女"
      }
    },
    {
      "id": "1874",
      "name": "阮·梅",
      "img": "assets/avatars/1874.webp",
      "attrs": {
        "element": "冰",
        "path": "同谐",
        "rarity": "五星",
        "faction": "空间站「黑塔」",
        "body": "少女"
      }
    },
    {
      "id": "1714",
      "name": "银枝",
      "img": "assets/avatars/1714.webp",
      "attrs": {
        "element": "物理",
        "path": "智识",
        "rarity": "五星",
        "faction": "纯美骑士团",
        "body": "成男"
      }
    },
    {
      "id": "564",
      "name": "白露",
      "img": "assets/avatars/564.webp",
      "attrs": {
        "element": "雷",
        "path": "丰饶",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "幼女"
      }
    },
    {
      "id": "565",
      "name": "彦卿",
      "img": "assets/avatars/565.webp",
      "attrs": {
        "element": "冰",
        "path": "巡猎",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "少年"
      }
    },
    {
      "id": "1646",
      "name": "符玄",
      "img": "assets/avatars/1646.webp",
      "attrs": {
        "element": "量子",
        "path": "存护",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "1188",
      "name": "罗刹",
      "img": "assets/avatars/1188.webp",
      "attrs": {
        "element": "虚数",
        "path": "丰饶",
        "rarity": "五星",
        "faction": "仙舟「罗浮」",
        "body": "成男"
      }
    },
    {
      "id": "1709",
      "name": "托帕&账账",
      "img": "assets/avatars/1709.webp",
      "attrs": {
        "element": "火",
        "path": "巡猎",
        "rarity": "五星",
        "faction": "星际和平公司",
        "body": "少女"
      }
    },
    {
      "id": "414",
      "name": "克拉拉",
      "img": "assets/avatars/414.webp",
      "attrs": {
        "element": "物理",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "贝洛伯格",
        "body": "幼女"
      }
    },
    {
      "id": "424",
      "name": "杰帕德",
      "img": "assets/avatars/424.webp",
      "attrs": {
        "element": "冰",
        "path": "存护",
        "rarity": "五星",
        "faction": "贝洛伯格",
        "body": "成男"
      }
    },
    {
      "id": "453",
      "name": "布洛妮娅",
      "img": "assets/avatars/453.webp",
      "attrs": {
        "element": "风",
        "path": "同谐",
        "rarity": "五星",
        "faction": "贝洛伯格",
        "body": "少女"
      }
    },
    {
      "id": "407",
      "name": "姬子",
      "img": "assets/avatars/407.webp",
      "attrs": {
        "element": "火",
        "path": "智识",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "成女"
      }
    },
    {
      "id": "411",
      "name": "开拓者·同谐（男）",
      "img": "assets/avatars/411.webp",
      "attrs": {
        "element": "虚数",
        "path": "同谐",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少年"
      }
    },
    {
      "id": "872",
      "name": "开拓者·同谐（女）",
      "img": "assets/avatars/872.webp",
      "attrs": {
        "element": "虚数",
        "path": "同谐",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少女"
      }
    },
    {
      "id": "3127",
      "name": "开拓者·存护（女）",
      "img": "assets/avatars/3127.webp",
      "attrs": {
        "element": "火",
        "path": "存护",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少女"
      }
    },
    {
      "id": "3123",
      "name": "开拓者·存护（男）",
      "img": "assets/avatars/3123.webp",
      "attrs": {
        "element": "火",
        "path": "存护",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少年"
      }
    },
    {
      "id": "3124",
      "name": "开拓者·毁灭（男）",
      "img": "assets/avatars/3124.webp",
      "attrs": {
        "element": "物理",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少年"
      }
    },
    {
      "id": "3128",
      "name": "开拓者·毁灭（女）",
      "img": "assets/avatars/3128.webp",
      "attrs": {
        "element": "物理",
        "path": "毁灭",
        "rarity": "五星",
        "faction": "星穹列车",
        "body": "少女"
      }
    },
    {
      "id": "2086",
      "name": "米沙",
      "img": "assets/avatars/2086.webp",
      "attrs": {
        "element": "冰",
        "path": "毁灭",
        "rarity": "四星",
        "faction": "白日梦酒店",
        "body": "少年"
      }
    },
    {
      "id": "2304",
      "name": "加拉赫",
      "img": "assets/avatars/2304.webp",
      "attrs": {
        "element": "火",
        "path": "丰饶",
        "rarity": "四星",
        "faction": "猎犬家系",
        "body": "成男"
      }
    },
    {
      "id": "3121",
      "name": "仙舟三月七",
      "img": "assets/avatars/3121.webp",
      "attrs": {
        "element": "虚数",
        "path": "巡猎",
        "rarity": "四星",
        "faction": "星穹列车",
        "body": "少女"
      }
    },
    {
      "id": "3505",
      "name": "貊泽",
      "img": "assets/avatars/3505.webp",
      "attrs": {
        "element": "雷",
        "path": "巡猎",
        "rarity": "四星",
        "faction": "仙舟「曜青」",
        "body": "成男"
      }
    },
    {
      "id": "1717",
      "name": "寒鸦",
      "img": "assets/avatars/1717.webp",
      "attrs": {
        "element": "物理",
        "path": "同谐",
        "rarity": "四星",
        "faction": "仙舟「罗浮」",
        "body": "成女"
      }
    },
    {
      "id": "1872",
      "name": "雪衣",
      "img": "assets/avatars/1872.webp",
      "attrs": {
        "element": "量子",
        "path": "毁灭",
        "rarity": "四星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "1710",
      "name": "桂乃芬",
      "img": "assets/avatars/1710.webp",
      "attrs": {
        "element": "火",
        "path": "虚无",
        "rarity": "四星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "1187",
      "name": "驭空",
      "img": "assets/avatars/1187.webp",
      "attrs": {
        "element": "虚数",
        "path": "同谐",
        "rarity": "四星",
        "faction": "仙舟「罗浮」",
        "body": "成女"
      }
    },
    {
      "id": "412",
      "name": "素裳",
      "img": "assets/avatars/412.webp",
      "attrs": {
        "element": "物理",
        "path": "巡猎",
        "rarity": "四星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "561",
      "name": "停云",
      "img": "assets/avatars/561.webp",
      "attrs": {
        "element": "雷",
        "path": "同谐",
        "rarity": "四星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "497",
      "name": "青雀",
      "img": "assets/avatars/497.webp",
      "attrs": {
        "element": "量子",
        "path": "智识",
        "rarity": "四星",
        "faction": "仙舟「罗浮」",
        "body": "少女"
      }
    },
    {
      "id": "1325",
      "name": "卢卡",
      "img": "assets/avatars/1325.webp",
      "attrs": {
        "element": "物理",
        "path": "虚无",
        "rarity": "四星",
        "faction": "贝洛伯格",
        "body": "少年"
      }
    },
    {
      "id": "1543",
      "name": "玲可",
      "img": "assets/avatars/1543.webp",
      "attrs": {
        "element": "量子",
        "path": "丰饶",
        "rarity": "四星",
        "faction": "贝洛伯格",
        "body": "少女"
      }
    },
    {
      "id": "76",
      "name": "虎克",
      "img": "assets/avatars/76.webp",
      "attrs": {
        "element": "火",
        "path": "毁灭",
        "rarity": "四星",
        "faction": "贝洛伯格",
        "body": "幼女"
      }
    },
    {
      "id": "386",
      "name": "桑博",
      "img": "assets/avatars/386.webp",
      "attrs": {
        "element": "风",
        "path": "虚无",
        "rarity": "四星",
        "faction": "贝洛伯格",
        "body": "成男"
      }
    },
    {
      "id": "422",
      "name": "佩拉",
      "img": "assets/avatars/422.webp",
      "attrs": {
        "element": "冰",
        "path": "虚无",
        "rarity": "四星",
        "faction": "贝洛伯格",
        "body": "少女"
      }
    },
    {
      "id": "46",
      "name": "娜塔莎",
      "img": "assets/avatars/46.webp",
      "attrs": {
        "element": "物理",
        "path": "丰饶",
        "rarity": "四星",
        "faction": "贝洛伯格",
        "body": "成女"
      }
    },
    {
      "id": "423",
      "name": "希露瓦",
      "img": "assets/avatars/423.webp",
      "attrs": {
        "element": "雷",
        "path": "智识",
        "rarity": "四星",
        "faction": "贝洛伯格",
        "body": "成女"
      }
    },
    {
      "id": "49",
      "name": "黑塔",
      "img": "assets/avatars/49.webp",
      "attrs": {
        "element": "冰",
        "path": "智识",
        "rarity": "四星",
        "faction": "空间站「黑塔」",
        "body": "少女"
      }
    },
    {
      "id": "52",
      "name": "艾丝妲",
      "img": "assets/avatars/52.webp",
      "attrs": {
        "element": "火",
        "path": "同谐",
        "rarity": "四星",
        "faction": "空间站「黑塔」",
        "body": "少女"
      }
    },
    {
      "id": "380",
      "name": "阿兰",
      "img": "assets/avatars/380.webp",
      "attrs": {
        "element": "雷",
        "path": "毁灭",
        "rarity": "四星",
        "faction": "空间站「黑塔」",
        "body": "少年"
      }
    },
    {
      "id": "406",
      "name": "丹恒",
      "img": "assets/avatars/406.webp",
      "attrs": {
        "element": "风",
        "path": "巡猎",
        "rarity": "四星",
        "faction": "星穹列车",
        "body": "少年"
      }
    },
    {
      "id": "48",
      "name": "三月七",
      "img": "assets/avatars/48.webp",
      "attrs": {
        "element": "冰",
        "path": "存护",
        "rarity": "四星",
        "faction": "星穹列车",
        "body": "少女"
      }
    }
  ]
};
})(typeof window !== "undefined" ? window : globalThis);
