export interface TarotCard {
  name: string;
  interpretation: string;
  kindInterpretation: string;
  meanInterpretation: string;
  isReversed: boolean;
  image: string;
  keywords: string[];
}

const cards = [
  { 
    name: "愚者", 
    interpretation: "随性一点，开启新旅程", 
    kindInterpretation: "人生建议：保持你的赤子之心，大胆去尝试吧，世界在等你。",
    meanInterpretation: "自信是好事，但这种‘纯真’的冲动，很像还没挨过社会毒打的样子哦。🤫",
    image: "🃏", 
    keywords: ["冒险", "新开始", "天真"] 
  },
  { 
    name: "魔术师", 
    interpretation: "你拥有掌控局面的力量", 
    kindInterpretation: "你有无限潜能，只要行动起来，一切都会迎刃而解。",
    meanInterpretation: "表演痕迹略重哦，与其在这儿耍帅，不如真的输出点实力？⛽",
    image: "🪄", 
    keywords: ["创造力", "行动", "力量"] 
  },
  { 
    name: "女祭司", 
    interpretation: "静下心来，倾听直觉", 
    kindInterpretation: "你的直觉很准，慢下来，答案就在你心底。",
    meanInterpretation: "别再脑补什么‘宿命’感了，真相可能只是你想太多，快从戏里出来。🎭",
    image: "🌙", 
    keywords: ["直觉", "智慧", "潜意识"] 
  },
  { 
    name: "皇后", 
    interpretation: "丰盛与母性的关怀", 
    kindInterpretation: "现在的你充满魅力和生命力，去享受大自然的馈赠和生活的美好吧。",
    meanInterpretation: "这扑面而来的控制欲是怎么回事？适当‘断奶’，世界不会塌的。🤱",
    image: "👑", 
    keywords: ["丰饶", "自然", "母性"] 
  },
  { 
    name: "皇帝", 
    interpretation: "权威与结构的建立", 
    kindInterpretation: "你的领导力和决断力将为你赢得尊重，稳扎稳打是关键。",
    meanInterpretation: "救命，这溢出屏幕的教导主任既视感……收收味，别总想当谁的爹。👨‍🏫",
    image: "⚔️", 
    keywords: ["权威", "秩序", "稳定"] 
  },
  { 
    name: "教皇", 
    interpretation: "传统与精神的引导", 
    kindInterpretation: "寻求智者的建议，或在传统中寻找答案，你会受益匪浅。",
    meanInterpretation: "道理都懂，但能不能别像个二十岁就开始怀旧的老大爷？思想通个电吧。📡",
    image: "📜", 
    keywords: ["传统", "教育", "信仰"] 
  },
  { 
    name: "恋人", 
    interpretation: "面临选择，跟随内心", 
    kindInterpretation: "真诚是唯一的答案，勇敢选择那个让你心动的人生吧。",
    meanInterpretation: "左右横跳的样子真的很像CPU超频了，其实你只是谁都不想放过。🤭",
    image: "❤️", 
    keywords: ["爱", "和谐", "契合"] 
  },
  { 
    name: "战车", 
    interpretation: "坚定意志，勇往直前", 
    kindInterpretation: "你拥有战胜困难的毅力，只要目标明确，就没人能阻挡你。",
    meanInterpretation: "冲得很快，但要是方向反了，那可就是南辕北辙的典型案例了。🏎️",
    image: "🛒", 
    keywords: ["意志力", "胜利", "方向"] 
  },
  { 
    name: "力量", 
    interpretation: "柔中带刚的内心力量", 
    kindInterpretation: "温柔比强力更有说服力，用意志驯服你内心的野兽吧。",
    meanInterpretation: "这种‘我命由我不由天’的中二感是怎么回事？有时候躺平也是一种力量。🧱",
    image: "🦁", 
    keywords: ["勇气", "耐力", "掌控"] 
  },
  { 
    name: "命运之轮", 
    interpretation: "时来运转，顺应变化", 
    kindInterpretation: "机会正在敲门，新的周期即将开始，请准备好迎接好运。",
    meanInterpretation: "转运了吗？如转。建议别太迷信这波玄学，脚踏实地才是硬道理。🎡",
    image: "🎡", 
    keywords: ["机会", "周期", "变化"] 
  },
  { 
    name: "隐士", 
    interpretation: "内省与灵魂的指引", 
    kindInterpretation: "独处是为了看清内心，别害怕孤独，那是智慧生长的温床。",
    meanInterpretation: "这就差把‘生人勿近’四个字写在脸上了。有时候孤独不是因为清高，是真没朋友。🕯️",
    image: "🕯️", 
    keywords: ["反思", "独处", "真理"] 
  },
  { 
    name: "正义", 
    interpretation: "公平与因果的力量", 
    kindInterpretation: "你付出过的努力都会得到公平的回报，事实胜于雄辩。",
    meanInterpretation: "拿着放大镜找别人的错，却对自己开启十级滤镜，这‘正义’双标得很。⚖️",
    image: "⚖️", 
    keywords: ["公正", "真相", "法律"] 
  },
  { 
    name: "死神", 
    interpretation: "结束与重生的必经之路", 
    kindInterpretation: "挥别错的才能和对的相逢，放手意味着全新的开始。",
    meanInterpretation: "凉了就是凉了，别再那儿‘垂死挣扎’式自嗨了，体面一点比较帅。⚰️",
    image: "💀", 
    keywords: ["结束", "转型", "重生"] 
  },
  { 
    name: "节制", 
    interpretation: "平衡与融合的艺术", 
    kindInterpretation: "寻找中庸之道，在冲突中寻找平衡，你的心会更平静。",
    meanInterpretation: "水端得太稳，反而显得整个人都没了棱角，这种‘圆滑’真的不累吗？🍵",
    image: "🧪", 
    keywords: ["平衡", "目的", "和谐"] 
  },
  { 
    name: "恶魔", 
    interpretation: "警惕诱惑与成瘾", 
    kindInterpretation: "意识到束缚即是解脱的第一步，你有能力打破枷锁。",
    meanInterpretation: "明知道是坑还往里跳，这就叫‘明知山有虎，偏向虎山行’的降智行为。👹",
    image: "👹", 
    keywords: ["诱惑", "束缚", "物质主义"] 
  },
  { 
    name: "星币三", 
    interpretation: "团队协作与专业技能", 
    kindInterpretation: "你的专业能力正在得到认可，与优秀的人共事会让你走得更远。",
    meanInterpretation: "看起来是在努力搬砖，实际上只是在优雅地划水吧？被我抓到了。🔨",
    image: "🧱", 
    keywords: ["协作", "学习", "专业"] 
  },
  { 
    name: "权杖三", 
    interpretation: "展望未来与海外交流", 
    kindInterpretation: "你的视野非常开阔，现在是扩展版图、着眼长远的好时机。",
    meanInterpretation: "望得太远小心闪了脖子，先把手头这点破事儿整利索吧。🔭",
    image: "🎋", 
    keywords: ["远见", "扩展", "等待"] 
  },
  { 
    name: "圣杯二", 
    interpretation: "平衡的关系与情感联结", 
    kindInterpretation: "一段美好的关系正在形成，无论是合作还是恋爱，真心至上。",
    meanInterpretation: "别自我脑补什么‘双向奔赴’了，没准儿对方只是出于礼貌。🥂",
    image: "🍷", 
    keywords: ["联结", "吸引", "和平"] 
  },
  { 
    name: "宝剑十", 
    interpretation: "最终的痛苦与彻底的解脱", 
    kindInterpretation: "最糟糕的已经过去了，黎明前的黑暗虽然疼，但新的太阳要升起了。",
    meanInterpretation: "这种‘全天下我最惨’的悲情男主剧本，建议适可而止，没人买票哦。🩹",
    image: "🗡️", 
    keywords: ["崩溃", "背叛", "最低点"] 
  },
];

export function drawTarot(tone: 'kind' | 'mean' | 'default' = 'default'): TarotCard {
  const card = cards[Math.floor(Math.random() * cards.length)];
  const isReversed = Math.random() > 0.7;
  
  let finalInterpretation = card.interpretation;
  if (tone === 'kind') finalInterpretation = card.kindInterpretation;
  if (tone === 'mean') finalInterpretation = card.meanInterpretation;

  return {
    ...card,
    interpretation: finalInterpretation,
    isReversed,
    name: isReversed ? `逆位${card.name}` : card.name,
  };
}
