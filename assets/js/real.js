"use strict";
/* Real photos inside the generator: a photo is state.real={id,fx,sig}. Any new style, palette or seed leaves photo mode. */
(function(){
var P=window.WALLORA_PHOTOS||[],F=window.WALLORA_FULL=window.WALLORA_FULL||{},IMG={},recent=[],recentCats=[],mode="all",cat="all",open=false;
try{mode=localStorage.getItem("wallora-mode")||"all"}catch(e){}
var ENG={vice:"cities",aurora:"sky",islamic:"architecture",waves:"water",dunes:"nature",geometric:"abstract",facets:"abstract",bloom:"flowers",particles:"space",topo:"nature",synthcity:"cities",marble:"abstract",bauhaus:"abstract",fractal:"abstract",borealis:"sky",calligraphy:"abstract"};
var C={all:["All","الكل"],nature:["Nature","الطبيعة"],sky:["Sky","السماء"],space:["Space","الفضاء"],animals:["Animals","الحيوانات"],water:["Water","الماء"],flowers:["Flowers","الزهور"],architecture:["Architecture","العمارة"],planes:["Planes","الطائرات"],cities:["Cities","المدن"],abstract:["Abstract","تجريدي"]};
var W={all:["All","الكل"],real:["Real","حقيقية"],gen:["Generated","مولّدة"],enh:["Enhance","تحسين"],grad:["Clock gradient","تدرّج الساعة"],blur:["Clock blur","تمويه الساعة"],tint:["Palette tint","صبغة اللوحة"],dark:["Darken","تعتيم"],cred:["Photo credits","حقوق الصور"],close:["Close","إغلاق"],by:["by","تصوير"],ai:["AI-generated","مولّدة بالذكاء الاصطناعي"],none:["No real photos here yet.","لا توجد صور حقيقية هنا بعد."],fail:["Could not load the photo.","تعذّر تحميل الصورة."],edit:["Edit text","تعديل النص"],done:["Done","تم"],dev:["Size","المقاس"],me:["This device","هذا الجهاز"],
 orig:["Original","الأصلية"],vivid:["Vivid","حيوي"],warm:["Warm","دافئ"],cool:["Cool","بارد"],mono:["Mono","أبيض وأسود"],sepia:["Sepia","سيبيا"],fade:["Fade","باهت"],
 bri:["Brightness","السطوع"],con:["Contrast","التباين"],sat:["Saturation","التشبّع"],warmth:["Warmth","الدفء"],vig:["Vignette","تظليل الحواف"],grain:["Grain","حبيبات"],bgblur:["Blur background","تمويه الخلفية"],black:["AMOLED black","أسود AMOLED"],
 duo:["Duotone","ثنائي اللون"],off:["Off","بدون"],reset:["Reset","إعادة ضبط"],filters:["Filters","المرشحات"],more:["More sliders","منزلقات أخرى"]};
function tx(k){return (W[k]||C[k])[lang==="ar"?1:0]}
function sig(){return state.style+"|"+state.palette+"|"+state.seed}
/* filter settings: [min,max] per slider; missing values (older saves) mean off */
var RANGE={bri:[-50,50],con:[-50,50],sat:[-100,100],warm:[-100,100],sepia:[0,100],fade:[0,100],vig:[0,100],grain:[0,100],bgblur:[0,100],black:[0,100],dark:[0,60]};
var LOOK=["bri","con","sat","warm","sepia","fade","duo"];
var PRESETS={orig:{},vivid:{sat:35,con:15},warm:{warm:45,sat:8},cool:{warm:-45},mono:{sat:-100,con:8},sepia:{sepia:100},fade:{fade:60,sat:-15,con:-8}};
function defaults(){var o={grad:true,blur:false,tint:false,duo:""};Object.keys(RANGE).forEach(function(k){o[k]=0});return o}
/* in place, so history and favorites keep the same object */
function clean(fx){Object.keys(RANGE).forEach(function(k){fx[k]=clampNum(fx[k],0,RANGE[k][0],RANGE[k][1])});
 ["grad","blur","tint"].forEach(function(k){fx[k]=!!fx[k]});if(!fx.duo||!paletteObj(fx.duo))fx.duo="";return fx}
function cur(){var r=state&&state.real;if(!r||r.sig!==sig())return null;var p=P.filter(function(x){return x.id===r.id})[0];if(!p)return null;
 if(!r.fx||typeof r.fx!=="object")r.fx=defaults();return{p:p,fx:clean(r.fx)}}
/* full photos kept in memory, oldest first; the one on screen is never released */
var used=[],MAX_FULL=6;
function keep(id){used=used.filter(function(x){return x!==id});used.push(id);var c=cur(),on=c&&c.p.id;
 while(used.length>MAX_FULL){var old=used.splice(used[0]===on?1:0,1)[0];delete IMG[old];delete F[old]}}
function need(p){if(IMG[p.id]){if(IMG[p.id].width)keep(p.id);return}IMG[p.id]={};
 function fail(){delete IMG[p.id];toast(tx("fail"),true)}
 function img(){var i=new Image();i.onload=function(){IMG[p.id]=i;keep(p.id);renderPreview()};i.onerror=fail;i.src=F[p.id]}
 if(F[p.id])return img();var s=document.createElement("script");s.src=p.full;s.onload=function(){s.remove();F[p.id]?img():fail()};s.onerror=function(){s.remove();fail()};document.head.appendChild(s)}
/* resolves once the photo a saved design uses is decoded (at once for generated designs) */
window.walloraPhotoReady=function(st){var c=withState(st,cur);if(!c)return Promise.resolve();need(c.p);
 return new Promise(function(done,fail){var n=0;(function wait(){var i=IMG[c.p.id];if(i&&i.width)done();else if(i&&n++<100)setTimeout(wait,100);else fail()})()})};
function canvasOf(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function lum(r,g,b){return .2126*r+.7152*g+.0722*b}
/* pixel loops, not ctx.filter: Safari's canvas has no filter support */
function boxBlur(c,r){var x=c.getContext("2d"),w=c.width,h=c.height,im=x.getImageData(0,0,w,h),d=im.data,t=new Uint8ClampedArray(d.length);
 function pass(src,dst,len,lines,step,line){for(var l=0;l<lines;l++)for(var ch=0;ch<4;ch++){var o=l*line+ch,sum=0,i;
   for(i=-r;i<=r;i++)sum+=src[o+Math.min(len-1,Math.max(0,i))*step];
   for(i=0;i<len;i++){dst[o+i*step]=sum/(2*r+1);sum+=src[o+Math.min(len-1,i+r+1)*step]-src[o+Math.max(0,i-r)*step]}}}
 for(var n=0;n<3;n++){pass(d,t,w,h,4,w*4);pass(t,d,h,w,w*4,4)}x.putImageData(im,0,0)}
/* no subject detection: the middle stays sharp and the surroundings blur */
function bgBlur(x,w,h,amount){var k=360/Math.max(w,h),a=canvasOf(Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k)));
 var ax=a.getContext("2d");ax.imageSmoothingQuality="high";ax.drawImage(x.canvas,0,0,a.width,a.height);boxBlur(a,Math.max(1,Math.round(amount/100*9)));
 var b=canvasOf(w,h),y=b.getContext("2d");y.imageSmoothingQuality="high";y.drawImage(a,0,0,w,h);
 y.globalCompositeOperation="destination-in";y.translate(w/2,h/2);y.scale(w/2,h/2);
 var g=y.createRadialGradient(0,0,.35,0,0,.9);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"#000");y.fillStyle=g;y.fillRect(-1,-1,2,2);
 x.globalAlpha=Math.min(1,amount/25);x.drawImage(b,0,0);x.globalAlpha=1}
function adjust(x,w,h,fx){
 if(!(fx.bri||fx.con||fx.sat||fx.warm||fx.sepia||fx.fade||fx.vig||fx.grain||fx.duo))return;
 var im=x.getImageData(0,0,w,h),d=im.data,con=1+fx.con/100,sat=1+fx.sat/100,sp=fx.sepia/100,fd=fx.fade/100,vg=fx.vig/100,
  gr=fx.grain*.6,unit=1080/Math.min(w,h),lo,hi;
 if(fx.duo){var cs=paletteObj(fx.duo).colors.map(hexRgb).sort(function(a,b){return lum.apply(0,a)-lum.apply(0,b)});lo=cs[0];hi=cs[cs.length-2]}
 for(var py=0,i=0;py<h;py++)for(var px=0;px<w;px++,i+=4){
  var r=(d[i]+fx.bri*1.5-128)*con+128,g=(d[i+1]+fx.bri*1.5-128)*con+128,b=(d[i+2]+fx.bri*1.5-128)*con+128,l=lum(r,g,b);
  r=l+(r-l)*sat+fx.warm*.35;g=l+(g-l)*sat;b=l+(b-l)*sat-fx.warm*.35;
  if(sp){l=lum(r,g,b);r+=(l*1.07+18-r)*sp;g+=(l*.95+6-g)*sp;b+=(l*.74-b)*sp}
  if(lo){l=Math.min(1,Math.max(0,lum(r,g,b)/255));r=lo[0]+(hi[0]-lo[0])*l;g=lo[1]+(hi[1]-lo[1])*l;b=lo[2]+(hi[2]-lo[2])*l}
  if(fd){r=r*(1-.25*fd)+48*fd;g=g*(1-.25*fd)+48*fd;b=b*(1-.25*fd)+48*fd}
  if(vg){var dx=(px/w-.5)*2,dy=(py/h-.5)*2,e=Math.min(1,Math.max(0,((dx*dx+dy*dy)/2-.15)/.85)),m=1-vg*e*e*(3-2*e);r*=m;g*=m;b*=m}
  if(gr){/* seeded by position, sized to the image: no flicker, export matches preview */
   var n=Math.imul((px*unit|0)+1,374761393)^Math.imul((py*unit|0)+1,668265263);n=Math.imul(n^(n>>>13),1274126177);n=(((n^(n>>>16))>>>0)/4294967295-.5)*gr;r+=n;g+=n;b+=n}
  d[i]=r;d[i+1]=g;d[i+2]=b}
 x.putImageData(im,0,0)}
/* AMOLED: shadows below the threshold become true black, with a soft shoulder */
function crush(x,w,h,amount){var t=amount*.64,im=x.getImageData(0,0,w,h),d=im.data;
 for(var i=0;i<d.length;i+=4){var l=lum(d[i],d[i+1],d[i+2]);if(l>=2*t)continue;var e=Math.max(0,(l-t)/t),m=e*e*(3-2*e);d[i]*=m;d[i+1]*=m;d[i+2]*=m}
 x.putImageData(im,0,0)}
function paint(x,w,h,img,fx){var s=Math.max(w/img.width,h/img.height),sw=w/s,sh=h/s;x.save();x.imageSmoothingQuality="high";
 x.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,w,h);
 if(fx.bgblur)bgBlur(x,w,h,fx.bgblur);
 adjust(x,w,h,fx);
 if(fx.blur){var a=canvasOf(24,Math.round(24*h/w));a.getContext("2d").drawImage(x.canvas,0,0,a.width,a.height);
  var b=canvasOf(w,Math.round(h*.4)),y=b.getContext("2d");y.imageSmoothingQuality="high";y.drawImage(a,0,0,w,h);
  var f=y.createLinearGradient(0,0,0,b.height);f.addColorStop(.55,"#000");f.addColorStop(1,"transparent");y.globalCompositeOperation="destination-in";y.fillStyle=f;y.fillRect(0,0,w,b.height);x.drawImage(b,0,0)}
 if(fx.tint){x.globalCompositeOperation="soft-light";x.globalAlpha=.6;x.fillStyle=colors()[0];x.fillRect(0,0,w,h);x.globalCompositeOperation="source-over";x.globalAlpha=1}
 if(fx.grad){var g=x.createLinearGradient(0,0,0,h*.45);g.addColorStop(0,"rgba(0,0,0,.6)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,w,h*.45)}
 x.fillStyle="rgba(0,0,0,"+(fx.dark||0)/100+")";x.fillRect(0,0,w,h);
 if(fx.black)crush(x,w,h,fx.black);x.restore()}
var layers=[];
function cached(ctx,w,h,c,img){if(w*h>2e6)return paint(ctx,w,h,img,c.fx);
 var key=[c.p.id,w,h,JSON.stringify(c.fx),c.fx.tint?colors()[0]:""].join("|"),hit=layers.filter(function(l){return l.key===key})[0];
 if(!hit){hit={key:key,cv:canvasOf(w,h)};paint(hit.cv.getContext("2d"),w,h,img,c.fx);layers.unshift(hit);layers.length=Math.min(layers.length,3)}
 ctx.drawImage(hit.cv,0,0)}
var oRender=render,oSurprise=surprise,oHash=scheduleHash,oShare=shareLink,oRoll=rollColors,oMeta=updateMeta,oStrip=thumbStrip;
render=function(ctx,w,h){var c=cur();if(!c)return oRender(ctx,w,h);var i=IMG[c.p.id];if(i&&i.width){keep(c.p.id);cached(ctx,w,h,c,i);return drawTextOverlay(ctx,w,h,colors())}need(c.p);ctx.fillStyle="#111";ctx.fillRect(0,0,w,h)};
scheduleHash=function(){if(!cur())oHash()};
/* photos share style/palette/seed, so the id keeps history and favorites apart */
var oCode=settingsCode;settingsCode=function(){var c=cur();if(!c)return oCode();var d=defaults(),diff=Object.keys(d).filter(function(k){return c.fx[k]!==d[k]}).map(function(k){return k+"="+c.fx[k]});
 return oCode()+"|real:"+c.p.id+(diff.length?"|"+diff.join(","):"")};
shareLink=function(){return cur()?SITE_URL:oShare()};
rollColors=function(){if(cur()){open=!open;info()}else oRoll()};
function pool(){return P.filter(function(p){return cat==="all"||p.category===cat})}
function engines(){return Object.keys(ENG).filter(function(k){return cat==="all"||ENG[k]===cat})}
function real(list,boot){var fresh=list.filter(function(p){return recent.indexOf(p.id)<0});if(!fresh.length)fresh=list;
 var cats=fresh.map(function(p){return p.category}).filter(function(c,i,a){return a.indexOf(c)===i}),
  age=function(c){var i=recentCats.indexOf(c);return i<0?99:i},old=Math.max.apply(null,cats.map(age)),
  c=pickOne(cats.filter(function(c){return age(c)===old})),p=pickOne(fresh.filter(function(p){return p.category===c}));
 recentCats=[c].concat(recentCats.filter(function(x){return x!==c}));
 recent.push(p.id);recent=recent.slice(-Math.min(20,list.length-1)||-1);if(!boot)pushUndo("actSurprise");
 state.photoOn=false;state.real={id:p.id,sig:sig(),fx:defaults()};need(p);renderPreview();markBatchStale();
 (function wait(n){var i=IMG[p.id];if(i&&i.width){if(!boot)pushHistory()}else if(i&&n<100)setTimeout(function(){wait(n+1)},100)})(0)}
surprise=function(a){var r=pool(),g=engines();
 if(mode==="real"&&!r.length){toast(tx("none"));return}
 if(r.length&&(mode==="real"||(mode==="all"&&(!g.length||Math.random()<.5))))return real(r);
 delete state.real;
 /* the picker filters by these, so the first frame is already in the category */
 window.surpriseEngines=cat==="all"?null:g;window.surpriseCats=ENG;oSurprise(a)};
/* the next Surprise recipe as a design, without touching the one on screen; all categories */
window.walloraRecipeState=function(){var a=window.surpriseEngines,c=window.surpriseCats;
 window.surpriseEngines=null;window.surpriseCats=ENG;var r=surprisePick();window.surpriseEngines=a;window.surpriseCats=c;
 var s=surpriseApply(clone(state),r);delete s.real;s.text="";return s};
function btn(t,fn,on){var b=document.createElement("button");b.type="button";b.className="btn small";b.textContent=t;b.onclick=fn;if(on!==undefined)b.setAttribute("aria-pressed",on);return b}
function row(box){var d=document.createElement("div");d.className="row";box.appendChild(d);return d}
function link(t,u){var a=document.createElement("a");a.textContent=t;if(/^https:\/\//.test(u)){a.href=u;a.target="_blank";a.rel="noopener"}return a}
function credit(p){var s=document.createElement("span");if(p.ai){s.textContent=tx("ai")+" · "+p.title+" · "+p.source;return s}
 s.append(link(p.title,p.page)," "+tx("by")+" ",link(p.photographer,p.profile)," · "+p.source+" · ",link(p.license,p.licenseUrl));return s}
function bar(){var box=$("rxBar"),sl=box.children[1]?box.children[1].scrollLeft:0,had=box.contains(document.activeElement)&&document.activeElement.textContent;box.textContent="";var m=row(box);m.className="row mode";
 ["all","real","gen"].forEach(function(k){m.appendChild(btn(tx(k),function(){mode=k;fade();try{localStorage.setItem("wallora-mode",k)}catch(e){}
  window.walloraPick&&walloraPick(k);if(k==="gen")delete state.real;cat="all";bar();if(k==="real"&&pool().length)real(pool());else renderPreview()},mode===k))});
 var c=row(box);c.className="row cats";Object.keys(C).forEach(function(k){var has=k==="all"||(mode!=="gen"&&P.some(function(p){return p.category===k}))||(mode!=="real"&&Object.keys(ENG).some(function(e){return ENG[e]===k}));
  if(has)c.appendChild(btn(tx(k),function(){cat=k;bar();surprise()},cat===k))});
 if(had)[].some.call(box.querySelectorAll("button"),function(b){if(b.textContent===had){b.focus();return true}});
 c.scrollLeft=sl;
 $("randomBtn").hidden=mode==="real"}
var last="";
function sheet(c){var d=$("rxSheet");d.textContent="";d.dir=lang==="ar"?"rtl":"ltr";
 if(c){var h=document.createElement("h2");h.textContent=c.p.title;d.append(h,credit(c.p))}
 var t2=document.createElement("h3");t2.textContent=tx("cred");d.appendChild(t2);P.forEach(function(p){row(d).appendChild(credit(p))});
 var x=btn(tx("close"),function(){d.close()});x.className+=" sheet-close";d.prepend(x);d.showModal();d.scrollTop=0}
/* this device first, then every screen size; social formats stay in Generated */
function screenSize(){var d=window.devicePixelRatio||1,a=Math.round(screen.width*d),b=Math.round(screen.height*d),w=Math.min(a,b),h=Math.max(a,b);
 if(!matchMedia("(pointer: coarse)").matches){w=a;h=b}
 var near=SIZES.filter(function(s){return Math.abs(s.w-w)<=4&&Math.abs(s.h-h)<=4&&s.cat!=="social"})[0];return{w:w,h:h,near:near}}
function devices(){var s=$("deviceSelect"),me=screenSize(),ar=lang==="ar";s.textContent="";
 s.add(new Option(tx("me")+" · "+me.w+"×"+me.h,"me"));
 SIZE_CATS.forEach(function(k){if(k.id==="social")return;var g=document.createElement("optgroup");g.label=k[ar?"ar":"en"];
  SIZES.filter(function(z){return z.cat===k.id}).forEach(function(z){g.appendChild(new Option(z[ar?"ar":"en"]+" · "+z.w+"×"+z.h,z.id))});if(g.children.length)s.appendChild(g)});
 var isMe=me.near?state.size===me.near.id:state.size==="custom"&&state.customW===me.w&&state.customH===me.h;
 s.value=isMe?"me":state.size;
 if(s.selectedIndex<0){var z=sizeObj(state.size);s.add(new Option(z[ar?"ar":"en"]+" · "+z.w+"×"+z.h,z.id));s.value=z.id}}
function chrome(c){var on=!!c;
 /* a running animation would hide the photo and its button is hidden, so stop it */
 if(on&&animating)toggleAnimate();
 document.body.classList.toggle("photo-ui",on);
 $("enhanceBtn").innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4"/></svg><span></span>';$("enhanceBtn").lastChild.textContent=tx("enh");$("editTextBtn").textContent="Aa "+tx("edit");$("textCloseBtn").textContent=tx("done");
 $("enhanceBtn").setAttribute("aria-expanded",String(on&&open));$("deviceLabel").textContent=tx("dev");
 var adv=document.querySelector("#controls details.adv>summary");adv.textContent=on?t("recent")+" · "+t("library"):t("customize");
 $("favStrip").closest(".group").classList.toggle("empty",!favorites.length);
 if(on)devices()}
function info(){var c=cur(),box=$("rxInfo");
 chrome(c);
 if(c){$("metaStyle").textContent=c.p.title;$("metaPalette").textContent=C[c.p.category]?tx(c.p.category):""}
 $("preview").setAttribute("aria-label",c?c.p.title:$("preview").getAttribute("aria-label"));
 var k=(c?c.p.id:"")+open+lang;if(k===last)return sync();last=k;box.textContent="";syncers=[];if(!c)return sync();
 var line=document.createElement("div");line.className="credit";
 var who=c.p.ai?document.createElement("span"):link("",c.p.profile);who.className="who";who.textContent=c.p.ai?tx("ai")+" · "+c.p.source:c.p.photographer+" · "+c.p.source;line.appendChild(who);
 if(!c.p.ai){var lic=link(c.p.license,c.p.licenseUrl);lic.className="lic";line.appendChild(lic)}
 var more=btn("ⓘ",function(){sheet(c)});more.setAttribute("aria-label",tx("cred"));line.appendChild(more);box.appendChild(line);
 if(open)panel(box);sync()}
var syncers=[],moreOpen=false;
function fade(){var v=$("preview");if(v.animate&&!prefersReducedMotion)v.animate([{opacity:.55},{opacity:1}],{duration:200,easing:"cubic-bezier(.2,0,0,1)"})}
function edit(fn){var c=cur();if(!c)return;pushUndo("actEdit");fn(c.fx);fade();renderPreview();updateMeta()}
function chips(box,label){var d=row(box);d.className="row chips";d.setAttribute("role","group");d.setAttribute("aria-label",label);return d}
function chip(d,text,on,fn){var b=btn(text,function(){edit(fn)},false);d.appendChild(b);syncers.push(function(fx){b.setAttribute("aria-pressed",String(on(fx)))})}
function slider(box,key,name){var l=document.createElement("label"),n=document.createElement("span"),i=document.createElement("input"),o=document.createElement("output"),held=false;
 l.className="fx-slider";o.dir="ltr";n.textContent=tx(name);i.type="range";i.min=RANGE[key][0];i.max=RANGE[key][1];i.dataset.fx=key;
 i.oninput=function(){var c=cur();if(!c)return;if(!held){pushUndo("actEdit");held=true}c.fx[key]=+i.value;o.textContent=i.value;renderPreview()};
 i.onchange=function(){held=false;updateMeta()};
 l.append(n,i,o);box.appendChild(l);syncers.push(function(fx){i.value=fx[key];o.textContent=fx[key]})}
function panel(box){var p=document.createElement("div");p.className="fx-panel";p.setAttribute("role","group");p.setAttribute("aria-label",tx("filters"));box.appendChild(p);
 var looks=chips(p,tx("filters"));Object.keys(PRESETS).forEach(function(k){var set=PRESETS[k],base=defaults();
  chip(looks,tx(k),function(fx){return LOOK.every(function(n){return fx[n]===(set[n]!==undefined?set[n]:base[n])})},
   function(fx){LOOK.forEach(function(n){fx[n]=set[n]!==undefined?set[n]:base[n]})})});
 ["bri","con","sat"].forEach(function(k){slider(p,k,k)});
 var m=document.createElement("details"),ms=document.createElement("summary");m.className="fx-more";ms.textContent=tx("more");m.appendChild(ms);m.open=moreOpen;m.ontoggle=function(){moreOpen=m.open};p.appendChild(m);
 slider(m,"warm","warmth");["sepia","fade","vig","grain","bgblur","black","dark"].forEach(function(k){slider(m,k,k)});
 var h=document.createElement("h3");h.textContent=tx("duo");p.appendChild(h);var duo=chips(p,tx("duo"));
 [{id:""}].concat(PALETTES).forEach(function(q){chip(duo,q.id?q[lang]:tx("off"),function(fx){return fx.duo===q.id},function(fx){fx.duo=q.id})});
 var t=chips(p,tx("enh"));["grad","blur","tint"].forEach(function(n){chip(t,tx(n),function(fx){return fx[n]},function(fx){fx[n]=!fx[n]})});
 var reset=btn(tx("reset"),function(){edit(function(fx){Object.assign(fx,defaults())})});reset.className+=" fx-reset";p.appendChild(reset)}
function sync(){var c=cur();document.body.classList.toggle("enhancing",!!c&&open);if(c&&open)syncers.forEach(function(f){f(c.fx)})}
updateMeta=function(){oMeta();info()};
thumbStrip=function(box,entries){oStrip.apply(this,arguments);[].forEach.call(box.querySelectorAll("button.main"),function(b,i){var r=entries[i]&&entries[i].state.real;if(!r)return;var p=P.filter(function(x){return x.id===r.id})[0];if(p){b.title=p.title;b.setAttribute("aria-label",p.title)}})};
var bx=document.createElement("div");bx.id="rxInfo";document.querySelector("#previewSection .dock").after(bx);
$("enhanceBtn").onclick=function(){rollColors();
 /* keep the photo on screen while the sliders are used */
 if(open&&matchMedia("(max-width:900px) and (orientation:portrait)").matches)window.scrollBy(0,$("canvasWrap").getBoundingClientRect().top-8)};
$("deviceSelect").onchange=function(){var me=screenSize();pushUndo("actSize");
 if(this.value!=="me")state.size=this.value;else if(me.near)state.size=me.near.id;else{state.size="custom";state.customW=me.w;state.customH=me.h}
 buildSizes();renderPreview();updateFilenamePreview()};
/* text editor: a sheet that leaves the preview visible, so the text can still be dragged */
function textSheet(show){var p=$("textPanel");if(p.hidden===!show)return;p.hidden=!show;document.body.classList.toggle("text-editing",show);
 $("editTextBtn").setAttribute("aria-expanded",String(show));
 if(show){p.scrollTop=0;p.focus({preventScroll:true});$("canvasWrap").scrollIntoView({block:"nearest"});
  if(matchMedia("(max-width:900px) and (orientation:portrait)").matches)window.scrollBy(0,$("canvasWrap").getBoundingClientRect().top-8)}
 else $("editTextBtn").focus({preventScroll:true})}
$("editTextBtn").onclick=function(){textSheet($("textPanel").hidden)};
$("textCloseBtn").onclick=function(){textSheet(false)};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("textPanel").hidden&&!document.querySelector("dialog[open]"))textSheet(false)});
var sh=document.createElement("dialog");sh.id="rxSheet";document.body.appendChild(sh);
document.addEventListener("click",function(e){if(cur()&&e.target.closest("#rollBtn")){e.stopPropagation();rollColors()}},true);
new MutationObserver(function(){bar();info()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
bar();updateMeta();buildFavorites();buildHistory();
if(mode==="real"&&!cur()&&pool().length)real(pool(),true);
})();

/* v3.6 touch feedback: ripple, light haptic, busy state for Set wallpaper */
(function(){
document.addEventListener("pointerdown",function(e){var b=e.target.closest(".btn,.tool-btn,.segmented button");
 if(!b||b.disabled||prefersReducedMotion||!b.animate)return;
 var r=b.getBoundingClientRect(),d=2*Math.max(r.width,r.height),s=document.createElement("span");s.className="ripple";s.setAttribute("aria-hidden","true");
 s.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px";b.appendChild(s);
 s.animate([{transform:"scale(.15)",opacity:.22},{transform:"scale(1)",opacity:0}],{duration:250,easing:"ease-out"}).onfinish=function(){s.remove()}},true);
/* the app shell already vibrates through its bridge */
(function(){var B=window.WalloraBridge,a=document.getElementById("surpriseBtn");if(!B||!B.openAutoSwitch||!a)return;
var b=document.createElement("button");b.type="button";b.className="btn quiet";b.id="autoBtn";
function label(){b.textContent=document.documentElement.lang==="ar"?"التبديل التلقائي":"Auto switch"}label();
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
/* Rotation images are rendered in the background, at screen size, so the settings screen opens at once. */
/* Full-screen renders block for a moment, so unprompted ones wait for the person to pause. */
function quiet(){return new Promise(function(go){(function w(){Date.now()-lastScrollAt>3000?go():setTimeout(w,500)})()})}
var busy=false,again=false,KEY="wallora-rotation",GEN=12;
var RENDER="r4"; /* bump when rendering changes, so saved rotation images are redrawn */
function favKey(){return RENDER+"\n"+favorites.slice(0,12).map(function(f){return f.code}).join("\n")}
function screenFit(s){var d=window.devicePixelRatio||1,a=Math.round(screen.width*d),c=Math.round(screen.height*d);
 s.size="custom";s.customW=Math.min(a,c);s.customH=Math.max(a,c);s.format="jpg";s.exportSS=1;s.photoOn=false;return s}
function make(source,n,st){return window.walloraPhotoReady(st).then(function(){return blobState(st)}).then(function(o){
 return new Promise(function(done,fail){var r=new FileReader();r.onload=function(){B.addRotation(source,n,r.result);done()};r.onerror=fail;r.readAsDataURL(o.blob)})})}
function prepare(fresh){
 if(!B.addRotation)return;
 if(busy){again=again||fresh;return}
 var key=favKey(),saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
 var stale=!saved||saved.indexOf(RENDER+"\n")!==0;
  var doFav=fresh||saved!==key||B.rotationCount("fav")<Math.min(12,favorites.length),doGen=fresh||stale||B.rotationCount("gen")<GEN||!!(B.rotationSpent&&B.rotationSpent());
 if(!doFav&&!doGen)return;
 var fav=doFav?favorites.slice(0,12).map(function(f){return clone(f.state)}):[],gen=[],jobs=[],failed=0;
 if(doGen)for(var i=0;i<GEN;i++)gen.push(window.walloraRecipeState())
 /* alternate, so both sources have an image within the first moments */
 for(var k=0;k<Math.max(fav.length,gen.length);k++){if(fav[k])jobs.push(["fav",k,fav[k]]);if(gen[k])jobs.push(["gen",k,gen[k]])}
 busy=true;
 jobs.reduce(function(chain,j){return chain.then(fresh?yieldFrame:quiet).then(function(){return make(j[0],j[1],screenFit(j[2]))}).catch(function(e){failed++;console.warn("rotation render failed",j[0],j[1],e)})},Promise.resolve())
 .then(function(){busy=false;
  if(doFav){B.trimRotation("fav",fav.length);try{if(!failed)localStorage.setItem(KEY,key)}catch(e){}}
  if(again){again=false;prepare(true)}})}
/* called by the app on resume: only fills what is missing or out of date, and only if a rendered source is chosen */
window.walloraPrepare=function(){if(B.autoSource&&B.autoSource()!==0)prepare(false)};
var N={real:0,gen:1,favs:2,all:3},sent=null;
window.walloraPick=function(k){if(!B.setSource)return;B.setSource(N[k]);if(k!=="real")prepare(false)};
function favPhotos(){var v="";try{v=JSON.parse(localStorage.getItem("wallora-photo-favs")||"[]").map(function(x){return x.id||x}).join()}catch(e){}if(B.setFavPhotos&&v!==sent){sent=v;B.setFavPhotos(v)}}
document.addEventListener("click",function(){setTimeout(favPhotos,50)});favPhotos();
try{if(!localStorage.getItem("wallora-src-v5")){walloraPick(localStorage.getItem("wallora-mode")||"all");localStorage.setItem("wallora-src-v5","1")}}catch(e){}
b.onclick=function(){B.openAutoSwitch();prepare(true)};
setTimeout(window.walloraPrepare,6000);
document.querySelector(".dock-quiet").appendChild(b)})();
document.addEventListener("click",function(e){if(!window.WalloraBridge&&navigator.vibrate&&matchMedia("(pointer: coarse)").matches&&e.target.closest("button"))navigator.vibrate(8)},true);
var set=$("setWallBtn"),run=set&&set.onclick;
if(run)set.onclick=function(){if(set.disabled)return;set.disabled=true;setBusy(set,true);
 setTimeout(function(){try{run.call(set)}finally{set.disabled=false;setBusy(set,false)}},60)};
})();

/* Size list starts collapsed. */
(function(){var list=document.getElementById("sizeGrid");if(!list)return;var group=list.parentElement,d=document.createElement("details"),s=document.createElement("summary");
d.className="fold";s.appendChild(group.firstElementChild);d.appendChild(s);while(group.firstChild)d.appendChild(group.firstChild);group.appendChild(d)})();

/* Large system text: two engine columns so names don't break mid-word. */
(function(){var g=document.getElementById("styleGrid");if(!g)return;function fit(){var l=g.querySelector(".pick-label");if(l)g.classList.toggle("big-text",parseFloat(getComputedStyle(l).fontSize)>14)}
addEventListener("resize",fit);addEventListener("load",fit);fit()})();

/* Customize: essentials in view, everything else in closed sections. Nodes are moved, so ids and handlers stay. */
(function(){
var adv=document.querySelector("#controls details.adv");if(!adv)return;
function by(id){return document.getElementById(id)}
function group(id){return by(id).closest(".group")}
var titles=[];
function title(el,en,ar){titles.push([el,en,ar]);return el}
function el(tag,cls){var n=document.createElement(tag);if(cls)n.className=cls;return n}
function fold(cls,en,ar,parts){var d=el("details","fold "+cls),s=el("summary");s.appendChild(title(el("h2"),en,ar));d.appendChild(s);
 parts.forEach(function(p){d.appendChild(p)});adv.appendChild(d)}
var colors=group("customRow"),presets=group("presetGrid"),tune=group("sliders"),
 layers=group("layerGrid"),mesh=group("meshSliders"),photo=group("photoStatus"),pack=group("packBtn"),anim=group("animDurSeg"),
 seed=group("seedInput"),recent=group("rollHistory"),edits=group("editHistoryList"),library=group("exportJsonBtn");

var main=el("div","group gen-only essentials"),quick=el("div","btn-row");
main.append(title(el("h2"),"Looks","الأنماط"),by("presetGrid"),title(el("h2"),"Adjust","الضبط"),by("sliders"),quick);
quick.append(by("randomPaletteBtn"),document.querySelector('label[for="extractInput"]'));
adv.appendChild(main);presets.remove();

var subhead=tune.querySelector(".subhead");tune.querySelector("h2").remove();
tune.append(subhead,by("engineSliders"),by("moreSliders"));
fold("gen-only","Fine-tune","ضبط دقيق",[tune]);
fold("gen-only","Custom colors","ألوان مخصّصة",[colors]);
fold("gen-only","Layers and mesh","الطبقات والتدرّج الشبكي",[layers,mesh]);
fold("gen-only","Your photo","صورتك",[photo]);
fold("gen-only","Export options","خيارات التصدير",[pack,anim]);
edits.appendChild(by("clearHistoryBtn"));
fold("","History and seed","السجل والبذرة",[seed,recent,edits]);
fold("","Backup","النسخ الاحتياطي",[library]);
function say(){var ar=document.documentElement.lang==="ar";titles.forEach(function(t){t[0].textContent=ar?t[2]:t[1]})}say();
new MutationObserver(say).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();

/* Live preview: a copy of the preview stays on screen while the controls are used, with hold-to-compare. */
(function(){
var cv=document.getElementById("preview"),wrap=document.getElementById("canvasWrap"),controls=document.getElementById("controls"),text=document.getElementById("textPanel");
if(!cv||!wrap||!controls||!("IntersectionObserver" in window))return;
function el(tag,cls){var n=document.createElement(tag);if(cls)n.className=cls;return n}
var dock=el("div","live-dock"),pic=el("canvas"),value=el("output"),hold=el("button","btn small");
dock.hidden=true;pic.setAttribute("aria-hidden","true");value.dir="auto";hold.type="button";hold.id="compareBtn";hold.disabled=true;
dock.append(pic,value,hold);document.body.appendChild(dock);
var before=el("canvas"),has=false,holding=false,seen=true,inControls=false,timer=0;
function ar(){return document.documentElement.lang==="ar"}
/* the same hold button under the main preview, for when it is on screen */
var main=el("button","btn small compare-main");main.type="button";main.id="compareMainBtn";main.hidden=true;
(document.getElementById("rxInfo")||wrap.parentNode).before(main);
function label(){hold.textContent=main.textContent=ar()?"اضغط للمقارنة":"Hold for before"}label();
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
function draw(){if(dock.hidden||!cv.width)return;var src=holding&&has?before:cv;
 if(pic.width!==cv.width||pic.height!==cv.height){pic.width=cv.width;pic.height=cv.height}
 pic.getContext("2d").drawImage(src,0,0,pic.width,pic.height)}
function place(){var show=!seen&&(inControls||!text.hidden);
 if(dock.hidden===!show)return;dock.hidden=!show;clearInterval(timer);holding=false;
 /* the interval picks up animation and drag redraws that bypass renderPreview */
 if(show){draw();timer=setInterval(function(){if(!document.hidden)draw()},120)}}
window.walloraPreviewDrawn=draw;
/* called just before an edit, while the preview still shows the old design */
window.walloraKeepBefore=function(){if(!cv.width)return;before.width=cv.width;before.height=cv.height;before.getContext("2d").drawImage(cv,0,0);has=true;hold.disabled=false;main.hidden=false};
window.walloraForgetBefore=function(){has=false;hold.disabled=true;main.hidden=true};
new IntersectionObserver(function(e){seen=e[e.length-1].intersectionRatio>=.6;place()},{threshold:[0,.6,1]}).observe(wrap);
new IntersectionObserver(function(e){inControls=e[e.length-1].isIntersecting;place()},{rootMargin:"-35% 0px -10% 0px"}).observe(controls);
new MutationObserver(place).observe(text,{attributes:true,attributeFilter:["hidden"]});
function holdable(btn,on,off){var down=false;
 function start(){if(down||!has)return;down=true;on()}
 function end(){if(down){down=false;off()}}
 btn.addEventListener("pointerdown",function(e){e.preventDefault();try{btn.setPointerCapture(e.pointerId)}catch(x){}start()});
 ["pointerup","pointercancel","lostpointercapture","blur","keyup"].forEach(function(n){btn.addEventListener(n,end)});
 btn.addEventListener("keydown",function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault();start()}});
 btn.addEventListener("contextmenu",function(e){e.preventDefault()})}
holdable(hold,function(){holding=true;draw()},function(){holding=false;draw()});
holdable(main,function(){cv.getContext("2d").drawImage(before,0,0,cv.width,cv.height)},function(){renderPreview()});
pic.onclick=function(){wrap.scrollIntoView({block:"center"})};
var fade=0;
document.addEventListener("input",function(e){var i=e.target;if(i.type!=="range")return;
 var row=i.closest(".slider-row,.fx-slider"),name=row&&row.querySelector("label,span");
 value.textContent=(name?name.textContent+" ":"")+i.value;value.classList.add("on");clearTimeout(fade);fade=setTimeout(function(){value.classList.remove("on")},1200)},true);
})();
