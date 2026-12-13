// ## read 2026-12-13 claude: v2 cute site engine. Scene progress drives data-y/x/sc/rot/op, .say sentence reveals, horizontal .track; canvas drops hearts and petals in data-fall scenes; tap = squish + heart burst; music crossfades by scene, starts muted.
(function(){
'use strict';
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function(s, r){ return (r||document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
var clamp = function(v,a,b){ return v<a?a:v>b?b:v; };
var lerp = function(a,b,t){ return a+(b-a)*t; };

/* messages, verbatim from Sanchi */
var MSG = {
 p1a: ["mumma tum sabse zyada talented ho and you are one of the most beautiful women i know.",
       "you are very hardworking.",
       "tumhe cheezen learn karna pasand hai and i know hum log nahi bolte hain but we appreciate you a lot."],
 p1b: ["tumhare vajah se he mere bhi gun hai", ".mere saare gun tumse and papa and didi se aata hai."],
 p2:  ["tum hamesha positive-positive rehne ki koshish karti ho.",
       "mujhe positive cheezen bhejte ho and you are the biggest supporter of me.",
       "you care for me a lot mumma.",
       "i love you so so much.",
       "wherever i am, it's because of you.",
       "tumne mujhe bahut cheezen sikhai hain.",
       "tumhare paas hamesha seekhne ki curiosity rahi hai."],
 p3:  ["tum itni brave ho.",
       "tum sabke saamne tumne dance kiya.",
       "tumhe learn karna pasand hai.",
       "tumne gaana seekha hai.",
       "matlab bahut-bahut acchi khoobiyan hain tummein.",
       "you are one of the most selfless people i know about and tum sabke-sabke liye dhyan rakhti ho.",
       "you are apni family ki sabse pyari behan ho tum and you're very pretty."],
 p4:  ["tum phir bhi abhi sweet 16 hi hai tumhara theek hai.",
       "thank you so so much mumma.",
       "i love you a lot.",
       "i love you mithu mumma.",
       "Jahan bhi nanima and nanaji honge vo bahut proud feel karenge tumhare pe"],
 bless: ["Bhole Baba and Durga Maa tumko khushiyan, sehat aur lambi umar dein."]
};
Object.keys(MSG).forEach(function(k){
  var el = document.getElementById('say-'+k); if(!el) return;
  el.innerHTML = MSG[k].map(function(t,i){ return '<span class="s">'+t.replace(/&/g,'&amp;').replace(/</g,'&lt;')+(i<MSG[k].length-1?' ':'')+'</span>'; }).join('');
});
$('#hb').textContent = 'Happy Birthday, Maa.';

/* track item sizing */
function sizeItem(item){
  var track = item.parentNode, ih = parseFloat(track.getAttribute('data-ih'))||50;
  var h = ih*innerHeight/100, m = $('img,video', item), r = item.classList.contains('bub') ? 0.9 : 0.75;
  if(m && !item.classList.contains('bub')){ var w0 = m.naturalWidth||m.videoWidth, h0 = m.naturalHeight||m.videoHeight; if(w0&&h0) r = w0/h0; }
  r = clamp(r,.5,1.9); var w = h*r, maxW = innerWidth*0.84; if(w>maxW){ h = h*maxW/w; w = maxW; }
  item.style.height = Math.round(h)+'px'; item.style.width = Math.round(w)+'px';
}
$$('.t-item').forEach(function(it){
  var m = $('img,video', it); if(m){ m.addEventListener('load',function(){sizeItem(it);}); m.addEventListener('loadedmetadata',function(){sizeItem(it);}); }
  var c = it.getAttribute('data-cap'); if(c){ var s=document.createElement('span'); s.className='cap'; s.textContent=c; ($('.polaroid',it)||it).appendChild(s); }
  sizeItem(it);
});
addEventListener('resize', function(){ $$('.t-item').forEach(sizeItem); sizeCanvas(); });
$$('video').forEach(function(v){ v.muted = true; v.setAttribute('playsinline',''); });
var vio = new IntersectionObserver(function(es){ es.forEach(function(e){ var v=e.target; if(e.isIntersecting){ var p=v.play(); if(p&&p.catch)p.catch(function(){}); } else v.pause(); }); },{rootMargin:'200px'});
$$('video').forEach(function(v){ vio.observe(v); });

/* stars */
(function(){ var st = $('#stars'); if(!st) return; var h=''; for(var i=0;i<50;i++){ h += '<i style="left:'+(Math.random()*100)+'%;top:'+(Math.random()*70)+'%;animation-delay:'+(Math.random()*3)+'s"></i>'; } st.innerHTML = h; })();

/* scene engine */
var scenes = $$('.scene').map(function(s){
  var fx = $$('.fx', s).map(function(e){
    var g = function(n){ var v=e.getAttribute('data-'+n); return v? v.split(',').map(parseFloat):null; };
    return {e:e, y:g('y'), x:g('x'), sc:g('sc'), rot:g('rot'), op:g('op')};
  });
  var says = $$('.say', s).map(function(e){ var r = e.getAttribute('data-say').split(',').map(parseFloat); return {e:e, a:r[0], b:r[1], sp:$$('.s',e)}; });
  var tracks = $$('.track', s).map(function(t){ var r=t.getAttribute('data-range').split(',').map(parseFloat); return {e:t, a:r[0], b:r[1], dir:parseFloat(t.getAttribute('data-dir')||-1)}; });
  return {el:s, fx:fx, says:says, tracks:tracks, fall: s.getAttribute('data-fall')==='1' || s.getAttribute('data-petals')==='1', p:0};
});
var curScene = 0;
function applyFx(f, p){
  var k = RM?0.3:1, tr = 'translate3d('+(f.x? lerp(f.x[0],f.x[1],p)*k : 0)+'vw,'+(f.y? lerp(f.y[0],f.y[1],p)*k : 0)+'vh,0)';
  if(f.rot) tr += ' rotate('+lerp(f.rot[0],f.rot[1],p)+'deg)';
  if(f.sc) tr += ' scale('+lerp(f.sc[0],f.sc[1],p)+')';
  f.e.style.transform = tr;
  if(f.op && f.op.length===4){ var o=f.op, v = p<o[0]?0 : p<o[1]? (p-o[0])/(o[1]-o[0]) : p<=o[2]?1 : p<o[3]? 1-(p-o[2])/(o[3]-o[2]) : 0;
    f.e.style.opacity = v; f.e.style.pointerEvents = v<.05?'none':''; }
}
function applySay(sy, p){
  var n = sy.sp.length, span = (sy.b-sy.a)/n, len = span*1.15;
  for(var i=0;i<n;i++){ var t = clamp((p-(sy.a+i*span))/len,0,1); sy.sp[i].style.opacity = t; sy.sp[i].style.filter = t<1 ? 'blur('+((1-t)*5)+'px)' : 'none'; }
}
function applyTrack(tk, p){
  var t = clamp((p-tk.a)/(tk.b-tk.a),0,1), sw = tk.e.scrollWidth, w = innerWidth, x;
  if(tk.dir<0) x = w - t*(sw + w*0.15); else x = -sw + t*(sw + w*0.55);
  tk.e.style.transform = 'translate3d('+x+'px,0,0)'; tk.e.style.opacity = (t<=0||t>=1)? 0 : 1;
}

/* canvas: falling hearts, marigold petals, sparkles */
var cv = $('#fx'), cx = cv.getContext('2d'), DPR = Math.min(devicePixelRatio||1, 1.5);
function sizeCanvas(){ cv.width = innerWidth*DPR; cv.height = innerHeight*DPR; }
sizeCanvas();
var COL = ['#d7607b','#e9a23b','#f2c96b','#e98ea3','#ad1a40','#f3c1c9'], parts = [];
function np(top){ return {x:Math.random(), y: top? -0.05 : Math.random(), s:6+Math.random()*10, r:Math.random()*6, vr:(Math.random()-.5)*.03, vy:.00018+Math.random()*.0003, sw:Math.random()*6, c:COL[(Math.random()*COL.length)|0], h: Math.random()<.4, a:.6+Math.random()*.4}; }
for(var i=0;i<38;i++) parts.push(np(false));
var amt = 0, lastT = 0;
function heart(s){ cx.beginPath(); cx.moveTo(0,s*.35); cx.bezierCurveTo(-s,-s*.35,-s*.45,-s,0,-s*.45); cx.bezierCurveTo(s*.45,-s,s,-s*.35,0,s*.35); cx.fill(); }
function petal(s){ cx.beginPath(); cx.moveTo(0,-s); cx.bezierCurveTo(s*.9,-s*.5,s*.6,s*.8,0,s); cx.bezierCurveTo(-s*.6,s*.8,-s*.9,-s*.5,0,-s); cx.fill(); }
function draw(now){
  var dt = Math.min(now-lastT,50); lastT = now; var W = cv.width, H = cv.height; cx.clearRect(0,0,W,H);
  var want = scenes[curScene] && scenes[curScene].fall ? 1 : 0.25; amt += (want-amt)*0.03;
  if(RM) return;
  var n = Math.floor(parts.length*amt);
  for(var i=0;i<n;i++){ var q = parts[i]; q.y += q.vy*dt; q.r += q.vr; q.x += Math.sin(now/1500+q.sw)*.0002*dt; if(q.y>1.06){ parts[i]=np(true); continue; }
    cx.save(); cx.translate(q.x*W,q.y*H); cx.rotate(q.h? Math.sin(now/900+q.sw)*.4 : q.r); cx.globalAlpha = q.a*Math.min(1,amt*1.2); cx.fillStyle = q.c;
    if(q.h) heart(q.s*DPR); else { cx.scale(1,.55+.45*Math.abs(Math.sin(q.r*1.3))); petal(q.s*DPR); } cx.restore(); }
}

/* tap: squish + heart burst */
var burst = $('#burst');
function pop(x,y,n,set){
  set = set || ['♥','♥','✿','★','♥'];
  for(var i=0;i<n;i++){ var e = document.createElement('i'), a = Math.random()*Math.PI*2, d = 50+Math.random()*90;
    e.textContent = set[(Math.random()*set.length)|0]; e.style.left = x+'px'; e.style.top = y+'px'; e.style.color = COL[(Math.random()*COL.length)|0];
    e.style.fontSize = (14+Math.random()*18)+'px'; e.style.setProperty('--dx', Math.cos(a)*d+'px'); e.style.setProperty('--dy', (Math.sin(a)*d-40)+'px'); e.style.setProperty('--r', (Math.random()*180-90)+'deg');
    burst.appendChild(e); setTimeout(function(el){ return function(){ el.remove(); }; }(e), 950); }
}
document.addEventListener('pointerdown', function(ev){
  var t = ev.target.closest('.tap'); if(!t) return;
  t.classList.remove('squish'); void t.offsetWidth; t.classList.add('squish');
  pop(ev.clientX, ev.clientY, 9);
});
$('#cake').addEventListener('click', function(ev){
  var r = this.getBoundingClientRect();
  for(var k=0;k<4;k++) setTimeout(function(){ pop(r.left+r.width/2+(Math.random()-.5)*innerWidth*.6, r.top+(Math.random()-.3)*innerHeight*.4, 16, ['♥','✦','✿','★','❀']); }, k*160);
  $('span', this).textContent = 'हैप्पी बर्थडे, माँ ♥';
  if(!mEnabled) setMusic(true);
});


/* ---------- chapter eyebrows ---------- */
var EYE = {c1:'01 · Family', chars:'02 · The Characters', c2:'03 · For Maa', best:'04 · The Best Things', c4:'05 · Her Talents', s4:'06 · The Real Maa', s5:'07 · Her People', voice:'08 · Voice Notes', c7:'09 · Maa and Papa', c8:'10 · Dadi', c9:'11 · Nani and Nanaji', album:'12 · The Album', library:'13 · Sticker World', c10:'14 · The Party'};
Object.keys(EYE).forEach(function(id){ var sec = document.getElementById(id), h = sec && $('h2', sec); if(h) h.insertAdjacentHTML('afterbegin', '<span class="eye">'+EYE[id]+'</span>'); });

/* ---------- gate: tap the envelope to open the card (the tap also unlocks music) ---------- */
var gate = $('#gate'), root = document.documentElement; root.classList.add('locked');
$('#open').addEventListener('click', function(){
  setMusic(true); pop(innerWidth/2, innerHeight/2, 26, ['♥','✦','✿','★']);
  gate.classList.add('gone'); root.classList.remove('locked'); setTimeout(function(){ gate.hidden = true; }, 900);
});

/* ---------- deco: small prop stickers down the two edges of a scene, behind everything ---------- */
var SLOT = [[2,17],[86,15],[1,41],[87,44],[3,66],[85,69],[2,87],[86,89]];
$$('[data-deco]').forEach(function(sc){
  var st = $('.stage', sc);
  sc.getAttribute('data-deco').split(',').forEach(function(id, i){ var s = SLOT[i % SLOT.length], im = document.createElement('img');
    im.src = 'sprites/'+id+'.webp'; im.alt = ''; im.loading = 'lazy'; im.className = 'spr deco tap ' + (i%2 ? 'float' : 'float2');
    im.style.cssText = 'left:'+s[0]+'%;top:'+s[1]+'%;animation-delay:-'+(i*0.7)+'s'; st.appendChild(im); });
});

/* ---------- lightbox ---------- */
var duck = 1, lb = $('#lb'), lbc = $('#lbc'), lbList = [], lbI = 0;
function lbShow(){
  var it = lbList[lbI]; lbc.innerHTML = '';
  var el = document.createElement(it.v ? 'video' : 'img'); el.src = it.src;
  if(it.v){ el.controls = true; el.autoplay = true; el.setAttribute('playsinline',''); duck = .12; } else duck = 1;
  el.className = it.s ? 'lbs' : 'lbm'; lbc.appendChild(el); lb.className = lbList.length < 2 ? 'one' : '';
}
function lbOpen(list, i){ lbList = list; lbI = i; lb.hidden = false; root.classList.add('locked'); lbShow(); }
function lbClose(){ lb.hidden = true; lbc.innerHTML = ''; duck = 1; root.classList.remove('locked'); }
function lbStep(d){ lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); }
$('#lbx').addEventListener('click', lbClose); $('#lbp').addEventListener('click', function(){ lbStep(-1); }); $('#lbn').addEventListener('click', function(){ lbStep(1); });
lb.addEventListener('click', function(e){ if(e.target === lb || e.target === lbc) lbClose(); });
addEventListener('keydown', function(e){ if(lb.hidden) return; if(e.key==='Escape') lbClose(); if(e.key==='ArrowRight') lbStep(1); if(e.key==='ArrowLeft') lbStep(-1); });
var sx = null; lb.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, {passive:true});
lb.addEventListener('touchend', function(e){ if(sx===null) return; var dx = e.changedTouches[0].clientX - sx; if(Math.abs(dx) > 50) lbStep(dx<0?1:-1); sx = null; });
$$('.film > img').forEach(function(im){ im.addEventListener('click', function(){ lbOpen([{src: im.getAttribute('src')}], 0); }); });

/* ---------- photo + video album ---------- */
var ALB = ['stunning','v:yoga-award','diya-portrait','mom-dad','cake-doll','maa-papa-didi','v:sangeet-fun','rose-garden','dadi-3','me-and-di','stage-dance','cake-pineapple','v:yoga-group','garden-with-daughter','dadi-1','friends-dhinchak','maa-papa-diwali','sangeet-dance','v:puja-didi-baby','siblings','dadi-4','rosy-aunty','cake-pista','independence-day','nanima-hug','mehndi-hands','dadi-2','old-with-toddler','nanima-selfie']
  .map(function(n){ var v = n.indexOf('v:')===0; n = n.replace('v:',''); return v ? {v:1, src:'vid/'+n+'.mp4', th:'img/'+n+'-poster.jpg'} : {src:'img/'+n+'.jpg', th:'img/'+n+'.jpg'}; });
(function(){ var g = $('#agrid'); ALB.forEach(function(it, i){ var b = document.createElement('button'); b.type = 'button'; b.className = 'ph' + (it.v ? ' vid' : '');
  b.setAttribute('aria-label', it.v ? 'वीडियो चलाएँ' : 'तस्वीर बड़ी करें'); b.innerHTML = '<img loading="lazy" src="'+it.th+'" alt="">' + (it.v ? '<i>▶</i>' : '');
  b.addEventListener('click', function(){ lbOpen(ALB, i); }); g.appendChild(b); }); })();

/* ---------- sticker library + marquee belts ---------- */
var CATS = [['all','सब'],['maa','माँ'],['papa','पापा'],['didi','दीदी'],['jodi','माँ और पापा'],['parivar','परिवार'],['dadi','दादी'],['nani','नानी और नाना'],['cheezein','प्यारी चीज़ें']], LIB = [], curCat = 'all';
function renderLib(){
  var g = $('#lgrid'), list = LIB.filter(function(x){ return curCat==='all' || x[1]===curCat; }), lbl = list.map(function(x){ return {src:'sprites/'+x[0]+'.webp', s:1}; });
  g.innerHTML = ''; list.forEach(function(x, i){ var b = document.createElement('button'); b.type = 'button'; b.className = 'st'; b.style.setProperty('--d', (i%12)*30+'ms');
    b.setAttribute('aria-label','स्टिकर'); b.innerHTML = '<img loading="lazy" src="sprites/'+x[0]+'.webp" alt="">'; b.addEventListener('click', function(){ lbOpen(lbl, i); }); g.appendChild(b); });
  $$('#chips button').forEach(function(c){ c.classList.toggle('on', c.getAttribute('data-c')===curCat); });
}
fetch('lib.json').then(function(r){ return r.json(); }).then(function(d){
  var ord = CATS.map(function(c){ return c[0]; }); d.sort(function(x,y){ return ord.indexOf(x[1]) - ord.indexOf(y[1]); });
  LIB = d; $('#lcount').textContent = d.length;
  var ch = $('#chips'); CATS.forEach(function(c){ var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-c', c[0]); b.textContent = c[1]; b.addEventListener('click', function(){ curCat = c[0]; renderLib(); }); ch.appendChild(b); });
  renderLib();
  $$('.cc').forEach(function(c){ var cat = c.getAttribute('data-go'), av = $('.av', c).getAttribute('src'), h = ''; d.filter(function(x){ return x[1]===cat && av.indexOf(x[0]+'.')<0; }).filter(function(x,i,a){ return i % Math.max(1, Math.floor(a.length/4)) === 0; }).slice(0,4).forEach(function(x){ h += '<img loading="lazy" src="sprites/'+x[0]+'.webp" alt="">'; }); $('.minis', c).innerHTML = h; });
  $$('.belt').forEach(function(bl){ var cats = bl.getAttribute('data-belt').split(','), list = d.filter(function(x){ return cats.indexOf(x[1])>=0; }).slice(0,16), h = '';
    list.concat(list).forEach(function(x){ h += '<img class="tap" loading="lazy" src="sprites/'+x[0]+'.webp" alt="">'; }); bl.innerHTML = '<div class="belt-in">'+h+'</div>'; });
});
document.addEventListener('click', function(e){ var t = e.target.closest('[data-go]'); if(!t || !LIB.length) return; curCat = t.getAttribute('data-go'); renderLib(); setTimeout(function(){ $('#library').scrollIntoView({behavior: RM?'auto':'smooth'}); }, 450); });

/* ---------- voice notes ---------- */
var vAudio = new Audio(), vBtn = null;
function vStop(){ if(vBtn){ vBtn.classList.remove('on'); $('b', vBtn).textContent = '▶'; } vBtn = null; duck = 1; }
function vFmt(s){ return '0:' + ('0'+Math.ceil(s)).slice(-2); }
vAudio.addEventListener('ended', vStop);
vAudio.addEventListener('timeupdate', function(){ if(vBtn && vAudio.duration) $('em', vBtn).textContent = vFmt(Math.max(0, vAudio.duration - vAudio.currentTime)); });
$$('.vplay').forEach(function(b){
  var probe = new Audio(); probe.preload = 'metadata'; probe.src = b.getAttribute('data-src'); probe.addEventListener('loadedmetadata', function(){ $('em', b).textContent = vFmt(probe.duration); });
  b.addEventListener('click', function(){
    if(vBtn === b){ vAudio.pause(); vStop(); return; }
    vStop(); vBtn = b; b.classList.add('on'); $('b', b).textContent = '❚❚'; duck = .1; vAudio.src = b.getAttribute('data-src'); var p = vAudio.play(); if(p&&p.catch) p.catch(vStop);
  });
});
window.__maaX = { lbOpen: lbOpen, lbClose: lbClose, get duck(){ return duck; }, get voice(){ return vAudio; }, get lib(){ return LIB; } };

/* ---------- language switch: English default, Hindi on the slider. Sanchi's own words are never translated. ---------- */
var DICT = {'किरदारों से मिलिए':'Discover the Characters','किसी पर टैप करो और उनके सारे रूप देखो':'Tap anyone to see all their looks','आज की बर्थडे गर्ल. बेकर, माली, डांसर, सिंगर और योग चैंपियन':'The birthday girl. Baker, gardener, dancer, singer and yoga champion','माँ के सबसे पसंदीदा इंसान':"Maa's favourite person",'बड़ी बेटी, माँ की परछाईं':"The elder daughter, Maa's shadow",'छोटी बेटी, इस कार्ड की आवाज़':'The younger daughter, the voice of this card','पूरे परिवार का आशीर्वाद':"The whole family's blessing",'ऊपर से गर्व से देख रहे हैं':'Watching over with pride','सारे स्टिकर देखो':'See all stickers','मेरी माँ की सबसे अच्छी बातें':'Best Things About My Mom','Sanchi के अपने शब्दों में':"In Sanchi's own words",'सबसे टैलेंटेड':'The Most Talented','सबसे ख़ूबसूरत':'The Most Beautiful','बहुत मेहनती':'So Hardworking','हमेशा सीखती हैं':'Always Learning','हमेशा पॉज़िटिव':'Always Positive','सबसे बड़ी सपोर्टर':'My Biggest Supporter','बहादुर':'Brave','निस्वार्थ':'Selfless','सबका ख़याल रखती हैं':'Cares For Everyone','हमेशा स्वीट 16':'Forever Sweet 16',
 'माँ, आपके लिए कुछ है...':'Maa, something for you...','खोलने के लिए टैप करें':'Tap to open','आवाज़ चालू रखिए':'Keep your sound on','माँ के लिए · WITH LOVE':'FOR MAA · WITH LOVE','जन्मदिन मुबारक':'Happy Birthday','नीचे स्क्रोल करें':'Scroll down',
 'हमारा परिवार':'Our Family','किसी पर भी टैप करो':'Tap anyone','पापा':'Papa','दादी':'Dadi','माँ ★':'Maa ★','माँ':'Maa','दीदी':'Didi','मैं ♥':'Me ♥','सबसे ख़ास':'The Most Special','बेकिंग':'Baking','बागवानी':'Gardening','प्यार':'Love',
 'हुनर, सीखना कभी नहीं छोड़ा':'So Many Talents, Always Learning','केक':'Cake','पौधे':'Plants','योग':'Yoga','नृत्य':'Dance','गाना':'Singing','पढ़ाई':'Reading','ठेकुआ':'Thekua','पतंग':'Kite','हारमोनियम':'Harmonium','मेहंदी':'Mehndi','गुलाब':'Roses','अवॉर्ड':'Award','लोक नृत्य':'Folk Dance','डायरी':'Diary','चाय':'Chai',
 'असली माँ, असली हुनर':'The Real Maa, The Real Talent','अपनों के बीच':'With Her People','उनकी आवाज़ में':'In Their Voices','दो छोटे संदेश, सिर्फ़ माँ के लिए. प्ले दबाओ':'Two little messages, just for Maa. Press play',
 'दादी का आशीर्वाद':"Dadi's Blessings",'नानी और नाना के नाम':'For Nani and Nanaji','यादों का एल्बम':'The Memory Album','किसी भी तस्वीर या वीडियो पर टैप करो':'Tap any photo or video','हमारी कार्टून दुनिया':'Our Cartoon World','पूरा परिवार,':'The whole family in','स्टिकर में':'stickers',
 'सब':'All','माँ और पापा':'Maa and Papa','परिवार':'Family','नानी और नाना':'Nani and Nana','प्यारी चीज़ें':'Cute Things','पार्टी टाइम!':'Party Time!','केक पर टैप करो!':'Tap the cake!','हैप्पी बर्थडे, माँ ♥':'Happy Birthday, Maa ♥','फिर से शुरू से ↺':'Start again ↺','गाना चलाएँ':'Play music','गाना बंद करें':'Stop music'};
var lang = 'en'; try { lang = localStorage.getItem('maa-lang') || 'en'; } catch(e){}
var langBusy = false, langT = 0;
function applyLang(){
  langBusy = true; root.lang = lang; document.title = lang==='en' ? 'For Maa' : 'माँ के लिए';
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
  while((n = w.nextNode())){
    if(n._hi === undefined){ var k0 = n.nodeValue.trim(); n._hi = DICT[k0] ? n.nodeValue : null; }
    if(n._hi === null) continue;
    var k = n._hi.trim(), v = lang==='en' ? n._hi.replace(k, DICT[k]) : n._hi; if(n.nodeValue !== v) n.nodeValue = v;
  }
  $('#lang').setAttribute('aria-checked', lang==='hi');
  setTimeout(function(){ langBusy = false; }, 0);
}
$('#lang').addEventListener('click', function(){ lang = lang==='en' ? 'hi' : 'en'; try { localStorage.setItem('maa-lang', lang); } catch(e){} applyLang(); });
new MutationObserver(function(){ if(langBusy) return; clearTimeout(langT); langT = setTimeout(applyLang, 20); }).observe(document.body, {childList:true, subtree:true, characterData:true});
applyLang();
window.__maaX.setLang = function(l){ lang = l; applyLang(); };

$('#disc').addEventListener('click', function(){ $('#chars').scrollIntoView({behavior: RM?'auto':'smooth'}); });

/* music: scroll-driven crossfade, starts muted */
var tracksA = [ $('#a0'), $('#a1'), $('#a2') ], mEnabled = false, vol = [0,0,0], MAXV = .8, btn = $('#music'), btnTxt = $('span', btn);
function trackFor(s){ return s<=3?0 : s<=7?1 : 2; }
function setMusic(on){
  mEnabled = on; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on);
  btnTxt.textContent = on ? 'गाना बंद करें' : 'गाना चलाएँ';
  if(on){ var pr = tracksA[trackFor(curScene)].play(); if(pr&&pr.catch) pr.catch(function(){}); }
}
btn.addEventListener('click', function(){ setMusic(!mEnabled); });
function musicTick(){
  var want = trackFor(curScene);
  for(var i=0;i<3;i++){ var tgt = (mEnabled && i===want) ? MAXV*duck : 0, a = tracksA[i];
    vol[i] += (tgt-vol[i])*0.04; if(Math.abs(tgt-vol[i])<.003) vol[i]=tgt; a.volume = clamp(vol[i],0,1);
    if(mEnabled && i===want && a.paused){ var pr=a.play(); if(pr&&pr.catch) pr.catch(function(){}); }
    if((!mEnabled || i!==want) && vol[i]===0 && !a.paused) a.pause(); }
}
document.addEventListener('visibilitychange', function(){ if(document.hidden) tracksA.forEach(function(a){a.pause();}); });

/* loop */
function frame(now){
  var vh = innerHeight, cs = 0;
  for(var i=0;i<scenes.length;i++){
    var sc = scenes[i], r = sc.el.getBoundingClientRect(), total = r.height - vh, p = clamp(-r.top/total,0,1);
    if(r.top <= vh*0.5) cs = i; sc.p = p;
    if(r.bottom > -vh*.5 && r.top < vh*1.5){
      for(var j=0;j<sc.fx.length;j++) applyFx(sc.fx[j], p);
      for(var j=0;j<sc.says.length;j++) applySay(sc.says[j], p);
      for(var j=0;j<sc.tracks.length;j++) applyTrack(sc.tracks[j], p);
    }
  }
  curScene = cs; draw(now); musicTick();
  requestAnimationFrame(frame);
}
$('#again').addEventListener('click', function(){ scrollTo({top:0, behavior: RM?'auto':'smooth'}); });
if('scrollRestoration' in history) history.scrollRestoration = 'manual';
requestAnimationFrame(frame);
window.__maa = { scenes: scenes, get scene(){ return curScene; }, setMusic: setMusic, advance: function(){ frame(performance.now()); } };
})();
