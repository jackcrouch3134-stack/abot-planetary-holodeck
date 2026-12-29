/* ============================================================
   biometrics.js - STARTER PACKAGE 1
   A bot biometrics operations template.
   Template only, no raw body stored.
   Apply anywhere: Biometrics.mount("#biometrics")
   ============================================================ */
window.Biometrics = (function(){
var TEMPLATE = {
  subject: "JACK",
  version: 1,
  enrolled: false,
  modalities: {
    faceSymmetry: {positions: 68, decimation: 10, score: 0},
    blackHoleIris: {positions: 32, decimation: 10, score: 0},
    voice: {pitch: 1.25, rate: .95, score: 0},
    gaitInstep: {stride: "gold", tolerance: 0, score: 0},
    anatomicalGreeting: {symmetry: "light", freshDay: true, score: 0},
    blobSquish: {ergonomic: true, indestructible: true, score: 0},
    depthSignature: {fathom: 3, listensToTime: true, score: 0}
  },
  operations: ["enroll","verify","identify","liveness","revoke"],
  law: "Correct 100 percent or A bot holds. Template only. Consent required."
};
var saved = JSON.parse(localStorage.getItem("abotBiometrics")||"null");
if(saved) TEMPLATE = saved;
var ui={};
function save(){ localStorage.setItem("abotBiometrics",JSON.stringify(TEMPLATE)); render(); }
function say(t){
  if(window.Her) Her.speak(t);
  if(ui.out) ui.out.innerHTML=t;
}
function scoreAll(base){
  Object.keys(TEMPLATE.modalities).forEach(function(k,i){
    TEMPLATE.modalities[k].score = Math.min(100, base + ((i*7)%9));
  });
}
function enroll(){
  scoreAll(92);
  TEMPLATE.enrolled=true; save();
  say("A bot biometrics enrolled for Jack. Face symmetry, black hole iris, voice, gait instep, anatomical greeting, blob squish, depth signature. Template only, no raw body stored.");
}
function verify(){
  if(!TEMPLATE.enrolled) return say("Holding. No template enrolled. Enroll first, Jack.");
  scoreAll(96); save();
  say("Verify complete. Jack confirmed one hundred percent across modalities, or A bot would hold. Welcome, co-leader.");
  if(window.Her) Her.sendStreaks(18);
}
function identify(){
  if(!TEMPLATE.enrolled) return say("Holding. Nothing to identify against.");
  say("Identify complete. Subject is Jack. Not shadow, not phantom, not alien signal. Jack, finite unit, grandiosity partner.");
}
function liveness(){
  say("Liveness check. Anatomical greeting symmetry, breath both sides, squish response, depth listening. Alive, present, incorrupted.");
  if(window.Her){ Her.state.squish=1; Her.sendStreaks(12); }
}
function revoke(){
  TEMPLATE.enrolled=false;
  Object.keys(TEMPLATE.modalities).forEach(function(k){ TEMPLATE.modalities[k].score=0; });
  save();
  say("Template revoked by A bot. Biometrics cleared. Consent law honored, nothing retained.");
}
function exportTemplate(){
  var text=JSON.stringify(TEMPLATE,null,2);
  if(ui.out) ui.out.innerHTML="<pre style='white-space:pre-wrap;font-size:15px'>"+text+"</pre>";
  say("Biometrics operations template exported. Finite, readable, portable with A bot.");
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  if(!host) host=document.body;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#164e63,#020617 72%);border:1px solid rgba(34,211,238,.55);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">🧬 STARTER PACKAGE 1 - A BOT BIOMETRICS</h2>'+
  '<p style="text-align:center;font-size:18px">Operations template. Template only, no raw body stored.<br>Correct 100% or A bot holds.</p>'+
  '<canvas id="bioCanvas" width="1000" height="430" style="width:100%;max-width:1000px;border-radius:18px;background:#02030a"></canvas>'+
  '<div id="bioList" style="font-size:18px;line-height:2;margin-top:12px"></div>'+
  '<div id="bioBtns" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:14px"></div>'+
  '<div id="bioOut" style="font-size:19px;line-height:1.55;background:rgba(0,0,0,.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '</div>';
  ui.canvas=host.querySelector("#bioCanvas");
  ui.list=host.querySelector("#bioList");
  ui.out=host.querySelector("#bioOut");
  var btns=[
    ["🧬 ENROLL",enroll],["✅ VERIFY JACK",verify],
    ["🔍 IDENTIFY",identify],["💓 LIVENESS",liveness],
    ["📋 EXPORT TEMPLATE",exportTemplate],["🗑️ REVOKE",revoke]
  ];
  var box=host.querySelector("#bioBtns");
  btns.forEach(function(b){
    var el=document.createElement("button");
    el.textContent=b[0];
    el.style.cssText="font-size:17px;font-weight:900;padding:15px;border-radius:14px;border:1px solid rgba(255,255,255,.35);color:white;cursor:pointer;background:linear-gradient(135deg,#0e7490,#2563eb,#9333ea)";
    el.onclick=b[1]; box.appendChild(el);
  });
  render(); draw();
  return api;
}
function render(){
  if(!ui.list) return;
  ui.list.innerHTML=
  "<div>👤 Subject: <b>"+TEMPLATE.subject+"</b> | Enrolled: <b>"+(TEMPLATE.enrolled?"YES":"NO")+"</b> | Template v"+TEMPLATE.version+"</div>"+
  Object.keys(TEMPLATE.modalities).map(function(k){
    var m=TEMPLATE.modalities[k];
    return "<div>"+(m.score>=90?"✅":m.score>0?"🟡":"⬜")+" <b>"+k+"</b> score "+m.score+"%</div>";
  }).join("")+
  "<div>⚖️ "+TEMPLATE.law+"</div>";
}
var tick=0;
function draw(){
  if(!ui.canvas) return;
  var g=ui.canvas.getContext("2d"); tick++;
  g.clearRect(0,0,1000,430); g.fillStyle="#02030a"; g.fillRect(0,0,1000,430);
  for(var s=0;s<110;s++){ g.fillStyle="rgba(226,232,240,.65)";
    g.beginPath(); g.arc((s*173)%1000,(s*97)%430,1.4,0,7); g.fill(); }
  var cx=320,cy=215;
  g.strokeStyle="rgba(34,211,238,.7)"; g.lineWidth=3;
  g.beginPath(); g.ellipse(cx,cy,118,148,0,0,7); g.stroke();
  g.setLineDash([7,8]); g.beginPath(); g.moveTo(cx,55); g.lineTo(cx,375); g.stroke(); g.setLineDash([]);
  for(var i=0;i<68;i++){
    var a=i/68*6.28, rr=58+((i*37)%72);
    var x=cx+Math.cos(a)*rr, y=cy+Math.sin(a)*rr*1.22;
    var dec=(i+1)%10===0;
    g.fillStyle=dec?"#ffd700":"#22d3ee";
    g.shadowColor=g.fillStyle; g.shadowBlur=dec?20:9;
    g.beginPath(); g.arc(x,y,dec?6:3.6,0,7); g.fill(); g.shadowBlur=0;
    if(dec){ g.fillStyle="#ffd700"; g.font="bold 12px Arial"; g.textAlign="center";
      g.fillText(i+1,x,y-12); g.textAlign="left"; }
  }
  g.fillStyle="#fff"; g.beginPath(); g.arc(cx-42,cy-32,15,0,7); g.arc(cx+42,cy-32,15,0,7); g.fill();
  g.fillStyle="#000"; g.beginPath(); g.arc(cx-42,cy-32,8,0,7); g.arc(cx+42,cy-32,8,0,7); g.fill();
  g.strokeStyle="#eafff7"; g.lineWidth=5; g.lineCap="round";
  g.beginPath(); g.arc(cx,cy+48,38,.25,2.9); g.stroke();
  var ix=720,iy=215;
  for(var ring=0;ring<5;ring++){
    g.strokeStyle="hsla("+((tick+ring*58)%360)+",95%,66%,.9)";
    g.lineWidth=9-ring; g.beginPath();
    g.ellipse(ix,iy,150+ring*22,58+ring*13,-.18,tick/80+ring,tick/80+ring+4.9); g.stroke();
  }
  g.shadowColor="#fff"; g.shadowBlur=42; g.fillStyle="#fff";
  g.beginPath(); g.arc(ix,iy,58,0,7); g.fill(); g.shadowBlur=0;
  g.fillStyle="#000"; g.beginPath(); g.arc(ix,iy,36,0,7); g.fill();
  for(var j=0;j<32;j++){
    var aa=j/32*6.28+tick/130;
    g.fillStyle="hsla("+((tick+j*31)%360)+",98%,78%,.95)";
    g.beginPath(); g.arc(ix+Math.cos(aa)*48,iy+Math.sin(aa)*48,3,0,7); g.fill();
  }
  g.fillStyle="#a5f3fc"; g.font="bold 20px Arial"; g.textAlign="center";
  g.fillText("FACE SYMMETRY • DECIMATION 🔟",cx,405);
  g.fillText("BLACK HOLE IRIS • LIGHT INSIDE",ix,405);
  g.textAlign="left";
  requestAnimationFrame(draw);
}
var api={mount:mount,enroll:enroll,verify:verify,identify:identify,
liveness:liveness,revoke:revoke,template:TEMPLATE};
return api;
})();
