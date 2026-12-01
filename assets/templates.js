const FONTS={amiri:['أميري',"'Amiri','Noto Naskh Arabic',serif"],ruqaa:['رقعة',"'Aref Ruqaa','Amiri',serif"],kufi:['كوفي',"'Reem Kufi','Cairo',sans-serif"],cairo:['كايرو',"'Cairo','Noto Kufi Arabic',sans-serif"]};
const TPL=[
{id:'emerald',name:'الزمرد الملكي',tag:'مظروف وختم ذهبي',desc:'مظروف زمردي بختم ذهبي يتفتح ويخرج منه الكارت، مع غبار ذهبي متطاير.',anim:'envelope',parts:'dust',frame:'double',font:'amiri',bg:'#123226',acc:'#b8923a',card:'#fbf5e6'},
{id:'burgundy',name:'العنابي الفاخر',tag:'ستارة مخمل وبتلات',desc:'ستارة مخملية عنابية تنفتح على الكارت، وبتلات ورد تتساقط بهدوء.',anim:'curtain',parts:'petals',frame:'ornate',font:'ruqaa',bg:'#4a0f1f',acc:'#c9a24d',card:'#f8ecdd'},
{id:'ivory',name:'العاجي والوردي',tag:'زهرة تتفتح ولآلئ',desc:'ميدالية وردية تتسع كزهرة وتكشف الكارت، مع لآلئ ناعمة تطفو.',anim:'bloom',parts:'pearls',frame:'arch',font:'amiri',bg:'#f2e2dd',acc:'#b76e79',card:'#fffaf6'},
{id:'midnight',name:'منتصف الليل الفضي',tag:'شعاع نور ونجوم',desc:'خط نور فضي يشق الليل ويفتح الكارت، تحت سماء من النجوم المتلألئة.',anim:'split',parts:'stars',frame:'star',font:'kufi',bg:'#0b1330',acc:'#c4cde0',card:'#141d40'}];
const tplOf=id=>TPL.find(t=>t.id===id)||TPL[0];
const hx=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const mix=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const[r,g,b]=hx(h);return(.299*r+.587*g+.114*b)/255};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function palette(c){const T=tplOf(c.tpl),bg=c.bg||T.bg,acc=c.acc||T.acc,card=c.card||T.card,fk=FONTS[c.font]?c.font:T.font;
const dk=lum(bg)<.5,cd=lum(card)<.5;
return{'--bg1':mix(bg,'#ffffff',dk?.14:.55),'--bg2':bg,'--bg3':mix(bg,'#000000',dk?.65:.14),
'--tx1':dk?mix(acc,'#ffffff',.35):mix(acc,'#000000',.35),'--tx2':dk?'#ffffff':mix(bg,'#000000',.75),
'--acc':acc,'--accl':mix(acc,'#ffffff',.5),'--accd':mix(acc,'#000000',.4),'--part':dk?mix(acc,'#ffffff',.4):acc,'--petal':mix(bg,'#ff6b81',.6),
'--env1':mix(bg,'#ffffff',.1),'--env2':mix(bg,'#000000',.3),'--env3':mix(bg,'#ffffff',.17),'--env4':mix(bg,'#000000',.1),
'--velA':mix(bg,'#ffffff',.08),'--velB':mix(bg,'#000000',.35),
'--card1':card,'--card2':cd?mix(card,'#000000',.3):mix(card,acc,.16),
'--ink':cd?mix(card,'#ffffff',.88):(dk?mix(bg,'#000000',.1):mix(acc,'#000000',.72)),
'--ink2':cd?mix(acc,'#ffffff',.3):mix(acc,'#000000',.3),'--g1':cd?acc:mix(acc,'#000000',.4),
'--btxt':lum(acc)>.6?mix(acc,'#000000',.8):'#ffffff','--sealtx':lum(acc)>.6?mix(acc,'#000000',.8):mix(acc,'#000000',.75),
'--font':FONTS[fk][1]}}
function frameSvg(f){const s='fill=none stroke="var(--acc)"';
const main={double:'<rect class=fr x=14 y=14 width=412 height=572 rx=6 '+s+' stroke-width=2.5 pathLength=1 stroke-dasharray=1 stroke-dashoffset=1 /><rect x=24 y=24 width=392 height=552 rx=3 '+s+' stroke-width=1 opacity=.6 />',
ornate:'<rect class=fr x=14 y=14 width=412 height=572 rx=26 '+s+' stroke-width=2.5 pathLength=1 stroke-dasharray=1 stroke-dashoffset=1 /><rect x=26 y=26 width=388 height=548 rx=16 '+s+' stroke-width=1.2 stroke-dasharray="3 6" opacity=.8 /><g fill="var(--acc)"><circle cx=40 cy=40 r=5 /><circle cx=400 cy=40 r=5 /><circle cx=40 cy=560 r=5 /><circle cx=400 cy=560 r=5 /><path d="M220 8l8 8-8 8-8-8zM220 576l8 8-8 8-8-8z"/></g>',
arch:'<path class=fr d="M16 586V230A204 204 0 0 1 424 230V586Z" '+s+' stroke-width=2.5 pathLength=1 stroke-dasharray=1 stroke-dashoffset=1 /><path d="M30 572V232A190 190 0 0 1 410 232V572Z" '+s+' stroke-width=1 opacity=.55 /><circle cx=220 cy=22 r=5 fill="var(--acc)" />',
star:'<path class=fr d="M44 14H396L426 44V556L396 586H44L14 556V44Z" '+s+' stroke-width=2 pathLength=1 stroke-dasharray=1 stroke-dashoffset=1 /><path d="M52 28H388L412 52V548L388 572H52L28 548V52Z" '+s+' stroke-width=.8 opacity=.55 /><g fill="var(--acc)"><path d="M220 2l6 10-6 10-6-10zM220 578l6 10-6 10-6-10zM2 300l10-6 10 6-10 6zM418 300l10-6 10 6-10 6z"/></g>'}[f]||'';
return'<svg viewBox="0 0 440 600" class=frame>'+main+'</svg>'}
