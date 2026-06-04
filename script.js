const MAX_PRAISES = 10;
const STORAGE_KEY = "hometegiru-simple-v1";

const topics = [
  ["今日の髪型", "Your hairstyle today"],
  ["その髪型", "Your hairstyle"],
  ["前髪の感じ", "The way your bangs look"],
  ["髪の流れ", "The way your hair falls"],
  ["今日の服装", "Your outfit today"],
  ["その着こなし", "The way you wear that outfit"],
  ["服の色合わせ", "Your color coordination"],
  ["そのシャツ", "That shirt on you"],
  ["その上着", "That jacket on you"],
  ["その靴", "Those shoes on you"],
  ["その小物選び", "Your choice of accessories"],
  ["そのバッグ", "That bag on you"],
  ["その眼鏡", "Those glasses on you"],
  ["そのアクセサリー", "That accessory on you"],
  ["今日のコーディネート", "Your look today"],
  ["全体の色使い", "Your use of color"],
  ["今日の身だしなみ", "The way you present yourself today"],
  ["その自然な装い", "Your effortless style"],
  ["その清潔感", "Your fresh and tidy look"],
  ["今日のスタイル", "Your style today"],
  ["今日の瞳", "The sparkle in your eyes today"],
  ["その瞳", "Your eyes"],
  ["その笑顔", "Your smile"],
  ["その表情", "Your expression"],
  ["その優しい目元", "The kindness in your eyes"],
  ["その目線", "The way you look at things"],
  ["その姿勢", "Your posture"],
  ["その佇まい", "Your presence"],
  ["その自然な仕草", "Your natural gestures"],
  ["その穏やかな顔", "Your calm expression"],
  ["その集中した表情", "Your focused expression"],
  ["今日の明るい雰囲気", "Your bright energy today"],
  ["その落ち着いた雰囲気", "Your calm energy"],
  ["その柔らかな雰囲気", "Your gentle energy"],
  ["その存在感", "Your presence"],
  ["その親しみやすさ", "Your warmth"],
  ["その静かな魅力", "Your quiet charm"],
  ["今日のあなた", "You today"],
  ["その自然体", "The way you stay true to yourself"],
  ["その少し照れた感じ", "That slightly shy side of you"],
  ["その挨拶", "Your greeting"],
  ["その返事", "The way you respond"],
  ["話の聞き方", "The way you listen"],
  ["言葉の選び方", "The way you choose your words"],
  ["その気配り", "Your thoughtfulness"],
  ["ひと声かけるところ", "The way you reach out"],
  ["ちゃんとお礼を言うところ", "The way you say thank you"],
  ["約束を覚えているところ", "The way you remember promises"],
  ["小さな面倒を片づけるところ", "The way you handle small hassles"],
  ["まず始めてみるところ", "The way you simply get started"],
  ["少しずつ続けるところ", "The way you keep going little by little"],
  ["迷っても選ぶところ", "The way you choose even when unsure"],
  ["一度立ち止まって考えるところ", "The way you pause and think"],
  ["落ち着いて確認するところ", "The way you check things calmly"],
  ["分からないと言えるところ", "The way you can say you do not know"],
  ["助けを求められるところ", "The way you can ask for help"],
  ["人を急かさないところ", "The way you do not rush people"],
  ["相手の話を最後まで聞くところ", "The way you listen to the end"],
  ["自分の意見を持っているところ", "The way you hold your own view"],
  ["やり直せるところ", "The way you can try again"],
  ["休む判断ができるところ", "The way you know when to rest"],
  ["無理をしすぎないところ", "The way you avoid pushing too hard"],
  ["今日もここまで来たこと", "The fact that you made it this far today"],
  ["ひとつ終わらせたこと", "The fact that you finished one thing"],
  ["小さく前に進んだこと", "The small step you took forward"],
  ["自分のペースを守るところ", "The way you protect your own pace"],
  ["その丁寧さ", "Your care and precision"],
  ["その優しさ", "Your kindness"],
  ["その誠実さ", "Your sincerity"],
  ["その素直さ", "Your honesty"],
  ["その慎重さ", "Your careful nature"],
  ["その粘り強さ", "Your persistence"],
  ["その柔らかさ", "Your flexibility"],
  ["その落ち着き", "Your calmness"],
  ["その好奇心", "Your curiosity"],
  ["その責任感", "Your sense of responsibility"],
  ["その思いやり", "Your compassion"],
  ["その判断力", "Your judgment"],
  ["その集中力", "Your focus"],
  ["その切り替えの早さ", "The way you reset and move on"],
  ["その諦めない感じ", "The way you do not give up"],
  ["その控えめな強さ", "Your quiet strength"],
  ["その正直さ", "Your honesty"],
  ["そのユーモア", "Your sense of humor"],
  ["その少し不器用なところ", "Your slightly awkward side"],
  ["その余裕", "Your composure"],
  ["その真面目さ", "Your earnestness"],
  ["その遊び心", "Your playful side"],
  ["その発想", "Your way of thinking"],
  ["その工夫", "Your clever little idea"],
  ["そのセンス", "Your sense of style"],
  ["その温度感", "The warmth you bring"],
  ["その距離感", "The way you respect distance"],
  ["その声", "Your voice"],
  ["その話し方", "The way you speak"],
  ["その笑い方", "The way you laugh"],
  ["その歩き方", "The way you walk"],
  ["その振る舞い", "The way you carry yourself"],
  ["その手際", "The way you get things done"],
  ["その選び方", "The way you make choices"]
];

const standardEndings = [
  "、いいですね。",
  "、素敵です。",
  "、魅力的です。",
  "、かなり好印象です。",
  "、見ていて気持ちがいいです。",
  "、あなたらしくていいですね。",
  "、自然な良さがあります。",
  "、今日は特にいい感じです。",
  "、少し誇っていいと思います。",
  "、さりげなく光っています。",
  "、なんだか信頼できます。",
  "、ちょうどいい魅力があります。",
  "、かなり好きです。",
  "、実はとても格好いいです。",
  "、少しキザに言うと完璧です。",
  "、今日の世界にちゃんと効いています。",
  "、なかなか忘れられない良さです。",
  "、思わず二度見する良さがあります。",
  "、そのままで十分素敵です。",
  "、静かに輝いています。",
  "、いい余韻があります。",
  "、ちゃんと伝わっています。",
  "、今日は特に冴えています。",
  "、ちょっと反則なくらい素敵です。",
  "、今日の隠れた主役です。"
];

const dialectEndings = {
  standard: standardEndings,
  edo: [
    "、いい塩梅だね。", "、なかなか素敵だよ。", "、魅力があるね。", "、かなり好印象だ。", "、見てて気持ちがいいね。",
    "、あんたらしくていいね。", "、自然な良さがあるよ。", "、今日はとくにいい感じだ。", "、ちょいと誇っていいぜ。", "、さりげなく光ってるね。",
    "、なんだか信頼できるよ。", "、ちょうどいい魅力があるね。", "、かなり好きだよ。", "、実はずいぶん格好いい。", "、ちょいとキザに言や完璧だ。",
    "、今日の世の中に効いてるよ。", "、なかなか忘れられねえ良さだ。", "、思わず二度見する良さがあるね。", "、そのままで十分素敵だよ。", "、静かに輝いてるね。",
    "、いい余韻があるよ。", "、ちゃんと伝わってるよ。", "、今日はとくに冴えてるね。", "、ちょいと反則なくらい素敵だ。", "、今日の隠れた主役だね。"
  ],
  kansai: [
    "、ええ感じやね。", "、素敵やん。", "、魅力あるで。", "、かなり好印象やわ。", "、見てて気持ちええわ。",
    "、あなたらしくてええね。", "、自然な良さがあるで。", "、今日はとくにええ感じやね。", "、ちょっと誇ってええと思うわ。", "、さりげなく光ってるで。",
    "、なんや信頼できるわ。", "、ちょうどええ魅力があるね。", "、かなり好きやわ。", "、実はめっちゃ格好ええで。", "、ちょっとキザに言うたら完璧や。",
    "、今日の世界にちゃんと効いてるで。", "、なかなか忘れられへん良さやね。", "、思わず二度見する良さがあるで。", "、そのままで十分素敵やで。", "、静かに輝いてるで。",
    "、ええ余韻があるわ。", "、ちゃんと伝わってるで。", "、今日はとくに冴えてるやん。", "、ちょっと反則なくらい素敵やで。", "、今日の隠れた主役やね。"
  ],
  nagoya: [
    "、ええ感じだがね。", "、素敵だがね。", "、魅力あるがね。", "、かなり好印象だわ。", "、見とって気持ちええがね。",
    "、あなたらしくてええね。", "、自然な良さがあるがね。", "、今日はとくにええ感じだがね。", "、ちょっと誇ってええがね。", "、さりげなく光っとるよ。",
    "、なんだか信頼できるがね。", "、ちょうどええ魅力があるね。", "、かなり好きだわ。", "、実はでら格好ええがね。", "、ちょっとキザに言うと完璧だがね。",
    "、今日の世界にちゃんと効いとるよ。", "、なかなか忘れられん良さだがね。", "、思わず二度見する良さがあるね。", "、そのままで十分素敵だがね。", "、静かに輝いとるよ。",
    "、ええ余韻があるがね。", "、ちゃんと伝わっとるよ。", "、今日はとくに冴えとるがね。", "、ちょっと反則なくらい素敵だがね。", "、今日の隠れた主役だがね。"
  ],
  okinawa: standardEndings.map((ending) => ending.replace(/です。$/, "さー。").replace(/ます。$/, "るさー。").replace(/ですね。$/, "さー。")),
  tohoku: standardEndings.map((ending) => ending.replace(/です。$/, "だべ。").replace(/ます。$/, "るべ。").replace(/ですね。$/, "だべ。")),
  hakata: standardEndings.map((ending) => ending.replace(/です。$/, "たい。").replace(/ます。$/, "るばい。").replace(/ですね。$/, "たい。")),
  hiroshima: standardEndings.map((ending) => ending.replace(/です。$/, "じゃね。").replace(/ます。$/, "るよ。").replace(/ですね。$/, "じゃね。")),
  kyoto: standardEndings.map((ending) => ending.replace(/です。$/, "どす。").replace(/ます。$/, "ますえ。").replace(/ですね。$/, "どすな。")),
  hokkaido: standardEndings.map((ending) => ending.replace(/です。$/, "だべさ。").replace(/ます。$/, "るっしょ。").replace(/ですね。$/, "だべさ。")),
  kagoshima: standardEndings.map((ending) => ending.replace(/です。$/, "じゃっど。").replace(/ます。$/, "るど。").replace(/ですね。$/, "じゃっど。")),
  tosa: standardEndings.map((ending) => ending.replace(/です。$/, "やき。").replace(/ます。$/, "るき。").replace(/ですね。$/, "やき。")),
  kumamoto: standardEndings.map((ending) => ending.replace(/です。$/, "ばい。").replace(/ます。$/, "るばい。").replace(/ですね。$/, "ばい。")),
  english: [
    " looks great.", " is wonderful.", " is genuinely charming.", " makes a great impression.", " is lovely to see.",
    " feels completely true to you.", " has a natural appeal.", " feels especially good today.", " deserves a little pride.", " shines without trying.",
    " makes you easy to trust.", " has just the right charm.", " is honestly lovely.", " is seriously cool.", " is almost unfairly perfect.",
    " makes today a little better.", " is hard to forget.", " deserves a second look.", " is more than enough.", " shines in a quiet way.",
    " leaves a lovely impression.", " comes through clearly.", " is especially sharp today.", " is almost too charming.", " is today's quiet highlight."
  ]
};

const languageLabels = {
  standard: "標準語",
  edo: "江戸っこ",
  kansai: "関西弁",
  nagoya: "名古屋弁",
  okinawa: "沖縄弁",
  tohoku: "東北弁",
  hakata: "博多弁",
  hiroshima: "広島弁",
  kyoto: "京都弁",
  hokkaido: "北海道弁",
  kagoshima: "鹿児島弁",
  tosa: "土佐弁",
  kumamoto: "熊本弁",
  english: "English"
};

const dialectSelect = document.querySelector("#dialect");
const voiceCharacterSelect = document.querySelector("#voiceCharacter");
const praiseButton = document.querySelector("#praiseButton");
const speakButton = document.querySelector("#speakButton");
const resetButton = document.querySelector("#resetButton");
const remainingCount = document.querySelector("#remainingCount");
const praiseText = document.querySelector("#praiseText");
const timeLabel = document.querySelector("#timeLabel");
const contextText = document.querySelector("#contextText");
const praiseCard = document.querySelector(".praise-card");

let state = loadState();
let lastPraiseId = null;
let lastSpokenText = "";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      count: Math.min(saved?.count || 0, MAX_PRAISES),
      usedIds: Array.isArray(saved?.usedIds) ? saved.usedIds : []
    };
  } catch {
    return { count: 0, usedIds: [] };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getLanguageKey() {
  return dialectEndings[dialectSelect.value] ? dialectSelect.value : "standard";
}

function getPraisePool() {
  const language = getLanguageKey();
  const endings = dialectEndings[language];
  return topics.flatMap((topic, topicIndex) =>
    endings.map((ending, endingIndex) => ({
      id: `${topicIndex}-${endingIndex}`,
      text: `${language === "english" ? topic[1] : topic[0]}${ending}`
    }))
  );
}

function getPraiseById(id) {
  return getPraisePool().find((item) => item.id === id);
}

function choosePraise() {
  const used = new Set(state.usedIds);
  const available = getPraisePool().filter((item) => !used.has(item.id));
  if (available.length === 0) return null;
  return available[Math.floor(Math.random() * available.length)];
}

function updateContext() {
  const poolCount = getPraisePool().length.toLocaleString("ja-JP");
  contextText.textContent = `${languageLabels[getLanguageKey()]} / 褒め言葉候補 ${poolCount} 件`;
}

function updateControls() {
  const remaining = Math.max(MAX_PRAISES - state.count, 0);
  remainingCount.textContent = `あと ${remaining} 回`;
  praiseButton.disabled = remaining === 0;
  speakButton.disabled = !lastSpokenText || !("speechSynthesis" in window);
}

function animateCard() {
  praiseCard.classList.remove("pop");
  void praiseCard.offsetWidth;
  praiseCard.classList.add("pop");
}

function showPraise() {
  if (state.count >= MAX_PRAISES) {
    timeLabel.textContent = "10回目まで完了";
    praiseText.textContent = "今日はここまで。ちゃんと10回、褒めました。";
    updateControls();
    return;
  }

  const chosen = choosePraise();
  if (!chosen) return;

  state.count += 1;
  state.usedIds.push(chosen.id);
  lastPraiseId = chosen.id;
  lastSpokenText = chosen.text;
  saveState();

  timeLabel.textContent = `${state.count}回目`;
  praiseText.textContent = chosen.text;
  updateContext();
  updateControls();
  animateCard();
}

function resetHistory() {
  state = { count: 0, usedIds: [] };
  lastPraiseId = null;
  lastSpokenText = "";
  localStorage.removeItem(STORAGE_KEY);
  timeLabel.textContent = "";
  praiseText.textContent = "短く、まっすぐ褒めます。";
  updateContext();
  updateControls();
}

function handleLanguageChange() {
  if (lastPraiseId) {
    const translated = getPraiseById(lastPraiseId);
    if (translated) {
      praiseText.textContent = translated.text;
      lastSpokenText = translated.text;
    }
  }
  updateContext();
  updateControls();
}

function getVoicesForLanguage(language) {
  const prefix = language === "english" ? "en" : "ja";
  return window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().startsWith(prefix));
}

function chooseFemaleVoice(voices) {
  const femaleNames = /kyoko|nanami|haruka|sayaka|misaki|samantha|victoria|karen|female|女性/i;
  return voices.find((voice) => femaleNames.test(voice.name)) || voices[0] || null;
}

function getCharacterCount(text) {
  return [...text.replace(/[\s、。,.!?！？・'"]/g, "")].length;
}

function buildAnimalSpeech(character) {
  const count = Math.max(getCharacterCount(lastSpokenText), 1);
  const sound = character === "dog" ? "ワン" : "ニャー";
  return Array.from({ length: count }, () => sound).join("、");
}

function setSpeakingState(label) {
  speakButton.textContent = label;
  speakButton.classList.add("speaking");
}

function clearSpeakingState() {
  speakButton.textContent = "シャベる。";
  speakButton.classList.remove("speaking");
}

function speakPraise() {
  if (!lastSpokenText || !("speechSynthesis" in window)) return;

  const character = voiceCharacterSelect.value;
  const language = getLanguageKey();
  const animal = character === "dog" || character === "cat";
  const voices = getVoicesForLanguage(animal ? "standard" : language);
  const utterance = new SpeechSynthesisUtterance(
    animal ? buildAnimalSpeech(character) : lastSpokenText
  );

  utterance.lang = animal || language !== "english" ? "ja-JP" : "en-US";
  utterance.voice = animal ? chooseFemaleVoice(voices) : voices[0] || null;

  if (character === "robot") {
    utterance.rate = 0.78;
    utterance.pitch = 0.55;
  } else if (character === "dog") {
    utterance.rate = 1.32;
    utterance.pitch = 1.05;
  } else if (character === "cat") {
    utterance.rate = 1.02;
    utterance.pitch = 1.42;
  } else {
    utterance.rate = 1;
    utterance.pitch = 1;
  }

  utterance.onstart = () => {
    setSpeakingState("シャベリ中。");
  };
  utterance.onend = clearSpeakingState;
  utterance.onerror = () => {
    speakButton.textContent = "もう一度。";
    speakButton.classList.remove("speaking");
  };

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

updateContext();
updateControls();

praiseButton.addEventListener("click", showPraise);
speakButton.addEventListener("click", speakPraise);
resetButton.addEventListener("click", resetHistory);
dialectSelect.addEventListener("change", handleLanguageChange);
