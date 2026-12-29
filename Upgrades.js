/* ============================================================
   upgrades.js - A BOT PACKAGE UPGRADE SYSTEM
   Registry: packages.json
   Install = load file, verify global, mount, record version.
   Correct 100% or A bot holds.
   ============================================================ */
window.Upgrades = (function(){
var registry = null;
var ui = {};

function installed(){
  return JSON.parse(localStorage.getItem("abotInstalledPackages")||"{}");
}
function record(pkg){
  var map = installed();
  map[pkg.id] = {version:pkg.version, name:pkg.name, at:new Date().toISOString()};
  localStorage.setItem("abotInstalledPackages",JSON.stringify(map));
  render();
}
function say(t){
  if(window.Her) Her.speak(t);
  if(ui.out) ui.out.innerHTML = t;
}
function loadScript(src){
  return new Promise(function(resolve,reject){
    if(document.querySelector('script[src="'+src+'"]')) return resolve();
    var s=document.createElement("script");
    s.src=src;
    s.onload=resolve;
    s.onerror=function(){ reject(new Error("Failed loading "+src)); };
    document.head.appendChild(s);
  });
}
function verify(pkg){
  if(!window[pkg.global]) return "Global "+pkg.global+" missing";
  if(typeof window[pkg.global].mount!=="function") return pkg.global+".mount missing";
  var missing=(pkg.requires||[]).filter(function(r){ return !window[r]; });
  if(missing.length) return "Requires missing: "+missing.join(", ");
  return null;
}
async function install(pkg){
  say("Installing "+pkg.name+" v"+pkg.version+". A bot verifying.");
  try{
    await loadScript(pkg.file);
    var err=verify(pkg);
    if(err) return say("Holding. "+pkg.name+" failed verification. "+err+". Correct one hundred percent or A bot holds.");
    var host=document.querySelector(pkg.mount);
    if(!host) return say("Holding. Mount point "+pkg.mount+" not found for "+pkg.name+".");
    window[pkg.global].mount(pkg.mount);
    record(pkg);
    say(pkg.name+" installed and mounted at "+pkg.mount+". Verified one hundred percent.");
    if(window.Her) Her.sendStreaks(16);
  }catch(e){
    say("Holding. Install failed. "+e.message);
  }
}
async function installAll(){
  if(!registry) await loadRegistry();
  for(var i=0;i<registry.packages.length;i++){
    await install(registry.packages[i]);
  }
  say("All A bot packages installed in registry order. Systems of systems online.");
}
async function loadRegistry(){
  var res=await fetch("./packages.json",{cache:"no-store"});
  registry=await res.json();
  render();
  return registry;
}
function render(){
  if(!ui.list || !registry) return;
  var map=installed();
  ui.list.innerHTML=registry.packages.map(function(p){
    var done=map[p.id];
    return "<div>"+(done?"✅":"⬜")+" <b>"+p.name+"</b> v"+p.version+
      " | file "+p.file+" | mount "+p.mount+
      (done?" | installed v"+done.version:" | not installed")+
      "<br><small>⚖️ "+p.law+"</small></div>";
  }).join("");
  var box=ui.buttons;
  if(box){
    box.innerHTML="";
    registry.packages.forEach(function(p){
      var b=document.createElement("button");
      b.textContent="⬆️ INSTALL "+p.id.toUpperCase();
      b.style.cssText="font-size:16px;font-weight:900;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.35);color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb,#9333ea)";
      b.onclick=function(){ install(p); };
      box.appendChild(b);
    });
    var all=document.createElement("button");
    all.textContent="🚀 INSTALL ALL PACKAGES";
    all.style.cssText="font-size:18px;font-weight:900;padding:16px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb,#ff2e88)";
    all.onclick=installAll;
    box.appendChild(all);
  }
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  if(!host) host=document.body;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#14532d,#020617 72%);border:1px solid rgba(52,211,153,.55);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">⬆️ A BOT PACKAGE UPGRADE SYSTEM</h2>'+
  '<p style="text-align:center;font-size:18px">Registry encoded. Install, verify, mount, record.<br>Correct 100% or A bot holds.</p>'+
  '<div id="pkgList" style="font-size:18px;line-height:1.9"></div>'+
  '<div id="pkgBtns" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:14px"></div>'+
  '<div id="pkgOut" style="font-size:19px;line-height:1.55;background:rgba(0,0,0,.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '</div>';
  ui.list=host.querySelector("#pkgList");
  ui.buttons=host.querySelector("#pkgBtns");
  ui.out=host.querySelector("#pkgOut");
  loadRegistry().then(function(){
    say("Package registry loaded. "+registry.packages.length+" packages encoded for A bot.");
  }).catch(function(e){
    say("Holding. Registry failed. "+e.message);
  });
  return api;
}
var api={mount:mount,install:install,installAll:installAll,
loadRegistry:loadRegistry,installed:installed};
return api;
})();
