(function(){"use strict";
var $=function(i){return document.getElementById(i)},P=window.WALLORA_PHOTOS||[],KEY="wallora-photo-favs",favs=[],cat="all",tab="gen",cur=null,img=null,last=null;
try{favs=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
var C={all:["All","الكل"],nature:["Nature","الطبيعة"],sky:["Sky","السماء"],space:["Space","الفضاء"],animals:["Animals","الحيوانات"],water:["Water","الماء"],flowers:["Flowers","الزهور"],architecture:["Architecture","العمارة"],planes:["Planes","الطائرات"],cities:["Cities","المدن"],abstract:["Abstract","تجريدي"]};
var T={en:{gen:"Generate",photos:"Photos",favs:"Favorites",credits:"Credits",empty:"No photos in this library yet.",nofav:"No favorite photos yet.",genfav:"Generated favorites",grad:"Clock gradient",blur:"Clock blur",dark:"Darken",set:"Set",dl:"Download",share:"Share",fav:"Favorite",unfav:"Remove favorite",close:"Close",home:"Home screen",lock:"Lock screen",both:"Both",fail:"Could not load or export this photo.",saveset:"Saved. Set it as wallpaper from your gallery.",by:"by",changed:"Cropped and resized; effects optional.",offline:"Not available offline yet."},
ar:{gen:"توليد",photos:"الصور",favs:"المفضلة",credits:"الحقوق",empty:"لا توجد صور في المكتبة بعد.",nofav:"لا توجد صور مفضلة بعد.",genfav:"المفضلة المولّدة",grad:"تدرّج الساعة",blur:"تمويه الساعة",dark:"تعتيم",set:"تعيين",dl:"تنزيل",share:"مشاركة",fav:"إضافة للمفضلة",unfav:"إزالة من المفضلة",close:"إغلاق",home:"الشاشة الرئيسية",lock:"شاشة القفل",both:"كلاهما",fail:"تعذّر تحميل الصورة أو تصديرها.",saveset:"تم الحفظ. عيّنها خلفيةً من معرض الصور.",by:"تصوير",changed:"تم القص وتغيير الحجم، والتأثيرات اختيارية.",offline:"غير متاحة دون اتصال بعد."}};
function ar(){return document.documentElement.lang==="ar"}
function t(k){return T[ar()?"ar":"en"][k]}
function el(tag,txt,cls){var e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e}
function btn(txt,fn,cls){var b=el("button",txt,cls||"btn small");b.type="button";b.onclick=fn;return b}
function link(txt,url){var a=el("a",txt);if(/^https:\/\//.test(url)){a.href=url;a.target="_blank";a.rel="noopener"}return a}
function credit(p){var s=el("span",null,"ph-credit");s.append(link(p.title,p.page)," "+t("by")+" ",link(p.photographer,p.profile)," · "+p.source+" · ",link(p.license,p.licenseUrl||p.page));return s}
function grid(box,list,msg){box.textContent="";if(!list.length){box.append(el("p",msg,"ph-empty"));return}
 list.forEach(function(p){var f=el("figure"),b=btn("",function(){open(p,b)},"ph-thumb"),i=el("img");i.loading="lazy";i.decoding="async";i.alt=p.title;i.src=p.thumb;i.onerror=function(){i.alt=t("offline")};b.append(i);var c=el("figcaption");c.append(credit(p));f.append(b,c);box.append(f)})}
function render(){
 [].forEach.call(document.querySelectorAll("#phTabs button"),function(b){b.textContent=t(b.dataset.tab);b.setAttribute("aria-current",b.dataset.tab===tab?"page":"false")});
 var m=document.querySelector("main.workspace"),v=$("phView");m.hidden=tab!=="gen";v.hidden=tab==="gen";if(tab==="gen")return;v.textContent="";
 var g=el("div",null,"ph-grid");
 if(tab==="photos"){var chips=el("div",null,"ph-chips");Object.keys(C).forEach(function(k){var b=btn(C[k][ar()?1:0],function(){cat=k;render();var n=v.querySelector('[aria-pressed="true"]');if(n)n.focus()});b.setAttribute("aria-pressed",k===cat);chips.append(b)});v.append(chips,g);grid(g,P.filter(function(p){return cat==="all"||p.category===cat}),t("empty"));v.append(btn(t("credits"),function(){tab="credits";render()}))}
 else if(tab==="favs"){v.append(btn(t("genfav"),function(){tab="gen";render();var s=$("favStrip");if(s)s.scrollIntoView({block:"center"})}),g);grid(g,P.filter(function(p){return favs.indexOf(p.id)>=0}),t("nofav"))}
 else{v.append(el("h2",t("credits")),el("p",t("changed")));var u=el("ul");P.forEach(function(p){var li=el("li");li.append(credit(p));u.append(li)});v.append(P.length?u:el("p",t("empty")))}
}
function size(){var d=window.devicePixelRatio||1,w=Math.round(screen.width*d),h=Math.round(screen.height*d),k=Math.min(1,4096/Math.max(w,h));return[Math.round(w*k),Math.round(h*k)]}
function paint(cv,W,H){cv.width=W;cv.height=H;var x=cv.getContext("2d"),s=Math.max(W/img.width,H/img.height),sw=W/s,sh=H/s;
 function base(c){c.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,W,H)}
 base(x);
 if($("phBlur").checked){var a=el("canvas"),n=24;a.width=n;a.height=Math.round(n*H/W);a.getContext("2d").drawImage(cv,0,0,a.width,a.height);
  var b=el("canvas");b.width=W;b.height=Math.round(H*.4);var y=b.getContext("2d");y.imageSmoothingQuality="high";y.drawImage(a,0,0,W,H);
  var f=y.createLinearGradient(0,0,0,b.height);f.addColorStop(.55,"#000");f.addColorStop(1,"transparent");y.globalCompositeOperation="destination-in";y.fillStyle=f;y.fillRect(0,0,W,b.height);x.drawImage(b,0,0)}
 if($("phGrad").checked){var g=x.createLinearGradient(0,0,0,H*.45);g.addColorStop(0,"rgba(0,0,0,.6)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,W,H*.45)}
 x.fillStyle="rgba(0,0,0,"+$("phDark").value/100+")";x.fillRect(0,0,W,H)}
function preview(){if(img){var s=size();paint($("phCanvas"),360,Math.round(360*s[1]/s[0]))}}
function full(){var s=size(),c=el("canvas");paint(c,s[0],s[1]);return c.toDataURL("image/png")}
/* full images are data-URL scripts: works on file:// (Android) without tainting the canvas */
function load(p,done,fail){var F=window.WALLORA_FULL=window.WALLORA_FULL||{};function go(){var i=new Image();i.onload=function(){done(i)};i.onerror=fail;i.src=F[p.id]}
 if(F[p.id])return go();var s=el("script");s.src=p.full;s.onload=function(){F[p.id]?go():fail()};s.onerror=function(){s.remove();fail()};document.head.append(s)}
function save(url){var a=el("a");a.href=url;a.download="wallora-"+cur.id+".png";document.body.append(a);a.click();a.remove()}
function say(m){$("phMsg").textContent=m}
function act(kind,target){if(!img)return;try{var u=full(),B=window.WalloraBridge;
 if(B){if(kind==="set")B.setWallpaper(u,target);else if(kind==="dl")B.saveToGallery(u,"wallora-"+cur.id+".png");else B.shareImage(u);return}
 if(kind==="share"&&navigator.share){fetch(u).then(function(r){return r.blob()}).then(function(b){var f=new File([b],"wallora-"+cur.id+".png",{type:"image/png"}),d={files:[f],text:cur.title+" — "+cur.photographer+" · "+cur.license+" "+cur.page};return navigator.canShare&&navigator.canShare(d)?navigator.share(d):save(u)}).catch(function(e){if(e.name!=="AbortError")say(t("fail"))});return}
 save(u);if(kind==="set")say(t("saveset"))}catch(e){say(t("fail"))}}
function open(p,from){cur=p;img=null;last=from;var d=$("phDialog");d.textContent="";d.dir=ar()?"rtl":"ltr";d.setAttribute("aria-label",p.title);
 var c=el("canvas");c.id="phCanvas";c.setAttribute("role","img");c.setAttribute("aria-label",p.title);d.append(c,credit(p));
 var fx=el("div",null,"ph-row");[["phGrad","grad","checkbox"],["phBlur","blur","checkbox"],["phDark","dark","range"]].forEach(function(o){var l=el("label",t(o[1])+" "),i=el("input");i.id=o[0];i.type=o[2];if(o[2]==="range"){i.min=0;i.max=60;i.value=0}i.oninput=preview;l.append(i);fx.append(l)});d.append(fx);
 var row=el("div",null,"ph-row");
 if(window.WalloraBridge)["home","lock","both"].forEach(function(k){row.append(btn(t("set")+": "+t(k),function(){act("set",k)}))});else row.append(btn(t("set"),function(){act("set")}));
 row.append(btn(t("dl"),function(){act("dl")}),btn(t("share"),function(){act("share")}));
 var fb=btn("",function(){var i=favs.indexOf(p.id);i<0?favs.push(p.id):favs.splice(i,1);try{localStorage.setItem(KEY,JSON.stringify(favs))}catch(e){}mark()});
 function mark(){var on=favs.indexOf(p.id)>=0;fb.textContent=t(on?"unfav":"fav");fb.setAttribute("aria-pressed",on)}mark();
 var m=el("p");m.id="phMsg";m.setAttribute("role","status");row.append(fb,btn(t("close"),function(){d.close()}));d.append(row,m);d.showModal();
 load(p,function(i){if(cur===p){img=i;preview()}},function(){say(t("fail"))})}
document.addEventListener("DOMContentLoaded",function(){
 $("phTabs").onclick=function(e){var b=e.target.closest("button");if(b){tab=b.dataset.tab;render();if(window.walloraPick&&tab!=="photos"&&tab!=="credits")walloraPick(tab==="favs"?"favs":localStorage.getItem("wallora-mode")||"all")}};
 $("phDialog").addEventListener("close",function(){if(tab==="favs")render();else if(last)last.focus()});
 window.addEventListener("keydown",function(e){if(tab!=="gen")e.stopPropagation()},true);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});render()});
})();
