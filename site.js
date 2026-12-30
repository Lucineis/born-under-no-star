const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id),TW=MEN.filter(m=>!m.last);
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const NS="http://www.w3.org/2000/svg",mk=(t,c)=>{const e=document.createElementNS(NS,t);c&&e.setAttribute("class",c);return e};
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
const OPH='<path d="M7 3.500v7.500a5 5 0 0 0 10 0V3.500M2.500 12.500c3-4 5.500-3 9.500 0s6.500 3 9.500-1" fill="none" stroke="currentColor" stroke-width="2"/>';
const sign=m=>`<svg class="sign" viewBox="0 0 24 24" aria-hidden="true">${SKY[m.id].g?`<path d="${SKY[m.id].g}"/>`:OPH}</svg>`;
const COL={torvald:"#9c2424",bram:"#9a6412",caspian:"#3d4c94",edmund:"#136b78",aurelio:"#b8701a",anselm:"#66748c",leopold:"#7f7349",nazir:"#6526a0",roan:"#97421a",aldric:"#33506b",soren:"#2559b0",ilya:"#0f7466",oswin:"#3f7a34"};
const gem=m=>`<span class="gem" style="--c:${COL[m.id]}">${sign(m)}</span>`;
const say=m=>m.raw?m.quote:`\u201c${m.quote}\u201d`;
// draws a man's stars in a box
function draw(id,x,y,w,h,r){const {st,ln}=SKY[id],P=st.map(([a,b])=>[+(x+a*w).toFixed(1),+(y+b*h).toFixed(1)]);
 return {d:ln.map(([a,b])=>`M${P[a]}L${P[b]}`).join(""),dots:P.map((p,i)=>`<circle class="s" cx="${p[0]}" cy="${p[1]}" r="${i%3?r:r*1.5}"/>`).join("")}}
const over=id=>{const c=draw(id,14,46,72,60,1.3);return `<path d="${c.d}"/>${c.dots}`};

// Pictures you add later: any of .jpg .png .webp .jpeg works.
const found={};
function pic(path,cb){if(path in found){found[path]&&cb(found[path]);return}
 const ext=["jpg","png","webp","jpeg"];let i=0;const t=new Image;t.onload=()=>{found[path]=t.src;cb(t.src)};t.onerror=()=>++i<ext.length?t.src=`img/${path}.${ext[i]}`:found[path]="";t.src=`img/${path}.${ext[0]}`}

// the wheel: twelve signs, and a gap
const SLOTS=["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","","sagittarius","capricorn","aquarius","pisces"];
const talk=$(".say"),wheel=$("#wheel"),orbs=$("#orbs");
{const P=(r,a)=>{a=(a-90)*Math.PI/180;return (200+r*Math.cos(a)).toFixed(1)+" "+(200+r*Math.sin(a)).toFixed(1)},N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
 const star=(r,a,s)=>`<path transform="translate(${P(r,a)}) rotate(${a})" d="M0-${s}Q0 0 ${s*.6} 0Q0 0 0 ${s}Q0 0-${s*.6} 0Q0 0 0-${s}z" fill="url(#wg)"/>`;
 wheel.innerHTML=`<defs><linearGradient id="wg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="400"><stop stop-color="#fff0be"/><stop offset=".25" stop-color="#c98f35"/><stop offset=".45" stop-color="#ffeeb4"/><stop offset=".7" stop-color="#a9702a"/><stop offset="1" stop-color="#ffe09a"/></linearGradient><radialGradient id="wd"><stop offset=".3" stop-color="#1a1650"/><stop offset=".56" stop-color="#0a0f2c"/><stop offset=".58" stop-color="#0e1542"/><stop offset="1" stop-color="#1b1147"/></radialGradient></defs>
 <circle cx="200" cy="200" r="197" fill="url(#wd)" fill-opacity=".86"/>
 <g fill="none" stroke="url(#wg)"><circle cx="200" cy="200" r="197" stroke-width="3"/><circle cx="200" cy="200" r="186" stroke-width="1"/><circle cx="200" cy="200" r="152" stroke-width=".8" opacity=".6"/><circle cx="200" cy="200" r="117" stroke-width="2.500"/><circle cx="200" cy="200" r="112.500" stroke-width=".8"/></g>
 <g class="turn"><path stroke="url(#wg)" d="${N(180,i=>`M${P(i%5?192:188,i*2)}L${P(195.5,i*2)}`)}"/></g>
 ${N(13,i=>{const a=(i+.5)/13*360;return `<path stroke="url(#wg)" stroke-width=".8" opacity=".7" d="M${P(118,a)}L${P(141,a)}M${P(163,a)}L${P(186,a)}"/>`+star(152,a,11)})}
 <g class="back" fill="url(#wg)">${N(24,i=>{const a=i*15;return i%2?`<path d="M${P(111,a-3)}Q${P(104,a+3)} ${P(97,a)}Q${P(104,a+6)} ${P(111,a+3)}z"/>`:`<path d="M${P(111,a-4)}L${P(94,a)}L${P(111,a+4)}z"/>`})}</g>`}
let poked=0;
SLOTS.forEach((s,i)=>{const m=s?TW.find(t=>t.sign.toLowerCase()===s):by("oswin"),a=(i/13*360-90)*Math.PI/180,b=document.createElement("button");
 b.className="orb"+(s?"":" hole");b.style.cssText=`left:${50+38*Math.cos(a)}%;top:${50+38*Math.sin(a)}%;--i:${i*5%13}`;
 b.setAttribute("aria-label",s?`${m.sign}. Meet ${m.name}`:"A gap in the sky");
 b.innerHTML=s?`<span class="face"><img src="img/faces/${m.id}.jpg" alt=""></span>${gem(m)}`:'<span class="face"></span>';
 b.onclick=s?()=>location.hash=m.id:()=>{poked++;
  if(poked===1)talk.textContent="There isn't anything there. It's just a gap. You probably looked at it by accident.";
  else if(poked===2){const c=draw(m.id,5,5,90,90,3);talk.textContent="Nobody's supposed to look at that bit twice.";b.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${c.d}"/>${c.dots}</svg>`);b.classList.add("seen")}
  else location.hash="oswin"};
 orbs.append(b)});
// one of them lights up at a time
if(!still){const cs=[...orbs.querySelectorAll(".orb:not(.hole)")];let n=0;setInterval(()=>{cs[n].classList.remove("lit");n=(n+5)%cs.length;cs[n].classList.add("lit")},2600)}

// the rest of the sky, and now and then another one falls
(()=>{const c=$("#stars"),x=c.getContext("2d");let w,h,last=0,fall=null,next=5000;
 const F=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()**3*1.7,p:Math.random()*7,s:.4+Math.random(),g:Math.random()<.3}));
 const paint=t=>{x.clearRect(0,0,w,h);const lift=scrollY*.06;for(const f of F){const X=f.x*w,Y=(((f.y*h-lift*f.r)%h)+h)%h,a=still?.7:.25+.75*Math.sin(t*.0011*f.s+f.p)**2;x.globalAlpha=a;x.fillStyle=f.g?"#ffdf96":"#fff";x.beginPath();x.arc(X,Y,f.r,0,7);x.fill();
   if(f.r>1.45){const k=f.r*5*a;x.fillRect(X-k,Y-.35,k*2,.7);x.fillRect(X-.35,Y-k,.7,k*2)}}
  if(!still&&t>next){next=t+7000+Math.random()*9000;fall={t,x:Math.random()*w*.8+w*.2,y:Math.random()*h*.4}}
  if(fall){const k=(t-fall.t)/900;if(k>1)fall=null;else{const X=fall.x-k*w*.5,Y=fall.y+k*h*.3,g=x.createLinearGradient(X,Y,X+90,Y-54);g.addColorStop(0,"#fff6d8");g.addColorStop(1,"#ffd98a00");x.globalAlpha=1-k*k;x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.lineTo(X+90,Y-54);x.stroke()}}};
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);paint(0)};size();addEventListener("resize",size);
 if(still)return;const loop=t=>{if(t-last>32){last=t;paint(t)}requestAnimationFrame(loop)};requestAnimationFrame(loop)})();

// whose are you?
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"],LEN=[31,29,31,30,31,30,31,31,30,31,30,31];
const f=$("#bday"),sm=f.elements.m,sd=f.elements.d,mark=$(".mark");
sm.innerHTML=MON.map((n,i)=>`<option value="${i+1}">${n}</option>`).join("");
const days=()=>{const k=+sd.value||1,n=LEN[sm.value-1];sd.innerHTML=Array.from({length:n},(_,i)=>`<option>${i+1}</option>`).join("");sd.value=Math.min(k,n)};days();sm.addEventListener("change",days);
const whose=(m,d)=>{const v=m*100+d,s=TW.map(t=>[t.from[0]*100+t.from[1],t]).sort((a,b)=>b[0]-a[0]);return (s.find(e=>e[0]<=v)||s[0])[1]};
const ARM='<svg class="arm" viewBox="0 0 400 180" aria-hidden="true"><defs><linearGradient id="armg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#5a5aa8"/><stop offset=".5" stop-color="#3a3580"/><stop offset="1" stop-color="#7a4f9a"/></linearGradient></defs><path class="flesh" d="M60 34C130 42 180 56 226 58c22 0 34-10 50-26 14-14 30-24 46-26 12-1 16 9 8 18-12 13-22 20-30 32 30-4 66-6 100-4v96c-40 4-84 2-116-8-22-7-38-16-60-15-46 2-96 14-164 20z"/><path class="fold" d="M228 63c5 18 5 40-1 59M236 62c5 19 5 42-1 61M300 56c-20 12-28 34-22 62M330 60c-14 24-10 54 14 76M352 74c16-4 32-5 48-3M348 98c18 0 34 2 52 6"/><path class="cuff" d="M-4 20h70c6 0 8 4 7 10-4 40-3 82 2 114 1 7-2 11-8 11H-4z"/><path class="fold" d="M56 24c-5 40-4 86 2 126M8 48c14 4 22 4 34 0M6 118c14-6 24-6 38-2"/></svg>';
f.addEventListener("submit",e=>{e.preventDefault();const mo=+sm.value,d=+sd.value,m=whose(mo,d),v=mo*100+d,odd=v>=1129&&v<=1217;
 mark.innerHTML=`<div class="skin">${ARM}${sign(m)}</div><div class="who"><img src="img/men/${m.id}-s.jpg" alt=""><div><h3>You belong to ${m.name}</h3><p>${m.hook}</p>${odd?"<p class=\"odd\">That's funny. There's something else on there, very faint, underneath. It looks like a snake. These nights used to be somebody else's.</p>":""}<button class="go" data-man="${m.id}">Meet ${m.name}</button></div></div>`});
$(".bare").addEventListener("click",()=>{mark.innerHTML='<div class="skin">'+ARM+'</div><div><h3>Then you don\'t belong to anybody</h3><p>Oh dear. Pull your sleeve down, and don\'t run. All twelve of them are going to want to meet you.</p><a class="go" href="#lords">Get it over with</a></div>'});

mark.innerHTML=`<div class="skin">${ARM}</div>`;

$(".plates").innerHTML=TW.map(m=>`<a class="plate" href="#${m.id}" style="--c:${COL[m.id]}"><span class="arch"><span class="in"><img src="img/men/${m.id}-s.jpg" alt="" loading="lazy" width="440" height="660"><svg class="over" viewBox="0 0 100 150" aria-hidden="true">${over(m.id)}</svg></span></span>${gem(m)}<span class="name">${m.name}</span><span class="sub">${m.sign}</span></a>`).join("");
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shine");io.unobserve(e.target)}}),{threshold:.6});document.querySelectorAll(".plate").forEach(p=>io.observe(p))}
document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});

// everybody forgets him when they look away, and so does this page
const gap=$(".gap");let met=0;
const forget=()=>{gap.innerHTML=`<button class="none">${met?"There's an empty frame here. Have you two met? You've got the feeling that you might have.":"There's one more frame. It's empty. Nobody can remember what used to be in it."}</button>`};
gap.addEventListener("click",e=>{if(!e.target.closest(".none"))return;met++;gap.innerHTML=`<a class="him frame" href="#oswin"><img src="img/men/oswin-s.jpg" alt=""><span><b>Oswin</b><span>${met>1?"Hello again. It's all right. You weren't to know.":"There you are. Don't look away just yet."}</span></span></a>`;$(".him",gap).focus({preventScroll:true})});
new IntersectionObserver(e=>{if(!e[0].isIntersecting&&$(".him",gap)&&!$("#prof").open)forget()}).observe(gap);forget();

$(".tells ul").innerHTML=TW.map(m=>`<li>${gem(m)}<div><button data-man="${m.id}">${m.name}</button>${m.tell}</div></li>`).join("");

const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}">${by(k).name}</button><br>${v}</li>`).join("")}</ul>`;
const dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="pic"><img src="img/men/${m.id}.jpg" alt="${m.name}" width="800" height="1200"></div><div class="info">${gem(m)}
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p>${m.title}. Looks ${m.looks}. ${m.realm?`His is ${m.realm}.`:"He hasn't got a realm. He's got an inn."}</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 ${m.last?'<p class="warn">Play him last. All twelve of the others are in his story, and it gives away how every one of theirs ends.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 <p class="said">${say(m)}</p>
 <h3>How to tell he likes you</h3><p>${m.tell}</p>

 ${Object.keys(m.ties).length?`<h3>The others</h3>${ties(m)}`:"<h3>The others</h3><p>They get very uncomfortable if you ask. They look at the empty chair, and then they look at you, and they say, \u201cWhat chair?\u201d</p>"}
 <button class="copy">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | Born Under No Star"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="Born Under No Star";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood");
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p>`+MOODS[k][2].map(by).map(m=>`<button class="pick" data-man="${m.id}"><video ${still?"":"autoplay"} muted loop playsinline preload="none" poster="img/banners/${m.id}.jpg" aria-label="${m.name}, ${m.title}"><source src="img/banners/${m.id}.mp4" type="video/mp4"></video><span>${m.hook}</span></button>`).join("")}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("laugh");

const ICO={
rimewald:"M-26 16L-9-14 0 2 9-20 27 16zM-14-5l5 4 4-4M4-11l5 5 5-4",
redmarches:"M-26 16L-13-8 0 16zM0 16L13-12 27 16zM-13-8v-9l8 3-8 3M13-12v-9l8 3-8 3M-13 16V6M13 16V4",
evergone:"M-16 12L-26 12-16-12-6 12zM16 12L6 12 16-12 26 12zM0 16L-12 16 0-18 12 16zM0 16v5M-16 12v5M16 12v5",
saltings:"M-18 8V-8h7v-9h7v5h6v-8h8v12h8V8zM-14 8l-8 10M-5 8l-4 11M5 8l4 11M14 8l8 10M-3 8V1h5v7",
goldenacre:"M0 18V-6M0-18c5 4 5 8 0 12-5-4-5-8 0-12M0 0c2-6 6-8 11-7-1 5-5 8-11 7M0 0c-2-6-6-8-11-7 1 5 5 8 11 7M0 9c2-6 6-8 11-7-1 5-5 8-11 7M0 9c-2-6-6-8-11-7 1 5 5 8 11 7",
evenlands:"M-24 16V0h12v-6L0-17 12-6v6h12v16zM-3 16V7h6v9M0-17v-7M-3-21h6M-18 5v6M18 5v6",
verity:"M0-20V14M-10 16h20M-20-12L0-16 20-12M-20-12l-7 14h14zM20-12L13 2h14z",
parallax:"M-14 16L-22-4-10-20 0-4zM0 16L-6-8 4-22 14-8 8 16zM14 16l4-20 9 8-3 12zM-10-20l-4 36M4-22L2 16",
sablevale:"M0 0c-8-4-9-14 0-19 9 5 8 15 0 19M0 0c-4-8-14-9-19 0 5 9 15 8 19 0M0 0c4-8 14-9 19 0-5 9-15 8-19 0M0 0v19M0 14c4-5 8-6 12-5M0 14c-4-5-8-6-12-5",
solace:"M-11 0a11 11 0 1 0 22 0 11 11 0 1 0-22 0M0-15v-7M0 15v7M-15 0h-7M15 0h7M-11-11l-5-5M11-11l5-5M-11 11l-5 5M11 11l5 5",
hush:"M-18 6V-5l7-7 7 7V6zM2 6V-2l7-7 7 7v8zM-26-18q6-6 13 0t13 0 13 0 13 0M-26 14q6-6 13 0t13 0 13 0 13 0",
overcast:"M-5 4L-3-20 0-26 3-20 5 4zM-3-12H3M-4-4H4M-20 16a8 8 0 0 1 2-15 10 10 0 0 1 16 0 9 9 0 0 1 15 1 7 7 0 0 1 5 14z"};
const pins=$("#pins"),SEA=["hush","overcast"];
function place(p){pins.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 const box=$(".place");box.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p>${p.who?`<button data-man="${p.who}">Meet ${by(p.who).name}</button>`:""}`;
 if(p.who)pic("scenes/"+p.id,src=>{if($(`[data-id=${p.id}]`,pins).getAttribute("aria-pressed")==="true"&&!box.querySelector("img")){const im=new Image;im.src=src;im.alt=p.name;box.prepend(im)}})}
{const gl=$("#glow");gl.innerHTML=`<defs>${PLACES.map(p=>`<radialGradient id="gl-${p.id}"><stop stop-color="${COL[p.who]}"/><stop offset=".45" stop-color="${COL[p.who]}" stop-opacity=".75"/><stop offset="1" stop-color="${COL[p.who]}" stop-opacity="0"/></radialGradient>`).join("")}</defs>`+PLACES.filter(p=>!SEA.includes(p.id)).map(p=>`<circle cx="${p.x}" cy="${p.y}" r="92" fill="url(#gl-${p.id})"/>`).join("")}
for(const p of PLACES){const g=mk("g","pin"+(SEA.includes(p.id)?" sea":""));g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.innerHTML=`<rect class="hit" x="-38" y="-30" width="76" height="72"/><path class="ico" d="${ICO[p.id]}"/><text y="36">${p.name.replace(/^The /,"")}</text>`;press(g,()=>place(p));pins.append(g)}
{const g=mk("g","pin");g.dataset.id="cross";g.setAttribute("aria-label","A crossroads");g.setAttribute("transform","translate(216 254)");g.innerHTML='<circle class="hit" r="20"/><circle class="ico" r="3.500"/>';press(g,()=>place({id:"cross",name:"A crossroads",text:"All of the roads meet here. There's a signpost with twelve arms on it, and somebody's painted it beautifully. There isn't anything else. You thought for a moment that you could smell bread."}));pins.append(g)}
place(PLACES[0]);

$("#websvg").innerHTML='<defs><clipPath id="nc"><circle r="39"/></clipPath></defs>';
const ws=$("#websvg"),pos={},seen=new Set;
TW.forEach((m,i)=>{const a=(i/12)*Math.PI*2-Math.PI/2;pos[m.id]=[320+Math.cos(a)*262,304+Math.sin(a)*256]});
for(const m of TW)for(const k in m.ties){const key=[m.id,k].sort().join();if(seen.has(key))continue;seen.add(key);const l=mk("path","tie"),[x,y]=pos[m.id],[u,v]=pos[k];l.setAttribute("d",`M${x} ${y}Q${((x+u)/2*.45+320*.55).toFixed()} ${((y+v)/2*.45+304*.55).toFixed()} ${u} ${v}`);l.dataset.k=key;ws.append(l)}
const linked=(a,b)=>seen.has([a,b].sort().join());
for(const m of TW){const g=mk("g","node"),[x,y]=pos[m.id];g.dataset.id=m.id;g.setAttribute("aria-label",`${m.name}, ${m.sign}`);g.setAttribute("transform",`translate(${x} ${y})`);
 g.innerHTML=`<circle class="disc" r="41"/><image href="img/faces/${m.id}.jpg" x="-39" y="-39" width="78" height="78" clip-path="url(#nc)"/><text y="70">${m.name}</text>`;press(g,()=>web(m));ws.append(g)}
function web(m){ws.querySelectorAll(".tie").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(m.id)));
 ws.querySelectorAll(".node").forEach(g=>{g.classList.toggle("on",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!linked(m.id,g.dataset.id))});
 const back=TW.filter(o=>o.ties[m.id]&&!m.ties[o.id]);
 $(".webtext").innerHTML=`<h3>${m.name}</h3>${ties(m)}${back.length?`<p class="also">Also mixed up with ${back.map(o=>`<button data-man="${o.id}">${o.name}</button>`).join(" and ")}.</p>`:""}`}
web(by("roan"));

$(".sheets").innerHTML=SECRETS.map(s=>`<button class="sheet" aria-expanded="false"><span class="ecl"></span><span><h3>${s.q}</h3><p class="cover">${s.w}. Tap to put it in the light.</p><p class="truth">${s.a}</p></span></button>`).join("");
$(".sheets").addEventListener("click",e=>{const b=e.target.closest(".sheet");b&&b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
