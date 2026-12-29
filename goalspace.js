/* goalspace.js - PAGED OBJECT SPACE
   Type text. Translated into goal object.
   Reach goals, achieve, evolve. */
window.Goalspace = (function(){
var ui={}, page=0;
function goals(){
  return JSON.parse(localStorage.getItem("abotGoalObjects")||"[]");
}
function save(list){
  localStorage.setItem("abotGoalObjects",JSON.stringify(list));
}
function say(t){ if(window.Her)Her.speak(t); if(ui.out)ui.out.innerHTML=t; }
function translate(text){
  var t=text.toLowerCase();
  var graphic=["color","rainbow","planet","scene","draw","picture","beautiful","graphic","stars","cave","ship"];
  var measure=["measure","size","distance","weight","speed","time","how big","how far"];
  var type=graphic.some(function(w){return t.includes(w);})?"graphical":
           measure.some(function(w){return t.includes(w);})?"measurement":"technological";
  var priority=t.includes("first")||t.includes("now")?100:
               t.includes("important")?90:75;
  return {
    id:"goal-"+Date.now(),
    text:text,
    goal:text,
    type:type,
    priority:priority,
    status:"planned",
    score:0,
    steps:[
      "Translate text into goal object",
      "List Maker ranks goal in upgrade plan",
      "Generate package scaffold",
      "Jack commits, loop installs",
      "Measure result against goal",
      "Score achievement, evolve next goal"
    ],
    verify:"Correct 100% or A bot holds",
    created:new Date().toISOString()
  };
}
function addGoal(){
  var text=(ui.input.value||"").trim();
  if(!text) return say("Holding. Type goal text into object space first.");
  var obj=translate(text);
  var list=goals(); list.push(obj); save(list);
  ui.input.value=""; page=list.length-1;
  render();
  say("Goal object created. Type "+obj.type+", priority "+obj.priority+". "+obj.goal);
  if(window.Her)Her.sendStreaks(14);
}
function achieve(){
  var list=goals(); if(!list.length)return;
  var obj=list[page];
  obj.score=Math.min(100,obj.score+25);
  obj.status=obj.score>=100?"achieved - evolving":"reaching";
  if(obj.score>=100){
    list.push(translate("Evolve beyond: "+obj.goal));
  }
  save(list); render();
  say("Goal score "+obj.score+" percent. Status "+obj.status+". Reach, achieve, evolve.");
  if(window.Her)Her.sendStreaks(16);
}
function render(){
  var list=goals();
  if(!list.length){
    ui.page.innerHTML="<p>No goal pages yet. Type first goal.</p>";
    return;
  }
  page=Math.max(0,Math.min(page,list.length-1));
  var o=list[page];
  ui.page.innerHTML=
    "<div style='background:rgba(0,0,0,.35);border-radius:16px;padding:16px'>"+
    "<b>📄 Page "+(page+1)+" / "+list.length+"</b> | "+o.type+" | priority "+o.priority+
    "<h3>"+o.goal+"</h3>"+
    "<div>Status: <b>"+o.status+"</b> | Score: <b>"+o.score+"%</b></div>"+
    "<div style='height:18px;background:rgba(255,255,255,.15);border-radius:10px;margin:10px 0'>"+
    "<div style='height:18px;width:"+o.score+"%;border-radius:10px;background:linear-gradient(90deg,#059669,#2563eb,#ff2e88)'></div></div>"+
    o.steps.map(function(s,i){return "<div>"+(i+1)+". "+s+"</div>";}).join("")+
    "<div style='margin-top:8px'>⚖️ "+o.verify+"</div></div>";
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#065f46,#020617 72%);border:1px solid rgba(52,211,153,.65);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">📄 PAGED OBJECT SPACE</h2>'+
  '<p style="text-align:center;font-size:18px">Type anything. Translated into goal object.<br>Reach goals, achieve, reach goals, evolve.</p>'+
  '<textarea id="gsInput" rows="3" placeholder="Type goal: A bot measures my drawing and builds planet scene from it, important first" style="width:100%;box-sizing:border-box;font-size:18px;border-radius:14px;padding:14px;border:1px solid rgba(255,255,255,.4);background:rgba(0,0,0,.45);color:#eafff7"></textarea>'+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:10px">'+
  '<button id="gsAdd" style="font-size:16px;font-weight:900;padding:15px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#ff2e88)">➕ CREATE GOAL PAGE</button>'+
  '<button id="gsPrev" style="font-size:16px;font-weight:900;padding:15px;border-radius:14px;border:0;color:white;cursor:pointer;background:#2563eb">⬅️ PREV PAGE</button>'+
  '<button id="gsNext" style="font-size:16px;font-weight:900;padding:15px;border-radius:14px;border:0;color:white;cursor:pointer;background:#2563eb">NEXT PAGE ➡️</button>'+
  '<button id="gsAchieve" style="font-size:16px;font-weight:900;padding:15px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#ca8a04,#9333ea)">🏆 REACH / ACHIEVE</button>'+
  '</div>'+
  '<div id="gsPage" style="font-size:17px;line-height:1.7;margin-top:14px"></div>'+
  '<div id="gsOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '</div>';
  ui.input=host.querySelector("#gsInput");
  ui.page=host.querySelector("#gsPage");
  ui.out=host.querySelector("#gsOut");
  host.querySelector("#gsAdd").onclick=addGoal;
  host.querySelector("#gsPrev").onclick=function(){page--;render();};
  host.querySelector("#gsNext").onclick=function(){page++;render();};
  host.querySelector("#gsAchieve").onclick=achieve;
  render();
  say("Paged object space open. Type goal text, A bot translates and evolves.");
  return api;
}
var api={mount:mount,translate:translate,goals:goals};
return api;
})();
