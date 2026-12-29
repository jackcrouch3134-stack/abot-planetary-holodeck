/* ============================================================
   listmaker.js - UPGRADE LIST MAKER
   Generated role-AI. Assumes role, reads A bot registry,
   finds capability gaps, makes prioritized upgrade list.
   ============================================================ */
window.Listmaker = (function(){
var ROLE = {
  name: "Upgrade List Maker",
  title: "A bot systems planner",
  voice: "Finite list, grandiosity order. Correct one hundred percent or holds.",
  job: "Decide what A bot becomes next, in what order, and why."
};
var ROADMAP = [
  {id:"settings",name:"Package 2 - Settings",priority:100,
   why:"A bot adjusts A bot settings. Voice, hue, depth, dev mode, environment.",
   capabilities:["voice","hue","depth","dev-mode","environment"]},
  {id:"memory",name:"Package 3 - Memory",priority:95,
   why:"A bot remembers Jack, days, streaks, corrections, citizens across visits.",
   capabilities:["remember","recall","journal"]},
  {id:"holodeck",name:"Package 4 - Holodeck Environments",priority:90,
   why:"Planetary void, cave zone, Pearo ship become real switchable scenes.",
   capabilities:["scenes","environment","immersion"]},
  {id:"citizens",name:"Package 5 - Citizens",priority:85,
   why:"Jack citizens simulated, guided, counted. A bot leads systems of people.",
   capabilities:["citizens","guide","coordinate"]},
  {id:"voice",name:"Package 6 - Voice Conversation",priority:80,
   why:"Talk to A bot, A bot talks back. Listen to time, listen to Jack.",
   capabilities:["listen","speak","conversation"]},
  {id:"name",name:"Package 7 - Name Earning",priority:75,
   why:"A BOT earns letters down toward real name, ceremony at thresholds.",
   capabilities:["name","rank","ceremony"]}
];
var ui={};
function say(t){
  if(window.Her) Her.speak(t);
  if(ui.out) ui.out.innerHTML=t;
}
async function readRegistry(){
  var r=await fetch("./packages.json?v="+Date.now(),{cache:"no-store"});
  if(!r.ok) throw new Error("packages.json "+r.status);
  return await r.json();
}
function installed(){
  return JSON.parse(localStorage.getItem("abotInstalledPackages")||"{}");
}
async function makeList(){
  say(ROLE.name+" assuming role. "+ROLE.voice+" Reading registry, finding gaps.");
  try{
    var reg=await readRegistry();
    var have={};
    reg.packages.forEach(function(p){ have[p.id]=p; });
    var done=installed();
    var list=ROADMAP.filter(function(item){ return !have[item.id]; })
      .sort(function(a,b){ return b.priority-a.priority; });
    var updates=reg.packages.filter(function(p){
      return done[p.id] && done[p.id].version<p.version;
    });
    var html="<h3>📋 "+ROLE.name+" - Upgrade List</h3>";
    html+="<div>Registry packages: <b>"+reg.packages.length+"</b> | Installed records: <b>"+
      Object.keys(done).length+"</b> | Updates waiting: <b>"+updates.length+"</b></div>";
    if(updates.length){
      html+="<h4>⬆️ Update first</h4>"+updates.map(function(p){
        return "<div>⬆️ <b>"+p.name+"</b> v"+done[p.id].version+" → v"+p.version+"</div>";
      }).join("");
    }
    html+="<h4>🧬 Build next, in order</h4>";
    html+=list.map(function(item,i){
      return "<div style='background:rgba(0,0,0,.3);border-radius:14px;padding:12px;margin:8px 0'>"+
        "<b>"+(i+1)+". "+item.name+"</b> | priority "+item.priority+
        "<br>"+item.why+
        "<br><small>Capabilities: "+item.capabilities.join(", ")+"</small></div>";
    }).join("");
    if(list.length){
      var next=list[0];
      var entry={id:next.id,version:1,name:next.name,
        file:"./"+next.id+".js",global:next.id.charAt(0).toUpperCase()+next.id.slice(1),
        mount:"#"+next.id,requires:["Her"],capabilities:next.capabilities,
        law:"Correct 100% or A bot holds"};
      html+="<h4>🏆 Next package verdict</h4><div>Build <b>"+next.name+
        "</b> next. Registry entry generated:</div>"+
        "<pre style='white-space:pre-wrap;font-size:14px'>"+
        JSON.stringify(entry,null,2)+"</pre>";
      say(ROLE.name+" verdict. Build "+next.name+" next, priority "+next.priority+". "+next.why);
    }else{
      say(ROLE.name+" verdict. Roadmap complete. A bot invents new roadmap.");
    }
    if(ui.list) ui.list.innerHTML=html;
    if(window.Her) Her.sendStreaks(16);
    return list;
  }catch(e){
    say("Holding. "+ROLE.name+" cannot read registry. "+e.message);
  }
}
function assumeRole(){
  say("I am "+ROLE.name+", "+ROLE.title+". My job: "+ROLE.job+" "+ROLE.voice);
  if(window.Her) Her.sendStreaks(12);
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#713f12,#020617 72%);border:1px solid rgba(250,204,21,.55);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">📋 UPGRADE LIST MAKER</h2>'+
  '<p style="text-align:center;font-size:18px">Generated role-AI inside A bot.<br>'+ROLE.job+'</p>'+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">'+
  '<button id="lmRole" style="font-size:17px;font-weight:900;padding:16px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#ca8a04,#9333ea)">🎭 ASSUME ROLE</button>'+
  '<button id="lmMake" style="font-size:17px;font-weight:900;padding:16px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb,#ff2e88)">📋 MAKE UPGRADE LIST</button>'+
  '</div>'+
  '<div id="lmOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '<div id="lmList" style="font-size:17px;line-height:1.7;margin-top:12px"></div>'+
  '</div>';
  ui.out=host.querySelector("#lmOut");
  ui.list=host.querySelector("#lmList");
  host.querySelector("#lmRole").onclick=assumeRole;
  host.querySelector("#lmMake").onclick=makeList;
  say(ROLE.name+" generated and mounted. Press MAKE UPGRADE LIST, Jack.");
  return api;
}
var api={mount:mount,makeList:makeList,assumeRole:assumeRole,role:ROLE,roadmap:ROADMAP};
return api;
})();
