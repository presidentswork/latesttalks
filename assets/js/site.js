/* Latest Talks. One script for every page.
   FORMS: put the address of your form service here and every form on the site posts to it.
   While it is empty, a form opens an email to MAIL that is already filled in. */
var FORMS="",MAIL="ads@latesttalks.com";
(function(){
"use strict";
var D=document,B=window.LT_BUNDLE,root=D.documentElement.dataset.root||"./";
var $=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.dataset.still==="1",EPS=window.LT_EPS||[];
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
  bars.innerHTML='<button id="hold" aria-label="'+(held?"Play":"Pause")+' photos">'+ico(held?"play":"pause")+"</button>";
  var who=$("#who",m),nm=$(".nm",who),ul=$(".ul",who),load=function(n){var i=$("img",ph[n]);if(!i.src)i.src=asset(i.dataset.src);return i};
  /* the name lives in the headline, in the same size. On a phone a name that fits stays on one line, and a longer one puts the last name under it.
     The headline keeps the room of the longest one, so nothing under it moves. */
  var small=function(){return innerWidth<=760},was=null,lines=function(L){var b=D.createElement("b");L.forEach(function(ws){var u=D.createElement("u");ws.forEach(function(w,k){if(k)u.appendChild(D.createTextNode("\u00a0"));w.split("").forEach(function(c){var s=D.createElement("s");s.textContent=c;u.appendChild(s)})});b.appendChild(u)});return b};
  var size=function(b){b.style.cssText="position:absolute;visibility:hidden";nm.appendChild(b);var r=[b.offsetWidth,b.offsetHeight];b.remove();b.style.cssText="";return r};
  var word=function(t){var p=t.split(" "),b=lines([p]);if(small()&&p.length>1&&size(b)[0]>who.parentNode.parentNode.clientWidth)b=lines([p.slice(0,-1),p.slice(-1)]);return b};
  var box2=function(b){nm.style.width=b.offsetWidth+"px";nm.style.height=b.offsetHeight+"px"};
  var fit=function(){if(was!==innerWidth){was=innerWidth;nm.textContent="";nm.appendChild(word(C[cur].name));var h=who.parentNode,top=0,one=nm.lastElementChild.offsetHeight;C.forEach(function(c){top=Math.max(top,size(word(c.name))[1])});nm.style.transition="none";box2(nm.lastElementChild);h.style.minHeight="";h.style.minHeight=h.offsetHeight-one+top+"px";void nm.offsetWidth;nm.style.transition=""}else box2(nm.lastElementChild)};
  var name=function(d){var c=C[cur],old=nm.lastElementChild,b=word(c.name),x=d<0?-1:1;$$("b.gone",nm).forEach(function(o){o.remove()});nm.appendChild(b);box2(b);who.href=link(c.p);who.setAttribute("aria-label",c.name);
    if(calm){old.remove();return}old.classList.add("gone");var out=$$("s",old),n=$$("s",b),E="cubic-bezier(.3,.9,.25,1)";
    out.forEach(function(s,i){s.animate([{transform:"none"},{transform:"translateY("+-112*x+"%)"}],{duration:380,delay:i*13,easing:"cubic-bezier(.6,0,.8,.4)",fill:"forwards"})});
    n.forEach(function(s,i){s.animate([{transform:"translateY("+112*x+"%)"},{transform:"none"}],{duration:620,delay:250+i*24,easing:E,fill:"backwards"})});setTimeout(function(){old.remove()},420+out.length*13);
    $(".cam",who).animate([{transform:"none"},{transform:"scale(.72) rotate("+-9*x+"deg)",offset:.35},{transform:"none"}],{duration:800,easing:"cubic-bezier(.3,1.5,.5,1)"})};
  fit();on(window,"resize",fit);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){if(!dead){was=null;fit()}});
  function go(d){if(busy)return;var n=(cur+d+C.length)%C.length,a=ph[cur],b=ph[n],i=load(n);busy=true;
    var move=function(){if(dead)return;cur=n;past=0;name(d);load((n+1)%C.length);b.classList.add("on");
      var e={duration:MOVE,easing:"cubic-bezier(.7,0,.18,1)",fill:"both"},x=d*100;
      b.style.zIndex=2;a.style.zIndex=1;
      var p=b.animate([{transform:"translateX("+x+"%)"},{transform:"none"}],e),q=a.animate([{transform:"none"},{transform:"translateX("+-x+"%)"}],e);
      p.onfinish=function(){a.classList.remove("on");p.cancel();q.cancel();busy=false}};
    (i.decode?i.decode():Promise.resolve()).then(move,move)}
  new IntersectionObserver(function(e){inn=e[0].isIntersecting},{threshold:.01}).observe(box);
  if(live)live.signal.addEventListener("abort",function(){dead=true});
  (function tick(t){if(dead)return;t=t||performance.now();if(!held&&inn&&!busy&&!D.hidden)past+=Math.min(100,t-then);then=t;
    ul.style.setProperty("--f",held?1:Math.min(1,past/HOLD));if(past>=HOLD&&!busy)go(1);requestAnimationFrame(tick)})();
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
  var here=D.body.dataset.page;$$("header nav a,.sheet a").forEach(function(a){if(a.dataset.p===here)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  forms(m);soon(m);steps(m);rows(m);most($("#most",m));most($("#sponsors",m));filters(m);spots(m);plans(m);hero(m);plane(m);if($("#reel",m))opening();
  var s=$("#stage",m);if(s&&s.dataset.id&&/#play$/.test(location.hash)&&hosted)play(s.dataset.id)}
window.LT={theme:theme,mount:mount,close:function(){setSheet(false);if(F.open)F.close()}};
if(!B)mount();
})();

/* ===================================================================
   Sign-in, membership, comments, saving, notes on a cut and the rest.
   PREVIEW ONLY: nothing here talks to a server. "Who am I" is kept in this browser tab,
   passwords are never read or stored, and no card is charged.
   =================================================================== */
(function(){
"use strict";
var D=document,H=D.documentElement,B=window.LT_BUNDLE,root=H.dataset.root||"./",file=location.protocol==="file:"&&!B,hosted=/^https?:$/.test(location.protocol)&&!B,EPS=window.LT_EPS||[],mem={};
var $=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var ico=function(n){return'<svg aria-hidden="true"><use href="#'+n+'"/></svg>'};
var get=function(k,d){try{var v=sessionStorage.getItem("lt-"+k);if(v!==null)return JSON.parse(v)}catch(e){}return k in mem?mem[k]:d},put=function(k,v){mem[k]=v;try{sessionStorage.setItem("lt-"+k,JSON.stringify(v))}catch(e){}};
var asset=function(p){return B?B.file(p):root+p},go=function(p){if(B)B.go(p);else location.href=root+p+(file?"index.html":"")};
var clock=function(s){s=Math.max(0,Math.floor(s));var h=Math.floor(s/3600),m=Math.floor(s/60)%60,z=function(n){return(n<10?"0":"")+n};return(h?h+":"+z(m):m)+":"+z(s%60)},secs=function(t){return t.split(":").reduce(function(a,b){return a*60+ +b},0)};
var me=function(){return get("as","")},here=function(){return B?B.path():""},ticks=[],stopAll=function(){ticks.forEach(clearInterval);ticks=[]};
function every(f,ms){var t=setInterval(f,ms);ticks.push(t);return t}
function back(){var r=get("return",null);put("return",null);return r}
function enter(as,to){put("as",as);var r=back();if(r!==null&&r.b)go(r.b);else if(r!==null&&r.u)location.href=r.u;else go(to)}

/* a question before something that cannot be undone */
function ask(text,yes,then){var d=D.createElement("dialog");d.className="ask";d.innerHTML="<p></p><div class='acts'><button class='btn btn-red'></button><button class='btn btn-glass'>Keep it</button></div>";$("p",d).textContent=text;var b=$$("button",d);b[0].textContent=yes;b[0].onclick=function(){d.close();then()};b[1].onclick=function(){d.close()};d.addEventListener("close",function(){d.remove()});D.body.appendChild(d);d.showModal();b[1].focus()}

function when(m){var a=me(),mb=get("ship","member"),w={out:!a,"in":!!a,member:a==="member"&&mb==="member",ending:a==="member"&&mb==="ending",none:a!=="member",grace:false};$$("[data-when]",m).forEach(function(x){x.hidden=!w[x.dataset.when]});
  if(a)H.dataset.as=a;else delete H.dataset.as;
  $$("[data-me-link]").forEach(function(l){var n=a?"Your account":"Sign in",p=a==="guest"?"account/guest/":a?"account/":"sign-in/";l.setAttribute("href",B?"@@/"+p:root+p+(file?"index.html":""));l.setAttribute("aria-label",n);l.title=n;var s=$("span",l);if(s)s.textContent=n});
  var u=get("me",{});$$("[data-me]",m).forEach(function(x){var v=u[x.dataset.me]||{name:"Your name",user:"your_name",email:"you@example.com"}[x.dataset.me];if("value"in x)x.value=v;else x.textContent=v});
  $$(".need",m).forEach(function(n){n.hidden=!!a})}

/* members: the locks come off and the links open the episode */
function unlock(m){if(me()!=="member")return;$$(".film,.ep",m).forEach(function(a){var i=$("img",a),k=i&&(i.src.match(/[tb]_([\w-]{11})\.webp/)||[])[1],h=a.getAttribute("href")||"";if(!k&&B)EPS.forEach(function(e){if(e.x&&i&&(i.src===B.file("assets/img/t_"+e.id+".webp")||i.src===B.file("assets/img/b_"+e.id+".webp")))k=e.id});var e=EPS.filter(function(x){return x.id===k})[0];if(e&&e.x&&/plus\//.test(h))a.setAttribute("href",B?"@@/"+e.p:root+e.p+(file?"index.html":""))});
  var s=$("#stage",m);if(!s||s.dataset.id)return;var g=EPS.filter(function(e){return e.x&&$("h1",m)&&(e.g||e.t)&&$("img",s)&&D.title.indexOf(e.g||e.t)===0})[0];$$(".locked-half",s).forEach(function(l){l.remove()});if(!g)return;s.dataset.id=g.id;s.insertAdjacentHTML("beforeend",'<button class="hit" data-play="'+g.id+'" aria-label="Play episode"><span>'+ico("play")+"</span></button>");
  $$(".epinfo .acts",m).forEach(function(x){x.innerHTML='<button class="btn btn-red" data-play="'+g.id+'">'+ico("play")+"Play episode</button>"})}

/* some questions show up only when an answer calls for them */
function ifs(m){$$("form:not(.steps)",m).forEach(function(f){if(!$("[data-if]",f))return;var run=function(){$$("[data-if]",f).forEach(function(b){var q=b.dataset.if.split("="),on=$$("[name='"+q[0]+"']",f).some(function(x){return x.checked&&x.value===q[1]});b.hidden=!on;$$("input,textarea",b).forEach(function(x){x.disabled=!on})})};f.addEventListener("change",run);run()});
  var a=$("[data-amt]",m);if(a){var f=a.closest("form"),show=function(){var v=$("[name=Amount]:checked",f).value,o=$("[name=Other]",f).value;a.textContent=v==="other"?(o>0?"$"+o:""):"$"+v};f.addEventListener("input",show);show()}}

/* what the visitor picked in Settings. It stays on their device. */
var setm=null,sets=function(){if(!setm){try{setm=JSON.parse(localStorage.getItem("lt-set")||"{}")}catch(e){setm={}}}return setm},keep=function(){try{localStorage.setItem("lt-set",JSON.stringify(sets()))}catch(e){}},lookm=null,
look=function(v){if(v){lookm=v;try{localStorage.setItem("lt-theme",v)}catch(e){}var dk=v==="dark"||(v==="auto"&&matchMedia("(prefers-color-scheme:dark)").matches);if(dk)delete H.dataset.theme;else H.dataset.theme="light";LT.theme()}
  var s=null;try{s=localStorage.getItem("lt-theme")}catch(e){}s=s||lookm;return s==="auto"?"auto":H.dataset.theme==="light"?"light":"dark"};
function settings(){var d=$("#set"),s=sets(),pick=function(n,v){$$("[name='"+n+"']",d).forEach(function(r){r.checked=r.value===String(v)})};pick("set-look",look());pick("set-big",s.big||"");pick("set-mode",s.mode||"video");pick("set-speed",s.speed||1);$("[name=set-still]",d).checked=!!s.still;LT.close();if(!d.open)d.showModal()}
D.addEventListener("click",function(e){var d=$("#set");if(!d)return;if(e.target.closest("[data-settings]"))settings();else if(e.target===d||e.target.closest("[data-setclose]")||e.target.closest(".srows a"))d.close();
  else if(e.target.closest("[data-setback]")){setm={};keep();look("light");delete H.dataset.big;delete H.dataset.still;settings()}});
D.addEventListener("change",function(e){var n=e.target.name||"",v=e.target.value,s=sets();if(n.indexOf("set-")!==0)return;if(n==="set-look"){look(v);return}
  if(n==="set-big"){s.big=v;if(v)H.dataset.big="1";else delete H.dataset.big}if(n==="set-still"){s.still=e.target.checked?1:"";if(s.still)H.dataset.still="1";else delete H.dataset.still}
  if(n==="set-mode"){s.mode=v;if($("[data-mode]")&&!$("#stage iframe"))audio(v==="audio")}if(n==="set-speed"){s.speed=+v;if(audio.speed)audio.speed(+v)}keep()});

/* the listening player */
var stage0="";
function audio(on){var s=$("#stage"),old=$(".audio",s);$$("[data-mode]").forEach(function(b){b.setAttribute("aria-pressed",(b.dataset.mode==="audio")===on)});stopAll();audio.at=audio.toggle=audio.speed=null;if(old)old.remove();if(on&&$("iframe",s))s.innerHTML=stage0;if(!on)return;
  var e=EPS.filter(function(x){return x.id===s.dataset.id})[0]||{g:"",t:"",l:"0:00"},all=secs(e.l||"0:00"),t=0,sp=+sets().speed||1,run=false,d=D.createElement("div");d.className="audio";
  d.innerHTML='<img alt="" src="'+asset("assets/img/t_"+e.id+".webp")+'"><div class="atop"><b>'+esc(e.g||e.t)+'</b><button data-sp></button></div><div class="ctl"><button data-j="-15" aria-label="Back 15 seconds">'+ico("turn")+'<b>15</b></button><button class="pp" aria-label="Play">'+ico("play")+'</button><button class="fw" data-j="30" aria-label="Skip 30 seconds">'+ico("turn")+'<b>30</b></button></div><div class="abot"><input type="range" min="0" max="'+(all||1)+'" value="0" step="1" aria-label="Where in the episode"><span class="tm"><b></b><b></b></span></div>';s.appendChild(d);
  var r=$("input",d),tm=$$(".tm b",d),pp=$(".pp",d),spb=$("[data-sp]",d),draw=function(){if(all)t=Math.max(0,Math.min(all,t));r.value=t;r.style.setProperty("--p",(all?t/all*100:0)+"%");r.setAttribute("aria-valuetext",clock(t));tm[0].textContent=clock(t);tm[1].textContent=all?clock(all):""};
  audio.toggle=function(){run=!run;pp.innerHTML=ico(run?"pause":"play");pp.setAttribute("aria-label",run?"Pause":"Play")};audio.speed=function(v){sp=v;spb.textContent=sp+"×";spb.setAttribute("aria-label","Speed, "+sp+" times")};audio.at=function(n){t=n;draw()};
  pp.onclick=audio.toggle;r.oninput=function(){t=+r.value;draw()};$$("[data-j]",d).forEach(function(b){b.onclick=function(){t+=+b.dataset.j;draw();b.classList.remove("go");void b.offsetWidth;b.classList.add("go")}});
  spb.onclick=function(){audio.speed(sp===1?1.25:sp===1.25?1.5:sp===1.5?2:1);sets().speed=sp;keep()};every(function(){if(run){t+=.25*sp;if(all&&t>=all)audio.toggle();draw()}},250);audio.speed(sp);draw()}
/* with Audio picked, the big Play button plays the audio */
D.addEventListener("click",function(e){var t=e.target.closest(".epcta [data-play]");if(!t||!$("#stage .audio"))return;e.stopImmediatePropagation();e.preventDefault();audio.toggle();if(scrollY>120)scrollTo({top:0,behavior:"smooth"})},true);

/* one free minute, then the way in */
function preview(){var s=$("#stage"),l=$(".locked-half",s);if(!s||$(".free",s))return;if(l)l.style.visibility="hidden";$$(".over1",s).forEach(function(x){x.remove()});var n=60,f=D.createElement("div");f.className="free";f.setAttribute("role","timer");s.appendChild(f);scrollTo({top:0,behavior:"smooth"});
  var show=function(){f.textContent="Free minute, "+clock(n)+" left"};show();var t=every(function(){n-=1;show();if(n>0)return;clearInterval(t);f.remove();var o=D.createElement("div");o.className="over1";o.innerHTML='<b>That was your free minute</b><p>Join to watch the rest.</p><a class="btn btn-gold" href="'+(B?"@@/plus/":root+"plus/"+(file?"index.html":""))+'">See Latest Talks+</a>';s.appendChild(o)},100)}

/* saved episodes */
function saves(m){var l=get("saved",[]);$$("[data-save]",m).forEach(function(b){var on=l.indexOf(b.dataset.save)>-1;b.setAttribute("aria-pressed",on);$("span",b).textContent=on?"Saved":"Save"});
  var g=$("[data-saved]",m);if(!g)return;var r=EPS.filter(function(e){return l.indexOf(e.id)>-1});$("[data-nosaved]",m).hidden=r.length>0;g.innerHTML=r.map(function(e){return'<a class="ep" href="'+(B?"@@/"+e.p:root+e.p+(file?"index.html":""))+'"><div class="pic"><img alt="" src="'+asset("assets/img/t_"+e.id+".webp")+'"><span class="when">'+[e.l,e.d].filter(Boolean).join(" • ")+"</span></div><h3>"+esc(e.g||e.t)+"</h3>"+(e.g&&e.t?"<p>"+esc(e.t)+"</p>":"")+"</a>"}).join("")}

function signin(){put("return",{b:B?here():"",u:B?"":location.href.split("#")[0]});put("why",1);go("sign-in/")}

/* notes on a cut */
function cut(m){var c=$(".cut",m);if(!c)return;var r=$("[type=range]",c),max=+r.max,st=$(".cstage",c),list=$(".notes",c),pins=$(".pins",c),send=$("[data-sendnotes]",c),done=$("aside .done",c),run=false,mine=[];
  var now=function(){$$("[data-now]",c).forEach(function(x){x.textContent=clock(r.value)})},old=2;
  function draw(){$$(".mine",list).forEach(function(x){x.remove()});mine.forEach(function(n,i){var li=D.createElement("li");li.className="mine";if(n.t!==null)li.dataset.t=n.t;li.innerHTML="<div><b>"+(n.t===null?"The whole video":clock(n.t))+"</b>"+(n.sent?"<em>Sent</em>":'<button data-del="'+i+'">Take it out</button>')+'</div><p dir="auto"></p>';$("p",li).textContent=n.x;list.appendChild(li)});
    pins.innerHTML=$$("[data-t]",list).map(function(x){return'<i style="left:'+x.dataset.t/max*100+'%"></i>'}).join("");var w=mine.filter(function(n){return!n.sent}).length;send.disabled=!w;send.textContent=w?"Send my "+(w===1?"note":w+" notes"):"Send my notes";$(".nonew",c).hidden=mine.length>0}
  r.oninput=now;$("[data-cplay]",c).onclick=function(){run=!run;st.classList.toggle("on",run)};every(function(){if(run&&+r.value<max){r.value=+r.value+1;now()}},1000);
  list.onclick=function(e){var d=e.target.closest("[data-del]");if(d){mine.splice(+d.dataset.del,1);draw();return}var l=e.target.closest("[data-t]");if(l){r.value=l.dataset.t;now()}};
  $("[data-note]",c).onsubmit=function(e){e.preventDefault();var f=e.target;mine.push({x:f.n.value,t:f.at.checked?+r.value:null});f.n.value="";draw()};
  send.onclick=function(){mine.forEach(function(n){n.sent=1});draw();done.textContent="We got your notes. We will write when the next cut is ready."};
  $("[data-approve]",c).onclick=function(){ask(mine.some(function(n){return!n.sent})?"You have notes you did not send. Put the video out the way it is now?":"Put the video out the way it is now?","Yes, put it out",function(){if(D.body.dataset.page==="link")go("link/done/");else{done.textContent="Thank you. We will tell you the day it comes out.";$$("aside .btn,.addn .btn",c).forEach(function(b){b.disabled=true})}})};
  $$("[data-cutn]",c).forEach(function(b){b.onclick=function(){$$("[data-cutn]",c).forEach(function(x){x.setAttribute("aria-pressed",x===b)});var first=b.dataset.cutn==="1";$(".addn",c).hidden=first;$("aside .acts",c).hidden=first;$$(".dn em",c).forEach(function(x){x.hidden=first});$$(".upd",c).forEach(function(x){x.hidden=first})}});now();draw()}

function photo(m){var d=$(".drop",m);if(!d)return;var i=$("input",d),im=$("img",d),v=$("video",d),sp=$("span",d),er=$(".err",d.parentNode),bad=function(t){er.textContent=t;er.hidden=!t;if(t){i.value="";im.hidden=v.hidden=true;sp.hidden=false}};
  ["dragover","dragleave","drop"].forEach(function(e){d.addEventListener(e,function(){d.classList.toggle("hot",e==="dragover")})});
  i.onchange=function(){var f=i.files[0];if(!f)return;bad("");var u=URL.createObjectURL(f);if(/^video/.test(f.type)){v.onloadedmetadata=function(){if(v.duration>15.5)bad("This video is "+Math.round(v.duration)+" seconds. It can be up to 15.")};v.src=u;v.hidden=false;im.hidden=true;v.play().catch(function(){})}else if(/^image/.test(f.type)){im.onerror=function(){im.hidden=true;sp.hidden=false;$("b",sp).textContent=f.name};im.src=u;im.hidden=false;v.hidden=true}else{bad("Pick a photo or a video.");return}sp.hidden=true}}

D.addEventListener("click",function(e){var t=e.target.closest("[data-save],[data-mode],[data-preview],[data-chapter],[data-return],[data-in],[data-again],[data-out],[data-flip],[data-stripe],[data-cancel],[data-keep],[data-ask],[data-alloff],[data-reply],[data-report],[data-paid]");if(!t)return;var d=t.dataset;
  if(d.save){if(!me()){signin();return}var l=get("saved",[]),i=l.indexOf(d.save);if(i<0)l.unshift(d.save);else l.splice(i,1);put("saved",l);saves($("main"))}
  else if(d.mode){audio(d.mode==="audio");if(scrollY>120)scrollTo({top:0,behavior:"smooth"})}
  else if("preview"in d)preview();
  else if(d.chapter){var s=$("#stage"),n=secs(d.chapter);if($(".audio",s)){audio.at(n);scrollTo({top:0,behavior:"smooth"});return}if(hosted){s.innerHTML='<iframe title="'+esc(D.title)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/'+s.dataset.id+"?autoplay=1&rel=0&start="+n+'"></iframe>';scrollTo({top:0,behavior:"smooth"})}else window.open("https://www.youtube.com/watch?v="+s.dataset.id+"&t="+n+"s","_blank","noopener")}
  else if("return"in d)put("return",{b:B?here():"",u:B?"":location.href.split("#")[0]});
  else if("in"in d)enter("in","account/");
  else if("again"in d){t.textContent="Sent again";t.disabled=true}
  else if("out"in d){put("as","");go("")}
  else if(d.flip){var x=$("span",t)||t;x.textContent=d.flip;t.disabled=true;if(d.flip==="All read")$$(".feed .new").forEach(function(n){n.classList.remove("new")})}
  else if("stripe"in d){t.textContent="Stripe’s page opens here"}
  else if("cancel"in d)ask("Cancel your membership? You can still watch until the end of the time you paid for.","Cancel it",function(){put("ship","ending");when($("main"));scrollTo(0,0)});
  else if("keep"in d){put("ship","member");when($("main"))}
  else if(d.ask)ask(d.ask,d.yes,function(){put("as","");go(t.getAttribute("data-go"))});
  else if("alloff"in d){$$(".sw input").forEach(function(c){c.checked=false});t.textContent="All off";t.disabled=true}
  else if("report"in d){var c=t.closest(".cm");c.classList.add("held");t.parentNode.innerHTML="<span class='need'>Thank you. We will take a look.</span>"}
  else if("reply"in d){if(!me()){signin();return}var cm=t.closest(".cm");if($(":scope>.cmform",cm))return;t.parentNode.insertAdjacentHTML("afterend",'<form class="cmform" data-comment><textarea name="c" dir="auto" required aria-label="Your reply" placeholder="Your reply"></textarea><div class="cmrow"><button class="btn btn-red">Reply</button></div></form>');$(".cmform textarea",cm).focus()}
  else if("paid"in d){if(/join/.test(t.getAttribute("href"))){put("as","member");put("ship","member")}}},true);

/* on a phone Share opens the phone's own share menu; anywhere else it copies the link */
D.addEventListener("click",function(e){var t=e.target.closest(".tool[data-share]");if(!t||!navigator.share||!matchMedia("(pointer:coarse)").matches)return;e.stopImmediatePropagation();e.preventDefault();
  navigator.share({title:D.title,url:B?"https://latesttalks.vercel.app/"+B.path():location.href.split("#")[0]}).catch(function(){})},true);
D.addEventListener("submit",function(e){var f=e.target,d=f.dataset;if(f.hasAttribute("data-comment")){e.preventDefault();if(!me()){put("draft",{p:D.title,c:f.c.value});signin();return}var li=D.createElement("li");li.className="cm";li.innerHTML='<div class="cmh"><b></b><span>Now</span></div><p dir="auto"></p>';$("b",li).textContent=get("me",{}).user||"your_name";$("p",li).textContent=f.c.value;var p=f.closest(".cm");if(p){var u=$(":scope>ul",p);if(!u){u=D.createElement("ul");p.appendChild(u)}u.appendChild(li);f.remove()}else{$(".cms").prepend(li);$(".nocm").hidden=true;f.reset()}return}
  if("signin"in d){e.preventDefault();if(/wrong/i.test(f.email.value)){var x=$(".err",f);x.textContent="That email or password is not right. Try again.";x.hidden=false;return}enter("in","account/");return}
  if("ok"in d){e.preventDefault();var o=$(".done",f);o.textContent=d.ok;if(f.name&&f.name.value&&f.username){put("me",{name:f.name.value,user:f.username.value,email:f.email.value})}return}
  if("pay"in d){e.preventDefault();if(d.pay==="join"&&!me()){put("return",{b:B?here():"",u:B?"":location.href.split("#")[0]});go("sign-up/");return}go(d.pay==="gift"?"gift/sent/":d.pay+"/pay/");return}
  if(d.form&&d.either){var ks=d.either.split(",");if(!ks.some(function(n){return $("[name='"+n+"']",f).value.trim()})){e.preventDefault();e.stopImmediatePropagation();$(".done",f).textContent="Go back to step 1 and leave a phone number or an email.";return}}
  if("to"in d){e.preventDefault();if(d.either){var k=d.either.split(",").map(function(n){return $("[name='"+n+"']",f)});if(!k.some(function(i){return i.value.trim()})){var er=$(".done",f);er.textContent="Go back to step 1 and leave a phone number or an email.";return}}
    if(d.to==="sign-up/code/")put("me",{name:f.elements.name.value,user:f.elements.username.value,email:f.elements.email.value});
    if("inOn"in d)enter(d.inOn||"in",d.to);else go(d.to)}},true);
D.addEventListener("change",function(e){if(e.target.name==="as"){put("as",e.target.value);put("ship","member");when($("main"))}});

function mount(){var m=$("main");stopAll();when(m);unlock(m);ifs(m);saves(m);cut(m);photo(m);var sd=$("#set");if(sd&&sd.open)sd.close();var st=$("#stage",m);stage0=st?st.innerHTML:"";if(st&&$("[data-mode]",m)&&sets().mode==="audio"&&!/#play$/.test(location.hash))audio(true);
  var w=$(".why",m);if(w&&get("why",0)){w.textContent="Sign in first, and we bring you right back.";w.hidden=false;put("why",0)}
  var dr=get("draft",null),cf=$(".comments>.cmform",m);if(dr&&cf&&dr.p===D.title){cf.c.value=dr.c;put("draft",null)}
  $$("[name=as]",m).forEach(function(r){r.checked=r.value===me()})}
var old=LT.mount;LT.mount=function(){old();mount()};
/* the hash route keeps the page address; policy links only move down the page */
D.addEventListener("click",function(e){var a=e.target.closest(".policy nav a");if(!a)return;var t=D.getElementById(a.getAttribute("href").slice(1));if(t){e.preventDefault();t.scrollIntoView({behavior:"smooth"})}});
if(!B)mount();
})();
