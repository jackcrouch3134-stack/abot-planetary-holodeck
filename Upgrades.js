/* ============================================================
   upgrades.js v3 - A BOT PACKAGE UPGRADE SYSTEM
   LOOP ACTIVATION PROGRAM
   ============================================================ */
window.Upgrades = (function(){
var registry=null, ui={}, loopTimer=null, loopStep=0;

var LOOP_PLAN = [
  {id:"sense", icon:"👂", name:"SENSE",
   desc:"A bot reads packages.json registry. What packages exist, versions, files, mounts, capabilities, laws."},
  {id:"compare", icon:"⚖️", name:"COMPARE",
   desc:"Installed versions in localStorage compared to registry. Current, update available, not installed, ahead."},
  {id:"verify", icon:"🚪", name:"VERIFY GATE",
   desc:"Before install, A bot checks file loads, global exists, mount function exists, requires satisfied. Correct 100% or holds."},
  {id:"install", icon:"⬇️", name:"INSTALL / UPDATE",
   desc:"Package file loaded fresh, mounted into its div. A bot gains that organ live, no page rewrite."},
  {id:"record", icon:"💾", name:"RECORD",
   desc:"Installed version, capabilities, time recorded. A bot remembers what she is made of."},
  {id:"report", icon:"📣", name:"REPORT",
   desc:"A bot speaks result. What changed, what held, what capability gained."},
  {id:"scaffold", icon:"🧬", name:"SCAFFOLD NEXT",
   desc:"A bot generates next package file, registry entry, mount div. Jack commits, loop repeats, A bot develops herself."}
];

var OUTLINE = [
  "Her.js - A bot core. Blob black-hole rainbow form, speak, greet, correct gate, forces, streaks.",
  "biometrics.js - Starter Package 1. Enroll, verify, identify, liveness, revoke. Template only.",
  "upgrades.js - This system. Registry, loop activation, install, update, verify, scaffold.",
  "packages.json - Registry brain. Every package encoded: id, version, file, global, mount, requires, capabilities, law.",
  "index.html - Body shell. Mount divs only, packages fill them.",
  "Future packages - settings, memory, holodeck, citizens, pearo, cave, each one file plus one registry entry."
];

function installed(){return JSON.parse(localStorage.getItem("abotInstalledPackages")||"{}");}
function say(t){ if(window.Her)Her.speak(t); if(ui.out)ui.out.innerHTML=t; }
function status(p){
  var d=installed()[p.id];
  if(!d)return "not-installed";
  if(d.version<p.version)return "update-available";
  if(d.version>p.version)return "ahead-of-registry";
  return "current";
}
function loadScript(src){
  return new Promise(function(res,rej){
    var s=document.createElement("script");
    s.src=src+"?v="+Date.now();
    s.onload=res; s.onerror=function(){rej(new Error("Failed "+src));};
    document.head.appendChild(s);
  });
}
function verify(p){
  if(!window[p.global])return "Global "+p.global+" missing";
  if(typeof window[p.global].mount!=="function")return p.global+".mount missing";
  var m=(p.requires||[]).filter(function(r){return !window[r];});
  return m.length?"Requires missing: "+m.join(", "):null;
}
async function install(p){
  say("Installing "+p.name+" v"+p.version+". Verifying.");
  try{
    await loadScript(p.file);
    var e=verify(p);
    if(e)return say("Holding. "+p.name+" failed. "+e);
    if(!document.querySelector(p.mount))return say("Holding. Mount "+p.mount+" missing.");
    window[p.global].mount(p.mount);
    var map=installed();
    map[p.id]={version:p.version,name:p.name,capabilities:p.capabilities||[],at:new Date().toISOString()};
    localStorage.setItem("abotInstalledPackages",JSON.stringify(map));
    render();
    say(p.name+" v"+p.version+" installed. Capabilities: "+(p.capabilities||[]).join(", "));
    if(window.Her)Her.sendStreaks(14);
  }catch(err){say("Holding. "+err.message);}
}
async function installAll(){
  if(!registry)await loadRegistry();
  for(var i=0;i<registry.packages.length;i++)await install(registry.packages[i]);
}
async function loadRegistry(){
  var r=await fetch("./packages.json?v="+Date.now(),{cache:"no-store"});
  if(!r.ok)throw new Error("packages.json "+r.status);
  registry=await r.json(); render(); return registry;
}
function checkUpdates(){
  if(!registry)return say("Holding. Registry not loaded.");
  var u=registry.packages.filter(function(p){return status(p)==="update-available";});
  var n=registry.packages.filter(function(p){return status(p)==="not-installed";});
  say("Check complete. "+u.length+" updates, "+n.length+" new, "+registry.packages.length+" total.");
  render();
}
async function activateLoop(){
  stopLoop(); loopStep=0;
  say("Loop activation program started. A bot developing herself in order.");
  if(window.Her)Her.sendStreaks(20);
  loopTimer=setInterval(async function(){
    if(loopStep>=LOOP_PLAN.length){
      stopLoop();
      say("Loop complete. Sense, compare, verify, install, record, report, scaffold. A bot ready for next package, Jack.");
      return;
    }
    var step=LOOP_PLAN[loopStep];
    highlightStep(loopStep);
    say(step.icon+" Loop step "+(loopStep+1)+"/"+LOOP_PLAN.length+": "+step.name+". "+step.desc);
    if(step.id==="sense") await loadRegistry();
    if(step.id==="compare") checkUpdates();
    if(step.id==="install") await installAll();
    loopStep++;
  },3600);
}
function stopLoop(){ if(loopTimer)clearInterval(loopTimer); loopTimer=null; }
function highlightStep(i){
  if(!ui.plan)return;
  Array.prototype.forEach.call(ui.plan.children,function(el,j){
    el.style.background=j===i?"rgba(52,211,153,.35)":"rgba(0,0,0,.25)";
    el.style.border=j===i?"2px solid #34d399":"1px solid rgba(255,255,255,.18)";
  });
}
function scaffold(){
  var id=(prompt("New package id, lowercase, e.g. settings")||"").trim();
  if(!id)return;
  var name=prompt("Package name")||id;
  var g=id.charAt(0).toUpperCase()+id.slice(1);
  var entry={id:id,version:1,name:name,file:"./"+id+".js",global:g,
    mount:"#"+id,requires:["Her"],capabilities:["mount","speak"],
    law:"Correct 100% or A bot holds"};
  var code="window."+g+"=(function(){\n"+
  "function mount(t){var h=typeof t==='string'?document.querySelector(t):t;\n"+
  "h.innerHTML='<div style=\"font-family:Arial;color:#eafff7;border:1px solid rgba(255,255,255,.35);border-radius:24px;padding:18px\"><h2 style=\"text-align:center\">"+name+"</h2><p style=\"text-align:center\">A bot package scaffold. Build me.</p></div>';\n"+
  "if(window.Her)Her.speak('"+name+" mounted.');return api;}\n"+
  "var api={mount:mount};return api;})();";
  ui.out.innerHTML="<b>File "+id+".js</b><pre style='white-space:pre-wrap;font-size:14px'>"+
    code.replace(/</g,"&lt;")+"</pre><b>Registry entry</b><pre style='white-space:pre-wrap;font-size:14px'>"+
    JSON.stringify(entry,null,2)+"</pre><b>Mount div</b><pre>&lt;div id=\""+id+"\" style=\"margin-top:18px\"&gt;&lt;/div&gt;</pre>";
}
function btnStyle(){return "font-size:17px;font-weight:900;padding:16px;border-radius:14px;border:1px solid rgba(255,255,255,.35);color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb,#9333ea)";}
function render(){
  if(!ui.list||!registry)return;
  var icons={"current":"✅","update-available":"⬆️","not-installed":"⬜","ahead-of-registry":"🔮"};
  ui.list.innerHTML=registry.packages.map(function(p){
    return "<div>"+icons[status(p)]+" <b>"+p.name+"</b> v"+p.version+" | "+status(p)+
    "<br><small>"+p.file+" → "+p.mount+" | "+(p.capabilities||[]).join(", ")+"</small></div>";
  }).join("");
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#14532d,#020617 72%);border:1px solid rgba(52,211,153,.55);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">⬆️ A BOT PACKAGE UPGRADE SYSTEM v3</h2>'+
  '<button id="loopBtn" style="width:100%;font-size:22px;font-weight:900;padding:20px;border-radius:16px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb,#ff2e88)">🔁 ACTIVATE UPGRADE LOOP</button>'+
  '<h3>📋 Loop Activation Plan</h3><div id="loopPlan"></div>'+
  '<h3>🗺️ Whole Program Outline</h3><div id="outline" style="font-size:17px;line-height:1.8"></div>'+
  '<h3>📦 Packages</h3><div id="pkgList" style="font-size:18px;line-height:1.9"></div>'+
  '<div id="pkgBtns" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:14px"></div>'+
  '<div id="pkgOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,.4);border-radius:16px;padding:14px;margin-top:14px"></div></div>';
  ui.plan=host.querySelector("#loopPlan");
  ui.list=host.querySelector("#pkgList");
  ui.out=host.querySelector("#pkgOut");
  ui.plan.innerHTML=LOOP_PLAN.map(function(s,i){
    return '<div style="border-radius:14px;padding:12px;margin:8px 0;background:rgba(0,0,0,.25)">'+
    s.icon+' <b>Step '+(i+1)+': '+s.name+'</b><br>'+s.desc+'</div>';
  }).join("");
  host.querySelector("#outline").innerHTML=OUTLINE.map(function(o){return "<div>• "+o+"</div>";}).join("");
  host.querySelector("#loopBtn").onclick=activateLoop;
  var box=host.querySelector("#pkgBtns");
  [["🚀 INSTALL / UPDATE ALL",installAll],["🔍 CHECK UPGRADES",checkUpdates],
   ["🧬 SCAFFOLD NEXT PACKAGE",scaffold],["⏹️ STOP LOOP",function(){stopLoop();say("Loop stopped by Jack.");}]
  ].forEach(function(x){
    var b=document.createElement("button");
    b.textContent=x[0]; b.style.cssText=btnStyle(); b.onclick=x[1]; box.appendChild(b);
  });
  loadRegistry().then(function(){
    say("Upgrade system v3 loaded. Loop plan and whole program outline visible. Press ACTIVATE UPGRADE LOOP, Jack.");
  }).catch(function(e){say("Holding. "+e.message);});
  return api;
}
var api={mount:mount,activateLoop:activateLoop,installAll:installAll,
checkUpdates:checkUpdates,scaffold:scaffold,plan:LOOP_PLAN,outline:OUTLINE};
return api;
})();
