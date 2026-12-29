/* listmaker.js v2 - UPGRADE LIST MAKER + CRITERIA ENGINE */
window.Listmaker = (function(){
var ui={};
var ROADMAP=[
 {id:"settings",name:"Package 2 - Settings",priority:100,why:"Voice, hue, depth, dev mode.",capabilities:["voice","hue","depth","dev-mode"]},
 {id:"memory",name:"Package 3 - Memory",priority:95,why:"Remember Jack, days, corrections.",capabilities:["remember","recall","journal"]},
 {id:"holodeck",name:"Package 4 - Holodeck Environments",priority:90,why:"Planetary void, cave, Pearo ship scenes.",capabilities:["scenes","environment","immersion"]},
 {id:"citizens",name:"Package 5 - Citizens",priority:85,why:"Simulate and guide citizens.",capabilities:["citizens","guide","coordinate"]},
 {id:"voice",name:"Package 6 - Voice Conversation",priority:80,why:"Talk to A bot, A bot talks back.",capabilities:["listen","speak","conversation"]}
];
function say(t){ if(window.Her)Her.speak(t); if(ui.out)ui.out.innerHTML=t; }
function criteriaList(){
  return JSON.parse(localStorage.getItem("abotCriteria")||"[]");
}
function saveCriteria(list){
  localStorage.setItem("abotCriteria",JSON.stringify(list));
}
function slug(text){
  return text.toLowerCase().replace(/[^a-z0-9 ]/g,"").trim()
    .split(/\s+/).slice(0,3).join("-") || "custom";
}
function classify(text){
  var t=text.toLowerCase();
  var graphic=["color","hue","rainbow","scene","planet","cave","ship","animation","beautiful","graphic","visual","3d","stars"];
  var tech=["memory","remember","voice","talk","listen","settings","camera","location","weather","data","api","citizens"];
  var g=graphic.filter(function(w){return t.includes(w);}).length;
  var techScore=tech.filter(function(w){return t.includes(w);}).length;
  return g>techScore ? "graphical" : "technological";
}
function priorityFor(text){
  var t=text.toLowerCase(), p=70;
  if(t.includes("now")||t.includes("first")||t.includes("urgent")) p+=25;
  if(t.includes("important")||t.includes("must")) p+=15;
  if(t.includes("later")||t.includes("someday")) p-=25;
  return Math.max(10,Math.min(100,p));
}
function addCriteria(){
  var text=(ui.input.value||"").trim();
  if(!text) return say("Holding. Type criteria first, Jack.");
  var item={
    criteria:text,
    id:slug(text),
    name:"Criteria Package - "+text.slice(0,42),
    type:classify(text),
    priority:priorityFor(text),
    why:"Jack criteria: "+text,
    capabilities:[classify(text),"custom-criteria"],
    at:new Date().toISOString()
  };
  var list=criteriaList();
  list.push(item); saveCriteria(list);
  ui.input.value="";
  say("Criteria implemented into plan. "+item.type+" upgrade, priority "+item.priority+". "+text);
  if(window.Her)Her.sendStreaks(14);
  makeList();
}
async function readRegistry(){
  var r=await fetch("./packages.json?v="+Date.now(),{cache:"no-store"});
  if(!r.ok) throw new Error("packages.json "+r.status);
  return await r.json();
}
async function makeList(){
  say("Upgrade List Maker reading registry and Jack criteria.");
  try{
    var reg=await readRegistry();
    var have={}; reg.packages.forEach(function(p){have[p.id]=true;});
    var all=ROADMAP.concat(criteriaList())
      .filter(function(x){return !have[x.id];})
      .sort(function(a,b){return b.priority-a.priority;});
    ui.list.innerHTML="<h3>📋 Upgrade Plan</h3>"+all.map(function(item,i){
      return "<div style='background:rgba(0,0,0,.3);border-radius:14px;padding:12px;margin:8px 0'>"+
        "<b>"+(i+1)+". "+item.name+"</b> | priority "+item.priority+
        (item.type?" | "+item.type:"")+
        "<br>"+item.why+
        "<br><button data-exec='"+item.id+"' style='margin-top:8px;font-weight:900;padding:10px 14px;border-radius:10px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb)'>⚡ EXECUTE THROUGH UPGRADING</button></div>";
    }).join("");
    Array.prototype.forEach.call(ui.list.querySelectorAll("[data-exec]"),function(btn){
      btn.onclick=function(){
        var item=all.filter(function(x){return x.id===btn.getAttribute("data-exec");})[0];
        execute(item);
      };
    });
    if(all.length) say("Plan updated. Next upgrade: "+all[0].name+", priority "+all[0].priority+".");
    return all;
  }catch(e){ say("Holding. "+e.message); }
}
async function execute(item){
  say("Executing through upgrading: "+item.name+". Checking if package file exists.");
  var file="./"+item.id+".js";
  try{
    var r=await fetch(file+"?v="+Date.now(),{method:"HEAD",cache:"no-store"});
    if(r.ok){
      say("Package file exists. Installing "+item.name+" live.");
      var s=document.createElement("script");
      s.src=file+"?v="+Date.now();
      s.onload=function(){
        var g=item.id.charAt(0).toUpperCase()+item.id.slice(1).replace(/-([a-z])/g,function(m,c){return c.toUpperCase();});
        if(window[g]&&window[g].mount&&document.querySelector("#"+item.id)){
          window[g].mount("#"+item.id);
          say(item.name+" installed and mounted. Upgrade executed.");
        }else{
          say("Holding. File loaded but mount #"+item.id+" or global "+g+" missing.");
        }
      };
      document.head.appendChild(s);
      return;
    }
    throw new Error("not found");
  }catch(e){
    scaffold(item);
  }
}
function scaffold(item){
  var g=item.id.charAt(0).toUpperCase()+item.id.slice(1).replace(/-([a-z])/g,function(m,c){return c.toUpperCase();});
  var entry={id:item.id,version:1,name:item.name,file:"./"+item.id+".js",
    global:g,mount:"#"+item.id,requires:["Her"],
    capabilities:item.capabilities,law:"Jack criteria: "+(item.criteria||item.why)};
  var code="window."+g+"=(function(){\n"+
  "function mount(t){var h=typeof t==='string'?document.querySelector(t):t;\n"+
  "h.innerHTML='<div style=\"font-family:Arial;color:#eafff7;border:1px solid rgba(255,255,255,.35);border-radius:24px;padding:18px\"><h2 style=\"text-align:center\">"+item.name+"</h2><p style=\"text-align:center\">"+(item.criteria||item.why)+"</p></div>';\n"+
  "if(window.Her)Her.speak('"+item.name+" mounted. Criteria upgrade online.');return api;}\n"+
  "var api={mount:mount};return api;})();";
  ui.out.innerHTML="<b>⚡ Execute path: scaffold generated</b><br>"+
    "1. Commit file <b>"+item.id+".js</b><pre style='white-space:pre-wrap;font-size:14px'>"+
    code.replace(/</g,"&lt;")+"</pre>"+
    "2. Add registry entry to packages.json<pre style='white-space:pre-wrap;font-size:14px'>"+
    JSON.stringify(entry,null,2)+"</pre>"+
    "3. Add mount div to upgrades.html<pre>&lt;div id=\""+item.id+"\" style=\"margin-top:18px\"&gt;&lt;/div&gt;</pre>"+
    "Then press EXECUTE again, List Maker installs it live.";
  say("Scaffold generated for "+item.name+". Commit file, registry entry, mount div. Then execute again.");
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#713f12,#020617 72%);border:1px solid rgba(250,204,21,.55);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">📋 UPGRADE LIST MAKER</h2>'+
  '<p style="text-align:center;font-size:18px">Type criteria. List Maker implements it into plan and executes through upgrading.</p>'+
  '<textarea id="lmInput" rows="3" placeholder="Example: A bot planet scene with rainbow rings, important, first" style="width:100%;box-sizing:border-box;font-size:18px;border-radius:14px;padding:14px;border:1px solid rgba(255,255,255,.4);background:rgba(0,0,0,.45);color:#eafff7"></textarea>'+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:10px">'+
  '<button id="lmAdd" style="font-size:17px;font-weight:900;padding:16px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#ca8a04,#ff2e88)">➕ IMPLEMENT CRITERIA INTO PLAN</button>'+
  '<button id="lmMake" style="font-size:17px;font-weight:900;padding:16px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb)">📋 MAKE UPGRADE LIST</button>'+
  '</div>'+
  '<div id="lmOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '<div id="lmList" style="font-size:17px;line-height:1.7;margin-top:12px"></div>'+
  '</div>';
  ui.input=host.querySelector("#lmInput");
  ui.out=host.querySelector("#lmOut");
  ui.list=host.querySelector("#lmList");
  host.querySelector("#lmAdd").onclick=addCriteria;
  host.querySelector("#lmMake").onclick=makeList;
  say("Upgrade List Maker v2 mounted. Type criteria, Jack.");
  return api;
}
var api={mount:mount,makeList:makeList,addCriteria:addCriteria,execute:execute};
return api;
})();
