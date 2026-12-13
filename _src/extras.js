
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
