/* ============================================================
   themes.js - SETTING STORAGE H: D01-A0A-D010 W/A
   Theme Matrix: age bracket x era, interchangeable
   Physical aspect refinement for whole application
   ============================================================ */
window.Themes = (function(){
var ui={};
var AGES={
  toddler:{label:"Toddler",font:24,radius:36,pad:24,weight:900,simple:true},
  child:{label:"Child",font:20,radius:26,pad:19,weight:900},
  teenager:{label:"Teenager",font:18,radius:18,pad:16,weight:900},
  adult:{label:"Adult",font:17,radius:14,pad:14,weight:700},
  elder:{label:"Elder",font:22,radius:16,pad:20,weight:800}
};
var ERAS={
  "1800s":{label:"1800s",bg:"radial-gradient(circle at 50% 0%,#5b3a1e,#1a0f05 75%)",
    panel:"rgba(245,222,179,0.92)",text:"#2b1608",accent:"#8b4513",
    font:"Georgia,serif",btn:"linear-gradient(135deg,#8b4513,#5b3a1e)",border:"#d2a679"},
  "1950s":{label:"1950s",bg:"radial-gradient(circle at 50% 0%,#0f766e,#082f2e 75%)",
    panel:"rgba(255,251,235,0.94)",text:"#134e4a",accent:"#e11d48",
    font:"Verdana,sans-serif",btn:"linear-gradient(135deg,#e11d48,#0f766e)",border:"#fda4af"},
  "1980s":{label:"1980s Neon",bg:"radial-gradient(circle at 50% 0%,#581c87,#020617 75%)",
    panel:"rgba(15,23,42,0.88)",text:"#f0abfc",accent:"#22d3ee",
    font:"Arial Black,Arial,sans-serif",btn:"linear-gradient(135deg,#db2777,#2563eb)",border:"#e879f9"},
  modern:{label:"Modern",bg:"radial-gradient(circle at 50% 0%,#1e293b,#020617 75%)",
    panel:"rgba(255,255,255,0.08)",text:"#eafff7",accent:"#38bdf8",
    font:"Arial,sans-serif",btn:"linear-gradient(135deg,#2563eb,#0ea5e9)",border:"rgba(125,211,252,0.5)"},
  fantasy:{label:"Fantasy",bg:"radial-gradient(circle at 50% 0%,#14532d,#02120a 75%)",
    panel:"rgba(20,40,25,0.88)",text:"#fef3c7",accent:"#f59e0b",
    font:"Georgia,serif",btn:"linear-gradient(135deg,#b45309,#166534)",border:"#fbbf24"},
  scifi:{label:"Fantasy Modern Sci-Fi",bg:"radial-gradient(circle at 50% 0%,#4c1d95,#020617 72%)",
    panel:"rgba(15,23,42,0.72)",text:"#eafff7",accent:"#ff2e88",
    font:"Arial,sans-serif",btn:"linear-gradient(135deg,#059669,#2563eb,#ff2e88)",border:"rgba(167,139,250,0.7)"},
  planetary:{label:"Planetary Holodeck",bg:"radial-gradient(circle at 50% 0%,#7c2d12,#020617 72%)",
    panel:"rgba(30,20,15,0.78)",text:"#fff7ed",accent:"#fb923c",
    font:"Arial,sans-serif",btn:"linear-gradient(135deg,#ea580c,#9333ea,#2563eb)",border:"rgba(251,146,60,0.7)"}
};
function settings(){
  return JSON.parse(localStorage.getItem("abotSettingStorageH")||
    '{"code":"D01-A0A-D010 W/A","age":"adult","era":"scifi","personality":"aloha portion","possessiveUnits":0}');
}
function save(s){ localStorage.setItem("abotSettingStorageH",JSON.stringify(s)); }
function say(t){ if(window.Her)Her.speak(t); if(ui.out)ui.out.innerHTML=t; }
function apply(age,era){
  var s=settings();
  s.age=age||s.age; s.era=era||s.era;
  s.possessiveUnits=(s.possessiveUnits||0)+1;
  save(s);
  var A=AGES[s.age], E=ERAS[s.era];
  var style=document.getElementById("abotThemeStyle");
  if(!style){ style=document.createElement("style"); style.id="abotThemeStyle"; document.head.appendChild(style); }
  style.textContent=
    "body{background:"+E.bg+" !important;color:"+E.text+" !important;font-family:"+E.font+" !important;font-size:"+A.font+"px !important;transition:all .6s}"+
    "main>div,main>button{border-radius:"+A.radius+"px !important}"+
    "button{font-family:"+E.font+" !important;font-size:"+A.font+"px !important;font-weight:"+A.weight+" !important;padding:"+A.pad+"px !important;border-radius:"+A.radius+"px !important;background:"+E.btn+" !important;color:white !important;box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.45) !important;transition:all .35s}"+
    "button:hover{transform:translateY(-2px) scale(1.015)}"+
    "input,textarea,select{font-family:"+E.font+" !important;font-size:"+A.font+"px !important;border-radius:"+Math.max(10,A.radius-6)+"px !important}"+
    "a{color:"+E.accent+" !important}"+
    "h1,h2,h3{letter-spacing:"+(s.age==="toddler"?"1px":"3px")+" !important;text-shadow:0 2px 18px "+E.accent+"}";
  document.body.dataset.age=s.age;
  document.body.dataset.era=s.era;
  if(ui.age)ui.age.value=s.age;
  if(ui.era)ui.era.value=s.era;
  say("Setting Storage H applied. "+A.label+" in "+E.label+
      ". Code "+s.code+". Personality trait: "+s.personality+
      ". Possessive units gained: "+s.possessiveUnits+".");
  if(window.Her)Her.sendStreaks(14);
  return s;
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  var s=settings();
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:rgba(15,23,42,0.72);backdrop-filter:blur(14px);border:1px solid rgba(167,139,250,0.7);border-radius:24px;padding:18px;box-shadow:0 24px 60px rgba(0,0,0,0.5)">'+
  '<h2 style="text-align:center">SETTING STORAGE H</h2>'+
  '<p style="text-align:center;font-size:18px">D01-A0A-D010 W/A<br>Version - aloha portion - personality trait<br>Possessive units gained - alphanumeric version</p>'+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">'+
  '<label>Age bracket<select id="thAge" style="width:100%;font-size:18px;padding:14px;border-radius:12px;margin-top:6px">'+
  Object.keys(AGES).map(function(k){return '<option value="'+k+'">'+AGES[k].label+'</option>';}).join("")+
  '</select></label>'+
  '<label>Era / world<select id="thEra" style="width:100%;font-size:18px;padding:14px;border-radius:12px;margin-top:6px">'+
  Object.keys(ERAS).map(function(k){return '<option value="'+k+'">'+ERAS[k].label+'</option>';}).join("")+
  '</select></label>'+
  '</div>'+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-top:12px">'+
  '<button id="thApply">APPLY THEME MATRIX</button>'+
  '<button id="thToddler1800">TODDLER 1800s</button>'+
  '<button id="thTeen1950">TEENAGER 1950s</button>'+
  '<button id="thScifi">FANTASY MODERN SCI-FI</button>'+
  '</div>'+
  '<div id="thOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,0.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '</div>';
  ui.age=host.querySelector("#thAge");
  ui.era=host.querySelector("#thEra");
  ui.out=host.querySelector("#thOut");
  ui.age.value=s.age; ui.era.value=s.era;
  host.querySelector("#thApply").onclick=function(){apply(ui.age.value,ui.era.value);};
  host.querySelector("#thToddler1800").onclick=function(){apply("toddler","1800s");};
  host.querySelector("#thTeen1950").onclick=function(){apply("teenager","1950s");};
  host.querySelector("#thScifi").onclick=function(){apply(ui.age.value,"scifi");};
  apply(s.age,s.era);
  return api;
}
var api={mount:mount,apply:apply,settings:settings,ages:AGES,eras:ERAS};
return api;
})();
