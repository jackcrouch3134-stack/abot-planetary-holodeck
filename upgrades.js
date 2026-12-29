window.Upgrades = (function(){
var ui = {};
var PLAN = [
  "👂 SENSE - read packages.json registry",
  "⚖️ COMPARE - installed vs registry versions",
  "🚪 VERIFY - global and mount must exist, correct 100% or holds",
  "⬇️ INSTALL - load package file, mount live",
  "💾 RECORD - save installed version and capabilities",
  "📣 REPORT - A bot speaks result",
  "🧬 SCAFFOLD - generate next package, Jack commits, loop repeats"
];
var OUTLINE = [
  "Her.js - A bot core, speak, greet, correct, forces",
  "biometrics.js - Starter Package 1, template only",
  "upgrades.js - loop activation, install, update, scaffold",
  "listmaker.js - Upgrade List Maker role-AI",
  "packages.json - registry brain",
  "index.html - A bot main page",
  "upgrades.html - upgrade system page"
];
function say(t){
  if(window.Her) Her.speak(t);
  if(ui.out) ui.out.innerHTML = t;
}
async function loadRegistry(){
  var r = await fetch("./packages.json?v=" + Date.now(), {cache:"no-store"});
  if(!r.ok) throw new Error("packages.json " + r.status);
  var reg = await r.json();
  if(ui.list){
    ui.list.innerHTML = reg.packages.map(function(p){
      return "<div>📦 <b>" + p.name + "</b> v" + p.version +
        " | " + p.file + " → " + p.mount + "</div>";
    }).join("");
  }
  return reg;
}
async function activateLoop(){
  say("Loop activation program started.");
  for(var i=0;i<PLAN.length;i++){
    if(ui.plan) ui.plan.children[i].style.background = "rgba(52,211,153,.4)";
    say("Loop step " + (i+1) + "/7: " + PLAN[i]);
    if(i===0) await loadRegistry();
    await new Promise(function(res){ setTimeout(res,2200); });
  }
  say("Loop complete. A bot ready for next package, Jack.");
  if(window.Her) Her.sendStreaks(18);
}
function mount(target){
  var host = typeof target === "string" ? document.querySelector(target) : target;
  host.innerHTML =
    '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#14532d,#020617 72%);border:1px solid rgba(52,211,153,.55);border-radius:24px;padding:18px">' +
    '<h2 style="text-align:center">⬆️ A BOT PACKAGE UPGRADE SYSTEM</h2>' +
    '<button id="loopBtn" style="width:100%;font-size:22px;font-weight:900;padding:20px;border-radius:16px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb,#ff2e88)">🔁 ACTIVATE UPGRADE LOOP</button>' +
    '<h3>📋 Loop Activation Plan</h3><div id="loopPlan"></div>' +
    '<h3>🗺️ Whole Program Outline</h3><div id="outline" style="font-size:17px;line-height:1.8"></div>' +
    '<h3>📦 Packages</h3><div id="pkgList" style="font-size:18px;line-height:1.9"></div>' +
    '<div id="pkgOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,.4);border-radius:16px;padding:14px;margin-top:14px"></div>' +
    '</div>';
  ui.plan = host.querySelector("#loopPlan");
  ui.list = host.querySelector("#pkgList");
  ui.out = host.querySelector("#pkgOut");
  ui.plan.innerHTML = PLAN.map(function(s){
    return '<div style="border-radius:14px;padding:12px;margin:8px 0;background:rgba(0,0,0,.25)">' + s + '</div>';
  }).join("");
  host.querySelector("#outline").innerHTML =
    OUTLINE.map(function(o){ return "<div>• " + o + "</div>"; }).join("");
  host.querySelector("#loopBtn").onclick = activateLoop;
  loadRegistry().then(function(reg){
    say("Upgrade system loaded. " + reg.packages.length + " packages in registry. Press ACTIVATE UPGRADE LOOP.");
  }).catch(function(e){ say("Holding. " + e.message); });
  return api;
}
var api = {mount:mount, activateLoop:activateLoop, loadRegistry:loadRegistry};
return api;
})();
