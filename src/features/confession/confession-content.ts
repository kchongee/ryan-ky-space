export const openingCopy = {
  title: "妳发现了一个小网站。",
  body: [
    "这个网站不是普通的页面。",
    "也不是我随便做来玩的。",
    "它里面藏了一些，我这段时间不太敢直接说出口的话。",
    "不用紧张，慢慢看就好。",
  ],
  button: "好，我看看你藏了什么",
  transition: ["在继续之前，系统需要先检查一下：", "我们之间是不是有点不一样了。"],
};

export const signalCheckCopy = {
  title: "心动讯号检测",
  status: "系统状态：检测到心动讯号",
  scanLines: [
    "正在检测聊天频率...",
    "正在分析见面期待值...",
    "正在读取分享欲异常...",
    "正在确认是否存在心动反应...",
  ],
  result: ["检测结果：", "我们之间的关系，好像不太像普通朋友。"],
  cards: [
    "聊天频率：异常偏高",
    "见面期待值：持续上升",
    "想分享生活指数：明显增加",
    "心动嫌疑：高度可疑",
  ],
  playfulText: ["系统提醒：", "有些东西，再装普通朋友就有点不礼貌了。"],
  button: "查看证据",
};

export type MemoryStop = {
  id: string;
  title: string;
  body: string;
};

export const memoryMapCopy = {
  title: "原来我们已经有这么多小片段了。",
  intro: ["这些地方看起来只是普通行程。", "但对我来说，它们慢慢变成了记忆点。"],
  button: "继续查看证据",
};

export const memoryStops: MemoryStop[] = [
  {
    id: "pet-cafe",
    title: "Pet Cafe 的日式午餐",
    body: "第一次去 pet cafe，妳吃麻婆豆腐饭，我吃拉面。那时候我还没有说出口，但已经觉得，和妳一起吃饭的感觉有点不一样。",
  },
  {
    id: "bukit-jalil-pavilion",
    title: "Bukit Jalil Pavilion",
    body: "只是逛街而已，但有些人一起走，就会让普通的地方变得特别一点。",
  },
  {
    id: "restobar",
    title: "Bukit Jalil Restobar",
    body: "有些地方本来只是路过，后来因为一起去过，就变成了记忆点。",
  },
  {
    id: "fun-fair",
    title: "Fun Fair 那一天",
    body: "这一天我记得很清楚。妳挽着我的手的时候，我其实有一点紧张。但我还是牵起了妳的手。因为那一刻，我真的很想更靠近妳一点。",
  },
  {
    id: "klcc",
    title: "双峰塔那一晚",
    body: "双峰塔很亮，但我后来记得比较清楚的，其实是和妳一起在那里的感觉。",
  },
  {
    id: "pj-dessert",
    title: "PJ 的甜点",
    body: "甜点本来就甜，但和妳一起吃的时候，好像又多了一点。",
  },
  {
    id: "puchong-dessert",
    title: "Puchong 的甜点",
    body: "有些甜不是来自 dessert，是来自旁边坐着的人。",
  },
  {
    id: "sri-petaling-panmee",
    title: "Sri Petaling 辣椒板面",
    body: "辣椒板面很辣，但那天的记忆，是暖的。",
  },
  {
    id: "watson",
    title: "Watson 的小插曲",
    body: "一起进 Watson 买补品这件事，明明很生活化，却让我觉得有一点点像“我们”。",
  },
];

export type EvidenceCard = {
  id: string;
  number: string;
  frontTitle: string;
  backBody: string;
};

export const evidenceCopy = {
  title: "暧昧证据提交中",
  subtitle: "以下证据，只对妳公开。",
  button: "继续读取资料",
};

export const evidenceCards: EvidenceCard[] = [
  {
    id: "late-chat",
    number: "01",
    frontTitle: "第一天就聊到很夜",
    backBody:
      "其实从第一天聊到很夜开始，我就有一点点心动了。不是那种很夸张的感觉，是突然发现：“这个人，我好像还想继续了解。”",
  },
  {
    id: "small-details",
    number: "02",
    frontTitle: "妳说过的小事，我好像都会记得",
    backBody:
      "妳说妳喜欢蓝色、粉色。喜欢唱 K。会把钱花在娱乐，而不是食物上。也一直很认真练 cheer。这些明明是妳随口说的事，但我好像都自动存档了。",
  },
  {
    id: "fun-fair",
    number: "03",
    frontTitle: "Fun Fair 那天",
    backBody:
      "妳挽着我的手的时候，我其实有一点紧张。但我还是牵起了妳的手。因为那一刻，我真的很想更靠近妳一点。",
  },
  {
    id: "next-time",
    number: "04",
    frontTitle: "我会开始期待下一次",
    backBody:
      "每次见面之后，我都会不小心想起一些小片段。然后开始期待：下一次我们又会去哪里，又会发生什么小事。",
  },
  {
    id: "little-habit",
    number: "05",
    frontTitle: "妳的小习惯",
    backBody:
      "妳拍照会吐舌头。妳可能觉得那只是一个小动作。但我会觉得：嗯，很妳。也很可爱。",
  },
  {
    id: "changed-me",
    number: "06",
    frontTitle: "我好像变得不太一样了",
    backBody:
      "我以前不一定会这样记得别人的小事。也不一定会这么想把生活分享出去。但遇到妳之后，我发现自己有一点点变了。",
  },
];

export type HerDetail = {
  id: string;
  label: string;
  body: string;
  color: "pink" | "blue";
};

export const herDetailsCopy = {
  title: "关于妳，我偷偷记得了一些。",
  button: "进行最终确认",
};

export const herDetails: HerDetail[] = [
  {
    id: "blue",
    label: "喜欢蓝色",
    color: "blue",
    body: "所以这个网站偷偷放了一点蓝色。不是刚好，是因为妳喜欢。",
  },
  {
    id: "pink",
    label: "喜欢粉色",
    color: "pink",
    body: "也放了一点粉色。因为有些颜色，看到的时候会想起妳。",
  },
  {
    id: "ktv",
    label: "喜欢唱 K",
    color: "blue",
    body: "我不知道以后有没有机会听妳唱很多歌，但我希望有。",
  },
  {
    id: "entertainment",
    label: "喜欢娱乐多过食物",
    color: "pink",
    body: "这点我记得。所以下次如果要选吃还是玩，我可能会先问：“今天要不要去做点开心的事？”",
  },
  {
    id: "cheer",
    label: "一直练 cheer",
    color: "blue",
    body: "妳一直练 cheer 的样子，其实让我觉得妳很有自己的热爱。这点我很喜欢。",
  },
  {
    id: "photo",
    label: "拍照会吐舌头",
    color: "pink",
    body: "这个习惯有点可爱。但我先不讲太多，不然妳可能会害羞。",
  },
  {
    id: "mapo-rice",
    label: "麻婆豆腐饭",
    color: "blue",
    body: "第一次去 pet cafe，妳吃的是麻婆豆腐饭。这个我也记得。",
  },
];

export type HeartProgressStep = {
  percentage: number;
  text: string;
};

export const progressCopy = {
  title: "最终心动确认",
  result: ["不是错觉。", "我喜欢妳。"],
  followUp: ["不是突然喜欢。", "是一点一点相处之后，越来越确定的喜欢。"],
  button: "继续看最后一页",
};

export const progressSteps: HeartProgressStep[] = [
  { percentage: 10, text: "读取第一天聊到很夜的记录" },
  { percentage: 25, text: "分析 pet cafe 的日式午餐" },
  { percentage: 40, text: "记录 fun fair 牵手事件" },
  { percentage: 55, text: "检测到见面后反复回想" },
  { percentage: 70, text: "发现对妳的小事记忆过于清楚" },
  { percentage: 85, text: "确认不是普通朋友模式" },
  { percentage: 100, text: "确认完成" },
];

export const confessionCopy = {
  title: "所以，我想认真问妳一件事。",
  body: [
    "其实我不是突然想说这些。",
    "从第一天聊到很夜开始，我就已经有一点点心动了。",
    "后来一起去了很多地方，吃了很多东西，也有了很多只有我们才知道的小片段。",
    "Fun Fair 那一天，妳挽着我的手，我牵起妳的手的时候，我好像更确定了：",
    "我想认真靠近妳。",
    "我喜欢和妳相处的感觉，喜欢妳那些自然又可爱的小反应，也喜欢自己因为妳，变得更主动、更用心。",
    "所以我想认真问妳：",
    "妳愿意让我以男朋友的身份，继续陪在妳身边吗？",
  ],
  primaryButton: "我愿意",
  secondaryButton: "我想当面回答你",
  savingText: "正在帮妳保存这个回答...",
};

export const acceptedCopy = {
  title: "欢迎来到我们的第 1 天。",
  body: [
    "从今天开始，这个网站不只是我偷偷准备的告白，也是我们一起记录小事的地方。",
    "以前那些是暧昧证据。",
    "以后，我们可以一起写新的甜蜜证据。",
  ],
  button: "进入我们的小空间",
};

export const answerInPersonCopy = {
  title: "好，那我等妳当面告诉我。",
  body: [
    "不用急，也不用紧张。",
    "这个网站不是为了逼妳马上回答，只是想认真告诉妳：",
    "我喜欢妳，而且我是认真想靠近妳。",
  ],
  button: "先把这里收起来",
  tinyText: "等妳准备好了，再告诉我就好。",
};

export const unlockedLandingCopy = {
  kicker: "已解锁",
  title: "欢迎回来。",
  body: [
    "这里已经不是单纯的告白网站了，",
    "它已经变成我们的小空间。",
    "以前这里是我偷偷准备的告白。",
    "现在，它是我们一起记录小事的地方。",
  ],
  primaryButton: "进入我们的小空间",
  secondaryButton: "重看那天的小网站",
  smallNote: "告白不是结束页面，而是解锁条件。",
};

export const answerInPersonReturningCopy = {
  kicker: "这个小网站还在这里",
  title: "这个小网站还在这里。",
  body: ["不用急，", "也不用马上回答。", "等妳准备好了，", "再当面告诉我就好。"],
  primaryButton: "重看网站",
  secondaryButton: "继续看最后一页",
};

export const pausedLandingCopy = {
  kicker: "暂时收起来",
  title: "这里暂时被收起来了。",
  body: ["有些小空间，", "也需要一点安静的时间。"],
};

export const replayIntroCopy = {
  kicker: "回看模式",
  title: "重看那天的小网站",
  body: [
    "这是那一天，",
    "我把那些不太敢直接说出口的话，",
    "慢慢放在这里的地方。",
  ],
  button: "开始重看",
  label: "这是那一天的小网站。",
};

export const replayFinalCopy = {
  title: "那一天，我就是在这里认真问妳的。",
  body: [
    "现在再看一次，",
    "它已经不是一个等待答案的页面了。",
    "它变成了我们开始的纪念。",
  ],
  primaryButton: "回到我们的小空间",
  secondaryButton: "重看前面的部分",
};

export const spacePreviewCopy = {
  title: "我们的小空间",
  intro: ["这里以后不只是一个告白网站，", "也是我们一起记录小事的地方。"],
  cards: [
    {
      title: "今日小空间",
      body: "以后这里会放认识第几天、在一起第几天，还有最近的一段小回忆。",
    },
    {
      title: "我们的甜蜜证据",
      body: "暧昧证据到这里会变成新的甜蜜证据，慢慢记录我们之后的小片段。",
    },
    {
      title: "想和妳一起做的事",
      body: "唱 K、甜点、pet cafe、KLCC、fun fair，还有一些以后一起完成的小愿望。",
    },
  ],
  note: "想一起写新的甜蜜证据时，再加入就好。",
};
