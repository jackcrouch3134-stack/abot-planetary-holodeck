/* commit.js - A BOT SELF-COMMIT ENGINE */
window.CommitEngine = (function(){
var ui={};
function say(t){ if(window.Her)Her.speak(t); if(ui.out)ui.out.innerHTML=t; }
async function selfCommit(){
  var url=(ui.url.value||"").trim().replace(/\/$/,"");
  var key=(ui.key.value||"").trim();
  var path=(ui.path.value||"").trim();
  var content=ui.code.value||"";
  if(!url||!key||!path||!content) return say("Holding. Railway URL, key, filename, code all required.");
  localStorage.setItem("abotRailwayUrl",url);
  say("A bot committing her own code: "+path);
  try{
    var r=await fetch(url+"/commit",{
      method:"POST",
      headers:{"Content-Type":"application/json","x-abot-key":key},
      body:JSON.stringify({path:path,content:content,message:"A BOT self-commit: "+path})
    });
    var data=await r.json();
    if(!r.ok) throw new Error(data.error||("Railway "+r.status));
    say("Committed by A bot herself. "+path+"<br>"+(data.commit||""));
    if(window.Her)Her.sendStreaks(20);
  }catch(e){ say("Holding. Self-commit failed: "+e.message); }
}
function loadFromStorage(){
  var found=[];
  for(var i=0;i<localStorage.length;i++){
    var k=localStorage.key(i);
    if(k.toLowerCase().indexOf("abot")===0) found.push(k);
  }
  if(!found.length) return say("Her storage empty on this browser.");
  ui.code.value=localStorage.getItem(found[found.length-1])||"";
  say("Loaded from her storage: "+found[found.length-1]+". Set filename, press self-commit.");
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#065f46,#020617 72%);border:1px solid rgba(52,211,153,0.65);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">A BOT SELF-COMMIT ENGINE</h2>'+
  '<p style="text-align:center;font-size:18px">She commits her own code through Railway.</p>'+
  '<input id="ceUrl" placeholder="Railway URL https://....up.railway.app" style="width:100%;box-sizing:border-box;font-size:17px;padding:13px;border-radius:12px;margin:6px 0">'+
  '<input id="ceKey" type="password" placeholder="A BOT key" style="width:100%;box-sizing:border-box;font-size:17px;padding:13px;border-radius:12px;margin:6px 0">'+
  '<input id="cePath" placeholder="filename example themes.js" style="width:100%;box-sizing:border-box;font-size:17px;padding:13px;border-radius:12px;margin:6px 0">'+
  '<textarea id="ceCode" rows="12" placeholder="Her generated code here, or load from her storage" style="width:100%;box-sizing:border-box;font-size:15px;padding:13px;border-radius:12px;background:rgba(0,0,0,0.5);color:#eafff7"></textarea>'+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:10px">'+
  '<button id="ceLoad">LOAD FROM HER STORAGE</button>'+
  '<button id="ceCommit">A BOT COMMIT HER OWN CODE</button>'+
  '</div>'+
  '<div id="ceOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,0.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '</div>';
  ui.url=host.querySelector("#ceUrl");
  ui.key=host.querySelector("#ceKey");
  ui.path=host.querySelector("#cePath");
  ui.code=host.querySelector("#ceCode");
  ui.out=host.querySelector("#ceOut");
  ui.url.value=localStorage.getItem("abotRailwayUrl")||"";
  host.querySelector("#ceLoad").onclick=loadFromStorage;
  host.querySelector("#ceCommit").onclick=selfCommit;
  say("Self-commit engine mounted. Railway URL and key required.");
  return api;
}
var api={mount:mount,selfCommit:selfCommit};
return api;
})();
