"use strict";
const $ = id => document.getElementById(id);
const element = (tag, className, value) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
};
const icon = name => {
  const node = element("i", "fa-solid fa-" + name);
  node.setAttribute("aria-hidden", "true");
  return node;
};
function namedButton(node, label, symbol) {
  node.replaceChildren(icon(symbol));
  node.setAttribute("aria-label", label);
  node.title = label;
}
function safeLink(url) {
  if (!url) return null;
  try {
    const value = new URL(url, document.baseURI);
    return ["http:", "https:", "mailto:", "tel:"].includes(value.protocol) ? value.href : null;
  } catch { return null; }
}
function link(target, label, url) {
  const href = safeLink(url);
  if (!href) return;
  const a = element("a", "", label);
  a.href = href;
  if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  target.append(a);
  return a;
}
document.querySelectorAll("[data-text]").forEach(node => node.textContent = ui[node.dataset.text]);
document.title = ui.title;
$("role").textContent = profile.role;
$("intro").textContent = profile.intro;
$("specialty").textContent = ui.bioLine;
$("about").textContent = profile.about;
$("focus").setAttribute("aria-label",ui.topics);
profile.focus.forEach(tag => $("focus").append(element("span", "",tag)));
if (profile.portrait?.src) {
  const portrait = $("portrait");
  portrait.alt = profile.portrait.alt || profile.name;
  portrait.src = profile.portrait.src;
  portrait.hidden = false;
}
const nameParts = profile.nameLines || [profile.name];
nameParts.forEach((part,i) => {
  if (i) $("name").append(" ",document.createElement("br"));
  $("name").append(part);
});
$("name").append(element("em","",".")); 
const brandText = element("span");
const [stem, suffix] = profile.brand.split(".");
brandText.append(stem,element("em","",suffix ? "."+suffix : ""));
$("brand").append(element("span","brand-icon",">_"),brandText);
const contact = profile.contacts[0];
$("contact").textContent = contact.label;
$("contact").prepend(element("i","fa-brands fa-linkedin"));
$("contact").href = contact.url;
$("contact").target = "_blank";
$("contact").rel = "noopener noreferrer";
profile.contacts.forEach(channel => {
  const target = channel.secondary ? $("social-links") : $("links");
  const anchor = link(target, channel.label, channel.url);
  if (!anchor) return;
  if (channel === contact) anchor.classList.add("primary-contact");
  if (channel.icon) {
    const symbol = element("i", channel.icon);
    symbol.setAttribute("aria-hidden", "true");
    anchor.prepend(symbol);
  }
});
$("browse").append(icon("layer-group"),ui.browse);
$("bio").append(icon("user"),ui.bio);
$("signature").textContent = profile.brand + " · " + profile.name;
const sections = ["tong-quan","logbook","ho-so"];
sections.forEach((id,i) => {
  const a = element("a","",ui.nav[i]);
  a.href = "#"+id;
  $("nav").append(a);
});
function updateNav() {
  let current = sections[0];
  for (const id of sections) if ($(id).getBoundingClientRect().top <= innerHeight*.4) current = id;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight-2) current = sections.at(-1);
  [...$("nav").children].forEach((a,i) => {
    a.classList.toggle("active",sections[i] === current);
    if(sections[i]===current) a.setAttribute("aria-current","location"); else a.removeAttribute("aria-current");
  });
}
// Anchor links need room for both rows when the navigation wraps.
const header = document.querySelector("header");
const headerSize = new ResizeObserver(() => {
  document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
});
headerSize.observe(header);
addEventListener("scroll",updateNav,{passive:true});
updateNav();
experiences.forEach(e => {
  const row = element("div","exp");
  row.append(element("small","",e.type + " / " + e.code),element("strong","",e.title),element("p","",e.detail));
  if (e.proof) {
    const proof = element("a", "proof-link", ui.proof);
    proof.href = e.proof;
    proof.target = "_blank";
    proof.rel = "noopener noreferrer";
    proof.setAttribute("aria-label", ui.proof + " · " + e.title);
    row.append(proof);
  }
  const group = e.group || (["Chứng chỉ","Thành tích"].includes(e.type) ? "awards" : "experience");
  $(group).append(row);
});
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  namedButton($("theme"),ui.theme + " · " + (theme === "dark" ? ui.light : ui.dark),theme === "dark" ? "sun" : "moon");
}
let savedTheme;
try { savedTheme = localStorage.getItem("thang-lab.theme"); } catch {}
applyTheme(savedTheme === "light" ? "light" : "dark");
$("theme").onclick = () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try { localStorage.setItem("thang-lab.theme",theme); } catch {}
};

// Each canvas uses CSS pixels for layout and device pixels for sharp edges.
function surface(canvas) {
  const ratio = Math.min(devicePixelRatio || 1,2);
  const {width:w,height:h} = canvas.getBoundingClientRect();
  if (!w || !h) return null;
  if (canvas.width!==Math.round(w*ratio) || canvas.height!==Math.round(h*ratio)) {
    canvas.width=Math.round(w*ratio); canvas.height=Math.round(h*ratio);
  }
  const ctx=canvas.getContext("2d");
  ctx.setTransform(ratio,0,0,ratio,0,0);
  ctx.clearRect(0,0,w,h);
  ctx.lineCap="round";ctx.lineJoin="round";
  return {ctx,w,h};
}
function path(c,points,stroke,fill,width=1) {
  c.beginPath(); points.forEach(([x,y],i)=>i ? c.lineTo(x,y) : c.moveTo(x,y));
  if(fill){c.closePath();c.fillStyle=fill;c.fill();}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function renderBoard(angle) {
  const box = surface($("assembly")); if(!box) return;
  const {ctx:c,w,h}=box;
  const scale = Math.min(w/345,h/205);
  const ax=Math.cos(angle), bx=-Math.sin(angle), ay=Math.sin(angle)*.51, by=Math.cos(angle)*.51;
  const point=(x,y,z=0)=>[w*.50+(x*ax+y*bx)*scale,h*.50+(x*ay+y*by-z*.94)*scale];
  const polygon=(pts,z,stroke,fill,width=.8)=>path(c,pts.map(p=>point(p[0],p[1],z)),stroke,fill,width*scale);
  const rect=(x,y,a,b)=>[[x,y],[x+a,y],[x+a,y+b],[x,y+b],[x,y]];
  function block(x,y,a,b,z,height,top,side,edge) {
    const pts=rect(x,y,a,b);
    for(let i=0;i<4;i++){
      const one=pts[i],two=pts[i+1];
      const normal=(two[0]-one[0])*by-(two[1]-one[1])*ay;
      if(normal<0) path(c,[point(...one,z),point(...two,z),point(...two,z+height),point(...one,z+height)],edge,side,.6*scale);
    }
    polygon(pts,z+height,edge,top);
  }
  function planeText(value,x,y,z,size,color,bold=false) {
    c.save();const [u,v]=point(x,y,z);
    c.transform(ax*scale,ay*scale,bx*scale,by*scale,u,v);
    c.fillStyle=color;c.font=(bold?"bold ":"")+size+"px monospace";c.fillText(value,0,0);c.restore();
  }
  function via(x,y,z,r,stroke,fill) {
    const p=point(x,y,z);c.beginPath();c.ellipse(p[0],p[1],r*scale,r*.51*scale,0,0,Math.PI*2);
    c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=.8*scale;c.stroke();
  }
  const edge=[[-92,-42],[-86,-48],[85,-48],[91,-42],[91,42],[85,48],[-86,48],[-92,42],[-92,-42]];
  c.save();c.setLineDash([3*scale,3*scale]);polygon(edge,-19,"#687680",null,.55);
  for (const [x,y] of [[-86,-39],[84,40],[-85,40],[84,-40]]) path(c,[point(x,y,-19),point(x,y,2)],"#5c666b",null,.6*scale);
  c.restore();
  for(let i=0;i<17;i++)for(const side of [-1,1]){
    const x=-72+i*8.9,y=side*43;
    block(x-1.2,y-1.2,2.5,2.5,-13,13,"#c5b6a6","#827d77","#c3a08a");
  }
  polygon(edge,-1,"#879199","#232c32",1.15);
  polygon(edge,3,"#e3ad95","#222b30",1.2);
  for(let i=0;i<12;i++){
    const y=-33+i*5.8;
    polygon([[-69,y],[-45,y],[-38,y+4],[12,y+4],[20+i*.8, y+9],[46,y+9],[53,y+3],[68,y+3]],3.4,i%4===0?"#ca896c":"#526163",null,.65);
    via(65,y,3.8,1.15,"#a68b74","#20272b");
  }
  for (const side of [-1,1]) {
    block(-77,side*42-3,154,6,3,3,"#282b2d","#151b20","#8a8a83");
    for(let i=0;i<17;i++) via(-72+i*8.9,side*42,6.4,2.05,"#e0bb96","#2c2c2a");
  }
  for (const [x,y] of [[-85,-37],[-85,37],[83,-37],[83,37]])via(x,y,3.5,3.6,"#c9d0ce","#11191c");
  block(-83,-26,92,53,3.3,2,"#343c3d","#141b1d","#dfab92");
  const antenna=[[-79,19],[-79,-21],[-73,-21],[-73,16],[-68,16],[-68,-21],[-62,-21],[-62,16],[-57,16],[-57,-21],[-53,-21],[-53,19]];
  polygon(antenna,5.6,"#f0ac86",null,1.7);
  block(-49,-23,56,47,5.5,8,"#be8973","#705147","#ffd4b8");
  for(let i=0;i<8;i++)polygon([[-46+i*6.7,-22],[-46+i*6.7,-18]],13.7,"#ffceab",null,.6);
  polygon(rect(-45,-19,48,38),13.7,"#e3b399",null,.65);
  planeText(ui.modelName,-43,-7,14,5.6,"#463b36",true);
  planeText(ui.modelChip,-43,5,14,12,"#362d2a",true);
  planeText(ui.rev,-42,15,14,4.4,"#423730");
  block(22,-10,19,20,3.4,4,"#384249","#1d252a","#b1b8b6");
  for(let j=0;j<8;j++)for(const side of [-1,1])block(24+j*2,side*13-1,1,3,3.4,1.6,"#c1b5a7","#758087","#98958a");
  for(let j=0;j<13;j++){
    const x=12+(j%5)*10, y=j<5?-27:j<10?24:-18;
    block(x,y,6,3,3.3,1.8,"#b8aba1","#545f62","#c3b09a");
  }
  for(const y of [-24,20]) {
    block(65,y-4,10,9,3,3,"#9a9f9a","#555c61","#c6c8bc");
    block(67,y-2,6,5,6,2,"#293238","#24282b","#646d70");
  }
  block(73,-12,21,24,3,8,"#a5a9a7","#60686a","#d9d8ca");
  polygon([[94,-10],[94,10]],9,"#313b40",null,2);
  planeText(ui.rev,11,35,3.8,5.3,"#c7c9c2");
  // Labels remain outside the board as its angle changes.
  [[-18,-13,14,.82,.22,ui.modelLabels[0]],[-24,43,6,.08,.71,ui.modelLabels[1]],[86,0,11,.85,.74,ui.modelLabels[2]]].forEach(([x,y,z,tx,ty,label])=>{
    const start=point(x,y,z), stop=[w*tx,h*ty];
    path(c,[start,[stop[0]+(tx>.5?-13:29),stop[1]],stop],"#b37e67",null,.8);
    c.fillStyle="#efaa87";c.fillRect(start[0]-1.4,start[1]-1.4,2.8,2.8);
    c.font="10px monospace";c.fillStyle="#d5ab96";c.fillText(label,stop[0],stop[1]-5);
  });
}
let rotation=-.54, phase=0, dragging=null, last=0, frame=0, visible=true;
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
let paused=reduceMotion.matches;
function refreshMotion() {
  $("live").textContent=paused ? ui.paused : ui.live;
  $("live").parentElement.classList.toggle("off",paused);
  namedButton($("motion"),paused ? ui.play : ui.pause,paused?"play":"pause");
  $("motion").setAttribute("aria-pressed",String(paused));
}
function drawFrame(now) {
  frame=0;
  if (!visible || document.hidden) {last=0;return;}
  if(!paused && dragging===null && last) phase+=Math.min(now-last,80)*.00024;
  last=now;
  renderBoard(rotation+Math.sin(phase)*.32);
  if (!paused && dragging===null) frame=requestAnimationFrame(drawFrame);
}
function scheduleFrame() {if(!frame)frame=requestAnimationFrame(drawFrame);}
$("assembly").setAttribute("aria-label",ui.modelAria);
$("hint").append(icon("rotate"),ui.rotate);
$("motion").onclick=()=>{paused=!paused;last=0;refreshMotion();scheduleFrame();};
$("assembly").onpointerdown=e=>{dragging=e.clientX;$("assembly").setPointerCapture(e.pointerId);};
$("assembly").onpointermove=e=>{if(dragging===null)return;rotation+=(e.clientX-dragging)*.009;dragging=e.clientX;scheduleFrame();};
$("assembly").onlostpointercapture=()=>{dragging=null;last=0;scheduleFrame();};
$("assembly").onkeydown=e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();rotation+=e.key==="ArrowRight"?.14:-.14;scheduleFrame();}};
new ResizeObserver(scheduleFrame).observe($("assembly"));
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=0;scheduleFrame();}).observe($("assembly"));
document.addEventListener("visibilitychange",()=>{last=0;scheduleFrame();});
reduceMotion.addEventListener("change",e=>{paused=e.matches;refreshMotion();scheduleFrame();});
refreshMotion();scheduleFrame();
// Small, locally rendered notebook covers. New articles inherit the category cover.
function cover(canvas,item) {
  const box=surface(canvas);if(!box)return;
  const {ctx:c,w,h}=box;
  const tone={project:"#ff9776",coursework:"#72cfc9",note:"#bc9de7"}[item.category];
  c.fillStyle={project:"#231c1c",coursework:"#102125",note:"#1d1927"}[item.category];
  c.fillRect(0,0,w,h);c.fillStyle=tone;c.globalAlpha=.12;
  for(let x=8;x<w;x+=13)for(let y=7;y<h;y+=13)c.fillRect(x,y,1,1);
  c.globalAlpha=1;
  const s=Math.min(w/350,h/130);c.translate(w/2,h/2);c.scale(s,s);
  if(item.art==="monitor"){
    // Front view of the TFT assembly with the Agri Sensor screen.
    c.rotate(-.13);c.fillStyle="#663d34";c.strokeStyle=tone;c.lineWidth=1.5;
    c.fillRect(-64,-49,128,98);c.strokeRect(-64,-49,128,98);
    for(const x of [-57,57])for(const y of [-42,42]){c.beginPath();c.arc(x,y,3.1,0,7);c.fillStyle="#201d1e";c.fill();c.stroke();}
    c.fillStyle="#262c30";c.fillRect(-53,-41,106,82);c.strokeRect(-53,-41,106,82);
    c.fillStyle="#9fbfc1";c.fillRect(-46,-33,92,64);
    c.fillStyle="#2c535b";c.fillRect(-45,-32,90,12);c.font="bold 6px monospace";c.fillStyle="#d3dfd8";c.fillText(ui.sensorReadings[0],-41,-24);
    c.fillStyle="#28464a";c.font="bold 10px monospace";c.fillText(ui.sensorReadings[1],-40,-4);c.fillText(ui.sensorReadings[2],4,-4);
    path(c,[[-39,18],[-31,17],[-26,10],[-21,21],[-16,11],[-11,16],[-5,9],[3,14],[12,7],[17,11],[25,4],[39,7]],"#3c6772",null,1.6);
    for(let i=0;i<14;i++){c.fillStyle="#d9aa86";c.fillRect(-42+i*6,-54,2,7);}
    for(const direction of [-1,1]) for(let i=0;i<5;i++) {
      path(c,[[direction*66,i*6-13],[direction*(80+i*4),i*6-13],[direction*(96+i*4),i*6+3],[direction*153,i*6+3]],"#825747",null,.75);
    }
  }else if(item.art==="turbine"){
    const turbine=(x,y,scale)=>{
      c.save();c.translate(x,y);c.scale(scale,scale);
      path(c,[[-3,0],[-5,69],[5,69],[2,0]],tone,"#1c363b",1.15);
      for(let j=0;j<3;j++){c.save();c.rotate(j*Math.PI*2/3-.14);
        path(c,[[0,0],[-4,-11],[1,-46],[7,-67],[6,-38],[4,-9],[0,0]],tone,"#254449",1.15);c.restore();}
      c.beginPath();c.arc(0,0,4,0,Math.PI*2);c.fillStyle="#294c50";c.fill();c.strokeStyle=tone;c.stroke();c.restore();
    };
    c.save();c.globalAlpha=.37;turbine(-90,8,.59);turbine(88,9,.65);c.restore();turbine(0,-2,1.07);
    c.setLineDash([3,4]);c.strokeStyle="#507d7e";c.beginPath();c.arc(0,-2,66,0,Math.PI*2);c.stroke();c.setLineDash([]);
    path(c,[[-145,52],[-80,48],[-47,52],[0,48],[80,52],[145,49]],"#487475");
  }else if(item.art==="wave"){
    c.save();c.translate(5,4);c.rotate(-.055);c.fillStyle="#17141e";c.strokeStyle="#a48bbd";c.lineWidth=1.3;
    c.fillRect(-105,-40,210,80);c.strokeRect(-105,-40,210,80);path(c,[[-105,-25],[105,-25]],"#695777");
    for(let i=0;i<3;i++){c.beginPath();c.fillStyle=["#d79da6","#ccba8c","#9bbba7"][i];c.arc(-95+i*7,-32,1.6,0,7);c.fill();}
    c.font="12px monospace";c.fillStyle="#e2c8ff";c.fillText("> "+ui.noteCommand,-93,-3);
    c.fillStyle="#a798b9";c.fillText(ui.noteResponse,-93,16);c.fillStyle="#c9addc";c.fillRect(-93,24,6,8);c.restore();
  } else {
    const points=Array.from({length:180},(_,i)=>[i*1.6-144, Math.sin(i*.12)*Math.cos(i*.025)*32]);
    path(c,points,tone,null,1.8);
  }
}
const normalize=text=>text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase().trim();
const tags=[...new Set(items.flatMap(item=>item.tags))].sort((a,b)=>a.localeCompare(b,"vi"));
let category="all";
const categoryNames={all:ui.all,...ui.categories};
for(const [value,label] of Object.entries(categoryNames)){
  const button=element("button");button.type="button";button.dataset.category=value;
  button.append(label,element("span","tally",String(items.filter(i=>value==="all"||i.category===value).length).padStart(2,"0")));
  button.onclick=()=>{category=value;renderItems();};
  $("categories").append(button);
}
$("tags").add(new Option(ui.allTags,""));
tags.forEach(tag=>$("tags").add(new Option(tag,tag)));
$("tags").setAttribute("aria-label",ui.tags);
$("search").placeholder=ui.search;$("search").setAttribute("aria-label",ui.search);
$("search-icon").append(icon("magnifying-glass"));$("tagicon").append(icon("sliders"));
const coverObserver=new ResizeObserver(entries=>entries.forEach(entry=>cover(entry.target,items.find(i=>i.id===entry.target.dataset.id))));
function tagList(node,values){node.replaceChildren(...values.map(value=>element("span","",value)));}
const dateFormat=new Intl.DateTimeFormat("vi-VN",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"UTC"});
function displayDate(date){return dateFormat.format(new Date(date+"T12:00:00Z"));}
function cardFor(item){
  const card=element("article","card");card.dataset.kind=item.category;
  const button=element("button");button.type="button";button.setAttribute("aria-label",ui.open+" · "+item.title);
  const art=element("span","art"),canvas=element("canvas");canvas.dataset.id=item.id;canvas.setAttribute("aria-hidden","true");
  art.append(canvas,element("span","art-label",item.art ? ui.artLabels[item.category] : ui.categories[item.category]));
  const body=element("span","card-body"),meta=element("span","meta"),time=element("time","",displayDate(item.date));time.dateTime=item.date;
  meta.append(element("span","category",ui.categories[item.category]),time);
  const list=element("span","tags");tagList(list,item.tags);
  body.append(meta,element("strong","",item.title),element("span","summary",item.summary),list);
  button.append(art,body);button.onclick=()=>openArticle(item);card.append(button);coverObserver.observe(canvas);
  return card;
}
const categoryOrder = {project: 0, coursework: 1, note: 2};
function logbookOrder(a, b) {
  return categoryOrder[a.category] - categoryOrder[b.category]
    || (a.priority ?? Infinity) - (b.priority ?? Infinity)
    || b.date.localeCompare(a.date);
}
function renderItems(){
  const query=normalize($("search").value),tag=$("tags").value;
  const result=items.filter(item=>(category==="all" || category===item.category) && (!tag || item.tags.includes(tag))
    && normalize([item.title,item.summary,...item.tags,ui.categories[item.category]].join(" ")).includes(query)).sort(logbookOrder);
  coverObserver.disconnect();
  $("cards").replaceChildren(...result.map(cardFor));$("empty").hidden=result.length>0;
  $("count").textContent=result.length+" "+ui.result;
  [...$("categories").children].forEach(b=>{const current=b.dataset.category===category;b.classList.toggle("active",current);b.setAttribute("aria-pressed",String(current));});
}
$("search").oninput=renderItems;$("tags").onchange=renderItems;
$("clear").onclick=()=>{category="all";$("tags").value="";$("search").value="";renderItems();$("search").focus();};
addEventListener("keydown",e=>{if(e.key==="/" && !$("reader").open && !["INPUT","TEXTAREA","SELECT"].includes(e.target.tagName)){e.preventDefault();$("search").focus();}});
function codeControls(pre){
  const text=pre.textContent;
  const wrap=element("div","codewrap"),bar=element("div","codebar"),button=element("button","",ui.copy);button.type="button";
  bar.append(element("span","",ui.codeLabel),button);pre.replaceWith(wrap);wrap.append(bar,pre);
  button.onclick=async()=>{
    let copied=false;
    try{await navigator.clipboard.writeText(text);copied=true;}catch{
      const area=element("textarea");area.value=text;wrap.append(area);area.select();
      try{copied=document.execCommand("copy");}catch{} area.remove();button.focus();
    }
    button.textContent=copied?ui.copied:ui.copyError;
    if(!copied){const range=document.createRange();range.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(range);}
    setTimeout(()=>button.textContent=ui.copy,1800);
  };
}
function openArticle(item){
  $("article-kind").textContent=ui.categories[item.category];
  $("article-date").textContent=ui.dateLabel+" · "+displayDate(item.date);
  $("article-date").dateTime=item.date;$("article-title").textContent=item.title;
  tagList($("article-tags"),item.tags);
  // HTML is authored locally in data.js. Search input and URL parameters never supply article markup.
  $("article-content").innerHTML=item.content;
  $("article-content").querySelectorAll("pre").forEach(codeControls);
  $("article-links").replaceChildren();link($("article-links"),ui.source,item.githubUrl);link($("article-links"),ui.demo,item.demoUrl);
  $("reader").showModal();$("reader").scrollTop=0;$("close").focus({preventScroll:true});
}
namedButton($("close"),ui.close,"xmark");
$("close").onclick=()=>$("reader").close();
$("reader").onclick=e=>{if(e.target!==$("reader"))return;const r=$("reader").getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$("reader").close();};
renderItems();

function showFlightIntro() {
  const navigation = performance.getEntriesByType("navigation")[0];
  if (reduceMotion.matches || location.hash || navigation?.type === "back_forward") return;

  const intro = $("flight-intro");
  if (typeof intro.showModal !== "function") return;
  $("flight-owner").textContent = profile.name;
  intro.showModal();
  const started = performance.now();
  let frame;
  const fade = setTimeout(() => intro.classList.add("is-leaving"), 2650);
  const exit = setTimeout(closeIntro, 3100);

  function closeIntro() {
    if (intro.open) intro.close();
  }
  function motionChanged(event) {
    if (event.matches) closeIntro();
  }
  function cleanup() {
    clearTimeout(fade);
    clearTimeout(exit);
    cancelAnimationFrame(frame);
    reduceMotion.removeEventListener("change", motionChanged);
    window.removeEventListener("pagehide", closeIntro);
    $("flight-skip").removeEventListener("click", closeIntro);
  }
  intro.addEventListener("close", cleanup, {once:true});
  $("flight-skip").addEventListener("click", closeIntro);
  reduceMotion.addEventListener("change", motionChanged);
  window.addEventListener("pagehide", closeIntro);

  const canvas = $("flight-stars");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const colors = ["#c5dfff", "#f7e7d8", "#ffa88b", "#a9c5ee"];
  const stars = Array.from({length:innerWidth < 700 ? 160 : 340}, (_, i) => ({
    angle: Math.random() * Math.PI * 2,
    depth: Math.random(),
    spread: .07 + Math.random() * .8,
    color: colors[i % colors.length]
  }));
  function draw(now) {
    if (!intro.open) return;
    const seconds = (now - started) / 1000;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(w * dpr), height = Math.round(h * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const scale = Math.max(w, h) * .48;
    const travel = seconds * .16 + seconds * seconds * .075;
    const cx = w * (.48 + Math.sin(seconds * .6) * .025);
    const cy = h * (.53 - Math.sin(seconds * .5) * .018);
    for (const star of stars) {
      const depth = 1.08 - (star.depth + travel) % 1;
      const distance = scale * star.spread;
      const radius = distance / depth;
      const tail = distance / (depth + .009 + .018 * seconds);
      const angle = star.angle + seconds * .018;
      const dx = Math.cos(angle), dy = Math.sin(angle);
      ctx.beginPath();
      ctx.moveTo(cx + dx * tail, cy + dy * tail);
      ctx.lineTo(cx + dx * radius, cy + dy * radius);
      ctx.lineWidth = .5 + .48 / depth;
      ctx.strokeStyle = star.color;
      ctx.globalAlpha = Math.min(.9, .15 + .22 / depth);
      ctx.stroke();
    }
    frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
}
showFlightIntro();
