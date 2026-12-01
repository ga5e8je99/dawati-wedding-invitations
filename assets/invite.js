const E=(a,b,t)=>Math.min(1,Math.max(0,(t-a)/(b-a))),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3);
const DEF={groom:'أحمد',bride:'سارة',host:'يتشرف الأستاذ محمود وأسرته<br>بدعوتكم لحضور حفل زفاف نجلهم',date:'الخميس ١٢ مارس ٢٠٢٧ · ٨:٠٠ مساءً',venue:'قاعة الماسة، الإسماعيلية'};
function cfg(){try{return Object.assign({tpl:'emerald'},DEF,JSON.parse(localStorage.getItem('cfg')||'{}'))}catch(e){return Object.assign({tpl:'emerald'},DEF)}}
function build(root,guest,c){c=c||cfg();const T=tplOf(c.tpl),P=palette(c),fk=FONTS[c.font]?c.font:T.font,NS={amiri:84,ruqaa:74,kufi:66,cairo:68}[fk];
const hostH=esc(String(c.host).replace(/<br>/g,'\n')).replace(/\n/g,'<br>'),gr=esc(c.groom),br=esc(c.bride),gi=esc((c.groom||'')[0]||''),bi=esc((c.bride||'')[0]||'');
root.innerHTML=`<div class="stage k-${T.anim}" data-k="${T.anim}" data-p="${T.parts}" style="${Object.entries(P).map(([k,v])=>k+':'+v).join(';')}"><div class="parts p-${T.parts}"></div><div class=glow></div>
<div class=to>دعوة خاصة لـ<b>${esc(guest)}</b></div>
<div class=env><div class=eb></div><div class=cl></div><div class=cr></div><div class=beam></div><div class=card><div class=cb>${frameSvg(T.frame)}
<div class="r r1 k1" style="top:62px;font-size:20px">بسم الله الرحمن الرحيم</div>
<div class="r r2 k2" style="top:112px;font-size:17px;line-height:1.9">${hostH}</div>
<div class="r gold r3" style="top:200px;font-size:${NS}px">${gr}</div>
<div class="r r4 k3" style="top:300px;font-size:30px">&amp;</div>
<div class="r gold r5" style="top:326px;font-size:${NS}px">${br}</div>
<div class="r r6 k2" style="top:430px;font-size:18px;line-height:1.9">${esc(c.date)}<br>${esc(c.venue)}</div>
<div class="r btn2 r7" style="top:498px">تأكيد الحضور</div></div></div>
<div class=ef></div><div class=flap></div><div class=ring></div><div class=seal>${gi+'&amp;'+bi}</div><div class=sparks></div></div>
<div class=tap>اضغط على الختم للفتح</div></div>`;
const parts=root.querySelector('.parts');for(let i=0;i<(T.parts==='stars'?70:46);i++){const d=document.createElement('i');d.style.left=((i*97)%100)+'%';d.dataset.s=(i*37%10)/10;d.dataset.y=(i*61%100);d.dataset.z=1+(i%3);parts.appendChild(d)}
root._k=T.anim;root._pk=T.parts;
const sp=root.querySelector('.sparks');for(let i=0;i<14;i++)sp.appendChild(document.createElement('b'));
root._p=[...root.querySelectorAll('.parts i')];root._b=[...root.querySelectorAll('.sparks b')];root._g=[...root.querySelectorAll('.gold')];root._pt=0}
function render(root,t,pt){const q=s=>root.querySelector(s);
const pk=root._pk;root._p.forEach(d=>{const s=+d.dataset.s,y0=+d.dataset.y,z=+d.dataset.z;let y,x=0,o,w,rot='';
if(pk==='petals'){y=((y0*12.8+pt*(40+s*50)*(.6+z*.3))%1280+1280)%1280;x=Math.sin(pt*.9+s*9)*34;o=.55+.3*Math.sin(pt+s*7);w=8+z*4;rot=`rotate(${pt*70*(s+.3)+s*200}deg)`;d.style.height=w*1.3+'px'}
else if(pk==='pearls'){y=((y0*12.8-pt*(10+s*22)*z)%1280+1280)%1280;x=Math.sin(pt*.5+s*9)*20;o=.25+.35*Math.abs(Math.sin(pt*.8+s*9));w=6+z*5;d.style.height=w+'px'}
else if(pk==='stars'){y=((y0*12.8+pt*(3+s*5))%1280+1280)%1280;o=.15+.85*Math.abs(Math.sin(pt*(.6+s*1.8)+s*20));w=1.5+z*.9;d.style.height=w+'px'}
else{y=((y0*12.8-pt*(18+s*40)*z)%1280+1280)%1280;o=.25+.6*Math.abs(Math.sin(pt*1.5+s*9));w=2+z;d.style.height=w+'px'}
d.style.transform=`translate(${x}px,${y}px) ${rot}`;d.style.opacity=o;d.style.width=w+'px'});
const a=out(E(0,1.2,pt<1.2&&t<1.6?pt:9)),envA=out(E(0,1.4,pt<1.4&&t<1.6?pt:9));
const to=q('.to');to.style.opacity=a*(1-E(3.2,4,t));to.style.transform=`translateY(${(1-a)*20}px)`;
const fade=1-ease(E(3.6,4.6,t)),slide=ease(E(3.6,4.8,t))*500,env=q('.env'),k=root._k;
env.style.opacity=envA;['.eb','.ef','.flap'].forEach(k=>q(k).style.opacity=fade);
q('.tap').style.opacity=envA*(t<1.9?(.6+.4*Math.sin(pt*5)):1-E(1.9,2.3,t));
const burst=E(2,2.6,t),pulse=1+.06*Math.sin(pt*6)*(1-E(1.8,2,t)),seal=q('.seal');
seal.style.transform=`translate(-50%,-50%) scale(${pulse*(1+burst*.6)})`;seal.style.opacity=envA*(1-burst);seal.style.boxShadow=`0 0 ${20+30*E(1.5,2,t)}px rgba(255,230,160,${.4+.5*E(1.5,2.2,t)})`;
q('.glow').style.opacity=.3+.4*E(1.8,2.8,t)*(1-E(4,5,t));
root._b.forEach((b,i)=>{const ang=i/14*Math.PI*2,r=E(2,3,t)*(90+(i%3)*30);b.style.transform=`translate(${Math.cos(ang)*r}px,${Math.sin(ang)*r}px)`;b.style.opacity=t>2&&t<3.1?1-E(2,3.1,t):0});
const card=q('.card');card.style.pointerEvents=t>=7.4?'auto':'none';
if(k==='envelope'){
const fp=ease(E(2.4,3.1,t)),flap=q('.flap');flap.style.transform=`scaleY(${1-2*fp})`;flap.style.zIndex=fp>.5?0:5;flap.style.filter=`brightness(${1-.25*fp})`;
const rise=ease(E(3,3.9,t)),grow=ease(E(3.8,4.8,t)),y=-rise*330,sc=1+grow*.38;
const clipB=Math.max(0,40+600+y-340+4);card.style.clipPath=grow>0?'none':`inset(0 0 ${clipB}px 0)`;card.style.opacity=t>=3?1:0;
card.style.transform=`translateY(${y-slide-4*grow}px) scale(${sc})`;env.style.transform=`translateY(${slide}px)`}
else{env.style.transform='none';card.style.clipPath='none';
if(k==='curtain'){const o=ease(E(2.3,3.9,t)),g=ease(E(2.6,4.8,t));q('.cl').style.transform=`translateX(${-o*380}px)`;q('.cr').style.transform=`translateX(${o*380}px)`;card.style.opacity=1;card.style.transform=`translateY(-330px) scale(${1.1+.28*g})`}
else if(k==='bloom'){const r=ease(E(2.2,3.9,t));card.style.opacity=t>=2.2?1:0;card.style.transform='translateY(-330px) scale(1.38)';card.style.clipPath=`circle(${r*480}px at 50% 300px)`;const rg=q('.ring'),rr=E(1.9,3.2,t);rg.style.opacity=rr>0&&rr<1?(1-rr)*.9:0;rg.style.transform=`translate(-50%,-50%) scale(${1+rr*6})`}
else{const p=ease(E(2.5,3.9,t));card.style.opacity=t>=2.5?1:0;card.style.transform='translateY(-330px) scale(1.38)';card.style.clipPath=`inset(${50-50*p}% 0 ${50-50*p}% 0)`;const bm=q('.beam'),w=E(1.9,2.6,t);bm.style.transform=`scaleX(${out(w)})`;bm.style.opacity=t<1.9?0:1-E(3.4,4.2,t)}}
q('.fr').style.strokeDashoffset=1-ease(E(4.2,6,t));
const rev=(c,s,d=.7)=>{const e=q(c),v=out(E(s,s+d,t));e.style.opacity=v;e.style.transform=`translateY(${(1-v)*18}px)`};
rev('.r1',4.6);rev('.r2',5.1);rev('.r3',5.5,.9);rev('.r4',5.9);rev('.r5',6.1,.9);rev('.r6',6.7);rev('.r7',7.2);
root._g.forEach(g=>g.style.backgroundPosition=`${(pt*40)%200}% 0`);}
function fit(view,stage,mode){const w=view.clientWidth,h=view.clientHeight,s=mode==='cover'?Math.max(w/720,h/1280):Math.min(w/720,h/1280);stage.style.transform=`scale(${s})`;stage.style.left=(w-720*s)/2+'px';stage.style.top=(h-1280*s)/2+'px'}
