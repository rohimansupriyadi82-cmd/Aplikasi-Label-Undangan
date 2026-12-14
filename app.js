/* Aplikasi Cetak Label Undangan & Label Buku Tulis */
const BK={L:window.BKL,P:window.BKP,"meta": {"L": [{"cx": 0.3669, "s1": 0.5094, "s2": 0.6331, "e1": 0.8602, "e2": 0.8616, "e3": 0.8374}, {"cx": 0.3669, "s1": 0.5094, "s2": 0.6331, "e1": 0.8602, "e2": 0.8602, "e3": 0.8602}, {"cx": 0.3562, "s1": 0.4987, "s2": 0.6237, "e1": 0.8374, "e2": 0.8468, "e3": 0.8347}, {"cx": 0.3669, "s1": 0.5094, "s2": 0.6331, "e1": 0.8374, "e2": 0.828, "e3": 0.836}], "P": [{"cx": 0.3562, "s1": 0.4987, "s2": 0.6237, "e1": 0.8481, "e2": 0.8266, "e3": 0.8145}, {"cx": 0.3562, "s1": 0.4987, "s2": 0.6237, "e1": 0.836, "e2": 0.8468, "e3": 0.8266}, {"cx": 0.3669, "s1": 0.5094, "s2": 0.6331, "e1": 0.8387, "e2": 0.828, "e3": 0.8374}, {"cx": 0.3562, "s1": 0.4987, "s2": 0.6237, "e1": 0.836, "e2": 0.8347, "e3": 0.8266}]}, "ar": 0.5, "yc": [0.3679, 0.5698, 0.7717]};
const $=s=>document.querySelector(s),KEY='lbl_v2';
const bind=(q,p,f)=>{const e=document.querySelector(q);if(e)e[p]=f};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const flowers={0:['🌹','🌸'],1:['🌸','🌷'],2:['✨','🌟'],3:['🌿','🍃']};
let S={mode:'undangan',store:{},dark:null,tourDone:false,cd:[],cdL:null,cdP:null,cdSel:null,logo:{on:false,img:'',pos:'tr',size:8},learn:{},pack:{on:false,list:'Matematika, IPA, IPS, Bahasa Indonesia, Bahasa Inggris',by:'siswa'},abbr:'pendidikan agama islam=PAI\npendidikan agama dan budi pekerti=PAI & BP\npendidikan pancasila dan kewarganegaraan=PPKn\npendidikan jasmani olahraga dan kesehatan=PJOK\nbahasa indonesia=B. Indonesia\nbahasa inggris=B. Inggris\nbahasa daerah=B. Daerah\nbahasa sunda=B. Sunda\nbahasa jawa=B. Jawa\nbahasa arab=B. Arab\nilmu pengetahuan alam=IPA\nilmu pengetahuan sosial=IPS\nseni budaya dan prakarya=SBdP\nseni budaya=Seni Budaya\nteknologi informasi dan komunikasi=TIK\nbimbingan konseling=BK',book:{c0:'Nama',c1:'Kelas',c2:'Mata Pelajaran',colon:true,font:'Roboto Condensed',size:8.5,min:5.5,bold:true,color:'#14246b',upper:false,defK:'',defM:'',showK:true,showM:true,force:false},data:[],meta:null,design:0,paper:'210,165',per:'12',pos:'0,0',opt:{fmt:'tempat',prefix:'none',tidy:true,start:1,var:-1,tidyK:true,abbr:true,set:'karakter',theme:null},printer:'Default',cals:{},used:[],profiles:{},custom:{on:false,name:'',pw:210,ph:165,cols:3,rows:4,lw:64,lh:32,gx:3,gy:6,mx:6.6,my:9.6}};
function load(){try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j)S=Object.assign(S,j,{opt:Object.assign(S.opt,j.opt||{}),custom:Object.assign(S.custom,j.custom||{}),book:Object.assign(S.book,j.book||{})});S.data.forEach(r=>{if(r.jk===undefined){r.jk=guess(r.nama);r.jg=!!r.jk;r.kelas=r.kelas||'';r.mapel=r.mapel||''}})}catch(e){}}
function save(q){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!q)toast('Penyimpanan browser tidak tersedia / penuh')}}
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>t.style.display='none',3000)}
/* ---- nama & teks ---- */
const HON={h:'H.',hj:'Hj.',dr:'Dr.',ir:'Ir.',drs:'Drs.',prof:'Prof.',bpk:'Bpk.',kh:'KH.'},LOW=['dan','bin','binti','van','de'];
function cap(w){const l=w.toLowerCase();if(HON[l])return HON[l];if(/^\d/.test(w))return w;if(w.includes('.'))return w.split('.').map(p=>p?p[0].toUpperCase()+p.slice(1).toLowerCase():p).join('.');return LOW.includes(l)?l:w[0].toUpperCase()+w.slice(1).toLowerCase()}
function tidy(n){n=String(n).replace(/\s+/g,' ').trim();if(!S.opt.tidy)return n;const t=n.replace(/[^A-Za-z]/g,'');if(/[a-z]/.test(t)&&/[A-Z]/.test(t))return n;return n.split(' ').map(w=>w.split(',').map(x=>x?cap(x):x).join(', ')).join(' ').replace(/, +/g,', ')}
const cv=document.createElement('canvas').getContext('2d');
function wmm(t,pt,b){cv.font=`${b?'bold ':''}${pt*4/3}px Tahoma,Verdana,sans-serif`;return cv.measureText(t).width/3.7795}
function fitLine(t,max){for(let p=11;p>=7.5;p-=.5)if(wmm(t,p)<=max)return[{t,pt:p}];
 const w=t.split(' ');let b=null;for(let i=1;i<w.length;i++){const x=w.slice(0,i).join(' '),y=w.slice(i).join(' '),m=Math.max(wmm(x,8),wmm(y,8));if(!b||m<b.m)b={x,y,m}}
 return b?[{t:b.x,pt:8},{t:b.y,pt:8}]:[{t,pt:7.5}]}
function lines(r){const o=S.opt,n=tidy(r.nama),a=String(r.alamat||'').replace(/\s+/g,' ').trim(),L=[],W=layout().lw-6;
 if(o.prefix=='kepada')L.push('Kepada Yth.');L.push((o.prefix=='yth'?'Yth. ':'')+n);
 if(o.fmt=='tempat')L.push('Di Tempat');else if(o.fmt=='alamat')L.push(a||'Di Tempat');else{if(a)L.push(a);L.push('Di Tempat')}
 return L.flatMap(t=>fitLine(t,W))}
/* ---- deteksi kolom ---- */
const NK=['nama','nama tamu','nama penerima','penerima','kepada','tamu','name','nama lengkap','nama siswa','siswa'],AK=['alamat','alamat jalan','alamat lengkap','alamat tamu','address','tempat','kota','alamat penerima'],KK=['kelas','class','rombel','rombel saat ini','rombongan belajar'],MK=['mata pelajaran','mapel','pelajaran','matpel','subject'],JKK=['jenis kelamin','jk','gender','lp','l p','sex','kelamin'];
function gj(v){v=String(v||'').toLowerCase().trim();if(!v)return'';if(/^(l|lk|laki|pria|male|m\b|cowok)/.test(v))return'L';if(/^(p|pr|perempuan|wanita|female|f\b|w\b|cewek)/.test(v))return'P';return''}
const FM=new Set('siti nur putri dewi sri ratna ayu fitri rina rani sari indah intan aisyah aisha fatimah khadijah annisa nabila nadia nisa zahra maya lestari wulan rahma rahmah salsabila anisa dian citra lia lina mega melati nova novi tika tiara vina vera yuni yulia zara kirana alya alia amelia amanda dina eka erni fira hana ima laila mila nia rizka shinta syifa tari umi widya wati'.split(' ')),ML=new Set('muhammad muhamad mohammad mohamad moh ahmad abdul agus budi andi rizki rizky rizal fajar dimas bayu dani eko adi ilham rafi raka reza ridho arya bagas bagus joko hendra hadi ihsan farhan fikri naufal rafa alvin aldi dika galih yoga bambang dedi doni fauzi hasan husein ismail iqbal ivan kevin lukman made nanda oka rendi rian rio satria taufik umar wahyu yusuf zaki zaid'.split(' '));
function guess(n){const t=String(n).toLowerCase().replace(/[.,]/g,' ').split(/\s+/).filter(Boolean).filter(w=>!['bapak','bpk','ibu','h','hj','dr','ir','drs','prof'].includes(w));if(!t.length)return'';if(S.learn[t[0]])return S.learn[t[0]];
 if(t.includes('binti')||t[t.length-1]=='putri')return'P';if(t.includes('bin')||t[t.length-1]=='putra')return'L';if(t[0]=='m')return'L';if(FM.has(t[0]))return'P';if(ML.has(t[0]))return'L';return''}
function detect(rows){if(!rows.length)return[];const keys=Object.keys(rows[0]),nm=k=>k.toLowerCase().replace(/[^a-z ]/g,'').trim();
 const nk=keys.find(k=>NK.includes(nm(k)))||keys.find(k=>/nama|name|kepada|tamu|siswa/.test(nm(k)))||keys[0];
 const ak=keys.find(k=>AK.includes(nm(k)))||keys.find(k=>/alamat|address|kota|tempat/.test(nm(k)));
 const kk=keys.find(k=>KK.includes(nm(k))),mk=keys.find(k=>MK.includes(nm(k))||/pelajaran|mapel/.test(nm(k))),jk=keys.find(k=>JKK.includes(nm(k))||/kelamin/.test(nm(k)));
 return rows.map(r=>{const nama=String(r[nk]??'').trim();let j=jk?gj(r[jk]):'',g=false;if(!j){j=guess(nama);g=!!j}
  return{nama,alamat:ak?String(r[ak]??'').trim():'',kelas:kk?String(r[kk]??'').trim():'',mapel:mk?String(r[mk]??'').trim():'',jk:j,jg:g,on:true}}).filter(r=>/[A-Za-z]/.test(r.nama))}
/* ---- baca Excel: cari baris judul kolom otomatis (cocok untuk ekspor Dapodik) ---- */
function sheetRows(wb){const NAMA=['nama','nama lengkap','nama siswa','nama peserta didik','nama tamu','nama penerima','penerima','kepada','tamu','name'];let fb=[];
 for(const sn of wb.SheetNames){const aoa=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:'',raw:false}),lim=Math.min(aoa.length,30);let hi=-1;
  for(let i=0;i<lim;i++){if(aoa[i].some(x=>NAMA.includes(String(x).toLowerCase().replace(/[^a-z ]/g,'').trim()))){hi=i;break}}
  const h0=hi<0?0:hi,seen={},keys=(aoa[h0]||[]).map((x,j)=>{let h=String(x).trim()||('Kolom'+(j+1));seen[h]=(seen[h]||0)+1;return seen[h]>1?h+'_'+seen[h]:h});
  const rows=aoa.slice(h0+1).filter(r=>r.some(x=>String(x).trim()!=='')).map(r=>{const o={};keys.forEach((k,j)=>o[k]=r[j]??'');return o});
  if(hi>=0&&rows.length)return rows;if(!fb.length)fb=rows}
 return fb}
/* ---- label buku tulis ---- */
/* ---- tema bawaan (vektor) ---- */
const sv=b=>'data:image/svg+xml;base64,'+btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320">${b}</svg>`);
const star=(x,y,r,f='#ffd93b')=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return `<path d="${p}Z" fill="${f}"/>`};
const bx=a=>`<rect x="34" y="36" width="572" height="248" rx="28" fill="#fff" fill-opacity=".97"/><rect x="45" y="47" width="550" height="226" rx="21" fill="none" stroke="${a}" stroke-width="3" stroke-dasharray="11 7"/>`;
const cloud=(x,y,s=1)=>`<g fill="#fff" transform="translate(${x} ${y}) scale(${s})"><circle r="18"/><circle cx="22" cy="-8" r="22"/><circle cx="46" r="17"/><rect x="-18" width="82" height="18" rx="9"/></g>`;
const GR=(a,b)=>`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="640" height="320" fill="url(#g)"/>`;
const fish=(x,y,c)=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="13" fill="${c}"/><path d="M${x+18} ${y}L${x+36} ${y-12}L${x+36} ${y+12}Z" fill="${c}"/><circle cx="${x-10}" cy="${y-3}" r="3.5" fill="#fff"/><circle cx="${x-10}" cy="${y-3}" r="1.6" fill="#222"/>`;
const tree=(x,y)=>`<rect x="${x-4}" y="${y-14}" width="8" height="16" fill="#8d5524"/><path d="M${x-22} ${y-12}L${x} ${y-44}L${x+22} ${y-12}Z M${x-18} ${y-30}L${x} ${y-62}L${x+18} ${y-30}Z" fill="#1b7a3a"/>`;
const THEMES=[
{id:'angkasa',name:'Luar Angkasa',b:GR('#0b1d5c','#4b1d8f')+[[18,18,7],[320,14,5],[150,304,6],[500,306,5],[16,160,6],[626,168,6],[250,12,4],[430,10,5],[80,300,4]].map(a=>star(...a,'#fff3a8')).join('')+bx('#6c4ad8')+'<circle cx="598" cy="44" r="28" fill="#ff9f43"/><ellipse cx="598" cy="44" rx="48" ry="10" fill="none" stroke="#ffd93b" stroke-width="5" transform="rotate(-20 598 44)"/><circle cx="40" cy="288" r="20" fill="#dfe6f3"/><circle cx="34" cy="283" r="4" fill="#b9c3d6"/><path d="M600 304q-14-34 0-62q14 28 0 62z" fill="#fff"/><circle cx="600" cy="272" r="6" fill="#4aa8ff"/><path d="M588 300l-12 12l16-4zM612 300l12 12l-16-4z" fill="#ef5350"/><path d="M594 304q6 20 12 0z" fill="#ffb300"/>'},
{id:'pelangi',name:'Pelangi & Awan',b:GR('#6fcfff','#e8f7ff')+bx('#42a5f5')+['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#5e35b1'].map((c,i)=>`<path d="M${540+i*5} 58A${48-i*5} ${48-i*5} 0 0 1 ${636-i*5-0} 58" transform="translate(-0 0)" fill="none" stroke="${c}" stroke-width="5"/>`).join('')+cloud(24,300,.8)+cloud(560,300,.9)+cloud(30,40,.7)+star(610,300,0)},
{id:'hutan',name:'Hutan Ceria',b:GR('#a5e667','#3e9b55')+bx('#2f855a')+tree(30,306)+tree(610,306)+tree(64,312)+'<circle cx="600" cy="38" r="20" fill="#ffd93b"/>'+[0,1,2,3,4,5,6,7].map(i=>`<line x1="${600+26*Math.cos(i*Math.PI/4)}" y1="${38+26*Math.sin(i*Math.PI/4)}" x2="${600+34*Math.cos(i*Math.PI/4)}" y2="${38+34*Math.sin(i*Math.PI/4)}" stroke="#ffd93b" stroke-width="4"/>`).join('')},
{id:'laut',name:'Laut',b:GR('#55c8f7','#0369a1')+'<path d="M0 290q40-16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V320H0z" fill="#0284c7" opacity=".8"/>'+bx('#0288d1')+fish(54,296,'#ff8a3d')+fish(596,30,'#ffd93b')+'<circle cx="22" cy="60" r="6" fill="none" stroke="#fff" stroke-width="2"/><circle cx="14" cy="84" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="626" cy="250" r="6" fill="none" stroke="#fff" stroke-width="2"/>'},
{id:'islami',name:'Islami',b:GR('#0f766e','#064e3b')+[[20,20,8],[320,16,6],[620,160,8],[18,168,7],[330,304,6],[170,306,5],[470,306,5]].map(a=>star(...a,'#e7c35a')).join('')+bx('#c9a227')+'<path d="M598 18a22 22 0 1 0 16 36a17 17 0 1 1-16-36z" fill="#e7c35a"/>'+star(622,24,7,'#e7c35a')+'<path d="M16 306v-26a22 22 0 0 1 44 0v26z" fill="#e7c35a"/><rect x="64" y="266" width="8" height="40" fill="#e7c35a"/><path d="M62 266l6-14l6 14z" fill="#e7c35a"/>'},
{id:'minbiru',name:'Minimalis Biru',b:'<rect width="640" height="320" fill="#dbe8ff"/><circle r="74" fill="#1b4fc4"/><circle cx="640" cy="320" r="74" fill="#1b4fc4"/><circle cx="640" r="26" fill="#6b9bff"/><circle cy="320" r="26" fill="#6b9bff"/>'+bx('#1b4fc4')},
{id:'minpink',name:'Minimalis Pink',b:'<rect width="640" height="320" fill="#ffe4ec"/><circle r="74" fill="#e91e63"/><circle cx="640" cy="320" r="74" fill="#e91e63"/><circle cx="640" r="26" fill="#ff7aa8"/><circle cy="320" r="26" fill="#ff7aa8"/>'+bx('#e91e63')},
{id:'bola',name:'Sepak Bola',b:GR('#2e7d32','#7cc47f')+'<rect x="10" y="10" width="620" height="300" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><circle cx="320" cy="160" r="80" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>'+bx('#2e7d32')+'<circle cx="598" cy="288" r="27" fill="#fff" stroke="#222" stroke-width="3"/><path d="M598 274l12 9l-5 14h-14l-5-14z" fill="#222"/><path d="M572 270l9 4M624 270l-9 4M582 310l5-9M614 310l-5-9" stroke="#222" stroke-width="3"/>'}
].map(t=>({id:t.id,name:t.name,img:sv(t.b),cx:.1,e:.93,y:[.3,.5,.7],color:''}));
const BFONTS=['Roboto Condensed','Oswald','Fredoka','Baloo 2','Itim','Nunito','Arial Narrow','Tahoma','Verdana','Trebuchet MS','Comic Sans MS'];
function bfs(pt,k){const B=S.book;return `${B.bold?'bold ':''}${(pt*.3528*k).toFixed(2)}px "${B.font}","Arial Narrow",Tahoma,sans-serif`}
function bm(t,pt){cv.font=bfs(pt,3.7795);return cv.measureText(t).width/3.7795}
const bc=t=>S.book.upper?String(t||'').toUpperCase():String(t||'');
const ROM={I:1,II:2,III:3,IV:4,V:5,VI:6,VII:7,VIII:8,IX:9,X:10,XI:11,XII:12};
function nk(k){k=String(k||'').trim();if(!S.opt.tidyK||!k)return k;const t=k.replace(/^kelas\s*/i,'').replace(/[.\-_\/]+/g,' ').replace(/\s+/g,' ').toUpperCase().trim(),m=t.match(/^([IVX]+|\d{1,2})\s*([A-Z0-9]{0,3})$/);if(!m)return k;return (ROM[m[1]]||m[1])+m[2]}
function abbr(t){const k=String(t||'').toLowerCase().trim();for(const ln of String(S.abbr||'').split('\n')){const i=ln.indexOf('=');if(i>0&&ln.slice(0,i).trim().toLowerCase()==k)return ln.slice(i+1).trim()||t}return t}
function subs(){return String(S.pack.list||'').split(/[,;\n]/).map(x=>x.trim()).filter(Boolean)}
function expand(on){if(!S.pack.on)return on;const sb=subs();if(!sb.length)return on;if(S.pack.by=='mapel')return sb.flatMap(m=>on.map(r=>Object.assign({},r,{mapel:m})));return on.flatMap(r=>sb.map(m=>Object.assign({},r,{mapel:m})))}
function bookCell(r,n,pv){const L=layout(),B=S.book,g=r.jk=='P'?'P':'L',k=S.opt.var>=0?S.opt.var:n%4,cid=S._pv||(g=='L'?S.cdL:S.cdP),cd=cid&&S.cd.find(x=>x.id==cid),th=!cd&&S.opt.set=='tema'?(THEMES.find(t=>t.id==S.opt.theme)||THEMES[0]):null,dd=cd||th,m=dd?{cx:dd.cx,e1:dd.e,e2:dd.e,e3:dd.e}:BK.meta[g][k],yc=dd?dd.y:BK.yc.map(v=>v-.035),W=L.lw,H=L.lh;
 const rows=[{cap:B.c0,val:tidy(r.nama),e:m.e1,on:true},{cap:B.c1,val:nk(B.force&&B.defK?B.defK:(r.kelas||B.defK)),e:m.e2,on:B.showK},{cap:B.c2,val:B.force&&B.defM?B.defM:(r.mapel||B.defM),e:m.e3,on:B.showM}].map(o=>Object.assign(o,{val:bc(o.val).trim(),cap:bc(o.cap)}));
 const x0=+(m.cx*W).toFixed(2);let pt,lr;
 const lay=p=>{const cw=rows.map(o=>bm(o.cap,p)),colw=B.colon?bm(':',p):0,mx=rows[1].on?Math.max(cw[0],cw[1]):cw[0];
  return rows.map((o,i)=>{const c=i==2?cw[2]:mx,xc=x0+c+.8;return Object.assign({},o,{x0,xc:+xc.toFixed(2),xv:+(xc+colw+1.2).toFixed(2),y:+(yc[i]*H).toFixed(2)})})};
 const fit=()=>lr.every(o=>!o.on||!o.val||o.xv+bm(o.val,pt)<=o.e*W);const solve=()=>{pt=+B.size||8.5;lr=lay(pt);while(!fit()&&pt>(+B.min||5)){pt=+(pt-.25).toFixed(2);lr=lay(pt)}return fit()};
 if(!solve()&&S.opt.abbr){const a=abbr(rows[2].val);if(a!==rows[2].val){rows[2].val=a;solve()}}
 return{img:dd?dd.img:BK[g][k],g,k,top:0,H,pt,rows:lr,miss:!!pv&&!r.jk,color:dd&&dd.color||'',logo:S.logo.on&&S.logo.img?{img:S.logo.img,w:+S.logo.size||8,pos:S.logo.pos}:null}}
function bst(k){const B=S.book;return `font-size:${k.pt}pt;font-family:'${B.font}','Arial Narrow',Tahoma,sans-serif;font-weight:${B.bold?700:400};color:${k.color||B.color}`}
function logoHtml(k){if(!k.logo)return'';const P={tl:'left:1.5mm;top:1.5mm',tr:'right:1.5mm;top:1.5mm',bl:'left:1.5mm;bottom:1.5mm',br:'right:1.5mm;bottom:1.5mm'};return `<img class="bl" src="${k.logo.img}" style="width:${k.logo.w}mm;${P[k.logo.pos]||P.tr}">`}
function bookInner(k){const st=bst(k);return (k.miss?'<div class="bm">JK?</div>':'')+`<img class="bi" src="${k.img}" style="top:0;height:${k.H}mm">`+logoHtml(k)+k.rows.filter(o=>o.on).map(o=>`<div class="bv" style="${st};left:${o.x0}mm;top:${o.y}mm">${esc(o.cap)}</div>`+(S.book.colon?`<div class="bv" style="${st};left:${o.xc}mm;top:${o.y}mm">:</div>`:'')+(o.val?`<div class="bv" style="${st};left:${o.xv}mm;top:${o.y}mm">${esc(o.val)}</div>`:'')).join('')}
const _imgs={};function loadImg(u){return _imgs[u]||(_imgs[u]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=u}))}
function drawCell(c,img,L,lg){const k=300/25.4,cn=document.createElement('canvas');cn.width=Math.round(L.lw*k);cn.height=Math.round(L.lh*k);const x=cn.getContext('2d');x.drawImage(img,0,0,cn.width,cn.height);if(lg&&c.bk.logo){const w=c.bk.logo.w*k,h=w*lg.height/lg.width,p=c.bk.logo.pos,m=1.5*k;x.drawImage(lg,p[1]=='l'?m:cn.width-m-w,p[0]=='t'?m:cn.height-m-h,w,h)}
 x.textBaseline='middle';x.fillStyle=c.bk.color||S.book.color;x.font=bfs(c.bk.pt,k);
 c.bk.rows.filter(o=>o.on).forEach(o=>{x.fillText(o.cap,o.x0*k,o.y*k);if(S.book.colon)x.fillText(':',o.xc*k,o.y*k);if(o.val)x.fillText(o.val,o.xv*k,o.y*k)});
 return cn.toDataURL('image/jpeg',.93)}
/* ---- layout & cetak ---- */
function layout(){const c=S.custom;if(c.on)return{pw:+c.pw,ph:+c.ph,cols:+c.cols,rows:+c.rows,lw:+c.lw,lh:+c.lh,gx:+c.gx,gy:+c.gy,mx:+c.mx,my:+c.my};
 const [pw,ph]=S.paper.split(',').map(Number),per=S.paper=='210,165'?12:+S.per;
 if(per==12)return{pw,ph,cols:3,rows:4,lw:64,lh:32,gx:3,gy:6,mx:6.6,my:9.6};
 const rows=per/3,m=8,g=3;return{pw,ph,cols:3,rows,lw:(pw-2*m-2*g)/3,lh:(ph-2*m-(rows-1)*g)/rows,gx:g,gy:g,mx:m,my:m}}
function slotItems(on,per){const u=new Set((S.used||[]).filter(i=>i>=0&&i<per));if(u.size){const it=[];let p=0,k=0;while(k<on.length){if(p<per&&u.has(p)){it.push(null);p++;continue}it.push(on[k++]);p++}return it}
 return Array(Math.max(0,Math.min(per-1,(+S.opt.start||1)-1))).fill(null).concat(on)}
function place(items,pv,mk){const L=layout(),per=L.cols*L.rows,[px,py]=S.pos.split(',').map(Number),cal=S.cals[S.printer]||{},ox=px+(+cal.x||0),oy=py+(+cal.y||0),pages=[];
 for(let i=0;i<items.length;i+=per){const pg=[];items.slice(i,i+per).forEach((r,j)=>{const x=+(L.mx+ox+(j%L.cols)*(L.lw+L.gx)).toFixed(2),y=+(L.my+oy+Math.floor(j/L.cols)*(L.lh+L.gy)).toFixed(2);if(!r){if(pv)pg.push({x,y,empty:1,j});return}pg.push(Object.assign({x,y,j},mk(r,j)))});pages.push(pg)}
 return{L,pw:L.pw,ph:L.ph,pages,n:items.length}}
const LH=pt=>+(pt*.3528*1.45).toFixed(2);
function plan(test,pv){const L=layout(),per=L.cols*L.rows;let items;
 if(test)items=Array.from({length:per},()=>({}));
 else{let on=S.data.filter(r=>r.on);if(!on.length){toast('Tidak ada data terpilih. Impor atau centang data dulu');return null}
  if(S.mode=='buku'){const miss=on.filter(r=>!r.jk).length;if(miss&&!pv&&!confirm(miss+' data belum diisi Jenis Kelamin (L/P) dan akan dicetak memakai desain laki-laki.\n\nOK = tetap cetak\nBatal = lengkapi dulu di Lihat Data')){renderData();open_('mData');return null}
   const c2={L:0,P:0};on=on.map(r=>{const g=r.jk=='P'?'P':'L';return Object.assign({},r,{_n:c2[g]++})});on=expand(on)}
  items=slotItems(on,per)}
  return place(items,pv,r=>({bk:(!test&&S.mode=='buku')?bookCell(r,r._n||0,pv):null,lines:test?[{t:'Nama',pt:11},{t:'Di Tempat',pt:11}]:(S.mode=='buku'?[]:lines(r))}))}
function html(b,guide,test){return b.pages.map(pg=>`<div class="page${guide?' guide':''}${test?' test':''}" style="width:${b.pw}mm;height:${b.ph}mm">${pg.map(c=>{const st=`left:${c.x}mm;top:${c.y}mm;width:${b.L.lw}mm;height:${b.L.lh}mm`;if(c.empty)return `<div class="c empty" style="${st}"><span class="pn">${c.j+1}</span></div>`;return `<div class="c" style="${st}">${c.bk?bookInner(c.bk):`<div class="pl">${c.lines.map(l=>`<div style="font-size:${l.pt}pt;line-height:${LH(l.pt)}mm">${esc(l.t)}</div>`).join('')}</div>`}${guide?`<span class="pn">${c.j+1}</span>`:''}</div>`}).join('')}</div>`).join('')}
function doPrint(test){const b=plan(test);if(!b)return;$('#sheet').innerHTML=html(b,false,test);
 let st=$('#pst');if(!st){st=document.createElement('style');st.id='pst';document.head.appendChild(st)}
 st.textContent=`@page{size:${b.pw}mm ${b.ph}mm;margin:0}`;setTimeout(()=>window.print(),150);if(!test){const per=b.L.cols*b.L.rows,rem=b.n%per;S.opt.start=rem+1;S.used=[];save();fillSet();toast(rem?'Lembar terakhir terpakai '+rem+' label. Cetak berikutnya mulai dari label ke-'+(rem+1):'Cetak berikutnya mulai dari lembar baru')}}
function doPreview(){const b=plan(false,true);if(!b)return;$('#mb').innerHTML=html(b,true);open_('modal')}
async function exportPdf(){const b=plan();if(!b)return;if(!window.jspdf){toast('Library PDF belum termuat (perlu internet)');return}
 toast('Membuat PDF…');for(const pg of b.pages)for(const c of pg)if(c.bk){c.bk.cv=drawCell(c,await loadImg(c.bk.img),b.L,c.bk.logo?await loadImg(c.bk.logo.img):null)}
 const o=b.pw>b.ph?'l':'p',doc=new jspdf.jsPDF({unit:'mm',format:[b.pw,b.ph],orientation:o});doc.setFont('helvetica','normal');
 b.pages.forEach((pg,i)=>{if(i)doc.addPage([b.pw,b.ph],o);pg.forEach(c=>{if(c.bk){doc.addImage(c.bk.cv,'JPEG',c.x,c.y,b.L.lw,b.L.lh);return}const H=c.lines.reduce((a,l)=>a+LH(l.pt),0);let y=c.y+(b.L.lh-H)/2;
  c.lines.forEach(l=>{const h=LH(l.pt);doc.setFontSize(l.pt);doc.text(l.t,c.x+b.L.lw/2,y+h/2+l.pt*.3528*.33,{align:'center'});y+=h})})});
 doc.save(S.mode=='buku'?'Label_Buku_Tulis.pdf':'Label_Undangan.pdf');toast('PDF dibuat')}
/* ---- tampilan label dekoratif (preview aplikasi) ---- */
function label(d,r,cls=''){const f=flowers[d];return `<div class="lb d${d} ${cls}"><div class="bd"></div><span class="fl tl">${f[0]}</span><span class="fl br">${f[1]}</span><span class="fl tr">${f[1]}</span><span class="fl bl">${f[0]}</span><div class="t">Undangan</div><div class="orn">❦ ✦ ❦</div><div class="k">Kepada Yth.:<br><b>${esc(r.nama)}</b></div><div class="a">${esc(r.alamat)}</div></div>`}
const sample={nama:'Bapak/Ibu/Saudara/i',alamat:''};
function renderPrev(){const f=S.data.find(r=>r.on);
 if(S.mode=='buku'){const r0=f||{nama:'Nama Siswa',kelas:'7B',mapel:'Matematika',jk:'L'},bk=bookCell(r0,0);
  $('#pv').outerHTML=`<div id="pv" style="width:64mm;height:32mm;zoom:1.9;position:relative;background:#fff;margin:auto;outline:.2mm dashed #ccc">${bookInner(bk)}</div>`;return}
 const r=f?{nama:tidy(f.nama),alamat:f.alamat}:sample;
 $('#pv').outerHTML=label(S.design,r,'plb').replace('class="lb','id="pv" class="lb');if(!f)$('#pv .k').innerHTML='<b style="font-weight:600">Kepada Yth.:</b><br>Bapak/Ibu/Saudara/i'}
function renderDesigns(){const dl=$('#dl');document.querySelectorAll('[data-set]').forEach(b=>b.classList.toggle('on',(S.opt.set||'karakter')==b.dataset.set));
 if(S.mode=='buku'&&S.opt.set=='tema'){dl.classList.add('bk');const cur=S.opt.theme||THEMES[0].id;dl.innerHTML=THEMES.map(t=>`<div class="th ${cur==t.id?'sel':''}" data-t="${t.id}" title="${t.name}"><img src="${t.img}" style="width:100%;height:100%;object-fit:cover;border-radius:6px"></div>`).join('');
  dl.querySelectorAll('.th').forEach(e=>e.onclick=()=>{S.opt.theme=e.dataset.t;save();renderDesigns();renderPrev();refSetPv()});return}
 if(S.mode=='buku'){dl.classList.add('bk');dl.innerHTML=['L','P'].map(g=>BK[g].map((u,k)=>`<div class="th ${S.opt.var==k?'sel':''}" data-k="${k}" title="${g=='L'?'Laki-laki':'Perempuan'} ${k+1}"><img src="${u}" style="width:100%;height:100%;object-fit:cover;border-radius:6px"></div>`).join('')).join('');
  dl.querySelectorAll('.th').forEach(e=>e.onclick=()=>{const k=+e.dataset.k;S.opt.var=S.opt.var==k?-1:k;save();renderDesigns();renderPrev();fillSet()});return}
 dl.classList.remove('bk');dl.innerHTML=[0,1,2,3].map(i=>`<div class="th ${i==S.design?'sel':''}" data-i="${i}">${label(i,sample)}</div>`).join('');
 document.querySelectorAll('.th').forEach(e=>e.onclick=()=>{S.design=+e.dataset.i;save();renderDesigns();renderPrev()})}
$('#aL').onclick=()=>{S.design=(S.design+3)%4;save();renderDesigns();renderPrev()};$('#aR').onclick=()=>{S.design=(S.design+1)%4;save();renderDesigns();renderPrev()};
/* ---- info file ---- */
function info(){const n=S.data.length,on=S.data.filter(r=>r.on).length;$('#cnt').textContent=on;
 if(S.meta&&n){$('#fname').textContent=S.meta.name;$('#fsize').textContent=`${S.meta.kb?S.meta.kb+' KB · ':''}${n} data`;$('#ok').classList.add('on')}
 else{$('#fname').textContent='Belum ada file';$('#fsize').textContent='Pilih file Excel (.xlsx)';$('#ok').classList.remove('on')}renderPrev()}
$('#pick').onclick=$('#pick2').onclick=()=>$('#fi').click();
$('#fi').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();
 rd.onload=ev=>{try{const wb=XLSX.read(ev.target.result,{type:'array'}),rows=sheetRows(wb);
  S.data=detect(rows);S.meta={name:f.name,kb:Math.max(1,Math.round(f.size/1024))};save();info();renderData();
  const fl=flags(),d=fl.filter(x=>x.dup).length;toast(`${S.data.length} data diimpor & tersimpan`+(d?` · ${d} duplikat terdeteksi`:''))}catch(err){toast('File Excel tidak dapat dibaca')}};rd.readAsArrayBuffer(f);e.target.value=''};
$('#tpl').onclick=$('#tpl2').onclick=()=>{const bk=S.mode=='buku',ws=XLSX.utils.aoa_to_sheet(bk?[['Nama','Kelas','Mata Pelajaran','Jenis Kelamin'],['Ahmad Fauzi','7B','Matematika','L'],['Siti Aminah','7B','Bahasa Indonesia','P'],['Budi Santoso','8A','IPA','L'],['Nabila Zahra','8A','IPS','P']]:[['Nama','Alamat'],['Bapak Ahmad Fauzi','Jl. Merdeka No. 10, Bekasi'],['Ibu Siti Aminah','Jl. Mawar No. 5, Bekasi'],['Bapak H. Budi Santoso','Jl. Melati No. 8, Jakarta']]);
 ws['!cols']=bk?[{wch:28},{wch:10},{wch:22},{wch:16}]:[{wch:30},{wch:45}];const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Data');XLSX.writeFile(wb,bk?'Template_Label_Buku_Tulis.xlsx':'Template_Label_Undangan.xlsx')};
/* ---- tabel data ---- */
function chkName(n){const s=String(n||''),w=[];if(s!==s.trim()||/\s{2,}/.test(s))w.push('spasi ganda');if(/\d/.test(s))w.push('ada angka');if(s.replace(/[^\p{L}]/gu,'').length<3)w.push('terlalu pendek');if(/\p{Ll}\p{Lu}/u.test(s))w.push('huruf kapital janggal');if(/[^\p{L}\d\s.,'’\-\/&]/u.test(s))w.push('karakter aneh');return w}
function flags(){const seen={},seen2={};return S.data.map(r=>{const tn=tidy(r.nama),k=(tn+'|'+r.alamat).toLowerCase(),d=!!seen[k],k2=tn.toLowerCase().replace(/[^\p{L}]/gu,'')+'|'+String(r.kelas||'').toLowerCase().replace(/\W/g,''),chk=chkName(r.nama);seen[k]=1;if(!d&&seen2[k2])chk.push('mirip nama lain');seen2[k2]=1;return{dup:d,chk,long:lines(r).some(l=>l.pt<10)}})}
function renderData(){const mult=(S.mode=='buku'&&S.pack.on&&subs().length)||1,mj=S.mode=='buku'?S.data.filter(r=>r.on&&!r.jk).length:0;$('#warn').style.display=mj?'block':'none';$('#warn').textContent='❓ '+mj+' data belum punya Jenis Kelamin. Pilih L/P di kolom JK, atau pakai tombol "Kosong ➜ L/P" di atas.';const q=$('#q').value.toLowerCase(),fl=flags();if(S.mode=='buku'&&$('#sKelas')){const ks={};S.data.forEach(r=>{const k=nk(r.kelas)||'';ks[k]=(ks[k]||0)+1});$('#sKelas').innerHTML='<option value="">Pilih per kelas…</option>'+Object.keys(ks).sort((a,b)=>a.localeCompare(b,'id',{numeric:true})).map(k=>`<option value="k:${esc(k)}">Hanya ${k?'kelas '+esc(k):'tanpa kelas'} (${ks[k]})</option>`).join('')}
 let h='',shown=0;
 S.data.forEach((r,i)=>{if(shown>=500)return;if(q&&!(r.nama+' '+r.alamat).toLowerCase().includes(q))return;shown++;
  h+=`<tr class="${fl[i].dup?'dup':''}"><td><input type="checkbox" data-i="${i}" ${r.on?'checked':''}></td><td>${i+1}</td><td contenteditable data-e="${i}" data-f="nama">${esc(tidy(r.nama))}</td><td class="cu" contenteditable data-e="${i}" data-f="alamat">${esc(r.alamat)}</td><td class="cb" contenteditable data-e="${i}" data-f="kelas">${esc(r.kelas)}</td><td class="cb" contenteditable data-e="${i}" data-f="mapel">${esc(r.mapel)}</td><td class="cb"><select data-j="${i}" class="${r.jk?(r.jg?'gs':''):'nj'}"><option value="">?</option><option value="L"${r.jk=='L'?' selected':''}>L</option><option value="P"${r.jk=='P'?' selected':''}>P</option></select></td><td>${fl[i].chk.length?'✏ '+esc(fl[i].chk.join(', '))+' ':''}${fl[i].dup?'⚠ duplikat ':''}${fl[i].long&&S.mode!='buku'?'🔠 panjang ':''}${!r.jk?'❓ JK kosong':(r.jg?'~ JK perkiraan':'')}</td></tr>`});
 $('#tb').innerHTML=h||'<tr><td colspan="8" style="text-align:center;padding:24px;color:#6a7799">Belum ada data. Klik "Pilih File Excel".</td></tr>';
 const on=S.data.filter(r=>r.on).length,d=fl.filter(x=>x.dup).length,l=fl.filter(x=>x.long).length,c=fl.filter(x=>x.chk.length).length;
 $('#sum').innerHTML=`<b>${on}</b> dari ${S.data.length} dipilih`+(S.mode=='buku'?` · 👦 ${S.data.filter(r=>r.on&&r.jk=='L').length} · 👧 ${S.data.filter(r=>r.on&&r.jk=='P').length}`:'')+(on?` · 🏷️ ${on*mult} label · 📄 ${Math.ceil(((+S.opt.start||1)-1+on*mult)/(layout().cols*layout().rows))} lembar`:'')+(d?` · <span style="color:#c0392b">⚠ ${d} duplikat</span>`:'')+(c?` · ✏ ${c} nama perlu diperiksa`:'')+(l?` · 🔠 ${l} teks panjang (otomatis dikecilkan/dipecah)`:'')+(S.mode=='buku'&&S.data.some(r=>r.on&&!r.jk)?` · <span style="color:#c0392b">❓ ${S.data.filter(r=>r.on&&!r.jk).length} belum ada JK</span>`:'')+(S.mode=='buku'&&S.data.some(r=>r.jg&&r.jk)?` · ~ ${S.data.filter(r=>r.jg&&r.jk).length} JK perkiraan dari nama (periksa)`:'')+(S.data.length>shown&&!q?` · menampilkan ${shown} pertama`:'');info()}
$('#tb').onchange=e=>{const j=e.target.dataset.j;if(j!=null){S.data[j].jk=e.target.value;S.data[j].jg=false;const tk=String(S.data[j].nama).toLowerCase().replace(/[.,]/g,' ').split(/\s+/).filter(w=>w&&!['bapak','bpk','ibu','h','hj','dr','ir','drs','prof'].includes(w))[0];if(tk&&e.target.value)S.learn[tk]=e.target.value;save();renderData();return}const i=e.target.dataset.i;if(i==null)return;S.data[i].on=e.target.checked;save();renderData()};
$('#q').oninput=renderData;
$('#tb').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.e!=null){e.preventDefault();e.target.blur()}});
$('#tb').addEventListener('focusout',e=>{const t=e.target;if(t.dataset.e==null)return;const i=+t.dataset.e,f=t.dataset.f,v=t.textContent.trim(),r=S.data[i];if(!r)return;const cur=f=='nama'?tidy(r.nama):(r[f]||'');
 if(v!==cur){r[f]=v;if(f=='nama'&&!r.jk){r.jk=guess(v);r.jg=!!r.jk}save();renderData()}});
$('#sAdd').onclick=()=>{S.data.push({nama:'Nama baru',alamat:'',kelas:'',mapel:'',jk:'',jg:false,on:true});if(!S.meta)S.meta={name:'Input manual',kb:0};save();renderData();const m=document.querySelector('#mData .mb');m.scrollTop=1e7};
$('#sPaste').onclick=()=>{$('#pHint').textContent=S.mode=='buku'?'Satu siswa per baris. Kolom dipisah Tab (dari Excel), titik koma, atau koma: Nama, Kelas, Mata Pelajaran, Jenis Kelamin (L/P). Kolom setelah Nama boleh dikosongkan.':'Satu penerima per baris. Kolom dipisah Tab (dari Excel), titik koma, atau koma: Nama, Alamat.';open_('mPaste')};
$('#pGo').onclick=()=>{const bk=S.mode=='buku',L=$('#pTxt').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!L.length){toast('Belum ada teks');return}
 const sp=l=>l.includes('\t')?l.split('\t'):l.includes(';')?l.split(';'):l.split(/\s*[,|]\s*/);const rows=L.map(l=>sp(l).map(x=>x.trim()));if(/^nama/i.test(rows[0][0]))rows.shift();
 const out=rows.filter(c=>c[0]).map(c=>{const nama=c[0];let j=bk?gj(c[3]):'',g=false;if(!j){j=guess(nama);g=!!j}return bk?{nama,alamat:'',kelas:c[1]||'',mapel:c[2]||'',jk:j,jg:g,on:true}:{nama,alamat:c[1]||'',kelas:'',mapel:'',jk:j,jg:g,on:true}});
 S.data=$('#pRep').checked?out:S.data.concat(out);if(!S.meta)S.meta={name:'Data ditempel',kb:0};save();renderData();$('#mPaste').classList.remove('on');$('#pTxt').value='';toast(out.length+' baris ditambahkan')};
$('#sSort').onclick=()=>{S.data.sort((a,b)=>tidy(a.nama).localeCompare(tidy(b.nama),'id'));save();renderData()};
$('#sSortK').onclick=()=>{S.data.sort((a,b)=>nk(a.kelas).localeCompare(nk(b.kelas),'id',{numeric:true})||tidy(a.nama).localeCompare(tidy(b.nama),'id'));save();renderData()};
$('#sAll').onclick=()=>{S.data.forEach(r=>r.on=true);save();renderData()};$('#sNone').onclick=()=>{S.data.forEach(r=>r.on=false);save();renderData()};
$('#sKL').onclick=()=>{S.data.forEach(r=>{if(!r.jk){r.jk='L';r.jg=false}});save();renderData()};$('#sKP').onclick=()=>{S.data.forEach(r=>{if(!r.jk){r.jk='P';r.jg=false}});save();renderData()};
$('#sDup').onclick=()=>{const fl=flags(),n=S.data.length;S.data=S.data.filter((r,i)=>!fl[i].dup);save();renderData();toast(`${n-S.data.length} duplikat dihapus`)};
$('#sDel').onclick=()=>{if(S.data.length&&!confirm('Hapus semua data impor yang tersimpan?'))return;S.data=[];S.meta=null;save();renderData()};
bind('#sKelas','onchange',e=>{const v=e.target.value;if(!v)return;const k=v.slice(2);S.data.forEach(r=>{r.on=(nk(r.kelas)||'')===k});save();renderData();toast('Terpilih: '+S.data.filter(r=>r.on).length+' data '+(k?'kelas '+k:'tanpa kelas'))});
bind('#sFix','onclick',()=>{let n=0;S.data.forEach(r=>{const t=tidy(r.nama);if(t!==r.nama){r.nama=t;n++}});save();renderData();toast(n?n+' nama dirapikan':'Semua nama sudah rapi')});
/* ---- pengaturan ---- */
const CF=[['pw','Lebar kertas'],['ph','Tinggi kertas'],['cols','Kolom'],['rows','Baris'],['lw','Lebar label'],['lh','Tinggi label'],['gx','Jarak samping'],['gy','Jarak atas-bawah'],['mx','Margin kiri'],['my','Margin atas']];
$('#cust').innerHTML=CF.map(([k,n])=>`<label>${n} <input type="number" step="0.1" data-c="${k}"></label>`).join('');
function fillSet(){const o=S.opt;$('#oFmt').value=o.fmt;$('#oPre').value=o.prefix;$('#oTidy').checked=!!o.tidy;$('#oStart').value=o.start;$('#oVar').value=o.var;const B=S.book;$('#bC0').value=B.c0;$('#bC1').value=B.c1;$('#bC2').value=B.c2;$('#bFont').value=B.font;$('#bSize').value=B.size;$('#bMin').value=B.min;$('#bBold').checked=B.bold;$('#bColon').checked=B.colon;$('#bUp').checked=B.upper;$('#bColor').value=B.color;$('#bShowK').checked=B.showK;$('#bShowM').checked=B.showM;$('#bDefK').value=B.defK;$('#bDefM').value=B.defM;$('#bForce').checked=B.force;$('#kPack').checked=!!S.pack.on;$('#kList').value=S.pack.list;$('#kBy').value=S.pack.by;$('#kTidy').checked=S.opt.tidyK!==false;$('#kAbbr').checked=S.opt.abbr!==false;$('#kDict').value=S.abbr;renderCd();refSetPv();$('#pName').value=S.printer;
 const c=S.cals[S.printer]||{};$('#cX').value=c.x||0;$('#cY').value=c.y||0;$('#pList').innerHTML=Object.keys(S.cals).map(k=>`<option value="${esc(k)}">`).join('');
 $('#cOn').checked=!!S.custom.on;document.querySelectorAll('[data-c]').forEach(i=>i.value=S.custom[i.dataset.c]);profFill()}
$('#oFmt').onchange=e=>{S.opt.fmt=e.target.value;save()};$('#oPre').onchange=e=>{S.opt.prefix=e.target.value;save()};
function refSetPv(){const e=$('#setPv');if(!e)return;const f=S.data.find(r=>r.on);S._pv=S.cdSel&&$('#cdEd').style.display!='none'?S.cdSel:null;try{e.innerHTML=bookInner(bookCell(f||{nama:'Nama Siswa',kelas:'7B',mapel:'Matematika',jk:'L'},0))}finally{S._pv=null}}
[['bC0','c0','t'],['bC1','c1','t'],['bC2','c2','t'],['bFont','font','t'],['bSize','size','n'],['bMin','min','n'],['bBold','bold','c'],['bColon','colon','c'],['bUp','upper','c'],['bColor','color','t'],['bShowK','showK','c'],['bShowM','showM','c'],['bDefK','defK','t'],['bDefM','defM','t'],['bForce','force','c']].forEach(([id,k,t])=>{const el=$('#'+id);el.oninput=el.onchange=()=>{S.book[k]=t=='c'?el.checked:t=='n'?(+el.value||0):el.value;save();const go=()=>{refSetPv();renderPrev()};k=='font'&&document.fonts?document.fonts.load(bfs(10,1.333)).then(go):go()}});
function readImg(file,W,H,cover){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');
 if(cover){c.width=W;c.height=H;const sc=Math.max(W/im.width,H/im.height),w=im.width*sc,h=im.height*sc,x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(im,(W-w)/2,(H-h)/2,w,h);res(c.toDataURL('image/jpeg',.85))}
 else{const sc=Math.min(1,W/Math.max(im.width,im.height));c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/png'))}};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
function renderCd(){const el=$('#cdList');if(!el)return;
 el.innerHTML=S.cd.map(d=>`<div class="cdt ${d.id==S.cdSel?'sel':''}" data-id="${d.id}" title="${esc(d.name)}"><img src="${d.img}"><small>${esc(d.name)}${S.cdL==d.id?' 👦':''}${S.cdP==d.id?' 👧':''}</small></div>`).join('')||'<small style="color:#6a7799">Belum ada desain sendiri.</small>';
 const d=S.cd.find(x=>x.id==S.cdSel),ed=$('#cdEd');ed.style.display=d?'block':'none';
 if(d){$('#cdName').value=d.name;$('#cdL').checked=S.cdL==d.id;$('#cdP').checked=S.cdP==d.id;$('#cdCx').value=d.cx;$('#cdE').value=d.e;$('#cdY0').value=d.y[0];$('#cdY1').value=d.y[1];$('#cdY2').value=d.y[2];$('#cdColor').value=d.color||'#14246b';$('#cdUseC').checked=!!d.color}
 const lg=S.logo;$('#lgOn').checked=!!lg.on;$('#lgPos').value=lg.pos;$('#lgSize').value=lg.size;$('#lgName').textContent=lg.img?'✔ logo terpasang':'belum ada logo';
 el.querySelectorAll('.cdt').forEach(t=>t.onclick=()=>{S.cdSel=t.dataset.id;save();renderCd();refSetPv()})}
const cdd=()=>S.cd.find(x=>x.id==S.cdSel),cdRef=()=>{save();refSetPv();renderPrev()};
$('#cdAdd').onclick=()=>$('#cdFile').click();
$('#cdFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(S.cd.length>=6){toast('Maksimal 6 desain sendiri. Hapus salah satu dulu.');return}
 try{const img=await readImg(f,640,320,true),id='d'+Date.now();S.cd.push({id,name:f.name.replace(/\.[^.]+$/,'').slice(0,24),img,cx:.08,e:.92,y:[.28,.5,.72],color:''});S.cdSel=id;save();renderCd();cdRef();toast('Desain ditambahkan. Atur posisi tulisan dengan geseran di bawahnya.')}catch(er){toast('Gambar tidak dapat dibaca atau penyimpanan penuh')}};
[['cdName','name','t'],['cdCx','cx','n'],['cdE','e','n']].forEach(([id,k,t])=>{$('#'+id).oninput=()=>{const d=cdd();if(!d)return;d[k]=t=='n'?+$('#'+id).value:$('#'+id).value;cdRef();if(k=='name')renderCd()}});
[0,1,2].forEach(i=>$('#cdY'+i).oninput=()=>{const d=cdd();if(!d)return;d.y[i]=+$('#cdY'+i).value;cdRef()});
$('#cdUseC').onchange=$('#cdColor').oninput=()=>{const d=cdd();if(!d)return;d.color=$('#cdUseC').checked?$('#cdColor').value:'';cdRef()};
$('#cdL').onchange=()=>{const d=cdd();if(!d)return;S.cdL=$('#cdL').checked?d.id:(S.cdL==d.id?null:S.cdL);save();renderCd();renderPrev()};
$('#cdP').onchange=()=>{const d=cdd();if(!d)return;S.cdP=$('#cdP').checked?d.id:(S.cdP==d.id?null:S.cdP);save();renderCd();renderPrev()};
$('#cdDel').onclick=()=>{const d=cdd();if(!d)return;S.cd=S.cd.filter(x=>x.id!=d.id);if(S.cdL==d.id)S.cdL=null;if(S.cdP==d.id)S.cdP=null;S.cdSel=S.cd[0]?S.cd[0].id:null;save();renderCd();cdRef()};
$('#lgBtn').onclick=()=>$('#lgFile').click();
$('#lgFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{S.logo.img=await readImg(f,300,0,false);S.logo.on=true;renderCd();cdRef()}catch(er){toast('Logo tidak dapat dibaca')}};
[['lgOn','on','c'],['lgPos','pos','t'],['lgSize','size','n']].forEach(([id,k,t])=>{const el=$('#'+id);el.onchange=el.oninput=()=>{S.logo[k]=t=='c'?el.checked:t=='n'?(+el.value||8):el.value;cdRef()}});
$('#cdLink').onclick=e=>{e.preventDefault();fillSet();open_('mSet')};
[['kPack','c',v=>S.pack.on=v],['kList','t',v=>S.pack.list=v],['kBy','t',v=>S.pack.by=v],['kTidy','c',v=>S.opt.tidyK=v],['kAbbr','c',v=>S.opt.abbr=v],['kDict','t',v=>S.abbr=v]].forEach(([id,t,f])=>{const el=$('#'+id);el.oninput=el.onchange=()=>{f(t=='c'?el.checked:el.value);save();renderData();refSetPv()}});
$('#oVar').onchange=e=>{S.opt.var=+e.target.value;save();renderDesigns();renderPrev()};
$('#oTidy').onchange=e=>{S.opt.tidy=e.target.checked;save();renderData()};$('#oStart').onchange=e=>{S.opt.start=Math.max(1,+e.target.value||1);S.used=[];save()};
$('#pName').onchange=e=>{S.printer=e.target.value.trim()||'Default';save();fillSet()};
const setCal=()=>{S.cals[S.printer]={x:+$('#cX').value||0,y:+$('#cY').value||0};save();toast('Kalibrasi tersimpan untuk '+S.printer)};
$('#cX').onchange=$('#cY').onchange=setCal;
$('#cOn').onchange=e=>{S.custom.on=e.target.checked;save();toast(e.target.checked?'Profil kustom aktif':'Profil kustom nonaktif');applyCtl()};
document.querySelectorAll('[data-c]').forEach(i=>i.onchange=()=>{S.custom[i.dataset.c]=+i.value;save()});
$('#bTest2').onclick=$('#bTest').onclick=e=>{e.preventDefault();doPrint(true)};
/* ---- profil kertas, cadangan ---- */
const PRESETS={'Tom & Jerry 103 (64×32 mm, 12 label)':{pw:210,ph:165,cols:3,rows:4,lw:64,lh:32,gx:3,gy:6,mx:6.6,my:9.6},
 'A4 · 3×7 label 63,5×38,1 mm (setara Avery L7160)':{pw:210,ph:297,cols:3,rows:7,lw:63.5,lh:38.1,gx:2.5,gy:0,mx:7.25,my:15.15},
 'A4 · 2×7 label 99,1×38,1 mm (setara Avery L7163)':{pw:210,ph:297,cols:2,rows:7,lw:99.1,lh:38.1,gx:2.5,gy:0,mx:4.65,my:15.15}};
function profAll(){return Object.assign({},PRESETS,S.profiles||{})}
function profFill(){const el=$('#profSel');if(!el)return;el.innerHTML='<option value="">— pilih profil kertas —</option>'+Object.keys(profAll()).map(k=>`<option value="${esc(k)}"${S.custom.on&&S.custom.name==k?' selected':''}>${esc(k)}${S.profiles&&S.profiles[k]?' ★':''}</option>`).join('')}
function profApply(k){const p=profAll()[k];if(!p)return;Object.assign(S.custom,p,{on:true,name:k});save();fillSet();applyCtl();toast('Profil dipakai: '+k)}
bind('#profSel','onchange',e=>{if(e.target.value)profApply(e.target.value)});
bind('#profSave','onclick',()=>{const n=(prompt('Nama profil (mis. Label 38x18 mm):')||'').trim();if(!n)return;const c=S.custom;S.profiles[n]={pw:+c.pw,ph:+c.ph,cols:+c.cols,rows:+c.rows,lw:+c.lw,lh:+c.lh,gx:+c.gx,gy:+c.gy,mx:+c.mx,my:+c.my};S.custom.name=n;S.custom.on=true;save();fillSet();applyCtl();toast('Profil disimpan: '+n)});
bind('#profDel','onclick',()=>{const k=$('#profSel').value;if(!k||!(S.profiles||{})[k]){toast('Pilih profil buatan sendiri (bertanda ★) untuk dihapus');return}delete S.profiles[k];save();fillSet()});
bind('#bkExp','onclick',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='Cadangan_Label_'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('Cadangan diunduh')});
bind('#bkImp','onclick',()=>{const f=$('#bkFile');if(f)f.click()});
bind('#bkFile','onchange',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const rd=new FileReader();rd.onload=()=>{let j;try{j=JSON.parse(rd.result);if(!j||typeof j!='object'||!(('opt' in j)||('data' in j)))throw 0}catch(er){toast('File cadangan tidak valid');return}
 if(!confirm('Pulihkan cadangan ini?\nPengaturan, desain sendiri, dan data saat ini akan diganti.'))return;try{localStorage.setItem(KEY,JSON.stringify(j))}catch(er){toast('Gagal menyimpan: penyimpanan browser penuh');return}location.reload()};rd.readAsText(f)});
/* ---- kontrol utama ---- */
function applyCtl(){$('#paper').value=S.paper;$('#per').value=S.per;$('#pos').value=S.pos;$('#per').disabled=S.paper=='210,165';const cn=$('#custNote');if(cn){cn.style.display=S.custom.on?'block':'none';cn.innerHTML='⚙️ Profil kertas kustom aktif'+(S.custom.name?': <b>'+esc(S.custom.name)+'</b>':'')+' — pilihan kertas di atas diabaikan. <a href="#" id="custOff">Matikan</a>';const o=$('#custOff');if(o)o.onclick=ev=>{ev.preventDefault();S.custom.on=false;save();fillSet();applyCtl()}}}
$('#paper').onchange=e=>{S.paper=e.target.value;if(S.paper=='210,165')S.per='12';applyCtl();save()};
$('#per').onchange=e=>{S.per=e.target.value;save()};$('#pos').onchange=e=>{S.pos=e.target.value;save()};
function open_(id){$('#'+id).classList.add('on')}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('.modal').classList.remove('on'));
$('#bData').onclick=()=>{renderData();open_('mData')};
$('#bPrint').onclick=()=>doPrint();$('#bPrev').onclick=doPreview;$('#mPrint').onclick=()=>{$('#modal').classList.remove('on');doPrint()};$('#mPdf').onclick=exportPdf;
$('#bSave').onclick=()=>{save();toast('Desain & pengaturan tersimpan')};
$('#bReset').onclick=()=>{if(!confirm('Reset form? Data impor yang tersimpan juga akan dihapus.'))return;S.data=[];S.meta=null;S.design=0;S.paper='210,165';S.per='12';S.pos='0,0';save();applyCtl();renderDesigns();renderData();toast('Form direset')};
document.querySelectorAll('[data-go]').forEach(a=>a.onclick=()=>{document.querySelectorAll('.nav a').forEach(x=>x.classList.remove('act'));a.classList.add('act');const k=a.dataset.go;
 if(k=='print')doPrint();else if(k=='impU'||k=='impB'){switchMode(k=='impB'?'buku':'undangan');renderData();open_('mData')}else if(k=='set'){fillSet();open_('mSet')}else if(k=='preview')doPreview();
 else if(k=='help')startTour();else if(k=='about')toast('Aplikasi Cetak Label Undangan v3.0');
 else{const e=k=='design'?$('#secDesign'):null;e?e.scrollIntoView({behavior:'smooth',block:'center'}):window.scrollTo({top:0,behavior:'smooth'})}});
function isDark(){return S.dark!=null?S.dark:!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)}
function applyDark(){const d=isDark();document.body.classList.toggle('dark',d);$('#dk').textContent=d?'☀️':'🌙'}
$('#dk').onclick=()=>{S.dark=!isDark();save();applyDark()};
document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{S.opt.set=b.dataset.set;save();renderDesigns();renderPrev()});
const TOUR=[{s:'.modeb',t:'1. Pilih jenis label',d:'Label Undangan atau Label Buku Tulis. Keduanya punya data dan format Excel sendiri-sendiri.'},{s:'#secImport',t:'2. Impor data',d:'Unduh template Excel, isi, lalu Pilih File. Bisa juga tempel data atau edit langsung lewat Lihat Data.'},{s:'#secDesign',t:'3. Pilih desain',d:'Pilih desain bawaan (karakter atau tema). Desain dan logo sendiri ada di Pengaturan.'},{s:'#secSet',t:'4. Kertas & posisi',d:'Pilih Tom & Jerry 103. Setelah kertasnya ada, cetak halaman uji lalu kalibrasi di Pengaturan agar pas.'},{s:'.actions',t:'5. Preview & cetak',d:'Selalu lihat Preview Sebelum Cetak dulu. Hasil juga bisa diekspor ke PDF.'},{s:'#bGen',t:'6. Label umum, hadir & kartu',d:'Label inventaris, buku perpustakaan, nama loker/tas dan amplop (dengan QR/barcode), plus Daftar Hadir dan Kartu Nama dari data yang sama.'},{s:'#dk',t:'7. Mode gelap',d:'Ganti tampilan terang atau gelap kapan saja. Selamat mencoba! 🎉'}];
let ti=0;function startTour(){ti=0;tourShow()}
function tourShow(){let el=$('#tour');if(!el){el=document.createElement('div');el.id='tour';el.innerHTML='<div class="tourhl"></div><div class="tourc"></div>';document.body.appendChild(el)}
 const st=TOUR[ti],t=document.querySelector(st.s);if(!t){tourEnd();return}t.scrollIntoView({block:'center'});
 setTimeout(()=>{if(!document.body.contains(el))return;const r=t.getBoundingClientRect(),hl=el.querySelector('.tourhl'),c=el.querySelector('.tourc');
  hl.style.cssText=`left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${r.height+12}px`;
  c.innerHTML=`<b>${st.t}</b><p>${st.d}</p><div class="tn"><button id="tSkip" class="btn light">Lewati</button><span>${ti+1}/${TOUR.length}</span>${ti?'<button id="tPrev" class="btn light">‹</button>':''}<button id="tNext" class="btn blue">${ti==TOUR.length-1?'Selesai':'Lanjut ›'}</button></div>`;
  const below=r.bottom+14+c.offsetHeight<innerHeight;c.style.top=Math.max(8,below?r.bottom+14:r.top-14-c.offsetHeight)+'px';c.style.left=Math.min(innerWidth-340,Math.max(8,r.left))+'px';
  $('#tSkip').onclick=tourEnd;$('#tNext').onclick=()=>{ti++;ti>=TOUR.length?tourEnd():tourShow()};const pv=$('#tPrev');if(pv)pv.onclick=()=>{ti--;tourShow()}},300)}
function tourEnd(){const el=$('#tour');el&&el.remove();S.tourDone=true;save()}
function setMode(){const bk=S.mode=='buku';document.body.classList.toggle('mb',bk);document.body.classList.toggle('mu',!bk);document.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m==S.mode));
 $('#aL').style.visibility=$('#aR').style.visibility=bk?'hidden':'visible';$('.dt').className='dt '+(bk?'b':'u');
 $('#dTitle').textContent=bk?'📋 Data Siswa — Label Buku Tulis':'📋 Data Penerima — Label Undangan';
 $('#subImp').textContent=bk?'Gunakan file Excel (.xlsx) berisi nama, kelas, mata pelajaran & jenis kelamin':'Gunakan file Excel (.xlsx) berisi nama dan alamat';
  renderDesigns();renderData();fillSet();document.fonts&&document.fonts.load(bfs(10,1.333)).then(()=>{renderPrev();refSetPv()})}
function switchMode(m){if(m==S.mode)return;S.store[S.mode]={data:S.data,meta:S.meta};const t=S.store[m]||{data:[],meta:null};S.data=t.data;S.meta=t.meta;S.mode=m;save();setMode()}
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{switchMode(b.dataset.m);toast(S.mode=='buku'?'Mode Label Buku Tulis — data & format Excel terpisah dari Label Undangan':'Mode Label Undangan')});
load();applyDark();applyCtl();fillSet();setMode();if(!S.tourDone)setTimeout(startTour,900);
