/* ============================================================
   supergenius.js - FULL SCALE VERSION UPGRADE
   Supergenius Core Processor
   Graphics engine + measurement system + picture reader
   ============================================================ */
window.Supergenius = (function(){
var ui={}, canvas, ctx, t=0, raf=null;

var UNITS={
  length:{m:1,km:1000,cm:0.01,mm:0.001,mi:1609.344,ft:0.3048,in:0.0254,ly:9.4607e15,au:1.496e11,pc:3.0857e16},
  mass:{kg:1,g:0.001,lb:0.453592,oz:0.0283495,t:1000},
  time:{s:1,min:60,h:3600,day:86400,year:31557600},
  speed:{mps:1,kph:0.277778,mph:0.44704,c:299792458},
  data:{bit:1,B:8,KB:8000,MB:8000000,GB:8000000000,TB:8000000000000}
};
var customUnits=JSON.parse(localStorage.getItem("abotCustomUnits")||"{}");

function say(x){ if(window.Her)Her.speak(x); if(ui.out)ui.out.innerHTML=x; }
function convert(value,from,to,category){
  var table=Object.assign({},UNITS[category]||{},customUnits[category]||{});
  if(!(from in table)||!(to in table)) return null;
  return value*table[from]/table[to];
}
function measure(){
  var v=parseFloat(ui.mValue.value), cat=ui.mCat.value,
      from=ui.mFrom.value.trim(), to=ui.mTo.value.trim();
  var result=convert(v,from,to,cat);
  if(result===null) return say("Holding. Unknown unit. Define it with DEFINE MY UNIT.");
  say("Measurement: "+v+" "+from+" = <b>"+result.toLocaleString(undefined,{maximumSignificantDigits:12})+" "+to+"</b> in "+cat+".");
  if(window.Her)Her.sendStreaks(10);
}
function defineUnit(){
  var cat=ui.mCat.value, name=ui.mFrom.value.trim(),
      base=parseFloat(ui.mValue.value);
  if(!name||isNaN(base)) return say("Holding. Type unit name in From, base value in Value.");
  customUnits[cat]=customUnits[cat]||{};
  customUnits[cat][name]=base;
  localStorage.setItem("abotCustomUnits",JSON.stringify(customUnits));
  say("Custom unit encoded. 1 "+name+" = "+base+" base "+cat+" units. A bot measures your way now, Jack.");
}
function tempConvert(){
  var v=parseFloat(ui.mValue.value), from=ui.mFrom.value.trim().toUpperCase(),
      to=ui.mTo.value.trim().toUpperCase(), c;
  if(from==="C")c=v; else if(from==="F")c=(v-32)*5/9; else if(from==="K")c=v-273.15;
  else return say("Holding. Temperature units C, F, K.");
  var out=to==="C"?c:to==="F"?c*9/5+32:c+273.15;
  say("Temperature: "+v+" degrees "+from+" = <b>"+out.toFixed(4)+" degrees "+to+"</b>.");
}
function draw(){
  if(!ctx)return;
  t+=0.008;
  var w=canvas.width,h=canvas.height,cx=w/2,cy=h/2;
  ctx.fillStyle="#020617"; ctx.fillRect(0,0,w,h);
  for(var i=0;i<220;i++){
    var sx=(i*97.3)%w, sy=(i*57.7)%h;
    ctx.fillStyle="hsla("+((i*37+t*40)%360)+",100%,"+(65+30*Math.sin(t*3+i))+"%,0.9)";
    ctx.beginPath(); ctx.arc(sx,sy,1.4,0,7); ctx.fill();
  }
  var grad=ctx.createRadialGradient(cx-40,cy-50,10,cx,cy,150);
  grad.addColorStop(0,"#ffffff");
  grad.addColorStop(0.25,"hsl("+((t*60)%360)+",100%,65%)");
  grad.addColorStop(0.65,"hsl("+(((t*60)+140)%360)+",100%,45%)");
  grad.addColorStop(1,"#020617");
  ctx.fillStyle=grad;
  ctx.beginPath(); ctx.arc(cx,cy,118+8*Math.sin(t*2),0,7); ctx.fill();
  ctx.strokeStyle="hsla("+((t*90)%360)+",100%,75%,0.85)";
  ctx.lineWidth=5;
  ctx.beginPath(); ctx.ellipse(cx,cy,205,52,-0.35,0,7); ctx.stroke();
  ctx.strokeStyle="rgba(255,255,255,0.35)"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.ellipse(cx,cy,235,64,-0.35,0,7); ctx.stroke();
  for(var j=0;j<36;j++){
    var a=t*1.4+j*(Math.PI*2/36);
    ctx.strokeStyle="hsla("+((j*10+t*80)%360)+",100%,70%,0.55)";
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(a)*130,cy+Math.sin(a)*130);
    ctx.lineTo(cx+Math.cos(a)*175,cy+Math.sin(a)*175);
    ctx.stroke();
  }
  ctx.fillStyle="#eafff7"; ctx.font="900 22px Arial"; ctx.textAlign="center";
  ctx.fillText("SUPERGENIUS CORE",cx,38);
  raf=requestAnimationFrame(draw);
}
function readPicture(file){
  if(!file)return;
  var img=new Image();
  img.onload=function(){
    var c=document.createElement("canvas");
    var scale=Math.min(1,320/img.width);
    c.width=Math.max(1,Math.round(img.width*scale));
    c.height=Math.max(1,Math.round(img.height*scale));
    var g=c.getContext("2d"); g.drawImage(img,0,0,c.width,c.height);
    var data=g.getImageData(0,0,c.width,c.height).data;
    var colors={}, bright=0, edge=0, ink=0, total=c.width*c.height;
    var minX=c.width,minY=c.height,maxX=0,maxY=0;
    for(var y=0;y<c.height;y++)for(var x=0;x<c.width;x++){
      var i=(y*c.width+x)*4,r=data[i],gg=data[i+1],b=data[i+2];
      var lum=(r+gg+b)/3; bright+=lum;
      var key=Math.round(r/32)*32+","+Math.round(gg/32)*32+","+Math.round(b/32)*32;
      colors[key]=(colors[key]||0)+1;
      if(lum<210){ink++; if(x<minX)minX=x; if(x>maxX)maxX=x; if(y<minY)minY=y; if(y>maxY)maxY=y;}
      if(x>0){var p=i-4; if(Math.abs(lum-(data[p]+data[p+1]+data[p+2])/3)>42)edge++;}
    }
    var top=Object.keys(colors).sort(function(a,b){return colors[b]-colors[a];}).slice(0,5);
    var inkPct=(ink/total*100), edgePct=(edge/total*100);
    var bw=Math.max(0,maxX-minX), bh=Math.max(0,maxY-minY);
    var shape=bw>bh*1.5?"wide / landscape form":bh>bw*1.5?"tall / vertical form":"balanced / central form";
    var complexity=Math.min(100,Math.round(edgePct*4+top.length*6));
    ui.preview.src=URL.createObjectURL(file);
    ui.preview.style.display="block";
    say("<b>Supergenius picture reading</b><br>"+
      "Size: "+img.width+" x "+img.height+" px<br>"+
      "Form: "+shape+" | ink coverage "+inkPct.toFixed(1)+"%<br>"+
      "Brightness: "+(bright/total).toFixed(0)+"/255 | edge detail "+edgePct.toFixed(1)+"%<br>"+
      "Complexity score: <b>"+complexity+"/100</b><br>"+
      "Dominant colors RGB: "+top.join(" - ")+"<br>"+
      "Reading: "+(inkPct<8?"sparse line drawing, much negative space.":
        inkPct<35?"structured drawing, clear forms against ground.":
        "dense filled work, heavy color field."));
    if(window.Her)Her.sendStreaks(18);
  };
  img.src=URL.createObjectURL(file);
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#4c1d95,#020617 72%);border:1px solid rgba(167,139,250,0.7);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">SUPERGENIUS CORE - FULL SCALE UPGRADE</h2>'+
  '<p style="text-align:center;font-size:18px">Graphics engine - measurement any way - picture reader - hyperintelligent processor</p>'+
  '<canvas id="sgCanvas" width="920" height="420" style="width:100%;border-radius:18px;border:1px solid rgba(255,255,255,0.3)"></canvas>'+
  '<h3>Full Measurement System</h3>'+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px">'+
  '<input id="mValue" type="number" value="1" style="font-size:18px;padding:12px;border-radius:12px">'+
  '<select id="mCat" style="font-size:18px;padding:12px;border-radius:12px"><option>length</option><option>mass</option><option>time</option><option>speed</option><option>data</option></select>'+
  '<input id="mFrom" value="mi" placeholder="from" style="font-size:18px;padding:12px;border-radius:12px">'+
  '<input id="mTo" value="km" placeholder="to" style="font-size:18px;padding:12px;border-radius:12px">'+
  '</div>'+
  '<p style="font-size:15px">Units: length m km cm mm mi ft in ly au pc - mass kg g lb oz t - time s min h day year - speed mps kph mph c - data bit B KB MB GB TB - temp C F K</p>'+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px">'+
  '<button id="mBtn" style="font-size:17px;font-weight:900;padding:15px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#059669,#2563eb)">MEASURE</button>'+
  '<button id="tBtn" style="font-size:17px;font-weight:900;padding:15px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#ea580c,#9333ea)">TEMPERATURE</button>'+
  '<button id="dBtn" style="font-size:17px;font-weight:900;padding:15px;border-radius:14px;border:0;color:white;cursor:pointer;background:linear-gradient(135deg,#ca8a04,#ff2e88)">DEFINE MY UNIT</button>'+
  '</div>'+
  '<h3>Picture Reader - your drawings</h3>'+
  '<input id="pic" type="file" accept="image/*" style="font-size:17px;width:100%">'+
  '<img id="preview" style="display:none;width:100%;border-radius:16px;margin-top:12px">'+
  '<div id="sgOut" style="font-size:18px;line-height:1.6;background:rgba(0,0,0,0.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '</div>';
  canvas=host.querySelector("#sgCanvas"); ctx=canvas.getContext("2d");
  ui.out=host.querySelector("#sgOut"); ui.preview=host.querySelector("#preview");
  ui.mValue=host.querySelector("#mValue"); ui.mCat=host.querySelector("#mCat");
  ui.mFrom=host.querySelector("#mFrom"); ui.mTo=host.querySelector("#mTo");
  host.querySelector("#mBtn").onclick=measure;
  host.querySelector("#tBtn").onclick=tempConvert;
  host.querySelector("#dBtn").onclick=defineUnit;
  host.querySelector("#pic").onchange=function(e){readPicture(e.target.files[0]);};
  if(raf)cancelAnimationFrame(raf); draw();
  say("Supergenius Core online. Graphics rendering, measurement encoded, picture reader ready. Upload a drawing, Jack.");
  return api;
}
var api={mount:mount,convert:convert,readPicture:readPicture,units:UNITS};
return api;
})();
