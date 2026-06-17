/* ============================================================
   FC REGALIA — DATA.JS
   All dummy data for news, match results, players, staff, etc.
   ============================================================ */

const NEWS_DATA = [
  {
    date: "2025.07.12",
    tag: "試合",
    title: "【U-15】高円宮杯 JFA U-15サッカーリーグ 県大会 首位通過で決勝ラウンドへ"
  },
  {
    date: "2025.07.08",
    tag: "進路",
    title: "卒業生・田中 蓮選手がJクラブ下部組織（J1）へのセレクション合格を報告"
  },
  {
    date: "2025.07.03",
    tag: "お知らせ",
    title: "【重要】7月・8月の体験練習会スケジュールを更新しました"
  },
  {
    date: "2025.06.28",
    tag: "トレセン",
    title: "U-14カテゴリより3名が県トレーニングセンターメンバーに選出されました"
  },
  {
    date: "2025.06.20",
    tag: "試合",
    title: "【U-13】ジュニアユース選手権 県予選 グループステージ全勝で突破"
  },
  {
    date: "2025.06.15",
    tag: "育成",
    title: "スペイン遠征レポート公開 — FCバルセロナアカデミーとのトレーニングマッチを実施"
  }
];

const MATCH_DATA = {
  "U-15": [
    {
      date: "7/12",
      competition: "高円宮杯 県リーグ 第13節",
      home: "FC REGALIA",
      score: "3 - 1",
      away: "南部FC",
      result: "win"
    },
    {
      date: "7/06",
      competition: "高円宮杯 県リーグ 第12節",
      home: "FC REGALIA",
      score: "2 - 2",
      away: "北星ユース",
      result: "draw"
    },
    {
      date: "6/29",
      competition: "高円宮杯 県リーグ 第11節",
      home: "FCウエスト",
      score: "0 - 4",
      away: "FC REGALIA",
      result: "win"
    },
    {
      date: "6/22",
      competition: "招待トーナメント 決勝",
      home: "FC REGALIA",
      score: "1 - 2",
      away: "東都ジュニアユース",
      result: "lose"
    },
    {
      date: "6/15",
      competition: "高円宮杯 県リーグ 第10節",
      home: "FC REGALIA",
      score: "5 - 0",
      away: "AC港北",
      result: "win"
    }
  ],
  "U-14": [
    {
      date: "7/13",
      competition: "U-14県リーグ 第9節",
      home: "REGALIA U-14",
      score: "4 - 0",
      away: "川西ジュニア",
      result: "win"
    },
    {
      date: "7/07",
      competition: "U-14県リーグ 第8節",
      home: "山手SC",
      score: "1 - 3",
      away: "REGALIA U-14",
      result: "win"
    },
    {
      date: "6/30",
      competition: "U-14県リーグ 第7節",
      home: "REGALIA U-14",
      score: "2 - 1",
      away: "FC太陽",
      result: "win"
    },
    {
      date: "6/23",
      competition: "練習試合",
      home: "REGALIA U-14",
      score: "0 - 0",
      away: "県立FC",
      result: "draw"
    },
    {
      date: "6/16",
      competition: "U-14県リーグ 第6節",
      home: "海浜FC",
      score: "2 - 3",
      away: "REGALIA U-14",
      result: "win"
    }
  ],
  "U-13": [
    {
      date: "7/11",
      competition: "ジュニアユース選手権 県予選 第4節",
      home: "REGALIA U-13",
      score: "6 - 1",
      away: "中央FC",
      result: "win"
    },
    {
      date: "7/05",
      competition: "ジュニアユース選手権 県予選 第3節",
      home: "REGALIA U-13",
      score: "2 - 0",
      away: "西部ユース",
      result: "win"
    },
    {
      date: "6/28",
      competition: "ジュニアユース選手権 県予選 第2節",
      home: "東海JSC",
      score: "1 - 4",
      away: "REGALIA U-13",
      result: "win"
    },
    {
      date: "6/21",
      competition: "ジュニアユース選手権 県予選 第1節",
      home: "REGALIA U-13",
      score: "3 - 0",
      away: "緑川FC",
      result: "win"
    },
    {
      date: "6/14",
      competition: "新人戦 県大会 準決勝",
      home: "REGALIA U-13",
      score: "1 - 2",
      away: "北部JY",
      result: "lose"
    }
  ]
};

const ACHIEVEMENT_DATA = [
  {
    num: 127,
    unit: "名",
    label: "Jクラブ下部組織進路実績",
    sub: "J1・J2・J3 クラブへの\n進路を実現（累計）"
  },
  {
    num: 89,
    unit: "名",
    label: "強豪高校サッカー部進学",
    sub: "全国大会常連校への\n進学者数（累計）"
  },
  {
    num: 43,
    unit: "名",
    label: "県・地域トレセン選出",
    sub: "在籍中に県・地域\nトレセンに選出（累計）"
  }
];

const TIMELINE_DATA = [
  {
    year: "2025",
    text: "高円宮杯 県リーグ U-15 首位（進行中）",
    detail: "第13節終了時点 10勝2分1敗"
  },
  {
    year: "2024",
    text: "ジュニアユース選手権 県大会 優勝",
    detail: "U-15カテゴリ 3年連続ベスト4以上"
  },
  {
    year: "2023",
    text: "全日本U-15選手権 関東大会 出場",
    detail: "県代表として4強入り"
  },
  {
    year: "2022",
    text: "高円宮杯 県リーグ U-15 優勝",
    detail: "リーグ戦 16勝1分1敗 最多得点"
  },
  {
    year: "2021",
    text: "スペイン遠征（バルセロナ）実施",
    detail: "現地アカデミーとのトレーニングマッチ3試合"
  }
];

const PLAYER_DATA = [
  {
    num: "10",
    pos: "MF",
    name: "田中 颯汰",
    nameEn: "SOTA TANAKA",
    category: "U-15",
    img: "https://images.unsplash.com/photo-1611952524284-05dfb92d9e9a?w=400&q=80&auto=format&fit=crop"
  },
  {
    num: "9",
    pos: "FW",
    name: "鈴木 蓮",
    nameEn: "REN SUZUKI",
    category: "U-15",
    img: "https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=400&q=80&auto=format&fit=crop"
  },
  {
    num: "7",
    pos: "MF",
    name: "佐藤 悠真",
    nameEn: "YUMA SATO",
    category: "U-14",
    img: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&q=80&auto=format&fit=crop"
  },
  {
    num: "1",
    pos: "GK",
    name: "山本 大翔",
    nameEn: "TAIGA YAMAMOTO",
    category: "U-15",
    img: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&q=80&auto=format&fit=crop"
  }
];

const STAFF_DATA = [
  {
    role: "HEAD COACH",
    name: "岡田 誠一",
    nameEn: "SEIICHI OKADA",
    career: "元Jリーグ選手（現役12年）\n指導歴18年\n全国大会出場3回",
    license: "JFA S級ライセンス",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80&auto=format&fit=crop"
  },
  {
    role: "ASSISTANT COACH",
    name: "中村 亮太",
    nameEn: "RYOTA NAKAMURA",
    career: "元J2リーグ選手\n指導歴10年\nトレセンコーチ歴8年",
    license: "JFA A級ライセンス",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80&auto=format&fit=crop"
  },
  {
    role: "GK COACH",
    name: "渡辺 隼人",
    nameEn: "HAYATO WATANABE",
    career: "元Jリーグ GK（現役9年）\n指導歴7年\n国体代表コーチ",
    license: "JFA A級ライセンス（GK）",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&auto=format&fit=crop"
  }
];

const PARTNER_DATA = [
  { icon: "👟", name: "SPORTS BRAND α", cat: "オフィシャルスポーツスポンサー" },
  { icon: "🏋️", name: "FITNESS GYM β", cat: "オフィシャルトレーニングパートナー" },
  { icon: "🏥", name: "メディカルクリニック γ", cat: "オフィシャルメディカルパートナー" },
  { icon: "🍙", name: "栄養補給 δ", cat: "オフィシャル栄養・食事パートナー" },
  { icon: "📷", name: "PHOTO STUDIO ε", cat: "オフィシャルフォトパートナー" },
  { icon: "🏗️", name: "建設会社 ζ", cat: "オフィシャルサポーティングカンパニー" },
  { icon: "💻", name: "IT COMPANY η", cat: "オフィシャルITパートナー" },
  { icon: "🚌", name: "交通 θ", cat: "オフィシャル輸送パートナー" }
];
