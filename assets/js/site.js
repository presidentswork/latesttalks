/* Latest Talks. One script for every page.
   FORMS: put the address of your form service here and every form on the site posts to it.
   While it is empty, a form opens an email to MAIL that is already filled in. */
var FORMS="",MAIL="ads@latesttalks.com";
(function(){
"use strict";
var D=document,B=window.LT_BUNDLE,root=D.documentElement.dataset.root||"./";
var $=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches,EPS=window.LT_EPS||[];
var file=location.protocol==="file:",hosted=/^https?:$/.test(location.protocol)&&!B;
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var ico=function(n){return'<svg aria-hidden="true"><use href="#'+n+'"/></svg>'};
var asset=function(p){return B?B.file(p):root+p},link=function(p){return B?"@@/"+p:root+p+(file?"index.html":"")};
var live=null,timers=[];
function every(f,ms){var t=setInterval(f,ms);timers.push(t);return t}
function on(el,ev,f,o){o=o||{};if(live)o.signal=live.signal;el.addEventListener(ev,f,o)}

/* cards made in the browser, for the search window */
function card(e){return'<a class="ep" href="'+link(e.p)+'"><div class="pic"><img alt="" loading="lazy" decoding="async" src="'+asset("assets/img/t_"+e.id+".webp")+'">'+(e.x?'<span class="locked-half">'+ico("lock")+"Sign up</span>":'<span class="when">'+[e.l,e.d].filter(Boolean).join(" • ")+'</span><span class="go">'+ico("play")+"</span>")+"</div><h3>"+esc(e.g||e.t)+"</h3>"+(e.g&&e.t?"<p>"+esc(e.t)+"</p>":"")+'<div class="meta">'+[e.n?"Episode "+e.n:"",e.v?e.v+" views":""].filter(Boolean).join(" • ")+"</div></a>"}
var match=function(h,w){return w.every(function(x){return h.indexOf(x)>-1})},words=function(v){return v.toLowerCase().trim().split(/\s+/).filter(Boolean)};

/* search window */
var F=$("#find"),q=$("#q"),ft=$$(".tabs button",F),kind="new";
function pick(k){kind=k;ft.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.t===k)});list()}
ft.forEach(function(b){b.onclick=function(){pick(b.dataset.t);F.scrollTop=0}});
function list(){var w=words(q.value),r=EPS.filter(function(e){return(kind==="plus"?e.x:kind==="special"?!e.x&&!e.n:true)&&match((e.g+" "+e.t+" "+(e.n?"episode "+e.n:"")).toLowerCase(),w)});
  if(kind==="top")r.sort(function(a,b){return b.w-a.w});
  $("#count").textContent=r.length?"":kind!=="new"?"Nothing matches that here. Try Newest to search every episode.":"Nothing matches that. Try a guest's last name or one word, like Purim.";
  $("#grid").innerHTML=r.map(card).join("")}
q.addEventListener("input",list);
function browse(){setSheet(false);q.value="";pick("new");if(!F.open){F.classList.add("fresh");F.showModal()}F.scrollTop=0;q.focus();D.body.classList.add("locked")}
function shut(d){if(!d.open||d.classList.contains("bye"))return;if(calm){d.close();return}d.classList.add("bye");setTimeout(function(){d.close();d.classList.remove("bye","fresh")},410)}
F.addEventListener("cancel",function(e){e.preventDefault();shut(F)});F.addEventListener("close",function(){D.body.classList.remove("locked")});

/* menu and header */
var sheet=$("#sheet"),burger=$(".burger"),head=$("header"),last=0,fly=null;
function over(){var sn=$("#soon"),bh=sn?sn.offsetHeight:0,rs=D.documentElement.style;rs.setProperty("--bar",bh+"px");rs.setProperty("--tip",(sheet.classList.contains("on")?0:Math.max(0,bh-scrollY))+"px");var h=$(".hero,.plushero"),o=!!h&&h.getBoundingClientRect().bottom>50&&!sheet.classList.contains("on");head.classList.toggle("over",o);$("meta[name=theme-color]").content=D.documentElement.dataset.theme==="light"&&!o?"#F2F6FC":"#070B16"}
function setSheet(o){sheet.classList.toggle("on",o);over();burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Menu");D.body.classList.toggle("locked",o||F.open)}
burger.onclick=function(){setSheet(!sheet.classList.contains("on"))};
addEventListener("scroll",function(){var y=scrollY,d=y-last;head.classList.toggle("solid",y>80);over();if(y<80)head.classList.remove("away");else if(Math.abs(d)>4)head.classList.toggle("away",d>0&&!sheet.classList.contains("on"));last=y;if(fly)fly()},{passive:true});

D.addEventListener("keydown",function(e){if(e.key==="Escape")setSheet(false);if(e.key==="/"&&!F.open&&!/INPUT|TEXTAREA|SELECT/.test(D.activeElement.tagName)){e.preventDefault();browse()}});
D.addEventListener("click",function(e){var fc=e.target.closest(".coupon .face"),t=fc?$(".stub",fc.parentNode):e.target.closest("[data-close],[data-find],[data-play],[data-code],[data-share]");if(!t)return;
  if(t.hasAttribute("data-close"))shut(F);else if(t.hasAttribute("data-find"))browse();else if(t.dataset.play)play(t.dataset.play);
  else{var sy=$("[data-say]",t)||t,was=t.dataset.was||(t.dataset.was=sy.textContent),txt=t.dataset.code||t.dataset.share||location.href.split("#play")[0];
    var say=function(m){sy.textContent=m;t.classList.add("got");setTimeout(function(){sy.textContent=was;t.classList.remove("got")},1800)};(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){say("Copied")},function(){say(txt)})}});

/* previews: pointing at a card flips through moments from that episode */
var timer,CARDS=".ep,.film,.rank";
function stop(el){clearTimeout(timer);$$(".fr",el).forEach(function(f){f.classList.remove("on")})}
function preview(el){var fr=$$(".fr",el);if(!fr.length||calm)return;var n=-1;fr.forEach(function(f){if(!f.src)f.src=asset("assets/img/f_"+f.dataset.f+".webp")});
  var step=function(){fr.forEach(function(f){f.classList.remove("on")});n=(n+1)%fr.length;fr[n].classList.add("on");timer=setTimeout(step,1500)};timer=setTimeout(step,350)}
D.addEventListener("pointerover",function(ev){if(ev.pointerType==="touch")return;var c=ev.target.closest&&ev.target.closest(CARDS);if(!c||c.contains(ev.relatedTarget))return;clearTimeout(timer);preview(c)});
D.addEventListener("pointerout",function(ev){var c=ev.target.closest&&ev.target.closest(CARDS);if(c&&!c.contains(ev.relatedTarget))stop(c)});

/* light and dark. The site starts light and remembers what the visitor picks. */
var H=D.documentElement,tbs=$$("[data-theme-btn]");
function theme(){var l=H.dataset.theme==="light";tbs.forEach(function(b){var s=$("span",b),n=l?"Dark mode":"Light mode";if(s)s.textContent=n;else{b.setAttribute("aria-label",l?"Use dark mode":"Use light mode");b.title=n}});over()}
tbs.forEach(function(b){b.onclick=function(){if(H.dataset.theme==="light")delete H.dataset.theme;else H.dataset.theme="light";try{localStorage.setItem("lt-theme",H.dataset.theme||"dark")}catch(x){}theme()}});theme();

/* playing: in the page on the live site, on YouTube when the file is opened from a computer */
function play(id){var s=$("#stage");
  if(!hosted||!s){window.open("https://www.youtube.com/watch?v="+id,"_blank","noopener");return}
  s.innerHTML='<iframe title="'+esc(D.title)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0"></iframe>';scrollTo({top:0,behavior:calm?"auto":"smooth"})}

function forms(m){$$("form[data-form]",m).forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();
  var lines=[],done=$(".done",f),d=new FormData(f);var had={};d.forEach(function(v,k){if(!v)return;if(k in had)lines[had[k]]+=", "+v;else{had[k]=lines.length;lines.push(k+": "+v)}});
  if(FORMS){d.append("Form",f.dataset.form);done.textContent="Sending…";fetch(FORMS,{method:"POST",body:d,headers:{Accept:"application/json"}}).then(function(r){if(!r.ok)throw 0;f.reset();done.textContent=f.dataset.done||"We got it. We will get back to you."},function(){throw 0}).catch(function(){done.textContent="It did not send. Email us at "+MAIL+"."});return}
  location.href="mailto:"+MAIL+"?subject="+encodeURIComponent(f.dataset.form)+"&body="+encodeURIComponent(lines.join("\n"));done.textContent="Your email opened with your details. Press send to finish."})})}

/* the bar above the hero counts down to the next episode */
function soon(m){var b=$("#soon",m);on(window,"resize",over);if(!b)return;var at=Date.parse(b.dataset.at),p=function(n){return(n<10?"0":"")+n};
  function tick(){var s=Math.floor((at-Date.now())/1000);if(!(s>0)){$(".clock",b).hidden=true;$(".any",b).hidden=false;b.classList.add("past");return}
    var v={d:Math.floor(s/86400),h:Math.floor(s/3600)%24,m:Math.floor(s/60)%60,s:s%60};$$("[data-c]",b).forEach(function(x){var t=p(v[x.dataset.c]);if(x.textContent!==t)x.textContent=t})}
  tick();every(tick,1000);$("a",b).onclick=function(e){var n=$("#notify",m);if(!n)return;e.preventDefault();n.scrollIntoView({behavior:calm?"auto":"smooth",block:"center"});setTimeout(function(){$("input",n).focus({preventScroll:true})},calm?0:900)}}

/* long forms: one step at a time, and some questions show up only when an answer calls for them */
function steps(m){$$("form.steps",m).forEach(function(f){var st=$$(".step",f),back=$("[data-back]",f),next=$("[data-next]",f),send=$("[data-send]",f),where=$(".where",f),at=0;
  function ifs(){$$("[data-if]",f).forEach(function(b){var q=b.dataset.if.split("="),on=$$("[name='"+q[0]+"']",f).some(function(x){return x.checked&&x.value===q[1]});b.hidden=!on;$$("input,textarea",b).forEach(function(x){x.disabled=!on})})}
  var THEY=[["Where do you live?","Where do they live?"],["What do you do?","What do they do?"],["Can you talk in Yiddish","Can they talk in Yiddish"],["Did you tell this story","Did they tell this story"],["anything you do not want","anything they do not want"]];
  function who(){var they=$$("[name=Guest]",f).some(function(x){return x.checked&&x.value!=="Me"});$$("label,legend",f).forEach(function(l){var t=l.firstChild;if(t&&t.nodeType===3)THEY.forEach(function(p){t.data=t.data.replace(p[they?0:1],p[they?1:0])})})}
  function show(n,move){at=n;st.forEach(function(s,i){s.hidden=i!==n});back.hidden=!n;next.hidden=n===st.length-1;send.hidden=n<st.length-1;where.hidden=false;where.innerHTML="Step "+(n+1)+" of "+st.length+"<span>"+st.map(function(s,i){return'<i class="'+(i<=n?"on":"")+'"></i>'}).join("")+"</span>";
    if(move){var y=f.getBoundingClientRect().top;if(y<0||y>innerHeight*.6)scrollTo({top:y+scrollY-90,behavior:calm?"auto":"smooth"});var x=$("legend",st[n]);x.tabIndex=-1;x.focus({preventScroll:true})}}
  function ok(){return $$("input,textarea",st[at]).every(function(x){return x.disabled||x.reportValidity()})}
  f.addEventListener("change",function(){ifs();who()});next.onclick=function(){if(ok())show(at+1,true)};back.onclick=function(){show(at-1,true)};
  f.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.tagName==="INPUT"&&at<st.length-1){e.preventDefault();next.click()}});
  f.addEventListener("reset",function(){setTimeout(function(){ifs();who();show(0)})});ifs();show(0)})}

/* rows with arrows */
function rows(m){$$(".rowsec",m).forEach(function(s){var r=$(".row",s),a=$$(".arr",s);if(!r||!a.length||s.id==="most"||s.id==="sponsors")return;var up=function(){a[0].disabled=r.scrollLeft<8;a[1].disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-8};
  a.forEach(function(b){b.onclick=function(){r.scrollBy({left:b.dataset.dir*r.clientWidth*.78,behavior:calm?"auto":"smooth"})}});r.addEventListener("scroll",up,{passive:true});on(window,"resize",up);up()})}

/* most watched, and the sponsors: moves by itself every 3 seconds and goes round */
function most(s){if(!s)return;var r=$(".row",s),n=r.children.length/2,seen=false,over=false,rest=0,pos=0;
  var at=function(i){return r.children[i].offsetLeft-r.children[0].offsetLeft},go=function(i,how){r.scrollTo({left:at(i),behavior:how})};
  var where=function(){var b=0;for(var i=1;i<r.children.length;i++)if(Math.abs(at(i)-r.scrollLeft)<Math.abs(at(b)-r.scrollLeft))b=i;return b};
  function move(d){pos=where();if(pos>=n&&d>0){pos-=n;go(pos,"instant")}if(pos<=0&&d<0){pos+=n;go(pos,"instant")}pos+=d;requestAnimationFrame(function(){go(pos,calm?"auto":"smooth")})}
  var wait=function(ms){rest=Math.max(rest,performance.now()+ms)};
  $$(".arr",s).forEach(function(b){b.onclick=function(){wait(6000);move(+b.dataset.dir)}});
  s.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")over=true});s.addEventListener("pointerleave",function(){over=false});
  ["touchstart","touchmove","wheel"].forEach(function(t){r.addEventListener(t,function(){wait(5000)},{passive:true})});
  new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen)wait(1200)},{threshold:.35}).observe(r);
  if(!calm)every(function(){if(seen&&!over&&!D.hidden&&performance.now()>rest&&!F.open&&!r.contains(D.activeElement)){move(1);wait(2900)}},250)}

/* filters on the episodes page and the guests page */
function filters(m){var f=$("[data-filter]",m);if(!f)return;var all=$$("[data-h]",m),none=$(".none",m),tabs=$$(".tabs button",m),grid=$("#all",m),first=all.slice(),kind="new";
  var run=function(){var w=words(f.value),n=0;all.forEach(function(a){var ok=match(a.dataset.h,w)&&(kind==="new"||kind==="top"||(" "+a.dataset.k+" ").indexOf(" "+kind+" ")>-1);a.hidden=!ok;if(ok)n++});
    $$(".letter",m).forEach(function(l){l.hidden=!$("[data-h]:not([hidden])",l)});$$("[data-calm]",m).forEach(function(x){x.hidden=!!w.length||(tabs.length&&kind!=="new")});none.hidden=n>0};
  f.addEventListener("input",run);
  $$(".az a",m).forEach(function(b){b.onclick=function(e){var t=$(b.getAttribute("href"),m);if(!t)return;e.preventDefault();t.scrollIntoView({behavior:calm?"auto":"smooth",block:"start"})}});
  tabs.forEach(function(b){b.onclick=function(){kind=b.dataset.t;tabs.forEach(function(x){x.setAttribute("aria-pressed",x===b)});
    var o=kind==="top"?first.slice().sort(function(a,c){return c.dataset.v-a.dataset.v}):first;if(grid)o.forEach(function(x){grid.appendChild(x)});run()}});run()}

/* Latest Talks+: monthly or yearly. The price counts to the new number, and the choice follows you to the sign-up page. */
function plans(m){var boxes=$$("[data-join]",m);if(!boxes.length)return;var keep=null;try{keep=sessionStorage.getItem("lt-plan")}catch(x){}
  boxes.forEach(function(b){var p=$(".price b",b),note=$(".pnote",b),go=$("span[data-go]",b),rs=$$(".switch input",b),now=0,run=0;
    function show(r,quick){var to=+r.dataset.m,from=now||to,t0=performance.now(),me=++run,put=function(v){p.textContent="$"+v.toFixed(2)};now=to;note.textContent=r.dataset.note;go.textContent=r.dataset.go;
      if(quick||calm){put(to);return}(function f(t){if(me!==run)return;var k=Math.min(1,Math.max(0,(t-t0)/420));put(from+(to-from)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}
    rs.forEach(function(r){if(keep)r.checked=r.value===keep;r.addEventListener("change",function(){show(r);try{sessionStorage.setItem("lt-plan",r.value)}catch(x){}})});
    var c=rs.filter(function(r){return r.checked})[0]||rs[1];c.checked=true;show(c,true)})}

/* ad spots: picking one fills in the form */
function spots(m){var bs=$$("[data-spot]",m);if(!bs.length)return;var sel=$("[name=Spot]",m);
  var mark=function(){bs.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.spot===sel.value)})};
  bs.forEach(function(b){b.onclick=function(){sel.value=b.dataset.spot;mark();$("#ask",m).scrollIntoView({behavior:calm?"auto":"smooth",block:"start"})}});sel.onchange=mark}

/* the photos in the hero. A new one pushes in from the right every few seconds, and a finger can swipe them both ways. */
function hero(m){var box=$("#reel",m);if(!box)return;var C=JSON.parse(box.dataset.cues),ph=$$(".ph",box),bars=$("#bars",m),HOLD=3800,MOVE=calm?0:950,held=calm,inn=true,cur=0,past=0,busy=false,then=performance.now(),dead=false;
  bars.innerHTML=C.map(function(){return"<i></i>"}).join("")+'<button id="hold" aria-label="'+(held?"Play":"Pause")+' photos">'+ico(held?"play":"pause")+"</button>";
  var segs=$$("i",bars),load=function(n){var i=$("img",ph[n]);if(!i.src)i.src=asset(i.dataset.src);return i};
  var name=function(){var c=C[cur];$("#nowName",m).textContent=c.name;$("#nowEp",m).textContent=c.ep;$("#who",m).href=link(c.p)};
  function go(d){if(busy)return;var n=(cur+d+C.length)%C.length,a=ph[cur],b=ph[n],i=load(n);busy=true;
    var move=function(){if(dead)return;cur=n;past=0;name();load((n+1)%C.length);b.classList.add("on");
      var e={duration:MOVE,easing:"cubic-bezier(.7,0,.18,1)",fill:"both"},x=d*100;
      b.style.zIndex=2;a.style.zIndex=1;
      var p=b.animate([{transform:"translateX("+x+"%)"},{transform:"none"}],e),q=a.animate([{transform:"none"},{transform:"translateX("+-x+"%)"}],e);
      p.onfinish=function(){a.classList.remove("on");p.cancel();q.cancel();busy=false}};
    (i.decode?i.decode():Promise.resolve()).then(move,move)}
  new IntersectionObserver(function(e){inn=e[0].isIntersecting},{threshold:.01}).observe(box);
  if(live)live.signal.addEventListener("abort",function(){dead=true});
  (function tick(t){if(dead)return;t=t||performance.now();if(!held&&inn&&!busy&&!D.hidden)past+=Math.min(100,t-then);then=t;
    segs.forEach(function(s,i){s.style.setProperty("--f",i<cur?1:i>cur?0:Math.min(1,past/HOLD))});if(past>=HOLD&&!busy)go(1);requestAnimationFrame(tick)})();
  addEventListener("load",function(){load(1)});if(D.readyState==="complete")load(1);
  $("#hold",m).onclick=function(){held=!held;box.classList.toggle("held",held);this.innerHTML=ico(held?"play":"pause");this.setAttribute("aria-label",held?"Play photos":"Pause photos")};
  var h=$("#home",m),x0=null,y0=0,swiped=false;
  h.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;swiped=false},{passive:true});
  h.addEventListener("touchend",function(e){if(x0===null)return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>1.4*Math.abs(dy)){swiped=true;go(dx<0?1:-1)}},{passive:true});
  h.addEventListener("click",function(e){if(swiped){e.preventDefault();e.stopPropagation();swiped=false}},true)}

/* the plane. A slow walk down the aisle: scrolling moves through 157 rendered frames on a canvas.
   Every eighth frame loads first, so the whole walk works early, and the rest fill in behind it.
   Frames near you are unpacked ahead of time, so drawing one never has to wait. */
function plane(m){var fl=$("#elal",m);fly=null;if(!fl)return;var cv=$("#cabin",m),c=cv.getContext("2d",{alpha:false}),N=157,file={},bmp={},busy={},kind="",run=0,at=0,dir=1,last=0,inn=false,dead=false,shown=-1;
  var clamp=function(x){return Math.max(0,Math.min(1,x))},url=function(i){return asset("assets/img/walk1/"+kind+"_"+("00"+i).slice(-3)+".webp")};
  function load(){if(run||!kind||dead)return;var me=++run,q=[],on={},go=0;[8,4,2,1].forEach(function(s){for(var i=0;i<N;i+=s)if(!on[i]){on[i]=1;q.push(i)}});
    function next(){if(dead||me!==run||!q.length)return;var i=q.shift(),done=function(f){if(dead||me!==run)return;if(f){file[i]=f;ahead()}next()};
      if(hosted)fetch(url(i)).then(function(r){return r.ok?r.blob():null}).then(done,function(){done(null)});else{var p=new Image();p.onload=function(){done(p)};p.onerror=function(){done(null)};p.src=url(i)}}
    for(;go<6;go++)next()}
  function unpack(i){if(!file[i]||bmp[i]||busy[i])return;var me=run;busy[i]=1;createImageBitmap(file[i]).then(function(b){delete busy[i];if(dead||me!==run){b.close();return}bmp[i]=b;if(calm||Math.abs(i-at)<9){shown=-1;if(!inn||calm)draw()}},function(){delete busy[i]})}
  function ahead(){var a=Math.round(at),lo=a-(dir>0?6:14),hi=a+(dir>0?14:6),i;for(i in bmp)if((i<lo-4||i>hi+4)&&i%16){bmp[i].close();delete bmp[i]}for(i=0;i<N;i+=16)unpack(i);for(i=0;i<=14;i++){unpack(a+i*dir);if(i<7)unpack(a-i*dir)}}
  function near(){var a=Math.min(N-1,Math.max(0,at)),f=Math.floor(a);for(var d=0;d<N;d++){if(bmp[f-d])return f-d;if(bmp[f+d])return f+d}return-1}
  function draw(){var i=near();if(i<0)return;var t=Math.max(-1,Math.min(1.5,at-i)),key=i+t;if(Math.abs(key-shown)<.02)return;shown=key;var p=bmp[i],k=Math.max(cv.width/p.width,cv.height/p.height),w=p.width*k,h=p.height*k,x=(cv.width-w)/2,y=(cv.height-h)*(kind==="tall"?.35:.5),v=kind==="tall"?[.06,.1]:[.36,.14],g=1+.005*Math.max(0,t);
    c.drawImage(p,x-w*v[0]*(g-1),y-h*v[1]*(g-1),w*g,h*g);if(!cv.style.opacity)cv.style.opacity=1}
  function size(){var W=cv.clientWidth,H=cv.clientHeight,d=Math.min(devicePixelRatio||1,W<761?1.75:1.25),k=W/H<.95?"tall":"wide";cv.width=Math.round(W*d);cv.height=Math.round(H*d);shown=-1;if(k!==kind){var again=run;kind=k;run=0;file={};for(var i in bmp)bmp[i].close();bmp={};busy={};if(again)load()}}
  var want=function(){var r=fl.getBoundingClientRect(),h=innerHeight;return calm?0:clamp((-r.top+h*.25)/(r.height-h*.75))*(N-1)};
  function loop(t){if(dead||!inn)return;var dt=Math.min(60,t-last||16),w=want(),was=at;last=t;at+=(w-at)*(1-Math.exp(-dt/95));if(Math.abs(w-at)<.03)at=w;if(at!==was){dir=at>was?1:-1;ahead()}draw();requestAnimationFrame(loop)}
  var idle=function(){setTimeout(load,1200)};if(D.readyState==="complete")idle();else on(window,"load",idle);
  new IntersectionObserver(function(e){if(e[0].isIntersecting)load()},{rootMargin:"1600px"}).observe(fl);
  new IntersectionObserver(function(e){var was=inn;inn=e[0].isIntersecting;if(inn&&!was){at=want();last=0;ahead();requestAnimationFrame(loop)}},{threshold:0}).observe(fl);
  if(live)live.signal.addEventListener("abort",function(){dead=true;for(var i in bmp)bmp[i].close();bmp={}});
  var ww=0;on(window,"resize",function(){if(innerWidth===ww&&cv.clientHeight*1===Math.round(cv.height/(cv.width/cv.clientWidth)))return;ww=innerWidth;size();ahead();draw()});size()}

/* opening, 1.3 seconds, once a visit: the logo's lines load around three guests, then the picture opens into the hero */
function opening(){if(calm||scrollY>10||location.hash.length>2)return;try{if(sessionStorage.getItem("lt-open"))return;sessionStorage.setItem("lt-open","1")}catch(x){}
  var o=D.createElement("div"),iw=innerWidth,ih=innerHeight,ww=Math.min(420,iw*.62),wh=ww*9/16;o.className="open";
  o.style.setProperty("--wx",(iw-ww)/2+"px");o.style.setProperty("--wy",(ih-wh)/2+"px");o.style.setProperty("--ws",Math.max(iw/ww,ih/wh));o.style.setProperty("--ww",ww+"px");o.style.setProperty("--wh",wh+"px");
  var P=36,W0=ww+P*2,H0=wh+P*2,gap=30;
  var half=function(d,dir,c){var cx=W0/2,x=dir<0?P-d:W0-P+d,t=P-d,b=H0-P+d,R=12+d;return'<path pathLength="1" stroke="'+c+'" d="M'+cx+" "+b+"H"+(x-dir*R)+"Q"+x+" "+b+" "+x+" "+(b-R)+"V"+(t+R)+"Q"+x+" "+t+" "+(x-dir*R)+" "+t+"H"+(cx+dir*gap)+'"/>'};
  var lines=[[10,"#B5D4F4"],[19,"#7DADEA"],[28,"#4C86D8"]].map(function(l){return half(l[0],-1,l[1])+half(l[0],1,l[1])}).join("");
  o.innerHTML='<div class="win">'+["f_O3zLbxEu3FI_1.webp","f_tXvh41IQ_y0_3.webp","poster.jpg"].map(function(k,i){return'<img alt="" src="'+asset("assets/img/"+k)+'" style="animation-delay:'+(i*.19).toFixed(2)+'s">'}).join("")+'</div><svg class="lines" width="'+W0+'" height="'+H0+'" viewBox="0 0 '+W0+" "+H0+'">'+lines+'<g><rect x="'+(W0/2-15)+'" y="'+(P-29)+'" width="22" height="19" rx="6" fill="#EA2832"/><path d="M'+(W0/2+16)+" "+(P-28)+'v17l-7-6v-5z" style="fill:#4C86D8;stroke:none;animation:none"/></g></svg>';
  D.body.appendChild(o);setTimeout(function(){o.classList.add("go")},700);setTimeout(function(){o.classList.add("out")},1080);setTimeout(function(){o.remove()},1300)}

function mount(){var m=$("main");over();if(live)live.abort();live=new AbortController();timers.forEach(clearInterval);timers=[];
  if(file&&!B)$$("a[href]").forEach(function(a){var h=a.getAttribute("href"),p=h.split("#");if(/^\.\.?\//.test(h)&&/\/$/.test(p[0]))a.setAttribute("href",p[0]+"index.html"+(p[1]?"#"+p[1]:""))});
  var here=D.body.dataset.page;$$("nav a,.sheet a").forEach(function(a){if(a.dataset.p===here)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  forms(m);soon(m);steps(m);rows(m);most($("#most",m));most($("#sponsors",m));filters(m);spots(m);plans(m);hero(m);plane(m);if($("#reel",m))opening();
  var s=$("#stage",m);if(s&&s.dataset.id&&/#play$/.test(location.hash)&&hosted)play(s.dataset.id)}
window.LT={mount:mount,close:function(){setSheet(false);if(F.open)F.close()}};
if(!B)mount();
})();
