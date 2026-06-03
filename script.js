const sceneCounts = {
  choice: 9,
  hotCommute: 8,
  commute: 7,
  morning: 8,
  work: 10,
  calm: 9,
  smallStep: 9,
  care: 7,
  rest: 6,
  spring: 5,
  summer: 6,
  autumn: 5,
  winter: 5,
  evening: 6,
  night: 6
};

const sceneTags = {
  choice: ["any"],
  hotCommute: ["summer", "morning"],
  commute: ["morning", "work"],
  morning: ["morning"],
  work: ["work"],
  calm: ["calm"],
  smallStep: ["any", "work"],
  care: ["calm"],
  rest: ["calm", "night"],
  spring: ["spring"],
  summer: ["summer"],
  autumn: ["autumn"],
  winter: ["winter"],
  evening: ["evening"],
  night: ["night"]
};

const praisePool = Object.entries(sceneCounts).flatMap(([scene, count]) =>
  Array.from({ length: count }, (_, index) => ({
    scene,
    start: index,
    end: index * 3 + scene.length,
    tags: sceneTags[scene]
  }))
).map((item, id) => ({ ...item, id }));

const categories = {
  housework: {
    label: "家事",
    scenes: ["smallStep", "care", "rest", "calm", "choice"]
  },
  work: {
    label: "仕事",
    scenes: ["work", "commute", "morning", "smallStep", "evening"]
  },
  study: {
    label: "勉強",
    scenes: ["work", "calm", "smallStep", "morning", "night"]
  },
  commute: {
    label: "通勤・外出",
    scenes: ["commute", "hotCommute", "morning", "summer", "winter"]
  },
  health: {
    label: "健康",
    scenes: ["rest", "calm", "morning", "summer", "winter", "smallStep"]
  },
  relationships: {
    label: "人間関係",
    scenes: ["care", "calm", "choice", "rest"]
  },
  play: {
    label: "遊び",
    scenes: ["choice", "calm", "spring", "summer", "autumn", "night"]
  },
  creative: {
    label: "創作",
    scenes: ["choice", "work", "smallStep", "calm", "night"]
  },
  family: {
    label: "家族",
    scenes: ["care", "rest", "calm", "smallStep", "evening"]
  },
  rest: {
    label: "休息",
    scenes: ["rest", "night", "evening", "calm"]
  }
};

const categoryLines = {
  standard: (label) => `ジャンルは${label}です。`,
  edo: (label) => `${label}の褒めにしといたよ。`,
  kansai: (label) => `ジャンルは${label}やで。`,
  nagoya: (label) => `ジャンルは${label}だがね。`,
  okinawa: (label) => `${label}の褒めにしてるさー。`,
  tohoku: (label) => `ジャンルは${label}だべ。`,
  hakata: (label) => `ジャンルは${label}たい。`,
  hiroshima: (label) => `ジャンルは${label}じゃね。`,
  kyoto: (label) => `ジャンルは${label}どす。`,
  hokkaido: (label) => `ジャンルは${label}だべさ。`,
  kagoshima: (label) => `ジャンルは${label}じゃっど。`,
  tosa: (label) => `ジャンルは${label}やき。`,
  kumamoto: (label) => `ジャンルは${label}ばい。`
};

const dialects = {
  standard: {
    label: "標準語",
    starts: {
      choice: [
        "今日もちゃんと選んでいるところ",
        "小さな選択を投げ出していないところ",
        "迷っても自分で選ぼうとしているところ"
      ],
      hotCommute: [
        "暑い中でもへこたれず通勤しているところ",
        "汗ばむ朝にちゃんと外へ出たところ",
        "暑さに負けず今日を始めているところ"
      ],
      commute: [
        "今日も通勤の流れに乗れているところ",
        "朝の支度をちゃんと越えてきたところ",
        "移動だけでもひと仕事なのに進んでいるところ"
      ],
      morning: [
        "朝から少しでも動けているところ",
        "今日の始まりをちゃんと作っているところ",
        "眠さを抱えつつ前を向いているところ"
      ],
      work: [
        "目立たない確認をちゃんとしているところ",
        "細かいところを少し整えたところ",
        "必要なところに力を入れているところ"
      ],
      calm: [
        "急がず一拍置けるところ",
        "落ち着いて見直せるところ",
        "自分の歩幅を保っているところ"
      ],
      smallStep: [
        "小さくても前に進めたところ",
        "ひとつだけでも片づけたところ",
        "少し整えてから次へ行けるところ"
      ],
      care: [
        "相手への気配りが自然なところ",
        "言い方を少し選べるところ",
        "場の空気をやわらかくできるところ"
      ],
      rest: [
        "休む余白をちゃんと残しているところ",
        "無理しすぎない判断ができているところ",
        "ひと息つくことも大事にしているところ"
      ],
      spring: [
        "春の軽さに合わせて歩けているところ",
        "季節の変わり目にちゃんと馴染んでいるところ",
        "新しい空気を少し受け取れているところ"
      ],
      summer: [
        "暑い日でも調子を見ながら進んでいるところ",
        "夏の勢いに飲まれすぎていないところ",
        "汗ばむ日にも自分のペースを残しているところ"
      ],
      autumn: [
        "秋の落ち着きに合う整え方をしているところ",
        "少し涼しい空気の中で集中を戻せるところ",
        "見直す手つきが丁寧なところ"
      ],
      winter: [
        "寒い日でも歩幅を保っているところ",
        "冷える朝にちゃんと動き出したところ",
        "冬の重さに流されすぎないところ"
      ],
      evening: [
        "夕方までよく持たせているところ",
        "今日を雑に終わらせずにいるところ",
        "疲れてきても少し整えられるところ"
      ],
      night: [
        "夜までここにいるだけでもちゃんとしているところ",
        "遅い時間に無理のない判断ができるところ",
        "一日の終わりに少し整えられるところ"
      ]
    },
    ends: [
      "いいですね。",
      "ちゃんと頑張っていますね。",
      "なかなか素敵です。",
      "けっこう頼もしいです。",
      "その感じ、好きです。",
      "十分すごいです。",
      "ちゃんと伝わっています。",
      "今日の良さです。"
    ],
    initialText: "今日のあなたに、ちょうどいいひとことを用意しています。",
    initialContext: "設定を選んで、ボタンを押してください。",
    emptyText: "今日は褒め言葉をぜんぶ使い切りました。",
    emptyContext: "一回きりの約束なので、また必要なら履歴をリセットしてください。",
    resetText: "また新しいひとことから始めます。",
    resetContext: "褒め言葉は、もう一度それぞれ一回きりで出ます。",
    context: ({ gender, age, season }) =>
      `${gender}・${age}・標準語 / ${season}の空気を少しだけ反映しました。`
  },
  edo: {
    label: "江戸っこ",
    starts: {
      choice: ["今日もてめえで選んでるとこ", "迷っても腹を決めようとしてるとこ", "小せえ選択を投げちゃいねえとこ"],
      hotCommute: ["暑い中でもへこたれず通勤してるとこ", "汗ばむ朝にちゃんと表へ出たとこ", "暑さに負けず今日を始めてるとこ"],
      commute: ["今日も通勤の流れに乗ってるとこ", "朝の支度をきっちり越えてきたとこ", "移動だけでも骨なのに進んでるとこ"],
      morning: ["朝っぱらから少し動けてるとこ", "今日の始まりをちゃんと作ってるとこ", "眠くても前を向いてるとこ"],
      work: ["目立たねえ確認をちゃんとしてるとこ", "細けえとこを少し整えたとこ", "要るとこに力を入れてるとこ"],
      calm: ["急がず一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を崩さねえとこ"],
      smallStep: ["小さくても前へ出たとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょいと選べるとこ", "場の空気をやわらげられるとこ"],
      rest: ["休む余白を残してるとこ", "無理しすぎねえ判断ができてるとこ", "ひと息つくのも大事にしてるとこ"],
      spring: ["春の軽さに合わせて歩けてるとこ", "季節の変わり目に馴染んでるとこ", "新しい空気をちょいと受け取ってるとこ"],
      summer: ["暑い日でも調子を見て進んでるとこ", "夏の勢いに飲まれすぎねえとこ", "汗ばむ日にも自分の間合いを残してるとこ"],
      autumn: ["秋の落ち着きに合う整え方をしてるとこ", "涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保ってるとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎねえとこ"],
      evening: ["夕方までよく持たせてるとこ", "今日を雑に終わらせねえとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにいるだけでもちゃんとしてるとこ", "遅い時間に無理のねえ判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["いい塩梅だね。", "なかなかやるじゃねえか。", "見上げたもんだよ。", "けっこう頼もしいね。", "その感じ、粋だね。", "十分すげえよ。", "ちゃんと伝わってるよ。", "今日のいいとこだね。"],
    initialText: "今日のあんたに、ちょうどいいひとことを用意してるよ。",
    initialContext: "設定を選んで、ボタンを押しておくれ。",
    emptyText: "今日は褒め言葉をぜんぶ使い切っちまったよ。",
    emptyContext: "一回きりの約束だ。また必要なら履歴をリセットしておくれ。",
    resetText: "また新しいひとことから始めるよ。",
    resetContext: "褒め言葉は、もう一度それぞれ一回きりで出るよ。",
    context: ({ gender, age, season }) => `${gender}・${age}・江戸っこ / ${season}の空気も、ちょいと混ぜといたよ。`
  },
  kansai: {
    label: "関西弁",
    starts: {
      choice: ["今日もちゃんと選んでるとこ", "迷いながらでも自分で選ぼうとしてるとこ", "小さい選択を投げ出してへんとこ"],
      hotCommute: ["暑い中でもへこたれんと通勤してるとこ", "汗ばむ朝にちゃんと外へ出たとこ", "暑さに負けんと今日を始めてるとこ"],
      commute: ["今日も通勤の流れに乗れてるとこ", "朝の支度をちゃんと越えてきたとこ", "移動だけでも大変やのに進んでるとこ"],
      morning: ["朝からちょっとでも動けてるとこ", "今日の始まりをちゃんと作ってるとこ", "眠くても前を向いてるとこ"],
      work: ["目立たん確認をちゃんとしてるとこ", "細かいとこを少し整えたとこ", "要るとこに力を入れてるとこ"],
      calm: ["急がんと一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を保ってるとこ"],
      smallStep: ["小さくても前に進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょっと選べるとこ", "場の空気をやわらかくできるとこ"],
      rest: ["休む余白をちゃんと残してるとこ", "無理しすぎへん判断ができてるとこ", "ひと息つくことも大事にしてるとこ"],
      spring: ["春の軽さに合わせて歩けてるとこ", "季節の変わり目にちゃんと馴染んでるとこ", "新しい空気を少し受け取れてるとこ"],
      summer: ["暑い日でも調子を見ながら進んでるとこ", "夏の勢いに飲まれすぎてへんとこ", "汗ばむ日にも自分のペースを残してるとこ"],
      autumn: ["秋の落ち着きに合う整え方をしてるとこ", "少し涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保ってるとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎてへんとこ"],
      evening: ["夕方までよう持たせてるとこ", "今日を雑に終わらせへんとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにおるだけでもちゃんとしてるとこ", "遅い時間に無理のない判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["ええ感じやね。", "ようやってるわ。", "なかなか素敵やん。", "けっこう頼もしいで。", "その感じ、好きやわ。", "十分すごいで。", "ちゃんと伝わってるで。", "今日のええとこやね。"],
    initialText: "今日のあなたに、ちょうどええひとこと用意してるで。",
    initialContext: "設定を選んで、ボタン押してな。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ってもうたわ。",
    emptyContext: "一回きりの約束やから、また必要なら履歴をリセットしてな。",
    resetText: "また新しいひとことから始めるで。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るで。",
    context: ({ gender, age, season }) => `${gender}・${age}・関西弁 / ${season}の空気も、ちょっと混ぜといたで。`
  },
  nagoya: {
    label: "名古屋弁",
    starts: {
      choice: ["今日もちゃんと選んどるとこ", "迷っても自分で選ぼうとしとるとこ", "小さい選択を投げ出しとらんとこ"],
      hotCommute: ["暑い中でもへこたれんと通勤しとるとこ", "汗ばむ朝にちゃんと外へ出たとこ", "暑さに負けんと今日を始めとるとこ"],
      commute: ["今日も通勤の流れに乗れとるとこ", "朝の支度をちゃんと越えてきたとこ", "移動だけでも大変だで進んどるとこ"],
      morning: ["朝から少しでも動けとるとこ", "今日の始まりをちゃんと作っとるとこ", "眠くても前を向いとるとこ"],
      work: ["目立たん確認をちゃんとしとるとこ", "細かいとこを少し整えたとこ", "要るとこに力を入れとるとこ"],
      calm: ["急がんと一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を保っとるとこ"],
      smallStep: ["小さくても前に進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょっと選べるとこ", "場の空気をやわらかくできるとこ"],
      rest: ["休む余白をちゃんと残しとるとこ", "無理しすぎん判断ができとるとこ", "ひと息つくことも大事にしとるとこ"],
      spring: ["春の軽さに合わせて歩けとるとこ", "季節の変わり目にちゃんと馴染んどるとこ", "新しい空気を少し受け取れとるとこ"],
      summer: ["暑い日でも調子を見ながら進んどるとこ", "夏の勢いに飲まれすぎとらんとこ", "汗ばむ日にも自分のペースを残しとるとこ"],
      autumn: ["秋の落ち着きに合う整え方をしとるとこ", "少し涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保っとるとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎとらんとこ"],
      evening: ["夕方までよう持たせとるとこ", "今日を雑に終わらせとらんとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにおるだけでもちゃんとしとるとこ", "遅い時間に無理のない判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["ええ感じだがね。", "ようやっとるがね。", "なかなか素敵だわ。", "けっこう頼もしいがね。", "その感じ、ええね。", "十分すごいがね。", "ちゃんと伝わっとるよ。", "今日のええとこだがね。"],
    initialText: "今日のあなたに、ちょうどええひとこと用意しとるよ。",
    initialContext: "設定を選んで、ボタン押してちょう。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ってまったわ。",
    emptyContext: "一回きりの約束だで、また必要なら履歴をリセットしてちょう。",
    resetText: "また新しいひとことから始めるがね。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るでね。",
    context: ({ gender, age, season }) => `${gender}・${age}・名古屋弁 / ${season}の空気も、ちょっと混ぜといたがね。`
  },
  okinawa: {
    label: "沖縄弁",
    starts: {
      choice: ["今日もちゃんと選んでるところ", "迷いながらでも自分で選ぼうとしてるところ", "小さい選択を投げ出してないところ"],
      hotCommute: ["暑い中でもへこたれず通勤してるところ", "汗ばむ朝にちゃんと外へ出たところ", "暑さに負けず今日を始めてるところ"],
      commute: ["今日も通勤の流れに乗れてるところ", "朝の支度をちゃんと越えてきたところ", "移動だけでも大変なのに進んでるところ"],
      morning: ["朝から少しでも動けてるところ", "今日の始まりをちゃんと作ってるところ", "眠くても前を向いてるところ"],
      work: ["目立たない確認をちゃんとしてるところ", "細かいところを少し整えたところ", "必要なところに力を入れてるところ"],
      calm: ["急がず一拍置けるところ", "落ち着いて見直せるところ", "自分の歩幅を保ってるところ"],
      smallStep: ["小さくても前に進めたところ", "ひとつだけでも片づけたところ", "少し整えて次へ行けるところ"],
      care: ["相手への気づかいが自然なところ", "言い方をちょっと選べるところ", "場の空気をやわらかくできるところ"],
      rest: ["休む余白をちゃんと残してるところ", "無理しすぎない判断ができてるところ", "ひと息つくことも大事にしてるところ"],
      spring: ["春の軽さに合わせて歩けてるところ", "季節の変わり目にちゃんと馴染んでるところ", "新しい空気を少し受け取れてるところ"],
      summer: ["暑い日でも調子を見ながら進んでるところ", "夏の勢いに飲まれすぎてないところ", "汗ばむ日にも自分のペースを残してるところ"],
      autumn: ["秋の落ち着きに合う整え方をしてるところ", "少し涼しい空気で集中を戻せるところ", "見直す手つきが丁寧なところ"],
      winter: ["寒い日でも歩幅を保ってるところ", "冷える朝にちゃんと動き出したところ", "冬の重さに流されすぎないところ"],
      evening: ["夕方までよく持たせてるところ", "今日を雑に終わらせないところ", "疲れてきても少し整えられるところ"],
      night: ["夜までここにいるだけでもちゃんとしてるところ", "遅い時間に無理のない判断ができるところ", "一日の終わりに少し整えられるところ"]
    },
    ends: ["いい感じさー。", "ちゃんと頑張ってるさー。", "なかなか素敵さー。", "けっこう頼もしいさー。", "その感じ、いいさー。", "十分すごいさー。", "ちゃんと伝わってるさー。", "今日のいいところさー。"],
    initialText: "今日のあなたに、ちょうどいいひとこと用意してるさー。",
    initialContext: "設定を選んで、ボタン押してねー。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ったさー。",
    emptyContext: "一回きりの約束だから、また必要なら履歴をリセットしてねー。",
    resetText: "また新しいひとことから始めるさー。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るさー。",
    context: ({ gender, age, season }) => `${gender}・${age}・沖縄弁 / ${season}の空気も、少し混ぜたさー。`
  },
  tohoku: {
    label: "東北弁",
    starts: {
      choice: ["今日もちゃんと選んでるとこ", "迷っても自分で選ぼうとしてるとこ", "小さい選択を投げ出してねえとこ"],
      hotCommute: ["暑い中でもへこたれねで通勤してるとこ", "汗ばむ朝にちゃんと外さ出たとこ", "暑さに負けねで今日を始めてるとこ"],
      commute: ["今日も通勤の流れさ乗れてるとこ", "朝の支度をちゃんと越えてきたとこ", "移動だけでも大変だのに進んでるとこ"],
      morning: ["朝から少しでも動けてるとこ", "今日の始まりをちゃんと作ってるとこ", "眠くても前を向いてるとこ"],
      work: ["目立たね確認をちゃんとしてるとこ", "細けえとこを少し整えたとこ", "要るとこさ力を入れてるとこ"],
      calm: ["急がねで一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を保ってるとこ"],
      smallStep: ["小さくても前さ進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次さ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょっと選べるとこ", "場の空気をやわらかくできるとこ"],
      rest: ["休む余白をちゃんと残してるとこ", "無理しすぎね判断ができてるとこ", "ひと息つくことも大事にしてるとこ"],
      spring: ["春の軽さに合わせて歩けてるとこ", "季節の変わり目にちゃんと馴染んでるとこ", "新しい空気を少し受け取れてるとこ"],
      summer: ["暑い日でも調子を見ながら進んでるとこ", "夏の勢いに飲まれすぎてねえとこ", "汗ばむ日にも自分のペースを残してるとこ"],
      autumn: ["秋の落ち着きに合う整え方をしてるとこ", "少し涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保ってるとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎてねえとこ"],
      evening: ["夕方までよく持たせてるとこ", "今日を雑に終わらせねえとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここさいるだけでもちゃんとしてるとこ", "遅い時間に無理のねえ判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["いい具合だべ。", "ちゃんと頑張ってるべ。", "なかなか素敵だべ。", "けっこう頼もしいべ。", "その感じ、いいべ。", "十分すごいべ。", "ちゃんと伝わってるべ。", "今日のいいとこだべ。"],
    initialText: "今日のあなたさ、ちょうどいいひとこと用意してるべ。",
    initialContext: "設定を選んで、ボタン押してけろ。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ったべ。",
    emptyContext: "一回きりの約束だがら、また必要なら履歴をリセットしてけろ。",
    resetText: "また新しいひとことから始めるべ。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るべ。",
    context: ({ gender, age, season }) => `${gender}・${age}・東北弁 / ${season}の空気も、少し混ぜたべ。`
  },
  hakata: {
    label: "博多弁",
    starts: {
      choice: ["今日もちゃんと選んどるとこ", "迷いながらでも自分で選ぼうとしとるとこ", "小さい選択を投げ出しとらんとこ"],
      hotCommute: ["暑い中でもへこたれんで通勤しとるとこ", "汗ばむ朝にちゃんと外へ出たとこ", "暑さに負けんで今日を始めとるとこ"],
      commute: ["今日も通勤の流れに乗れとるとこ", "朝の支度をちゃんと越えてきたとこ", "移動だけでも大変やとに進んどるとこ"],
      morning: ["朝から少しでも動けとるとこ", "今日の始まりをちゃんと作っとるとこ", "眠くても前を向いとるとこ"],
      work: ["目立たん確認をちゃんとしとるとこ", "細かいとこを少し整えたとこ", "要るとこに力を入れとるとこ"],
      calm: ["急がんで一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を保っとるとこ"],
      smallStep: ["小さくても前に進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょっと選べるとこ", "場の空気をやわらかくできるとこ"],
      rest: ["休む余白をちゃんと残しとるとこ", "無理しすぎん判断ができとるとこ", "ひと息つくことも大事にしとるとこ"],
      spring: ["春の軽さに合わせて歩けとるとこ", "季節の変わり目にちゃんと馴染んどるとこ", "新しい空気を少し受け取れとるとこ"],
      summer: ["暑い日でも調子を見ながら進んどるとこ", "夏の勢いに飲まれすぎとらんとこ", "汗ばむ日にも自分のペースを残しとるとこ"],
      autumn: ["秋の落ち着きに合う整え方をしとるとこ", "少し涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保っとるとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎとらんとこ"],
      evening: ["夕方までよう持たせとるとこ", "今日を雑に終わらせとらんとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにおるだけでもちゃんとしとるとこ", "遅い時間に無理のない判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["よか感じたい。", "ちゃんと頑張っとるたい。", "なかなか素敵たい。", "けっこう頼もしかね。", "その感じ、好いとうよ。", "十分すごかよ。", "ちゃんと伝わっとるばい。", "今日のよかとこたい。"],
    initialText: "今日のあなたに、ちょうどよかひとこと用意しとるばい。",
    initialContext: "設定を選んで、ボタン押してね。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ったばい。",
    emptyContext: "一回きりの約束やけん、また必要なら履歴をリセットしてね。",
    resetText: "また新しかひとことから始めるばい。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るけんね。",
    context: ({ gender, age, season }) => `${gender}・${age}・博多弁 / ${season}の空気も、ちょっと混ぜとるばい。`
  },
  hiroshima: {
    label: "広島弁",
    starts: {
      choice: ["今日もちゃんと選んどるとこ", "迷いながらでも自分で選ぼうとしとるとこ", "小さい選択を投げ出しとらんとこ"],
      hotCommute: ["暑い中でもへこたれんと通勤しとるとこ", "汗ばむ朝にちゃんと外へ出たとこ", "暑さに負けんと今日を始めとるとこ"],
      commute: ["今日も通勤の流れに乗れとるとこ", "朝の支度をちゃんと越えてきたとこ", "移動だけでも大変じゃのに進んどるとこ"],
      morning: ["朝から少しでも動けとるとこ", "今日の始まりをちゃんと作っとるとこ", "眠くても前を向いとるとこ"],
      work: ["目立たん確認をちゃんとしとるとこ", "細かいとこを少し整えたとこ", "要るとこに力を入れとるとこ"],
      calm: ["急がんと一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を保っとるとこ"],
      smallStep: ["小さくても前に進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょっと選べるとこ", "場の空気をやわらかくできるとこ"],
      rest: ["休む余白をちゃんと残しとるとこ", "無理しすぎん判断ができとるとこ", "ひと息つくことも大事にしとるとこ"],
      spring: ["春の軽さに合わせて歩けとるとこ", "季節の変わり目にちゃんと馴染んどるとこ", "新しい空気を少し受け取れとるとこ"],
      summer: ["暑い日でも調子を見ながら進んどるとこ", "夏の勢いに飲まれすぎとらんとこ", "汗ばむ日にも自分のペースを残しとるとこ"],
      autumn: ["秋の落ち着きに合う整え方をしとるとこ", "少し涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保っとるとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎとらんとこ"],
      evening: ["夕方までよう持たせとるとこ", "今日を雑に終わらせとらんとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにおるだけでもちゃんとしとるとこ", "遅い時間に無理のない判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["ええ感じじゃね。", "ちゃんと頑張っとるね。", "なかなか素敵じゃね。", "けっこう頼もしいじゃん。", "その感じ、ええね。", "十分すごいじゃん。", "ちゃんと伝わっとるよ。", "今日のええとこじゃね。"],
    initialText: "今日のあなたに、ちょうどええひとこと用意しとるよ。",
    initialContext: "設定を選んで、ボタン押してね。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ったよ。",
    emptyContext: "一回きりの約束じゃけぇ、また必要なら履歴をリセットしてね。",
    resetText: "また新しいひとことから始めるよ。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るけぇね。",
    context: ({ gender, age, season }) => `${gender}・${age}・広島弁 / ${season}の空気も、ちょっと混ぜとるよ。`
  },
  kyoto: {
    label: "京都弁",
    starts: {
      choice: ["今日もきちんと選んではるところ", "迷いながらでもご自分で選ぼうとしてはるところ", "小さな選択を投げ出してはらへんところ"],
      hotCommute: ["暑い中でもへこたれんと通勤してはるところ", "汗ばむ朝にちゃんと外へ出はったところ", "暑さに負けんと今日を始めてはるところ"],
      commute: ["今日も通勤の流れに乗れてはるところ", "朝の支度をちゃんと越えてきはったところ", "移動だけでも大変やのに進んではるところ"],
      morning: ["朝から少しでも動けてはるところ", "今日の始まりをちゃんと作ってはるところ", "眠くても前を向いてはるところ"],
      work: ["目立たへん確認をちゃんとしてはるところ", "細かいところを少し整えはったところ", "要るところに力を入れてはるところ"],
      calm: ["急がんと一拍置けるところ", "落ち着いて見直せるところ", "ご自分の歩幅を保ってはるところ"],
      smallStep: ["小さくても前に進めはったところ", "ひとつだけでも片づけはったところ", "少し整えて次へ行けるところ"],
      care: ["相手への気づかいが自然なところ", "言い方を少し選べるところ", "場の空気をやわらかくできるところ"],
      rest: ["休む余白をちゃんと残してはるところ", "無理しすぎへん判断ができてはるところ", "ひと息つくことも大事にしてはるところ"],
      spring: ["春の軽さに合わせて歩けてはるところ", "季節の変わり目にちゃんと馴染んではるところ", "新しい空気を少し受け取れてはるところ"],
      summer: ["暑い日でも調子を見ながら進んではるところ", "夏の勢いに飲まれすぎてはらへんところ", "汗ばむ日にもご自分のペースを残してはるところ"],
      autumn: ["秋の落ち着きに合う整え方をしてはるところ", "少し涼しい空気で集中を戻せるところ", "見直す手つきが丁寧なところ"],
      winter: ["寒い日でも歩幅を保ってはるところ", "冷える朝にちゃんと動き出さはったところ", "冬の重さに流されすぎてはらへんところ"],
      evening: ["夕方までよう持たせてはるところ", "今日を雑に終わらせてはらへんところ", "疲れてきても少し整えられるところ"],
      night: ["夜までここにいてはるだけでもちゃんとしてはるところ", "遅い時間に無理のない判断ができるところ", "一日の終わりに少し整えられるところ"]
    },
    ends: ["よろしおすな。", "よう頑張ってはります。", "なかなか素敵どす。", "けっこう頼もしおす。", "その感じ、ええですね。", "十分すごいことどす。", "ちゃんと伝わってますえ。", "今日のええところどす。"],
    initialText: "今日のあなたに、ちょうどええひとこと用意してますえ。",
    initialContext: "設定を選んで、ボタン押してくださいな。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切りましたえ。",
    emptyContext: "一回きりのお約束どす。また必要なら履歴をリセットしてくださいな。",
    resetText: "また新しいひとことから始めますえ。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出ますえ。",
    context: ({ gender, age, season }) => `${gender}・${age}・京都弁 / ${season}の空気も、少し混ぜてますえ。`
  },
  hokkaido: {
    label: "北海道弁",
    starts: {
      choice: ["今日もちゃんと選んでるとこ", "迷いながらでも自分で選ぼうとしてるとこ", "小さい選択を投げ出してないとこ"],
      hotCommute: ["暑い中でもへこたれないで通勤してるとこ", "汗ばむ朝にちゃんと外へ出たとこ", "暑さに負けないで今日を始めてるとこ"],
      commute: ["今日も通勤の流れに乗れてるとこ", "朝の支度をちゃんと越えてきたとこ", "移動だけでも大変なのに進んでるとこ"],
      morning: ["朝から少しでも動けてるとこ", "今日の始まりをちゃんと作ってるとこ", "眠くても前を向いてるとこ"],
      work: ["目立たない確認をちゃんとしてるとこ", "細かいとこを少し整えたとこ", "要るとこに力を入れてるとこ"],
      calm: ["急がないで一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を保ってるとこ"],
      smallStep: ["小さくても前に進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょっと選べるとこ", "場の空気をやわらかくできるとこ"],
      rest: ["休む余白をちゃんと残してるとこ", "無理しすぎない判断ができてるとこ", "ひと息つくことも大事にしてるとこ"],
      spring: ["春の軽さに合わせて歩けてるとこ", "季節の変わり目にちゃんと馴染んでるとこ", "新しい空気を少し受け取れてるとこ"],
      summer: ["暑い日でも調子を見ながら進んでるとこ", "夏の勢いに飲まれすぎてないとこ", "汗ばむ日にも自分のペースを残してるとこ"],
      autumn: ["秋の落ち着きに合う整え方をしてるとこ", "少し涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保ってるとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎてないとこ"],
      evening: ["夕方までよく持たせてるとこ", "今日を雑に終わらせないとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにいるだけでもちゃんとしてるとこ", "遅い時間に無理のない判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["いい感じだべさ。", "ちゃんと頑張ってるべさ。", "なかなか素敵だわ。", "けっこう頼もしいっしょ。", "その感じ、いいっしょ。", "十分すごいべさ。", "ちゃんと伝わってるっしょ。", "今日のいいとこだべさ。"],
    initialText: "今日のあなたに、ちょうどいいひとこと用意してるべさ。",
    initialContext: "設定を選んで、ボタン押してね。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ったべさ。",
    emptyContext: "一回きりの約束だから、また必要なら履歴をリセットしてね。",
    resetText: "また新しいひとことから始めるべさ。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るべさ。",
    context: ({ gender, age, season }) => `${gender}・${age}・北海道弁 / ${season}の空気も、少し混ぜたべさ。`
  },
  kagoshima: {
    label: "鹿児島弁",
    starts: {
      choice: ["今日もちゃんと選んじょっとこ", "迷いながらでも自分で選ぼうとしちょっとこ", "小さい選択を投げ出しちょらんとこ"],
      hotCommute: ["暑い中でもへこたれんで通勤しちょっとこ", "汗ばむ朝にちゃんと外へ出たとこ", "暑さに負けんで今日を始めちょっとこ"],
      commute: ["今日も通勤の流れに乗れちょっとこ", "朝の支度をちゃんと越えてきたとこ", "移動だけでも大変じゃっどん進んじょっとこ"],
      morning: ["朝から少しでも動けちょっとこ", "今日の始まりをちゃんと作っちょっとこ", "眠くても前を向いちょっとこ"],
      work: ["目立たん確認をちゃんとしちょっとこ", "細かいとこを少し整えたとこ", "要るとこに力を入れちょっとこ"],
      calm: ["急がんで一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を保っちょっとこ"],
      smallStep: ["小さくても前に進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょっと選べるとこ", "場の空気をやわらかくできるとこ"],
      rest: ["休む余白をちゃんと残しちょっとこ", "無理しすぎん判断ができちょっとこ", "ひと息つくことも大事にしちょっとこ"],
      spring: ["春の軽さに合わせて歩けちょっとこ", "季節の変わり目にちゃんと馴染んじょっとこ", "新しい空気を少し受け取れちょっとこ"],
      summer: ["暑い日でも調子を見ながら進んじょっとこ", "夏の勢いに飲まれすぎちょらんとこ", "汗ばむ日にも自分のペースを残しちょっとこ"],
      autumn: ["秋の落ち着きに合う整え方をしちょっとこ", "少し涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保っちょっとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎちょらんとこ"],
      evening: ["夕方までよう持たせちょっとこ", "今日を雑に終わらせちょらんとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにおるだけでもちゃんとしちょっとこ", "遅い時間に無理のない判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["よか感じじゃっど。", "ちゃんと頑張っちょっど。", "なかなか素敵じゃっど。", "けっこう頼もしど。", "その感じ、よかど。", "十分すごかど。", "ちゃんと伝わっちょっど。", "今日のよかとこじゃっど。"],
    initialText: "今日のあなたに、ちょうどよかひとこと用意しちょっど。",
    initialContext: "設定を選んで、ボタン押してくいやんせ。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ったど。",
    emptyContext: "一回きりの約束じゃっで、また必要なら履歴をリセットしてくいやんせ。",
    resetText: "また新しかひとことから始めっど。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出っど。",
    context: ({ gender, age, season }) => `${gender}・${age}・鹿児島弁 / ${season}の空気も、少し混ぜちょっど。`
  },
  tosa: {
    label: "土佐弁",
    starts: {
      choice: ["今日もちゃんと選びゆうとこ", "迷いながらでも自分で選ぼうとしゆうとこ", "小さい選択を投げ出しちゃあせんとこ"],
      hotCommute: ["暑い中でもへこたれんと通勤しゆうとこ", "汗ばむ朝にちゃんと外へ出たとこ", "暑さに負けんと今日を始めゆうとこ"],
      commute: ["今日も通勤の流れに乗れちゅうとこ", "朝の支度をちゃんと越えてきたとこ", "移動だけでも大変ながに進みゆうとこ"],
      morning: ["朝から少しでも動けちゅうとこ", "今日の始まりをちゃんと作りゆうとこ", "眠くても前を向いちゅうとこ"],
      work: ["目立たん確認をちゃんとしゆうとこ", "細かいとこを少し整えたとこ", "要るとこに力を入れゆうとこ"],
      calm: ["急がんと一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅を保っちゅうとこ"],
      smallStep: ["小さくても前に進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方をちょっと選べるとこ", "場の空気をやわらかくできるとこ"],
      rest: ["休む余白をちゃんと残しちゅうとこ", "無理しすぎん判断ができちゅうとこ", "ひと息つくことも大事にしちゅうとこ"],
      spring: ["春の軽さに合わせて歩けちゅうとこ", "季節の変わり目にちゃんと馴染んじゅうとこ", "新しい空気を少し受け取れちゅうとこ"],
      summer: ["暑い日でも調子を見ながら進みゆうとこ", "夏の勢いに飲まれすぎちゃあせんとこ", "汗ばむ日にも自分のペースを残しちゅうとこ"],
      autumn: ["秋の落ち着きに合う整え方をしゆうとこ", "少し涼しい空気で集中を戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒い日でも歩幅を保っちゅうとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎちゃあせんとこ"],
      evening: ["夕方までよう持たせちゅうとこ", "今日を雑に終わらせちゃあせんとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにおるだけでもちゃんとしちゅうとこ", "遅い時間に無理のない判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["えい感じやき。", "ちゃんと頑張りゆうき。", "なかなか素敵やき。", "けっこう頼もしいちや。", "その感じ、えいねえ。", "十分すごいちや。", "ちゃんと伝わっちゅうき。", "今日のえいとこやき。"],
    initialText: "今日のあなたに、ちょうどえいひとこと用意しちゅうき。",
    initialContext: "設定を選んで、ボタン押してや。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ったき。",
    emptyContext: "一回きりの約束やき、また必要なら履歴をリセットしてや。",
    resetText: "また新しいひとことから始めるき。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るきね。",
    context: ({ gender, age, season }) => `${gender}・${age}・土佐弁 / ${season}の空気も、ちょっと混ぜちゅうき。`
  },
  kumamoto: {
    label: "熊本弁",
    starts: {
      choice: ["今日もちゃんと選んどるとこ", "迷いながらでも自分で選ぼうとしとるとこ", "小さい選択ば投げ出しとらんとこ"],
      hotCommute: ["暑か中でもへこたれんで通勤しとるとこ", "汗ばむ朝にちゃんと外へ出たとこ", "暑さに負けんで今日ば始めとるとこ"],
      commute: ["今日も通勤の流れに乗れとるとこ", "朝の支度ばちゃんと越えてきたとこ", "移動だけでも大変ばってん進んどるとこ"],
      morning: ["朝から少しでも動けとるとこ", "今日の始まりばちゃんと作っとるとこ", "眠くても前ば向いとるとこ"],
      work: ["目立たん確認ばちゃんとしとるとこ", "細かかとこば少し整えたとこ", "要るとこに力ば入れとるとこ"],
      calm: ["急がんで一拍置けるとこ", "落ち着いて見直せるとこ", "自分の歩幅ば保っとるとこ"],
      smallStep: ["小さくても前に進めたとこ", "ひとつだけでも片づけたとこ", "少し整えて次へ行けるとこ"],
      care: ["相手への気づかいが自然なとこ", "言い方ばちょっと選べるとこ", "場の空気ばやわらかくできるとこ"],
      rest: ["休む余白ばちゃんと残しとるとこ", "無理しすぎん判断ができとるとこ", "ひと息つくことも大事にしとるとこ"],
      spring: ["春の軽さに合わせて歩けとるとこ", "季節の変わり目にちゃんと馴染んどるとこ", "新しい空気ば少し受け取れとるとこ"],
      summer: ["暑か日でも調子ば見ながら進んどるとこ", "夏の勢いに飲まれすぎとらんとこ", "汗ばむ日にも自分のペースば残しとるとこ"],
      autumn: ["秋の落ち着きに合う整え方ばしとるとこ", "少し涼しか空気で集中ば戻せるとこ", "見直す手つきが丁寧なとこ"],
      winter: ["寒か日でも歩幅ば保っとるとこ", "冷える朝にちゃんと動き出したとこ", "冬の重さに流されすぎとらんとこ"],
      evening: ["夕方までよう持たせとるとこ", "今日ば雑に終わらせとらんとこ", "疲れてきても少し整えられるとこ"],
      night: ["夜までここにおるだけでもちゃんとしとるとこ", "遅か時間に無理のなか判断ができるとこ", "一日の終わりに少し整えられるとこ"]
    },
    ends: ["よか感じばい。", "ちゃんと頑張っとるばい。", "なかなか素敵ばい。", "けっこう頼もしゅうあるね。", "その感じ、よかね。", "十分すごかばい。", "ちゃんと伝わっとるばい。", "今日のよかとこばい。"],
    initialText: "今日のあなたに、ちょうどよかひとこと用意しとるばい。",
    initialContext: "設定ば選んで、ボタン押してね。",
    emptyText: "今日は褒め言葉、ぜんぶ使い切ったばい。",
    emptyContext: "一回きりの約束だけん、また必要なら履歴ばリセットしてね。",
    resetText: "また新しかひとことから始めるばい。",
    resetContext: "褒め言葉は、もう一回それぞれ一回きりで出るばい。",
    context: ({ gender, age, season }) => `${gender}・${age}・熊本弁 / ${season}の空気も、ちょっと混ぜとるばい。`
  }
};

const ageSelect = document.querySelector("#age");
const categorySelect = document.querySelector("#category");
const dialectSelect = document.querySelector("#dialect");
const praiseButton = document.querySelector("#praiseButton");
const resetButton = document.querySelector("#resetButton");
const remainingCount = document.querySelector("#remainingCount");
const praiseText = document.querySelector("#praiseText");
const timeLabel = document.querySelector("#timeLabel");
const contextText = document.querySelector("#contextText");
const praiseCard = document.querySelector(".praise-card");

const storageKey = "hometegiru-used-v4";
let cardMode = "initial";
let lastEventDate = null;
let lastPraiseItem = null;

function setupAgeOptions() {
  for (let age = 0; age <= 90; age += 10) {
    const label = `${age}`.replace(/[0-9]/g, (number) =>
      String.fromCharCode(number.charCodeAt(0) + 0xfee0)
    );
    const option = document.createElement("option");
    option.value = `${label}代`;
    option.textContent = `${label}代`;
    if (age === 30) option.selected = true;
    ageSelect.appendChild(option);
  }
}

function getUsedIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem(storageKey)) || []);
  } catch {
    return new Set();
  }
}

function saveUsedIds(usedIds) {
  localStorage.setItem(storageKey, JSON.stringify([...usedIds]));
}

function getSeason(date) {
  const month = date.getMonth() + 1;
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

function getTimeOfDay(date) {
  const hour = date.getHours();
  if (hour < 11) return "morning";
  if (hour < 17) return "afternoon";
  if (hour < 21) return "evening";
  return "night";
}

function getSelectedGender() {
  return document.querySelector("input[name='gender']:checked").value;
}

function getSelectedDialect() {
  return dialects[dialectSelect.value] || dialects.standard;
}

function getSelectedCategory() {
  return categories[categorySelect.value] || categories.housework;
}

function getCategoryLine() {
  const category = getSelectedCategory();
  const line = categoryLines[dialectSelect.value] || categoryLines.standard;
  return line(category.label);
}

function getCategoryItems() {
  const category = getSelectedCategory();
  return praisePool.filter((item) => category.scenes.includes(item.scene));
}

function scorePraise(item, season, timeOfDay) {
  let score = 1;
  if (item.tags.includes(season)) score += 4;
  if (item.tags.includes(timeOfDay)) score += 3;
  if (item.tags.includes("any")) score += 1;
  return score;
}

function choosePraise(date, usedIds) {
  const season = getSeason(date);
  const timeOfDay = getTimeOfDay(date);
  const available = getCategoryItems()
    .map((item) => ({ ...item, score: scorePraise(item, season, timeOfDay) }))
    .filter((item) => !usedIds.has(item.id));

  if (available.length === 0) return null;

  const total = available.reduce((sum, item) => sum + item.score, 0);
  let cursor = Math.random() * total;

  for (const item of available) {
    cursor -= item.score;
    if (cursor <= 0) return item;
  }

  return available[available.length - 1];
}

function buildPraiseText(item, dialect) {
  const starts = dialect.starts[item.scene] || dialects.standard.starts[item.scene];
  const start = starts[item.start % starts.length];
  const end = dialect.ends[item.end % dialect.ends.length];
  return `${start}、${end}`;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("ja-JP", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function seasonLabel(date) {
  return {
    spring: "春",
    summer: "夏",
    autumn: "秋",
    winter: "冬"
  }[getSeason(date)];
}

function updateRemaining() {
  const usedIds = getUsedIds();
  const remaining = getCategoryItems().filter((item) => !usedIds.has(item.id)).length;
  remainingCount.textContent = `残り ${remaining} 件`;
  praiseButton.disabled = remaining === 0;
}

function showInitialMessage() {
  const dialect = getSelectedDialect();
  timeLabel.textContent = "";
  praiseText.textContent = dialect.initialText;
  contextText.textContent = `${dialect.initialContext} ${getCategoryLine()}`;
}

function showEmptyMessage(date) {
  const dialect = getSelectedDialect();
  timeLabel.textContent = formatDate(date);
  praiseText.textContent = dialect.emptyText;
  contextText.textContent = `${dialect.emptyContext} ${getCategoryLine()}`;
}

function showResetMessage(date) {
  const dialect = getSelectedDialect();
  timeLabel.textContent = formatDate(date);
  praiseText.textContent = dialect.resetText;
  contextText.textContent = `${dialect.resetContext} ${getCategoryLine()}`;
}

function showStoredPraise() {
  if (!lastPraiseItem || !lastEventDate) return;
  const dialect = getSelectedDialect();
  const gender = getSelectedGender();
  const age = ageSelect.value;
  timeLabel.textContent = formatDate(lastEventDate);
  praiseText.textContent = buildPraiseText(lastPraiseItem, dialect);
  contextText.textContent = dialect.context({
    gender,
    age,
    season: seasonLabel(lastEventDate)
  }) + ` ${getCategoryLine()}`;
}

function showPraise() {
  const now = new Date();
  const usedIds = getUsedIds();
  const chosen = choosePraise(now, usedIds);

  if (!chosen) {
    cardMode = "empty";
    lastEventDate = now;
    lastPraiseItem = null;
    showEmptyMessage(now);
    updateRemaining();
    return;
  }

  usedIds.add(chosen.id);
  saveUsedIds(usedIds);

  const gender = getSelectedGender();
  const age = ageSelect.value;
  const dialect = getSelectedDialect();

  cardMode = "praise";
  lastEventDate = now;
  lastPraiseItem = chosen;
  timeLabel.textContent = formatDate(now);
  praiseText.textContent = buildPraiseText(chosen, dialect);
  contextText.textContent = dialect.context({
    gender,
    age,
    season: seasonLabel(now)
  }) + ` ${getCategoryLine()}`;

  praiseCard.classList.remove("pop");
  void praiseCard.offsetWidth;
  praiseCard.classList.add("pop");

  updateRemaining();
}

function resetHistory() {
  const now = new Date();
  localStorage.removeItem(storageKey);
  cardMode = "reset";
  lastEventDate = now;
  lastPraiseItem = null;
  showResetMessage(now);
  updateRemaining();
}

function handleDialectChange() {
  if (cardMode === "initial") showInitialMessage();
  if (cardMode === "reset") showResetMessage(lastEventDate || new Date());
  if (cardMode === "empty") showEmptyMessage(lastEventDate || new Date());
  if (cardMode === "praise") showStoredPraise();
}

function handleCategoryChange() {
  updateRemaining();
  cardMode = "initial";
  lastEventDate = null;
  lastPraiseItem = null;
  showInitialMessage();
}

setupAgeOptions();
showInitialMessage();
updateRemaining();

praiseButton.addEventListener("click", showPraise);
resetButton.addEventListener("click", resetHistory);
dialectSelect.addEventListener("change", handleDialectChange);
categorySelect.addEventListener("change", handleCategoryChange);
