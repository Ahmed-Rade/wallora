/* First-launch tour: five spotlight steps, skippable, replayable from the header. */
(function(){
var root=document.documentElement,KEY="wallora-tour";
if(window.WalloraBridge)root.classList.add("in-app");
var S=[["#surpriseBtn","Surprise me makes a new wallpaper in one tap.","«فاجئني» يصنع خلفية جديدة بلمسة."],
[".row.mode","Choose All, Real photos or Generated art.","اختر الكل أو الصور الحقيقية أو المولّدة."],
["details.adv:last-of-type>summary,.adv>summary","Customize the look, sliders and colors here.","خصّص المظهر والمنزلقات والألوان من هنا."],
[".wp-seg","See it on your lock and home screen first.","شاهدها على شاشة القفل والرئيسية أولًا."],
["#setWallBtn","Set it here. The Android app can also switch automatically and has a Next widget.","عيّنها من هنا. تطبيق أندرويد يبدّل تلقائيًا ويوفّر أداة «التالي»."]];
function ar(){return root.lang==="ar"}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
var d=el("dialog");d.id="tourDlg";document.body.appendChild(d);
d.addEventListener("close",function(){try{localStorage.setItem(KEY,"1")}catch(e){}});
var h=el("div","tour-hole"),c=el("div","tour-card"),p=el("p"),row=el("div"),skip=el("button","btn small"),num=el("bdi"),next=el("button","btn small");
row.append(skip,num,next);c.append(p,row);d.append(h,c);
var cur=null,raf=0,idx=0,run=0;
function still(){return matchMedia("(prefers-reduced-motion: reduce)").matches}
/* Look the target up every time: the mode row is rebuilt while the app runs. */
function find(i){var l=[].slice.call(document.querySelectorAll(S[i][0])).filter(function(e){return e.getClientRects().length});return l[i===2?l.length-1:0]}
function box(){var t=find(idx);if(!t)return cur;var r=t.getBoundingClientRect();return [r.left-6,r.top-6,r.width+12,r.height+12]}
function draw(v){cur=v;h.style.transform="translate3d("+v[0]+"px,"+v[1]+"px,0)";h.style.width=v[2]+"px";h.style.height=v[3]+"px"}
function tween(ms,fn,done){var id=run,t0=performance.now();(function f(now){if(id!==run||!d.open)return;
  var k=still()?1:Math.min(1,Math.max(0,(now-t0)/ms));fn(k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2);k<1?requestAnimationFrame(f):done&&done()})(t0)}
/* The page cannot be swiped away from under the tour. The card itself may still scroll. */
["touchmove","wheel"].forEach(function(n){d.addEventListener(n,function(e){if(!c.contains(e.target)||c.scrollHeight<=c.clientHeight)e.preventDefault()},{passive:false})});
function place(){
  var v=box(),vw=root.clientWidth,vh=innerHeight,g=16,top=v[1],bot=v[1]+v[3],st=c.style;
  st.cssText="margin:0;left:"+g+"px;right:auto;top:0;bottom:auto;width:"+Math.min(384,vw-2*g)+"px;max-height:none";
  var w=c.offsetWidth,ht=c.offsetHeight,below=vh-bot-2*g,above=top-2*g,x=Math.max(g,Math.min(vw-w-g,v[0]+v[2]/2-w/2)),y;
  var right=vw-v[0]-v[2]-2*g,left=v[0]-2*g;
  if(below>=ht)y=bot+g;else if(above>=ht)y=top-g-ht;
  else if(Math.max(right,left)>=220){w=Math.min(w,Math.max(right,left));st.width=w+"px";x=right>=left?v[0]+v[2]+g:v[0]-g-w;y=g;st.maxHeight=(vh-2*g)+"px"}
  else{var down=below>=above;st.maxHeight=Math.max(0,down?below:above)+"px";y=down?bot+g:g}
  st.left=x+"px";st.top=y+"px";
}
function step(i){
  if(!find(i)){i<S.length-1?step(i+1):d.close();return}
  var s=S[i],id=++run,first=!d.open;idx=i;
  if(first){cur=null;h.style.opacity=0;d.showModal()}
  c.style.opacity=0;c.style.pointerEvents="none";
  p.textContent=ar()?s[2]:s[1];c.dir=ar()?"rtl":"ltr";
  skip.textContent=ar()?"تخطٍّ":"Skip";next.textContent=i===S.length-1?(ar()?"تم":"Done"):(ar()?"التالي":"Next");
  num.textContent="\u2066"+(i+1)+" / "+S.length+"\u2069";
  /* 1: scroll, 2: glide the ring, 3: show the card */
  /* Includes inner scrollers: the two-column layout scrolls its controls on their own. */
  var t=find(i),list=[document.scrollingElement];
  for(var e=t.parentElement;e&&e!==document.body;e=e.parentElement)if(/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight)list.push(e);
  function at(){return list.map(function(e){return e.scrollTop})}
  function set(v){list.forEach(function(e,n){e.scrollTo({top:v[n],behavior:"instant"})})}
  var from=at();t.scrollIntoView({block:"center",behavior:"instant"});var to=at();set(from);
  tween(380,function(k){set(from.map(function(v,n){return v+(to[n]-v)*k}))
  },function(){
    var a=cur||box();h.style.opacity=1;
    tween(420,function(k){var b=box();draw(b.map(function(v,n){return a[n]+(v-a[n])*k}))},function(){
      place();c.style.opacity=1;c.style.pointerEvents="";
      if(!still())c.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:240,easing:EASE});
      next.focus({preventScroll:true});
      var n=0;(function keep(){if(id!==run||!d.open)return;var b=box();if(b.some(function(v,j){return Math.abs(v-cur[j])>.5})){draw(b);place()}requestAnimationFrame(keep)})();
    });
  });
}
var EASE="cubic-bezier(.22,1,.36,1)";
skip.onclick=function(){d.close()};
next.onclick=function(){idx===S.length-1?d.close():step(idx+1)};
var tools=document.querySelector(".head-tools");
if(tools){var q=el("button","btn small","?");q.type="button";q.setAttribute("aria-label","Tour · جولة");q.onclick=function(){step(0)};tools.appendChild(q)}
var seen;try{seen=localStorage.getItem(KEY)}catch(e){seen=1}
/* First run: start only once the page, fonts and main thread have settled. */
var started=false;
/* If another dialog is open, start when it closes instead of skipping the tour. */
function start(){var o=document.querySelector("dialog[open]");if(o){if(o!==d)o.addEventListener("close",idle,{once:true});return}step(0)}
function idle(){window.requestIdleCallback?requestIdleCallback(start,{timeout:1500}):setTimeout(start,300)}
function ready(){if(started)return;started=true;(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(idle,600)})}
/* A slow image can hold back "load" for a long time, so do not wait more than 4s for it. */
if(!seen&&!navigator.webdriver){if(document.readyState==="complete")ready();else{addEventListener("load",ready);setTimeout(ready,4000)}}
window.walloraTour=step;
})();
