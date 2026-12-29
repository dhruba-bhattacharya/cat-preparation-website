window.VK=n=>{
const X=(t,...m)=>({txt:{t,m}});
let c=n*7;const nx=k=>{c++;return k};
const P4=[[2,0,3,1],[1,3,0,2],[3,1,0,2],[1,0,3,2],[2,3,1,0],[3,0,2,1],[1,2,3,0],[2,1,3,0],[3,2,0,1],[0,2,3,1],[0,3,1,2],[2,0,1,3]];
const st=(t,L)=>L.map(l=>{const[a,...m]=l.split(' | ');return[a,X(t,...m)]});
const mk=(p,x,r,w,e,h,L)=>{const a=(c=c+1)*3%4+(c%5==0?1:0)&3,o=w.map(y=>y.split(' :: '));const O=o.map(y=>y[0]),W=o.map(y=>y[1]);O.splice(a,0,r);W.splice(a,0,'');return{p,x,o:O,a,w:W,e,h,st:st(p,L)}};
const sm=(p,r,w1,w2,w3,e,h,...L)=>mk(p,'Which option gives the best summary?',r,[w1,w2,w3],e,h,L);
const pc=(p,r,w1,w2,w3,e,h,...L)=>mk(p+' ______',"Which sentence completes the paragraph best?",r,[w1,w2,w3],e,h,L);
const pl=(p,s,a,e,h,...L)=>({p,x:`Where does this sentence fit best?<span class="ins">${s}</span>`,o:['Blank 1','Blank 2','Blank 3','Blank 4'],a:a-1,w:['','','',''],e,h,st:[...st(p,L),['With the sentence in its place.',X(p.replace(`(${a})`,s).replace(/ ?\(\d\)/g,''),s)]]});
const jm=(S,e,h,L)=>{const o=P4[c++%P4.length],D=o.map(i=>S[i]),no=S.map((_,i)=>o.indexOf(i)+1),f=t=>t.replace(/\{(\d)\}/g,(_,i)=>no[i-1]),J=(ix,m,u)=>({jum:{s:ix.map(i=>[no[i],S[i]]).concat(u||[]),m}});
 return{f,no,D,all:m=>({jum:{s:D.map((t,i)=>[i+1,t]),m}}),J,L:L.map(l=>{const[a,...m]=l.split(' | '),q=m[0]&&/^=\d+$/.test(m[0])?m.shift().slice(1):'';return[f(a),q?J([...q].map(d=>d-1),m):({jum:{s:D.map((t,i)=>[i+1,t]),m}})]}),e:f(e),h:f(h)}};
const pj=(S,e,h,...L)=>{const j=jm(S,e,h,L),a=j.no.join('');return{x:'Put the sentences in the right order. Type the four numbers, for example 2143.',j:j.D,a,e:j.e,h:j.h,st:[...j.L,[`The order is ${a}.`,j.J([0,1,2,3],[])]]}};
const od=(S,u,e,h,...L)=>{const at=+'31402204130241302443120'[(c=c+1)%23],o=P4[c%P4.length],D=o.map(i=>[S[i],i]);D.splice(at,0,[u,4]);const no=[0,1,2,3,4].map(i=>D.findIndex(d=>d[1]==i)+1),f=t=>t.replace(/\{([1-4x])\}/g,(_,i)=>no[i=='x'?4:i-1]),T=S.concat(u),V=(ix,m)=>({jum:{s:ix.map(i=>[no[i],T[i]]),m}}),all=m=>({jum:{s:D.map((d,i)=>[i+1,d[0]]),m}});
 return{x:'Four of these sentences form a paragraph when they are put in order. Type the number of the odd one.',j:D.map(d=>d[0]),a:String(no[4]),e:f(e),h:f(h),st:[...L.map(l=>{const[a,...m]=l.split(' | '),q=m[0]&&/^=\d+$/.test(m[0])?m.shift().slice(1):'';return[f(a),q?V([...q].map(d=>d-1),m):all(m)]}),[`The paragraph is ${no.slice(0,4).join('')}. Sentence ${no[4]} is left out.`,{jum:{s:[0,1,2,3].map(i=>[no[i],T[i]]),u:[no[4],u],m:[]}}]]}};
const set=(k,t,lv,time,p,key,...q)=>({id:`n${n}-`+k,t,lv,time,p,key,cl:[],q:q.map((y,i)=>({...y,id:`n${n}-${k}-${i+1}`}))});
const les=(t,b,p,trap,fast,...steps)=>({t,b,p,trap,fast,steps});
const sv=(t,lv,time,trap,fast,q)=>({t,lv,time,p:q.p||'',cl:q.j||[],q:q.x+(q.o&&!/^Blank/.test(q.o[0])?`<span class="opl">${q.o.map((o,i)=>`<span>(${'abcd'[i]}) ${o}</span>`).join('')}</span>`:''),a:q.a,trap,fast,steps:[...q.st,...(q.o?[[`Answer: (${'abcd'[q.a]}). ${q.e}`,q.st[q.st.length-1][1]]]:[])]});
return{X,sm,pc,pl,pj,od,set,les,sv,mk}};
