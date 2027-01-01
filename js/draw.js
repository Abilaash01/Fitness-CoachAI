/* ---------- drawing: a clothed coach who moves smoothly between poses, with working muscles lit and an arrow for the main movement ---------- */
let COACH='f';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOOK={f:{skin:'#c98a63',skin2:'#a56c4a',hair:'#3b2016',top:'#ff5a3c',leg:'#33276b',leg2:'#231a4d',tw:9.5},m:{skin:'#9d6643',skin2:'#7c4d31',hair:'#1b1210',top:'#12a37b',leg:'#2d3a5e',leg2:'#1e2843',tw:11.5}};
P.crouch={h:[42,49],s:[49,55],p:[67,57],e:[45,64],w:[42,73],e2:[48,65],w2:[45,73],k:[53,61],f:[62,74],k2:[56,62],f2:[65,74]};
X.stepburpee.p=['stand','crouch','plank','crouch'];X.burpee.p=['stand','crouch','plank','pushLow','plank','crouch','jump'];X.inch.p=['stand','inchA','plank','inchA'];
const FLIP=new Set(['bridge','deadbug','legraise','bike','hollow','row','feetrow','hams','pullup','hknee','pistol']); // face up, or facing right
const HOLD=new Set(['plank','longlever','hollow','superman','side','hams','hipflex','child','cobra']);
const QUICK={walk:1.1,march:.9,knees:.62,climber:.8,jacks:1.1,jumpsq:1.8,burpee:5,stepburpee:5,inch:6,bike:1.8,armc:1.6,hipc:1.6};
const mix=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
const hyp=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const swing=(a0,a1,b0,b1,o,u)=>{ // rotate a limb around its joint instead of sliding it
  const A=Math.atan2(a1[1]-a0[1],a1[0]-a0[0]);let d=Math.atan2(b1[1]-b0[1],b1[0]-b0[0])-A;d=((d+Math.PI*3)%(Math.PI*2))-Math.PI;
  const r=hyp(a0,a1)*(1-u)+hyp(b0,b1)*u,t=A+d*u;return[o[0]+Math.cos(t)*r,o[1]+Math.sin(t)*r]};
function tween(a,b,u){
  const q={s:mix(a.s,b.s,u),p:mix(a.p,b.p,u),prop:a.prop||b.prop};if(a.c||b.c)q.c=mix(a.c||mix(a.s,a.p,.5),b.c||mix(b.s,b.p,.5),u);
  q.h=swing(a.s,a.h,b.s,b.h,q.s,u);
  for(const[r,m1,m2]of[['s','e','w'],['s','e2','w2'],['p','k','f'],['p','k2','f2']]){
    if(hyp(a[m2],b[m2])<5){q[m1]=mix(a[m1],b[m1],u);q[m2]=mix(a[m2],b[m2],u)}
    else{q[m1]=swing(a[r],a[m1],b[r],b[m1],q[r],u);q[m2]=swing(a[m1],a[m2],b[m1],b[m2],q[m1],u)}
  }return q;
}
const ease=u=>u<.5?2*u*u:1-(2-2*u)**2/2;
function pose(id,t){ // t: 0 to 1 is one full rep
  const l=X[id].p.map(k=>P[k]),n=l.length,u=((t%1)+1)%1;let q;
  if(n>2){const i=Math.floor(u*n),f=u*n-i;q=tween(l[i],l[(i+1)%n],ease(Math.min(1,f*1.5)))}
  else if(HOLD.has(id)){q=tween(l[0],l[1],ease(Math.min(1,t*4)));const b=Math.sin(t*Math.PI*4)*.7;q.p=[q.p[0],q.p[1]+b];q.s=[q.s[0],q.s[1]+b*.6];q.h=[q.h[0],q.h[1]+b*.6]}
  else q=tween(l[0],l[1],ease(u<.5?u*2:2-u*2));
  return q;
}
const n1=v=>Math.round(v*10)/10;
const line=(pts,w,c)=>`<path d="M${pts.map(p=>n1(p[0])+' '+n1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}"/>`;
const dot=(p,r,c,x='')=>`<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}" fill="${c}" ${x}/>`;
const PROP={bench:'<rect x="76" y="57" width="32" height="6" rx="3" fill="#b98a5a"/><rect x="79" y="62" width="4" height="13" fill="#8f6840"/><rect x="101" y="62" width="4" height="13" fill="#8f6840"/>',table:'<rect x="6" y="26" width="56" height="6" rx="2" fill="#b98a5a"/><rect x="10" y="32" width="4" height="43" fill="#8f6840"/><rect x="54" y="32" width="4" height="43" fill="#8f6840" opacity=".45"/>',bar:'<rect x="32" y="2" width="56" height="4.500" rx="2" fill="#6c7280"/><rect x="28" y="-2" width="5" height="12" rx="1" fill="#4d525e"/><rect x="87" y="-2" width="5" height="12" rx="1" fill="#4d525e"/>'};
function frame(id,t,lit=1){
  const q=pose(id,t),L=LOOK[COACH],fem=COACH==='f',shin=fem?L.leg:L.skin,shin2=fem?L.leg2:L.skin2;
  const d=hyp(q.s,q.h)||1,up=[(q.h[0]-q.s[0])/d,(q.h[1]-q.s[1])/d],g=FLIP.has(id)?-1:1,fr=[up[1]*g,-up[0]*g],at=(o,a,b)=>[o[0]+up[0]*a+fr[0]*b,o[1]+up[1]*a+fr[1]*b];
  const td=hyp(q.s,q.p)||1,tu=[(q.s[0]-q.p[0])/td,(q.s[1]-q.p[1])/td],tf=[tu[1]*g,-tu[0]*g],on=(k,f)=>{const m=mix(q.s,q.p,k);return[m[0]+tf[0]*f,m[1]+tf[1]*f]};
  const shoe=(k,f,c)=>{const v=Math.abs(k[0]-f[0])<Math.abs(k[1]-f[1]),o=v?-2.2*g:0;return`<ellipse cx="${n1(f[0]+o)}" cy="${n1(f[1]-.6)}" rx="${v?4.400:2.800}" ry="${v?2.500:3.600}" fill="${c}" stroke="#2a2440" stroke-width=".8"/>`};
  const leg=(k,f,c,s,sh)=>line([q.p,k],7.4,c)+line([k,f],fem?5.6:5.2,s)+(fem?'':line([q.p,mix(q.p,k,.8)],8.4,c))+shoe(k,f,sh);
  const arm=(e,w,c)=>line([q.s,e],4.8,c)+line([e,w],4.2,c)+dot(w,2.7,c)+line([q.s,mix(q.s,e,.38)],6.2,c===L.skin?L.top:'#00000055');
  let o=[].concat(q.prop||[]).map(k=>PROP[k]).join('');
  o+='<rect x="2" y="75" width="116" height="4" rx="2" fill="var(--mat,#cfc6f2)"/>';
  o+=leg(q.k2,q.f2,L.leg2,shin2,'#d9d5e6')+line([q.s,q.e2],4.8,L.skin2)+line([q.e2,q.w2],4.2,L.skin2)+dot(q.w2,2.6,L.skin2);
  if(fem)o+=line([at(q.h,2,-4.5),at(q.h,-1,-9.5),at(q.h,-6,-9)],3.6,L.hair);
  o+=line([q.s,q.h],4.6,L.skin2)+line(q.c?[q.s,q.c,q.p]:[q.s,q.p],L.tw,L.top)+dot(q.p,5,L.leg)+leg(q.k,q.f,L.leg,shin,'#fff');
  o+=dot(at(q.h,.8,-1),6.5,L.hair)+dot(at(q.h,-.7,1.1),5.4,L.skin)+dot(at(q.h,.2,4),.85,'#2a1a14');
  if(lit){const M=H[id].m,z={chest:[[on(.2,3),4.4]],back:[[on(.28,-3),4.8]],core:[[on(.62,2),4.8]],shld:[[q.s,4.6]],arms:[[mix(q.s,q.e,.6),3.5],[mix(q.s,q.e2,.6),3]],glute:[[on(1,-2.5),4.8]],hip:[[on(1,2.5),4]],thigh:[[mix(q.p,q.k,.5),4.2],[mix(q.p,q.k2,.5),3.4]],ham:[[mix(q.p,q.k,.5),4.2]],calf:[[mix(q.k,q.f,.4),3.4]],heart:[[on(.28,1),3.8]]};
    o+=`<g opacity="${still?.9:n1((.65+.3*Math.sin(performance.now()/170))*10)/10}">${M.flatMap(k=>z[k]).map(([p,r])=>dot(p,r,'#ffd23f')).join('')}</g>`}
  o+=arm(q.e,q.w,L.skin);
  return o+(lit?arrow(id):'');
}
const ARR={},AJ={kneepush:'h',pushup:'h',pike:'h',decline:'h',archer:'h',split:'p',splitsq:'p',squats:'p',jumpsq:'p',lunge:'p',pistol:'p',row:'h',feetrow:'h',prone:'w',bridge:'p',legraise:'f',jacks:'w',pullup:'h',hknee:'k',cobra:'h',deadbug:'w',taps:'w'};
function arrow(id){ // a curved arrow beside the joint that matters, from start to end
  if(id in ARR)return ARR[id];const j=AJ[id];if(!j)return ARR[id]='';
  const[A,B]=X[id].p.map(k=>P[k][j]),len=hyp(A,B)||1,dx=(B[0]-A[0])/len,dy=(B[1]-A[1])/len,off={p:12,h:10,k:9}[j]||6,p=(q,k)=>[q[0]+Math.abs(dy)*off*(j==='p'?1:A[0]>60?1:-1)*k,q[1]-Math.abs(dx)*off*k];
  const a=p(A,1),e=p(B,1),c=p(mix(A,B,.5),1.5),ex=e[0]-c[0],ey=e[1]-c[1],r=Math.hypot(ex,ey)||1,vx=ex/r,vy=ey/r;
  return ARR[id]=`<g class="arr"><path d="M${n1(a[0])} ${n1(a[1])}Q${n1(c[0])} ${n1(c[1])} ${n1(e[0])} ${n1(e[1])}"/><path d="M${n1(e[0]-vx*4-vy*3)} ${n1(e[1]-vy*4+vx*3)}L${n1(e[0])} ${n1(e[1])}L${n1(e[0]-vx*4+vy*3)} ${n1(e[1]-vy*4-vx*3)}"/></g>`;
}
const fig=(id,live)=>`<div class="fg" data-f="${id}" ${live?'data-live':''} role="img" aria-label="${X[id].n} demonstration"><svg viewBox="0 -6 120 88">${frame(id,.12)}</svg></div>`;
const word=(id,t)=>{const u=((t%1)+1)%1;return X[id].p.length>2?H[id].w[u<.5?0:1]:HOLD.has(id)?H[id].w[t<.25?0:1]:H[id].w[u<.5?0:1]};
if(!still)setInterval(()=>{if(document.hidden)return;const now=performance.now()/1000;for(const e of document.querySelectorAll('.fg[data-f]:not([data-live])')){const r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||!r.width)continue;const id=e.dataset.f,T=QUICK[id]||(HOLD.has(id)?6:3);e.firstElementChild.innerHTML=frame(id,(now%T)/T)}},50);
/* the coaches' faces */
const FACE={f:'Maya',m:'Max'};
const face=c=>{const L=LOOK[c];return`<svg class="face" viewBox="0 0 100 100" role="img" aria-label="Coach ${FACE[c]}"><circle cx="50" cy="50" r="50" fill="${c==='f'?'#ffe0d6':'#c9f2e4'}"/><clipPath id="fc${c}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#fc${c})">${c==='f'?`<path d="M70 30c16 4 18 24 9 38" stroke="${L.hair}" stroke-width="11" fill="none" stroke-linecap="round"/>`:''}<path d="M16 104c2-22 16-28 34-28s32 6 34 28z" fill="${L.top}"/><rect x="42" y="60" width="16" height="20" rx="7" fill="${L.skin2}"/><ellipse cx="50" cy="47" rx="20" ry="23" fill="${L.skin}"/>${c==='f'?`<path d="M29 46c-3-24 12-32 22-32s24 8 20 32c-3-12-9-17-17-18-9 6-19 7-25 18z" fill="${L.hair}"/>`:`<path d="M29 43c-3-22 10-29 21-29s24 7 21 29c-2-9-5-12-9-14-8 3-16 3-24 0-4 2-7 5-9 14z" fill="${L.hair}"/><path d="M32 53c2 18 11 20 18 20s16-2 18-20c-3 7-8 8-18 8s-15-1-18-8z" fill="${L.hair}" opacity=".5"/>`}<g class="eyes" fill="#22140f"><ellipse cx="42" cy="47" rx="2.600" ry="3.400"/><ellipse cx="58" cy="47" rx="2.600" ry="3.400"/></g><path d="M38 40q4-3 8 0M54 40q4-3 8 0" stroke="${L.hair}" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse class="mouth" cx="50" cy="60" rx="6.500" ry="3" fill="#fff" stroke="#8c3b2c" stroke-width="1.600"/></g></svg>`};
