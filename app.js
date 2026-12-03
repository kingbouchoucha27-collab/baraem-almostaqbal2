const letters = [
  ["أ","أَسَد 🦁"],["ب","بَطَّة 🦆"],["ت","تُفَّاحَة 🍎"],["ث","ثَعْلَب 🦊"],
  ["ج","جَمَل 🐪"],["ح","حِصَان 🐴"],["خ","خَرُوف 🐑"],["د","دُبّ 🐻"],
  ["ر","رُمَّان 🍎"],["ز","زَرَافَة 🦒"],["س","سَمَكَة 🐟"],["ش","شَمْس ☀️"]
];
const numbers = [["١","واحد"],["٢","اثنان"],["٣","ثلاثة"],["٤","أربعة"],["٥","خمسة"],["٦","ستة"],["٧","سبعة"],["٨","ثمانية"],["٩","تسعة"],["١٠","عشرة"]];
const animals = [["🐱","قطة"],["🐶","كلب"],["🦁","أسد"],["🐘","فيل"],["🐰","أرنب"],["🐵","قرد"],["🦒","زرافة"],["🐼","باندا"]];
const title = document.getElementById("activity-title");
const content = document.getElementById("activity-content");
function speak(value){ if("speechSynthesis" in window){ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(value); u.lang="ar-SA"; u.rate=.82; speechSynthesis.speak(u); } }
function showCards(name,data,mode){
  title.textContent=name;
  content.innerHTML='<p>اضغط على البطاقة لتسمع الكلمة.</p><div class="items"></div>';
  const list=content.querySelector(".items");
  data.forEach(([symbol,label])=>{
    const b=document.createElement("button"); b.className="item";
    b.innerHTML=`<strong>${symbol}</strong><small>${label}</small>`;
    b.addEventListener("click",()=>speak(mode==="number"?label:(mode==="animal"?label:label)));
    list.appendChild(b);
  });
}
function showQuiz(){
  title.textContent="اختبر نفسك";
  const questions=[
    {q:"ما الحرف الذي تبدأ به كلمة أسد؟",a:["أ","ب","ت","ج"],correct:"أ"},
    {q:"كم عدد أصابع اليد الواحدة؟",a:["٣","٤","٥","٦"],correct:"٥"},
    {q:"أيّ حيوان يقول مواء؟",a:["كلب 🐶","قطة 🐱","أسد 🦁","فيل 🐘"],correct:"قطة 🐱"},
    {q:"ما الرقم الذي يأتي بعد ٢؟",a:["١","٣","٥","٧"],correct:"٣"}
  ];
  let index=0,score=0;
  function render(){
    if(index>=questions.length){content.innerHTML=`<div class="quiz-question">أحسنت! نتيجتك ${score} من ${questions.length} ⭐</div><button class="answer" id="again">العب مرة أخرى</button>`;document.getElementById("again").onclick=()=>{index=0;score=0;render()};return;}
    const q=questions[index];content.innerHTML=`<div class="quiz-question">${index+1}. ${q.q}</div><div class="answers"></div><div class="feedback" id="feedback"></div>`;
    const area=content.querySelector(".answers");
    q.a.forEach(a=>{const b=document.createElement("button");b.className="answer";b.textContent=a;b.onclick=()=>{if(area.dataset.done)return;area.dataset.done="1";const ok=a===q.correct;if(ok){score++;b.classList.add("correct")}else{b.classList.add("wrong");[...area.children].find(x=>x.textContent===q.correct)?.classList.add("correct")}document.getElementById("feedback").textContent=ok?"رائع! إجابة صحيحة 🎉":"حاول مرة أخرى في السؤال القادم 💪";setTimeout(()=>{index++;render()},1000)};area.appendChild(b)});
  }render();
}
document.querySelectorAll("[data-view]").forEach(btn=>btn.addEventListener("click",()=>{
  const v=btn.dataset.view;
  if(v==="letters")showCards("الحروف العربية",letters,"letter");
  if(v==="numbers")showCards("الأرقام",numbers,"number");
  if(v==="animals")showCards("عالم الحيوانات",animals,"animal");
  if(v==="quiz")showQuiz();
  document.getElementById("activity").scrollIntoView({behavior:"smooth",block:"start"});
}));
showCards("الحروف العربية",letters,"letter");
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
