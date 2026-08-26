const $=id=>document.getElementById(id);

$("startBtn").onclick=()=>{
  $("boot").style.opacity="0";
  $("boot").style.transition=".5s";
  setTimeout(()=>{$("boot").remove();$("login").classList.remove("hidden")},500);
};

const passwords=["arigato","comehere","theknifeincident"];
function login(){
  const v=$("password").value.toLowerCase().replace(/\s+/g,"");
  if(passwords.includes(v)){
    $("loginMsg").style.color="#198754";
    $("loginMsg").textContent="ACCESS GRANTED ✓";
    setTimeout(()=>$("login").remove(),450);
  }else{
    $("loginMsg").textContent="ACCESS DENIED. Nice try. 😭";
  }
}
$("loginBtn").onclick=login;
$("password").addEventListener("keydown",e=>{if(e.key==="Enter")login()});
$("hintBtn").onclick=()=>{$("hint").textContent="Hint: one of your legendary inside jokes. Try: Arigato."};

document.querySelectorAll("[data-scroll]").forEach(b=>b.onclick=()=>document.querySelector(b.dataset.scroll).scrollIntoView());

$("colorMode").onclick=()=>{
  document.body.classList.toggle("rainbow");
  $("colorMode").textContent=document.body.classList.contains("rainbow")?"🌈 COLOR MODE: ON":"🌈 COLOR MODE";
};

const inside={
 knife:"> THE KNIFE INCIDENT: not necessarily a knife. Just a legendary naming system. If something funny happens, congratulations — it is officially an incident.",
 come:"> COME HERE.exe: activated. Joseph energy detected. The dramatic delivery is mandatory.",
 gawd:"> OH MY GAWD.exe: same source, same dramatic delivery, maximum comedy. 😂",
 had:"> WENN IHR MÜSSTET... — der TikTok-klassiker. Eine völlig unnötige Entscheidung zwischen Harry Styles, Shawn Mendes und Justin Bieber. Warum existiert dieses Video überhaupt? 😭",
 ari:"> ARIGATO.exe: a suspiciously cringe song, people dancing to it, and somehow this became funny enough to become an inside joke. 🙏"
};
document.querySelectorAll("[data-inside]").forEach(b=>b.onclick=()=>{$("insideOutput").textContent=inside[b.dataset.inside]});

const qs=[...document.querySelectorAll(".q")];let score=0;
qs.forEach((q,i)=>q.querySelectorAll("button").forEach(btn=>btn.onclick=()=>{
  const ok=btn.dataset.v===q.dataset.answer;
  if(ok)score++;
  q.querySelectorAll("button").forEach(x=>x.disabled=true);
  btn.classList.add(ok?"correct":"wrong");
  if(qs[i+1])qs[i+1].classList.add("active");
  else $("quizResult").textContent=score===3?"COMPATIBILITY: 100%. SYSTEM APPROVED. ❤️":`COMPATIBILITY: ${score}/3. REBOOT RECOMMENDED. 😭`;
}));

function runSecret(){
  const v=$("command").value.trim().toLowerCase();
  if(v==="sudo find_secret"||v==="find_secret"){
    $("terminalOutput").innerHTML="<p>&gt; ACCESS GRANTED.</p><p>&gt; classified memory located.</p>";
    $("catSecret").classList.remove("hidden");
    $("catSecret").scrollIntoView({behavior:"smooth",block:"center"});
  }else{
    $("terminalOutput").innerHTML="<p>&gt; Unknown command. Hint: sudo find_secret</p>";
  }
}
$("run").onclick=runSecret;
$("command").addEventListener("keydown",e=>{if(e.key==="Enter")runSecret()});

// Achievement system
const ach={};
function unlock(name){
  const el=document.querySelector(`[data-ach="${name}"]`);
  if(!el || ach[name]) return;
  ach[name]=true;
  el.classList.add("unlocked");
  const count=Object.keys(ach).length;
  const counter=document.getElementById("achievementCounter");
  if(counter) counter.textContent=`ACHIEVEMENTS DISCOVERED: ${count} / 8`;
}
setTimeout(()=>unlock("romance"),1800);
document.querySelector('[data-inside="knife"]')?.addEventListener("click",()=>unlock("laugh"));
document.querySelector('[data-inside="ari"]')?.addEventListener("click",()=>unlock("arigato"));
document.getElementById("colorMode")?.addEventListener("click",()=>unlock("xp"));
document.querySelectorAll('.item').forEach(el=>{
  if(el.textContent.includes("PYTHON")) el.addEventListener("click",()=>unlock("python"));
  if(el.textContent.includes("REAL MADRID")) el.addEventListener("click",()=>unlock("madrid"));
});

const easter=document.getElementById("easterOutput");
let dont=0;
document.getElementById("dontClick")?.addEventListener("click",()=>{
  dont++;
  const messages=[
    "I literally asked you not to.",
    "This is why we cannot have nice things.",
    "Achievement logic.exe is disappointed.",
    "Okay. One more click and something happens.",
    "🐍 PYTHON HAS BEEN SUMMONED."
  ];
  easter.textContent=messages[Math.min(dont-1,messages.length-1)];
  if(dont>=5) unlock("python");
});
document.getElementById("xpButton")?.addEventListener("click",()=>{
  document.body.classList.toggle("xp-mode");
  easter.textContent=document.body.classList.contains("xp-mode")
    ? "WINDOWS XP MODE: ACTIVATED. Welcome back to 2001. 🪟"
    : "Modernity restored. Unfortunately.";
  unlock("xp");
});
let konamiKeys=[];
const konamiSeq=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
window.addEventListener("keydown",e=>{
  konamiKeys.push(e.key);
  konamiKeys=konamiKeys.slice(-10);
  if(konamiKeys.join("|")===konamiSeq.join("|")){
    easter.textContent="KONAMI CODE ACCEPTED. You have unlocked absolutely nothing useful. 🏆";
    document.body.classList.add("rainbow");
    unlock("romance");
  }
});
