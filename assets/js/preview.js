/* Lock and home screen preview, drawn from the same canvas that gets set or exported. */
(function(){
var root=document.documentElement,cv=document.getElementById("preview");if(!cv)return;
addEventListener("pointerdown",function(){root.classList.add("pointer")},true);
addEventListener("keydown",function(){root.classList.remove("pointer")},true);
var T={en:["Preview","Lock","Home"],ar:["معاينة","القفل","الرئيسية"]};
var d=document.createElement("dialog");d.id="wpDlg";d.addEventListener("cancel",function(e){e.preventDefault();shut()});document.body.appendChild(d);
function lang(){return root.lang==="ar"?"ar":"en"}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function seg(on){var s=el("div","wp-seg");T[lang()].forEach(function(n,i){var b=el("button",null,n);b.type="button";b.setAttribute("aria-pressed",i===on);b.onclick=function(){i?show(i):shut()};s.appendChild(b)});return s}
function shut(){d.classList.add("out");setTimeout(function(){d.classList.remove("out");d.close()},180)}
function icons(n){var g=el("div","wp-grid");while(n--)g.appendChild(el("i"));return g}
var phone,wall,layers,head;
function build(){
  phone=el("div","wp-phone");wall=el("canvas");
  var now=new Date(),loc=lang()==="ar"?"ar-AE":"en-GB";
  var date=now.toLocaleDateString(loc,{weekday:"long",day:"numeric",month:"long"}),time=now.toLocaleTimeString(loc,{hour:"2-digit",minute:"2-digit",hour12:false});
  var lock=el("div","wp-ui"),home=el("div","wp-ui"),card=el("div","wp-card"),dock=el("div","wp-dock");
  lock.append(el("div",null,date),el("div","wp-time",time));card.append(el("strong",null,time),el("div",null,date));dock.appendChild(icons(4));home.append(card,icons(12),dock);
  layers=[lock,home];phone.append(wall,lock,home);head=el("div");d.dir=lang()==="ar"?"rtl":"ltr";d.replaceChildren(head,phone);
}
function paint(src){
  var a=Math.min(screen.width,screen.height)/Math.max(screen.width,screen.height);
  var r=window.WalloraBridge||matchMedia("(pointer: coarse)").matches?a:9/19.5;
  phone.style.setProperty("--r",r);wall.height=1100;wall.width=Math.round(1100*r);
  var w=src.naturalWidth||src.width,h=src.naturalHeight||src.height,s=Math.max(wall.width/w,wall.height/h);
  wall.getContext("2d").drawImage(src,(wall.width-w*s)/2,(wall.height-h*s)/2,w*s,h*s);
}
function show(mode,src){
  if(!d.open){build();paint(src||cv);d.showModal()}
  var s=seg(mode);head.replaceChildren(s);
  requestAnimationFrame(function(){requestAnimationFrame(function(){layers.forEach(function(l,i){l.classList.toggle("on",i===mode-1)})})});
}
var ph0=0,ph=document.getElementById("phDialog");
if(ph)new MutationObserver(function(){var i=ph.querySelector("img");if(!ph.open||!i||ph.querySelector(".wp-peek"))return;var b=el("button","btn small wp-peek",lang()==="ar"?"القفل / الرئيسية":"Lock / Home");b.type="button";b.onclick=function(){show(1,i)};i.after(b)}).observe(ph,{attributes:true,childList:true,subtree:true});
window.walloraPeek=function(img){show(1,img)};
var bar=seg(0),stage=cv.parentNode.parentNode;stage.after(bar);
new MutationObserver(function(){var n=seg(0);bar.replaceWith(n);bar=n}).observe(root,{attributes:true,attributeFilter:["lang"]});
})();
