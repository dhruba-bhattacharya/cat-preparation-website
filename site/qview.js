window.QV=(()=>{
 const V='4.10.38',mem={},docs={};let lib=null,q=Promise.resolve();
 const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('catprep-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 const tx=async(m,f)=>{const d=await idb();try{return await new Promise((ok,no)=>{const t=d.transaction('f',m),r=f(t.objectStore('f'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
 const load=()=>lib||(lib=import('./pdf.js?v='+V).then(L=>{L.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.js?v='+V,document.baseURI).href;return L}).catch(e=>{lib=null;throw e}));
 const open=async b=>{const L=await load();return L.getDocument({data:new Uint8Array(await b.arrayBuffer()),isEvalSupported:false,enableXfa:false}).promise};
 // which file is it?
 const which=async(d,name)=>{if(d.numPages==784)return'o';if(d.numPages==475)return'n';if(d.numPages>40)return'';let t='';for(let i=1;i<=2&&i<=d.numPages;i++)t+=' '+(await(await d.getPage(i)).getTextContent()).items.map(x=>x.str).join(' ');
  for(const s of[t,name]){const y=s.match(/CAT[\s_-]*(202[45])/i),k=s.match(/Slot[\s_-]*([123])/i);if(y&&k)return'a'+y[1]+'-'+k[1]}return''};
 const have=new Set();
 const ready=tx('readonly',s=>s.getAllKeys()).then(k=>k.forEach(x=>have.add(x))).catch(()=>{});
 const doc=id=>docs[id]||(docs[id]=(async()=>open(mem[id]||await tx('readonly',s=>s.get(id))))().catch(e=>{delete docs[id];throw e}));
 return{ready,has:id=>have.has(id),
  async add(files){const r={ok:[],bad:[],saved:true};for(const f of files){try{const d=await open(f),id=await which(d,f.name);if(!id){r.bad.push(f.name);d.destroy();continue}
    if(docs[id])docs[id].then(x=>x.destroy()).catch(()=>{});docs[id]=Promise.resolve(d);mem[id]=f;try{await tx('readwrite',s=>s.put(f,id))}catch(e){r.saved=false}have.add(id);r.ok.push(id)}catch(e){r.bad.push(f.name)}}
   try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}return r},
  async drop(){for(const k of[...have]){have.delete(k);delete mem[k];if(docs[k]){docs[k].then(d=>d.destroy()).catch(()=>{});delete docs[k]}}try{await tx('readwrite',s=>s.clear())}catch(e){}},
  // r = [page] for a whole page, or [page, left, top, right, bottom] in points
  draw(c,id,r){const job=q.then(async()=>{if(!c.isConnected||c.dataset.want!='1')return;const p=await(await doc(id)).getPage(r[0]),b=p.getViewport({scale:1}),[,x,y,X,Y]=r.length>1?r:[0,0,0,b.width,b.height],w=c.clientWidth||300,s=w/(X-x)*Math.min(2.5,devicePixelRatio||1);
    const n=document.createElement('canvas');n.width=Math.round((X-x)*s);n.height=Math.round((Y-y)*s);const g=n.getContext('2d',{alpha:false});g.fillStyle='#fff';g.fillRect(0,0,n.width,n.height);
    await p.render({canvasContext:g,viewport:p.getViewport({scale:s,offsetX:-x*s,offsetY:-y*s})}).promise;p.cleanup();if(c.dataset.want!='1')return;if(r.length==1)c.style.aspectRatio=b.width+'/'+b.height;c.replaceChildren(n);c.classList.add('in')});q=job.catch(e=>{c.classList.add('no');c.textContent='This part of the PDF could not be shown.'});return q}};
})();
