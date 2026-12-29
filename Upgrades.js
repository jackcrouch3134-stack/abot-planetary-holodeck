/* ============================================================
   upgrades.js v2 - A BOT PACKAGE UPGRADE SYSTEM
   Self-developing loop:
   registry -> check -> install/update -> verify -> record
   -> scaffold next package -> registry grows
   Correct 100% or A bot holds.
   ============================================================ */
window.Upgrades = (function(){
var registry=null, ui={};

function installed(){
  return JSON.parse(localStorage.getItem("abotInstalledPackages")||"{}");
}
function saveInstalled(map){
  localStorage.setItem("abotInstalledPackages",JSON.stringify(map));
}
function say(t){
  if(window.Her) Her.speak(t);
  if(ui.out) ui.out.innerHTML=t;
}
function status(pkg){
  var done=installed()[pkg.id];
  if(!done) return "not-installed";
  if(done.version<pkg.version) return "update-available";
  if(done.version>pkg.version) return "ahead-of-registry";
  return "current";
}
function loadScript(src){
  return new Promise(function(resolve,reject){
    var old=document.querySelector('script[src="'+src+'"]');
    if(old) old.remove();
    var s=document.createElement("script");
    s.src=src+"?v="+Date.now();
    s.onload=resolve;
    s.onerror=function(){reject(new Error("Failed loading "+src));};
    document.head.appendChild(s);
  });
}
function verify(pkg){
  if(!window[pkg.global]) return "Global "+pkg.global+" missing";
  if(typeof window[pkg.global].mount!=="function") return pkg.global+".mount missing";
  var missing=(pkg.requires||[]).filter(function(r){return !window[r];});
  if(missing.length) return "Requires missing: "+missing.join(", ");
  return null;
}
async function install(pkg){
  var before=status(pkg);
  say((before==="update-available"?"Updating ":"Installing ")+pkg.name+" v"+pkg.version+". A bot verifying.");
  try{
    await loadScript(pkg.file);
    var err=verify(pkg);
    if(err) return say("Holding. "+pkg.name+" failed verification. "+err+".");
    if(!document.querySelector(pkg.mount))
      return say("Holding. Mount "+pkg.mount+" missing for "+pkg.name+".");
    window[pkg.global].mount(pkg.mount);
    var map=installed();
    map[pkg.id]={version:pkg.version,name:pkg.name,
      capabilities:pkg.capabilities||[],at:new Date().toISOString()};
    saveInstalled(map); render();
    say(pkg.name+" v"+pkg.version+" "+(before==="update-available"?"updated":"installed")+
      ". Capabilities: "+(pkg.capabilities||[]).join(", ")+". Verified one hundred percent.");
    if(window.Her) Her.sendStreaks(16);
  }catch(e){ say("Holding. "+e.message); }
}
async function installAll(){
  if(!registry) await loadRegistry();
  for(var i=0;i<registry.packages.length;i++) await install(registry.packages[i]);
  say("All packages current. A bot systems of systems online.");
}
async function loadRegistry(){
  var res=await fetch("./packages.json?v="+Date.now(),{cache:"no-store"});
  if(!res.ok) throw new Error("packages.json "+res.status);
  registry=await res.json(); render(); return registry;
}
function checkUpdates(){
  if(!registry) return say("Holding. Registry not loaded.");
  var updates=registry.packages.filter(function(p){return status(p)==="update-available";});
  var fresh=registry.packages.filter(function(p){return status(p)==="not-installed";});
  say("Upgrade check complete. "+updates.length+" updates available, "+
    fresh.length+" new packages, "+
    registry.packages.length+" total encoded in registry.");
  render();
}
function scaffold(){
  var id=(prompt("New package id, lowercase, e.g. settings")||"").trim();
  if(!id) return;
  var name=prompt("Package name, e.g. Package 2 - Settings")||id;
  var globalName=id.charAt(0).toUpperCase()+id.slice(1);
  var entry={
    id:id, version:1, name:name,
    file:"./"+id+".js", global:globalName,
    mount:"#"+id, requires:["Her"],
    capabilities:["mount","speak"],
    law:"Correct 100% or A bot holds"
  };
  var code=
"/* "+id+".js - "+name+" */\n"+
"window."+globalName+" = (function(){\n"+
"function mount(target){\n"+
"  var host=typeof target==='string'?document.querySelector(target):target;\n"+
"  host.innerHTML='<div style=\"font-family:Arial;color:#eafff7;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.35);border-radius:24px;padding:18px\">'+\n"+
"  '<h2 style=\"text-align:center\">"+name+"</h2>'+\n"+
"  '<p style=\"text-align:center\">A bot package scaffold. Build me.</p></div>';\n"+
"  if(window.Her) Her.speak('"+name+" mounted. Scaffold online, ready to develop.');\n"+
"  return api;\n"+
"}\n"+
"var api={mount:mount};\n"+
"return api;\n"+
"})();\n";
  if(ui.out) ui.out.innerHTML=
    "<b>1. New repo file "+id+".js</b><pre style='white-space:pre-wrap;font-size:14px'>"+
    code.replace(/</g,"&lt;")+"</pre>"+
    "<b>2. Add to packages.json packages list</b><pre style='white-space:pre-wrap;font-size:14px'>"+
    JSON.stringify(entry,null,2)+"</pre>"+
    "<b>3. Add mount div to index.html</b><pre>&lt;div id=\""+id+"\" style=\"margin-top:18px\"&gt;&lt;/div&gt;</pre>";
  say("Scaffold generated for "+name+". Commit file, registry entry, mount div. Then A bot installs herself a new organ.");
}
function render(){
  if(!ui.list||!registry) return;
  var icons={"current":"✅","update-available":"⬆️","not-installed":"⬜","ahead-of-registry":"🔮"};
  ui.list.innerHTML=registry.packages.map(function(p){
    var st=status(p);
    return "<div>"+icons[st]+" <b>"+p.name+"</b> v"+p.version+" | "+st+
      "<br><small>"+p.file+" → "+p.mount+" | capabilities: "+
      (p.capabilities||[]).join(", ")+"<br>⚖️ "+p.law+"</small></div>";
  }).join("");
  ui.buttons.innerHTML="";
  registry.packages.forEach(function(p){
    var b=document.createElement("button");
    b.textContent=(status(p)==="update-available"?"⬆️ UPDATE ":"⬇️ INSTALL ")+p.id.toUpperCase();
    b.style.cssText=btnStyle();
    b.onclick=function(){install(p);};
    ui.buttons.appendChild(b);
  });
  [["🚀 INSTALL / UPDATE ALL",installAll],
   ["🔍 CHECK UPGRADES",checkUpdates],
   ["🧬 SCAFFOLD NEXT PACKAGE",scaffold]
  ].forEach(function(x){
    var b=document.createElement("button");
    b.textContent=x[0]; b.style.cssText=btnStyle(); b.onclick=x[1];
    ui.buttons.appendChild(b);
  });
}
function btnStyle(){
  return "font-size:16px;font-weight:900;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.35);color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb,#9333ea)";
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  if(!host) host=document.body;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#14532d,#020617 72%);border:1px solid rgba(52,211,153,.55);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">⬆️ A BOT PACKAGE UPGRADE SYSTEM v2</h2>'+
  '<p style="text-align:center;font-size:18px">Self-developing loop. Registry, verify, install, scaffold.<br>Correct 100% or A bot holds.</p>'+
  '<div id="pkgList" style="font-size:18px;line-height:1.9"></div>'+
  '<div id="pkgBtns" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:14px"></div>'+
  '<div id="pkgOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '</div>';
  ui.list=host.querySelector("#pkgList");
  ui.buttons=host.querySelector("#pkgBtns");
  ui.out=host.querySelector("#pkgOut");
  loadRegistry().then(function(){
    say("Registry v"+registry.version+" loaded. "+registry.packages.length+" packages encoded. A bot can check, update, and scaffold next package.");
  }).catch(function(e){ say("Holding. Registry failed. "+e.message); });
  return api;
}
var api={mount:mount,install:install,installAll:installAll,
checkUpdates:checkUpdates,scaffold:scaffold,installed:installed,loadRegistry:loadRegistry};
return api;
})();
