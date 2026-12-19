let learned = 0;
let quizScore = 0;

let categories = {
  ghar: [
    {ur:"Mujhe bhook lagi hai.", en:"I am hungry."},
    {ur:"Mujhe paani chahiye.", en:"I need water."},
    {ur:"Me khana kha raha hun.", en:"I am eating food."},
    {ur:"Mujhe neend aa rahi hai.", en:"I am feeling sleepy."},
    {ur:"Batti band kar do.", en:"Turn off the light."}
  ],
  school: [
    {ur:"Mujhe school jana hai.", en:"I have to go to school."},
    {ur:"Mera homework mukammal hai.", en:"My homework is complete."},
    {ur:"Teacher aa gaye hain.", en:"Teacher has come."},
    {ur:"Mujhe ye samajh nahi aaya.", en:"I did not understand this."},
    {ur:"Kya me andar aa sakta hun?", en:"May I come in?"}
  ],
  bazar: [
    {ur:"Ye kitne ka hai?", en:"How much is this?"},
    {ur:"Thora sasta kar dein.", en:"Please make it a little cheaper."},
    {ur:"Mujhe ye wala chahiye.", en:"I want this one."},
    {ur:"Kya aap ke paas khulle paise hain?", en:"Do you have change?"},
    {ur:"Ye bohot mehnga hai.", en:"This is too expensive."}
  ],
  dosti: [
    {ur:"Tum kaise ho?", en:"How are you?"},
    {ur:"Mujhe tumse mil kar khushi hui.", en:"Nice to meet you."},
    {ur:"Chalo chai peete hain.", en:"Let's have tea."},
    {ur:"Tum mere sab se ache dost ho.", en:"You are my best friend."},
    {ur:"Kal milte hain.", en:"See you tomorrow."}
  ]
};

let allSentences = [...categories.ghar, ...categories.school, ...categories.bazar, ...categories.dosti];
let sIndex = 0;

function showCategory(cat){
  document.querySelectorAll('.cat').forEach(b=>b.classList.remove('active'));
  document.getElementById('btn-'+cat).classList.add('active');
  let list = document.getElementById('sentenceList');
  list.innerHTML = '';
  categories[cat].forEach(item=>{
    let div = document.createElement('div');
    div.className = 'sentence';
    div.innerHTML = `<span><b>${item.ur}</b><br>${item.en}</span><button onclick="speakText('${item.en}')">🔊</button>`;
    list.appendChild(div);
  });
}

function nextSentence(){
  sIndex = (sIndex+1) % allSentences.length;
  document.getElementById('todayUrdu').innerText = allSentences[sIndex].ur;
  document.getElementById('todayEng').innerText = allSentences[sIndex].en;
  learned++; document.getElementById('learnedCount').innerText = learned;
}

let words = [
  {en:"Beautiful", ur:"Khoobsurat - خوبصورت", ex:"She is a beautiful girl."},
  {en:"Honest", ur:"Imaandaar - ایماندار", ex:"He is an honest boy."},
  {en:"Brave", ur:"Bahadur - بہادر", ex:"Be brave, don't fear."},
  {en:"Happy", ur:"Khush - خوش", ex:"I am very happy today."},
  {en:"Smart", ur:"Hoshiyar - ہوشیار", ex:"You are very smart."},
  {en:"Kind", ur:"Meherban - مہربان", ex:"Be kind to everyone."}
];
let wIndex = 0;
function nextWord(){
  wIndex = (wIndex+1) % words.length;
  document.getElementById('wordEng').innerText = words[wIndex].en;
  document.getElementById('wordUrdu').innerText = words[wIndex].ur;
  document.getElementById('wordExample').innerText = words[wIndex].ex;
}

let quiz = [
  {q:"'Mujhe paani chahiye' ka English kya hoga?", opts:["I need water.","I need food.","I am hungry.","I want tea."], ans:0},
  {q:"'Tum kaise ho?' ka English kya hoga?", opts:["Where are you?","How are you?","Who are you?","What are you?"], ans:1},
  {q:"'Ye kitne ka hai?' ka English kya hoga?", opts:["What is this?","How much is this?","Where is this?","Why is this?"], ans:1},
  {q:"'Mujhe neend aa rahi hai' ka English kya hoga?", opts:["I am feeling sleepy.","I am feeling hungry.","I am going home.","I am playing."], ans:0}
];
let qIndex = 0;
function loadQuiz(){
  document.getElementById('quizQ').innerText = quiz[qIndex].q;
  document.getElementById('quizResult').innerText = '';
  let box = document.getElementById('quizOptions');
  box.innerHTML = '';
  quiz[qIndex].opts.forEach((opt,i)=>{
    let btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.innerText = opt;
    btn.onclick = ()=>{
      if(i===quiz[qIndex].ans){
        document.getElementById('quizResult').innerText = '🎉 Bilkul Sahi! Shabaash!';
        quizScore+=10;
        document.getElementById('quizScore').innerText = quizScore;
      } else {
        document.getElementById('quizResult').innerText = '❌ Ghalat! Sahi jawab: '+quiz[qIndex].opts[quiz[qIndex].ans];
      }
    };
    box.appendChild(btn);
  });
}
function nextQuiz(){
  qIndex = (qIndex+1) % quiz.length;
  loadQuiz();
}

function speakText(text){
  let msg = new SpeechSynthesisUtterance(text);
  msg.lang = 'en-US';
  msg.rate = 0.8;
  window.speechSynthesis.speak(msg);
}

// ===== REAL TRANSLATOR - KOI BHI JUMLA =====
let romanToUrduMap = {
  "mujhe":"مجھے","mujhay":"مجھے","me":"میں","main":"میں","mera":"میرا","meri":"میری",
  "tum":"تم","tumhara":"تمہارا","tumhari":"تمہاری","wo":"وہ","woh":"وہ","ye":"یہ","yeh":"یہ",
  "kya":"کیا","kyun":"کیوں","kab":"کب","kahan":"کہاں","kaise":"کیسے","kon":"کون",
  "bhook":"بھوک","paani":"پانی","pani":"پانی","khana":"کھانا","neend":"نیند",
  "school":"اسکول","ghar":"گھر","bazar":"بازار","dost":"دوست","paise":"پیسے",
  "aaj":"آج","kal":"کل","abhi":"ابھی","bohot":"بہت","acha":"اچھا",
  "laga":"لگا","lagi":"لگی","raha":"رہا","rahi":"رہی","hai":"ہے","hun":"ہوں","ho":"ہو","hain":"ہیں",
  "jana":"جانا","aana":"آنا","khelna":"کھیلنا","sona":"سونا","uthna":"اٹھنا","bolna":"بولنا",
  "chahiye":"چاہیے","karna":"کرنا","dekhna":"دیکھنا","sunna":"سننا","likhna":"لکھنا","parhna":"پڑھنا",
  "jaan":"جان","dil":"دل","khushi":"خوشی","maza":"مزہ","pyaar":"پیار","ammi":"امی","abbu":"ابو"
};

let localDict = {
  "mujhe bhook lagi hai":"I am hungry.",
  "mujhe paani chahiye":"I need water.",
  "mujhe school jana hai":"I have to go to school.",
  "tum kaise ho":"How are you?",
  "mujhe neend aa rahi hai":"I am feeling sleepy.",
  "ye kitne ka hai":"How much is this?",
  "mera naam":"My name is...",
  "mujhe bhook lagi":"I am hungry",
  "mujhe bhook lag rahi hai":"I am feeling hungry"
};

async function translateMy(){
  let input = document.getElementById('myUrdu').value.trim();
  let resultEl = document.getElementById('myResult');
  if(!input){ alert('Pehle koi jumla likho!'); return; }
  resultEl.innerText = 'Translating... ⏳';
  let lower = input.toLowerCase();

  if(localDict[lower]){
    resultEl.innerText = localDict[lower];
    speakText(localDict[lower]);
    return;
  }

  let urduWords = lower.split(' ').map(w=>{
    let clean = w.replace(/[.,!?]/g,'');
    return romanToUrduMap[clean] || w;
  }).join(' ');

  try{
    let res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(urduWords)}&langpair=ur|en`);
    let data = await res.json();
    let translated = data.responseData.translatedText;
    if(!translated || translated.toLowerCase() === urduWords.toLowerCase() || translated === input){
      let res2 = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(input)}&langpair=auto|en`);
      let data2 = await res2.json();
      translated = data2.responseData.translatedText;
    }
    resultEl.innerText = translated;
    speakText(translated);
  }catch(e){
    resultEl.innerText = smartTranslate(lower);
    speakText(smartTranslate(lower));
  }
}

function smartTranslate(text){
  if(text.includes('bhook')) return 'I am hungry.';
  if(text.includes('paani') || text.includes('pani')) return 'I need water.';
  if(text.includes('neend')) return 'I am feeling sleepy.';
  if(text.includes('school') && text.includes('jana')) return 'I have to go to school.';
  if(text.includes('kaise ho')) return 'How are you?';
  if(text.includes('kya') && text.includes('naam')) return 'What is your name?';
  return 'I understand: ' + text + ' (Iska English seekh rahe hain)';
}

showCategory('ghar');
loadQuiz();