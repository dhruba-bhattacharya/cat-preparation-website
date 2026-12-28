window.QK=n=>{
const T=(c,...r)=>({tab:{c:c.split('|'),r:r.map(x=>x.split('|'))}});
const B=(max,...rows)=>({max,strip:rows.map(([n,...p])=>({n,p:p.map(x=>{const[l,z,k]=x.split(':');return k?[l,+z,+k]:[l,+z]})}))});
const D=(len,p,seg=[],at=[],n='')=>({road:[{len,p,seg,at,n}]}),DD=(...r)=>({road:r.map(x=>x.road[0])});
const O=(len,p,t='')=>({loop:{len,p,t}});
const G=(a,b,m,r,u='')=>({bal:{a,b,m,r,u}});
const P=(x,y,f,p,t,s,u)=>({plot:{x,y,f,p,t,s,u}});
const N=(a,b,...r)=>({nl:{a,b,r}}),Z=(v,d)=>({ser:{v,...(d?{d}:{})}});
const Fg=o=>({geo:o}),V=(...s)=>({solid:s});
const mc=(x,o,a,e,h,...st)=>({x,o:o.split('|'),a,e,h,st}),ty=(x,a,e,h,...st)=>({x,a:String(a),e,h,st});
const set=(k,t,lv,time,p,key,...q)=>({id:`n${n}-`+k,t,lv,time,p,key,cl:[],q:q.map((y,i)=>({...y,id:`n${n}-${k}-${i+1}`}))});
const les=(t,b,p,trap,fast,...steps)=>({t,b,p,trap,fast,steps}),sol=(t,lv,time,p,q,a,trap,fast,...steps)=>({t,lv,time,p,cl:[],q,a:String(a),trap,fast,steps});
return{T,B,D,DD,O,G,P,N,Z,Fg,V,mc,ty,set,les,sol}};
