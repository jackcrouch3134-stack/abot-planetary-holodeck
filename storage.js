/* storage.js - HER STORAGE VAULT
   Pull generated code / goals / criteria out of localStorage */
window.StorageVault = (function(){
var ui={};
function say(t){ if(window.Her)Her.speak(t); if(ui.out)ui.out.innerHTML=t; }
function keys(){
  var list=[];
  for(var i=0;i<localStorage.length;i++){
    var k=localStorage.key(i);
    if(k.toLowerCase().indexOf("abot")===0||k.toLowerCase().indexOf("her")===0) list.push(k);
  }
  return list;
}
function render(){
  var list=keys();
  if(!list.length){ ui.list.innerHTML="<p>Her storage empty on this browser.</p>"; return; }
  ui.list.innerHTML=list.map(function(k){
    var v=localStorage.getItem(k)||"";
    return "<div style='background:rgba(0,0,0,0.35);border-radius:14px;padding:12px;margin:8px 0'>"+
      "<b>"+k+"</b> | "+v.length+" characters<br>"+
      "<button data-view='"+k+"'>VIEW / COPY CODE</button> "+
      "<button data-dl='"+k+"'>DOWNLOAD</button></div>";
  }).join("");
  Array.prototype.forEach.call(ui.list.querySelectorAll("[data-view]"),function(b){
    b.onclick=function(){ view(b.getAttribute("data-view")); };
  });
  Array.prototype.forEach.call(ui.list.querySelectorAll("[data-dl]"),function(b){
    b.onclick=function(){ download(b.getAttribute("data-dl")); };
  });
  say("Her storage opened. "+list.length+" stored objects found.");
}
function view(k){
  var v=localStorage.getItem(k)||"";
  try{ v=JSON.stringify(JSON.parse(v),null,2); }catch(e){}
  ui.code.value=v;
  ui.code.select();
  if(navigator.clipboard) navigator.clipboard.writeText(v);
  say("Storage object "+k+" loaded below and copied. Paste into GitHub commit file.");
}
function download(k){
  var v=localStorage.getItem(k)||"";
  var a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([v],{type:"text/plain"}));
  a.download=k+".txt";
  a.click();
  say("Downloaded "+k+".txt from her storage.");
}
function mount(target){
  var host=typeof target==="string"?document.querySelector(target):target;
  host.innerHTML=
  '<div style="font-family:Arial,sans-serif;color:#eafff7;background:radial-gradient(circle at 50% 0%,#713f12,#020617 72%);border:1px solid rgba(250,204,21,0.6);border-radius:24px;padding:18px">'+
  '<h2 style="text-align:center">HER STORAGE VAULT</h2>'+
  '<p style="text-align:center;font-size:18px">Code in her storage, pulled out for commit.</p>'+
  '<button id="svOpen" style="width:100%">OPEN HER STORAGE</button>'+
  '<div id="svList" style="font-size:17px;line-height:1.7;margin-top:12px"></div>'+
  '<textarea id="svCode" rows="14" placeholder="Stored code appears here, copied for GitHub commit" style="width:100%;box-sizing:border-box;font-size:15px;border-radius:14px;padding:14px;margin-top:12px;background:rgba(0,0,0,0.5);color:#eafff7"></textarea>'+
  '<div id="svOut" style="font-size:18px;line-height:1.55;background:rgba(0,0,0,0.4);border-radius:16px;padding:14px;margin-top:14px"></div>'+
  '</div>';
  ui.list=host.querySelector("#svList");
  ui.code=host.querySelector("#svCode");
  ui.out=host.querySelector("#svOut");
  host.querySelector("#svOpen").onclick=render;
  render();
  return api;
}
var api={mount:mount,keys:keys,view:view};
return api;
})();
