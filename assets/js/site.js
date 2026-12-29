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
function over(){var h=$(".hero"),o=!!h&&h.getBoundingClientRect().bottom>50&&!sheet.classList.contains("on");head.classList.toggle("over",o);$("meta[name=theme-color]").content=D.documentElement.dataset.theme==="light"&&!o?"#F2F6FC":"#070B16"}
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
  var lines=[],done=$(".done",f),d=new FormData(f);d.forEach(function(v,k){if(v)lines.push(k+": "+v)});
  if(FORMS){d.append("Form",f.dataset.form);done.textContent="Sending…";fetch(FORMS,{method:"POST",body:d,headers:{Accept:"application/json"}}).then(function(r){if(!r.ok)throw 0;f.reset();done.textContent=f.dataset.done||"We got it. We will get back to you."},function(){throw 0}).catch(function(){done.textContent="It did not send. Email us at "+MAIL+"."});return}
  location.href="mailto:"+MAIL+"?subject="+encodeURIComponent(f.dataset.form)+"&body="+encodeURIComponent(lines.join("\n"));done.textContent="Your email opened with your details. Press send to finish."})})}

/* rows with arrows */
function rows(m){$$(".rowsec",m).forEach(function(s){var r=$(".row",s),a=$$(".arr",s);if(!r||!a.length||s.id==="most")return;var up=function(){a[0].disabled=r.scrollLeft<8;a[1].disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-8};
  a.forEach(function(b){b.onclick=function(){r.scrollBy({left:b.dataset.dir*r.clientWidth*.78,behavior:calm?"auto":"smooth"})}});r.addEventListener("scroll",up,{passive:true});on(window,"resize",up);up()})}

/* most watched: moves by itself every 3 seconds and goes round */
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
  var run=function(){var w=words(f.value),n=0;all.forEach(function(a){var ok=match(a.dataset.h,w)&&(kind==="new"||kind==="top"||a.dataset.k===kind);a.hidden=!ok;if(ok)n++});
    $$(".letter",m).forEach(function(l){l.hidden=!$("[data-h]:not([hidden])",l)});$$("[data-calm]",m).forEach(function(x){x.hidden=!!w.length||(tabs.length&&kind!=="new")});none.hidden=n>0};
  f.addEventListener("input",run);
  tabs.forEach(function(b){b.onclick=function(){kind=b.dataset.t;tabs.forEach(function(x){x.setAttribute("aria-pressed",x===b)});
    var o=kind==="top"?first.slice().sort(function(a,c){return c.dataset.v-a.dataset.v}):first;o.forEach(function(x){grid.appendChild(x)});run()}});run()}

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

/* the plane. It starts inside a seat screen, pulls back until you stand in the aisle, then walks forward past the rows.
   Everything is placed in metres: x across, y down from your eyes, z ahead of you. */
function plane(m){var fl=$("#elal",m);fly=null;if(!fl)return;var cv=$("#cabin",m),c=cv.getContext("2d"),v=$("#reel2",m),S=JSON.parse(cv.dataset.shots),cue=JSON.parse(v.dataset.cues);
  var PITCH=1.95,ROWS=13,STOPS=4,SW=.62,TOP=.33,inn=false,dead=false,W=0,H=0,dpr=1,f=1,AISLE=.4,REST=1.9,sprite=null,cur=-1,ready=false;
  var pics=S.map(function(){return null}),logo=new Image();logo.onload=paint;logo.src=asset("assets/img/sponsors/elal.svg");
  function rr(g,x,y,w,h,r){r=Array.isArray(r)?r:[r,r,r,r];g.beginPath();g.moveTo(x+r[0],y);g.lineTo(x+w-r[1],y);g.quadraticCurveTo(x+w,y,x+w,y+r[1]);g.lineTo(x+w,y+h-r[2]);g.quadraticCurveTo(x+w,y+h,x+w-r[2],y+h);g.lineTo(x+r[3],y+h);g.quadraticCurveTo(x,y+h,x,y+h-r[3]);g.lineTo(x,y+r[0]);g.quadraticCurveTo(x,y,x+r[0],y);g.closePath()}
  function lin(g,x0,y0,x1,y1,a){var q=g.createLinearGradient(x0,y0,x1,y1);a.forEach(function(p){q.addColorStop(p[0],p[1])});return q}

  /* the back of one seat, painted once and reused. 700 wide is SW metres. */
  var U=700/SW,SH=1.2,B={x:.085,y:.27,w:.83,h:.56};
  function paint(){var k=D.createElement("canvas"),g;k.width=700;k.height=Math.round(SH*U);g=k.getContext("2d");
    rr(g,0,14,700,k.height,[120,120,0,0]);g.fillStyle=lin(g,0,0,700,0,[[0,"#142650"],[.05,"#35559b"],[.1,"#4a6fbb"],[.14,"#31529a"],[.5,"#385ca6"],[.86,"#31529a"],[.9,"#4a6fbb"],[.95,"#35559b"],[1,"#142650"]]);g.fill();
    g.save();g.clip();g.fillStyle=lin(g,0,14,0,90,[[0,"#ffffff55"],[1,"#ffffff00"]]);g.fillRect(0,0,700,100);g.fillStyle=lin(g,0,700,0,k.height,[[0,"#0a163500"],[1,"#0a1635cc"]]);g.fillRect(0,700,700,k.height);
    g.strokeStyle="#1a2f63";g.lineWidth=3;[84,616].forEach(function(x){g.beginPath();g.moveTo(x,14);g.lineTo(x,k.height);g.stroke()});g.restore();
    g.save();g.shadowColor="#06102a99";g.shadowBlur=24;g.shadowOffsetY=12;rr(g,104,0,492,150,[14,14,8,8]);g.fillStyle=lin(g,0,0,0,150,[[0,"#ffffff"],[.14,"#e9eff9"],[.42,"#fbfcff"],[1,"#dbe4f2"]]);g.fill();g.restore();
    g.fillStyle="#b9c7df";g.fillRect(108,138,484,2);if(logo.naturalWidth||logo.complete)try{g.drawImage(logo,186,56,328,328*24/194)}catch(x){}
    g.save();g.shadowColor="#06102a80";g.shadowBlur=22;rr(g,44,176,612,418,26);g.fillStyle="#070b14";g.fill();g.restore();g.strokeStyle="#4b69a8";g.lineWidth=3;g.stroke();
    g.fillStyle="#5e77a8";[310,350,390].forEach(function(x){g.beginPath();g.arc(x,570,5,0,7);g.fill()});
    rr(g,62,622,576,330,18);g.fillStyle=lin(g,0,622,0,952,[[0,"#d3dcec"],[1,"#9fb0ce"]]);g.fill();g.strokeStyle="#15264f";g.lineWidth=4;g.stroke();g.fillStyle="#fff";g.fillRect(80,625,540,3);
    rr(g,302,636,96,26,8);g.fillStyle="#3d527e";g.fill();
    rr(g,62,1010,576,260,14);g.fillStyle="#172a59";g.fill();g.fillStyle="#2b467f";g.fillRect(62,1010,576,12);
    var n=D.createElement("canvas");n.width=175;n.height=k.height/4;var q=n.getContext("2d");q.imageSmoothingQuality="high";q.drawImage(k,0,0,175,n.height);sprite=[k,n]}
  paint();

  function load(){if(ready)return;ready=true;v.preload="auto";S.forEach(function(s,i){var im=new Image();im.decoding="async";im.onload=function(){pics[i]=im};im.src=asset("assets/img/"+s[0])})}
  function size(){dpr=Math.min(devicePixelRatio||1,W<700?2:1.6);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);var slim=W<761;AISLE=slim?.27:.4;REST=slim?1.95:1.9;f=slim?Math.max(W*1.2,H*.56):Math.max(H*.98,W*.6)}

  var cx,cy,ex,ey,cz;                                   /* centre of view on the canvas, and where your eyes are */
  var X=function(x,z){return cx+(x-ex)*f/z},Y=function(y,z){return cy+(y-ey)*f/z};
  function poly(col,p){c.fillStyle=col;c.beginPath();for(var i=0;i<p.length;i+=3)c[i?"lineTo":"moveTo"](X(p[i],p[i+2]),Y(p[i+1],p[i+2]));c.closePath();c.fill()}
  var clamp=function(x){return Math.max(0,Math.min(1,x))},ss=function(x){x=clamp(x);return x*x*(3-2*x)};
  var wall,N=.16;

  function room(end){var i,s,z,far=end-cz,L=wall;
    c.fillStyle="#9fb1cf";c.fillRect(0,0,W,H);
    poly(lin(c,0,Y(-1.02,1.2),0,Y(-1.02,far),[[0,"#aebfdd"],[1,"#eaf1ff"]]),[-L,-1.02,N,L,-1.02,N,L,-1.02,far,-L,-1.02,far]);
    poly("#2c4785",[-L,1.15,N,L,1.15,N,L,1.15,far,-L,1.15,far]);poly("#24407c",[-AISLE,1.15,N,AISLE,1.15,N,AISLE,1.15,far,-AISLE,1.15,far]);
    for(z=Math.ceil((cz+.3)/.39)*.39;z<Math.min(end,cz+14);z+=.39){var g=z-cz;if(g>.3)[-1,1].forEach(function(s){poly("#a9d2ff",[s*(AISLE-.045),1.15,g,s*(AISLE-.015),1.15,g,s*(AISLE-.015),1.15,g+.17,s*(AISLE-.045),1.15,g+.17])})}
    [-1,1].forEach(function(s){
      poly(lin(c,X(s*L,2),0,X(s*L,far),0,[[0,"#dbe5f4"],[1,"#a5b6d4"]]),[s*L,-.5,N,s*L,-.5,far,s*L,1.15,far,s*L,1.15,N]);
      for(z=Math.ceil((cz+.3)/.975)*.975+.3;z<end;z+=.975){var q=z-cz;if(q<.35)continue;win(s,q,.205,.25,"#f7faff");win(s,q,.172,.217,"#8fa4c6");win(s,q,.15,.195,lin(c,0,Y(-.32,q),0,Y(.08,q),[[0,"#4b97e6"],[.6,"#b7dbfa"],[1,"#ffffff"]]))}
      poly("#8195ba",[s*L,-.5,N,s*(L-.75),-.54,N,s*(L-.75),-.54,far,s*L,-.5,far]);
      poly(lin(c,X(s*(L-.75),2),0,X(s*(L-.75),far),0,[[0,"#f4f8ff"],[1,"#b3c3de"]]),[s*(L-.75),-.54,N,s*(L-.88),-.98,N,s*(L-.88),-.98,far,s*(L-.75),-.54,far]);
      poly("#ffffff",[s*.3,-1.02,N,s*.4,-1.02,N,s*.4,-1.02,far,s*.3,-1.02,far]);
      c.strokeStyle="#ffffffd0";c.lineWidth=2;c.beginPath();c.moveTo(X(s*(L-.75),N),Y(-.54,N));c.lineTo(X(s*(L-.75),far),Y(-.54,far));c.stroke();
      for(z=Math.ceil(cz/PITCH)*PITCH;z<end;z+=PITCH){var a=z-cz;if(a<.25)continue;c.strokeStyle="#5f749b";c.lineWidth=Math.min(4,3.4/a);c.beginPath();c.moveTo(X(s*(L-.75),a),Y(-.54,a));c.lineTo(X(s*(L-.88),a),Y(-.98,a));c.stroke();
        var b=a+PITCH/2;poly("#6d82a8",[s*(L-.763),-.585,b-.16,s*(L-.776),-.63,b-.16,s*(L-.776),-.63,b+.16,s*(L-.763),-.585,b+.16]);
        for(i=0;i<3;i++){c.fillStyle="#fffbe6";c.beginPath();c.ellipse(X(s*(L-.16-i*.2),b),Y(-.52,b),.045*f/b,Math.max(.8,.014*f/b),0,0,7);c.fill()}}});
    /* front of the cabin */
    var x0=X(-L,far),x1=X(L,far),y0=Y(-1.02,far),y1=Y(1.15,far);c.fillStyle="#7f93b8";c.fillRect(x0,y0,x1-x0,y1-y0);x0=X(-.34,far);x1=X(.34,far);y0=Y(-.62,far);c.fillStyle="#1d3a78";c.fillRect(x0,y0,x1-x0,y1-y0);
    c.strokeStyle="#142c5e";c.lineWidth=Math.max(.6,.02*f/far);for(i=1;i<7;i++){c.beginPath();c.moveTo(x0+(x1-x0)*i/7,y0);c.lineTo(x0+(x1-x0)*i/7,y1);c.stroke()}
    c.fillStyle="#2fcf78";c.fillRect(X(-.13,far),Y(-.78,far),.26*f/far,.09*f/far)}
  function win(s,z,a,b,col){c.fillStyle=col;c.beginPath();for(var i=0;i<26;i++){var t=i/26*6.2832,u=Math.cos(t),w=Math.sin(t);u=Math.sign(u)*Math.pow(Math.abs(u),.62);w=Math.sign(w)*Math.pow(Math.abs(w),.62);var q=z+a*u;c[i?"lineTo":"moveTo"](X(s*wall,q),Y(-.12+b*w,q))}c.closePath();c.fill()}

  function cover(im,iw,ih,x,y,w,h){var k=Math.max(w/iw,h/ih),sw=w/k,sh=h/k;try{c.drawImage(im,(iw-sw)/2,(ih-sh)/2,sw,sh,x,y,w,h)}catch(e){}}
  function row(r,z,ui){var s,j,past=z<.2,d=function(k){return Math.max(.13,z+k)};if(!past)var w=SW*f/z,h=SH*f/z,y=Y(TOP,z);
    [-1,1].forEach(function(s){for(j=2;j>=0;j--){var mid=s*(AISLE+SW/2+j*(SW+.06)),x=past?0:X(mid-SW/2,z);if(past?j:x>W+.5*w||x+w<-.5*w)continue;
      if(!j){var e=s*AISLE,o=s*(AISLE+.07);                 /* the side of the aisle seat: cushion, back, armrest */
        var side=function(col,a,b,y0,y1,y2){poly(col,[e,y0,d(a),e,y2===undefined?y0:y2,d(b),e,y1,d(b),e,y1,d(a)])};
        side("#132450",.12,.72,TOP+.62,TOP+.95);side("#1d346c",0,.15,TOP+.03,TOP+1,TOP+.06);
        poly("#d3dcec",[e,TOP+.42,d(.1),o,TOP+.42,d(.1),o,TOP+.42,d(.66),e,TOP+.42,d(.66)]);side("#8495b5",.1,.66,TOP+.42,TOP+.49)}
      if(past)continue;
      if(sprite)c.drawImage(sprite[w*dpr<190?1:0],x,y,w,h);
      var sx=x+w*B.x,sy=y+w*B.y,bw=w*B.w,bh=bw*9/16,first=r===0&&s>0&&!j,n=first?0:1+(r*6+(s>0?0:3)+j)%(S.length-1);
      if(first&&!calm&&v.readyState>1&&v.currentTime>0)cover(v,v.videoWidth,v.videoHeight,sx,sy,bw,bh);else if(pics[n])cover(pics[n],pics[n].naturalWidth,pics[n].naturalHeight,sx,sy,bw,bh);else{c.fillStyle="#1b2c52";c.fillRect(sx,sy,bw,bh)}
      if(bw>W*.1){c.globalAlpha=ui*clamp((bw-W*.1)/(W*.04));c.fillStyle=lin(c,0,sy+bh*.55,0,sy+bh,[[0,"#04070F00"],[1,"#04070Fd0"]]);c.fillRect(sx,sy+bh*.5,bw,bh*.5);
        var name=S[first&&cur>0?cur:n][1],px=bw*.072;c.font="700 "+px+"px Archivo, sans-serif";c.fillStyle="#fff";c.textBaseline="alphabetic";c.fillText(name,sx+bw*.05,sy+bh*.91,bw*.9);c.globalAlpha=1}}})}

  function draw(){var r=fl.getBoundingClientRect(),span=r.height-H,q=calm?.24:clamp(-r.top/span),p=calm?1:clamp(q/.22),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,t=calm?0:clamp((q-.25)/.7)*STOPS,i=Math.min(STOPS,Math.floor(t)),step=i+ss((t-i-.14)/.72);
    var sx=AISLE+SW/2,sy=TOP+SW*(B.y+B.w*9/32),sw=SW*B.w,near=Math.min(sw*f/W,sw*9/16*f/H)*.97,dist=near*Math.pow(REST/near,e),slim=W<761;
    ex=sx*(1-e);ey=sy*(1-e);cx=W/2;cy=H*(.5+((slim?.27:.3)-.5)*e);wall=AISLE+3*(SW+.06)+.06;
    cz=-dist+step*PITCH;var walk=calm?0:Math.sin(step*Math.PI*4)*.012*(step%1?1:0);ey+=walk;
    c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingQuality="high";var end=ROWS*PITCH;room(end);
    for(var n=ROWS-1;n>=0;n--){var z=n*PITCH-cz;if(z<-.7)continue;row(n,z,n?1:clamp((e-.55)/.3))}
    fl.style.setProperty("--tx",calm?1:clamp((p-.72)/.25))}
  var cueOn=function(){var t=v.currentTime;if(t>=cue[3]-.3){v.currentTime=0;t=0}cur=t>=cue[2]?2:t>=cue[1]?1:0};v.addEventListener("timeupdate",cueOn);
  function loop(){if(dead||!inn)return;draw();requestAnimationFrame(loop)}
  new IntersectionObserver(function(e){if(e[0].isIntersecting)load()},{rootMargin:"900px"}).observe(fl);
  new IntersectionObserver(function(e){var was=inn;inn=e[0].isIntersecting;if(inn){load();if(!calm){var p=v.play();p&&p.catch(function(){})}if(!was)loop()}else v.pause()},{threshold:0}).observe(fl);
  if(live)live.signal.addEventListener("abort",function(){dead=true});
  on(window,"resize",function(){size();draw()});size();draw()}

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
  forms(m);rows(m);most($("#most",m));filters(m);spots(m);hero(m);plane(m);if($("#reel",m))opening();
  var s=$("#stage",m);if(s&&s.dataset.id&&/#play$/.test(location.hash)&&hosted)play(s.dataset.id)}
window.LT={mount:mount,close:function(){setSheet(false);if(F.open)F.close()}};
if(!B)mount();
})();
