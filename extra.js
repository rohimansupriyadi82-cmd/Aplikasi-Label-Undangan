/* Modul tambahan v3: Label Umum (inventaris, buku, nama, amplop + QR/barcode), Daftar Hadir, Kartu Nama, penanda posisi label.
   Memakai fungsi dari app.js (S, $, layout, place, slotItems, tidy, nk, esc, toast, open_, save, fillSet, cv). */
(function(){
if(!$('#mGen'))return; /* index.html lama: modul tidak aktif */
try{qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8']}catch(e){}
const FF='Tahoma,Verdana,Arial,sans-serif',MM=.3528;
S.gen=Object.assign({tpl:'inv',sekolah:'',code:'qr',qrc:'kode',auto:true,prefix:'INV/',start:1,digits:3,suffix:'',accent:'#1b4fc4',border:true,src:'undangan',rows:[]},S.gen||{});
S.doc=Object.assign({type:'hadir',src:'undangan',onlyOn:true,judul:'DAFTAR HADIR',sekolah:'',ket:'',tgl:'',mode:'n',nc:4,extra:0,showB:true,paper:'a4',ttd:true,t1:'Mengetahui,',r1:'Kepala Sekolah',n1:'',t2:'',r2:'Guru Kelas',n2:'',kjudul:'KARTU PESERTA',kqr:true,kb:true,kcolor:'#1b4fc4'},S.doc||{});
const TPL={
 inv:{n:'Inventaris / Barang',a:'Nama barang',b:'Ruang / lokasi',c:'Tahun / sumber dana',kode:true,hint:'Nama barang; Ruang; Tahun; Jumlah; Kode',sample:{a:'Meja Siswa',b:'Ruang Kelas 4',c:'2025 / BOS'}},
 buku:{n:'Buku Perpustakaan / Paket',a:'Judul buku',b:'Mapel / kategori',c:'Kelas / tahun',kode:true,hint:'Judul; Mapel; Kelas; Jumlah; Kode',sample:{a:'Matematika Kelas 4',b:'Buku Paket',c:'Kurikulum Merdeka'}},
 nama:{n:'Nama (loker, rak, tas, botol)',a:'Nama',b:'Kelas / keterangan',c:'',kode:false,hint:'Nama; Kelas; Jumlah',sample:{a:'Ahmad Fauzi',b:'Kelas 4B'}},
 amplop:{n:'Amplop / Surat',a:'Nama penerima',b:'Alamat',c:'',kode:false,hint:'Nama; Alamat; Jumlah',sample:{a:'Bapak H. Ahmad Fauzi',b:'Jl. Merdeka No. 10, Bekasi'}}
};
const DEFP={inv:'INV/',buku:'PERPUS/'};
const dsrc=m=>m==S.mode?S.data:((S.store[m]||{}).data||[]);
/* ---------- helper teks & gambar ---------- */
function mw(t,pt,b){cv.font=`${b?'bold ':''}${pt*4/3}px ${FF}`;return cv.measureText(t).width/3.7795}
function trunc(t,maxW,pt,b){t=String(t||'');if(mw(t,pt,b)<=maxW)return t;while(t.length>1&&mw(t+'…',pt,b)>maxW)t=t.slice(0,-1);return t+'…'}
function wrapT(t,maxW,pt,b,maxL){const w=String(t||'').split(/\s+/).filter(Boolean),L=[];let cur='';w.forEach(x=>{const n=cur?cur+' '+x:x;if(!cur||mw(n,pt,b)<=maxW)cur=n;else{L.push(cur);cur=x}});if(cur)L.push(cur);let r=L;if(maxL&&L.length>maxL){r=L.slice(0,maxL);r[maxL-1]=r[maxL-1]+' …'}return r.map(x=>trunc(x,maxW,pt,b))}
function tx(x,y,t,pt,o){return `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-family="${FF}" font-size="${(pt*MM).toFixed(3)}" font-weight="${o.b?700:400}" fill="${o.c||'#111'}" text-anchor="${o.a||'start'}">${esc(t)}</text>`}
function stack(bl,x,top,H,anchor,maxW){const lh=o=>o.pt*MM*1.3,tot=bl.reduce((a,o)=>a+lh(o),0);let y=top+Math.max(0,(H-tot)/2),out='';bl.forEach(o=>{const t=trunc(o.t,maxW,o.pt,o.b);out+=tx(x,y+lh(o)*.5+o.pt*MM*.35,t,o.pt,Object.assign({a:anchor},o));y+=lh(o)});return out}
function totH(bl){return bl.reduce((a,o)=>a+o.pt*MM*1.3,0)}
function qrSvg(text,x,y,size){let q;try{q=qrcode(0,'M');q.addData(String(text),'Byte');q.make()}catch(e){return ''}const n=q.getModuleCount(),s=size/(n+2);let d='';for(let r=0;r<n;r++){let c=0;while(c<n){if(q.isDark(r,c)){let e=c;while(e<n&&q.isDark(r,e))e++;d+=`M${c} ${r}h${e-c}v1h-${e-c}z`;c=e}else c++}}
 return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${size.toFixed(2)}" height="${size.toFixed(2)}" fill="#fff"/><path transform="translate(${(x+s).toFixed(3)} ${(y+s).toFixed(3)}) scale(${s.toFixed(4)})" d="${d}" fill="#000"/>`}
function barSvg(text,x,y,w,h){try{const o={};JsBarcode(o,String(text),{format:'CODE128'});const bits=o.encodings.map(e=>e.data).join(''),n=bits.length,m=w/n;let d='',i=0;while(i<n){if(bits[i]=='1'){let j=i;while(j<n&&bits[j]=='1')j++;d+=`M${i} 0h${j-i}v1h-${j-i}z`;i=j}else i++}
 return `<path transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${m.toFixed(4)} ${h.toFixed(2)})" d="${d}" fill="#000"/>`}catch(e){return ''}}
function svgJpg(svg,w,h){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const k=300/25.4,c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.93))};im.onerror=rej;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
function printSheet(h,pw,ph){$('#sheet').innerHTML=h;let st=$('#pst');if(!st){st=document.createElement('style');st.id='pst';document.head.appendChild(st)}st.textContent=`@page{size:${pw}mm ${ph}mm;margin:0}`;setTimeout(()=>window.print(),150)}
/* ---------- desain label umum (SVG) ---------- */
function svgInv(it,W,H,m,ac){const g=S.gen,hasQ=g.code=='qr'&&(it.k||it.a),hasB=g.code=='bar'&&!!it.k;let out='';
 const qs=hasQ?Math.min(H-2*m,W*.38):0,bh=hasB?Math.min(H*.3,9):0,x0=m+.6,tw=W-2*m-1.2-(hasQ?qs+1.5:0),areaH=H-2*m-(hasB?bh+1.2:0);
 if(hasQ)out+=qrSvg(g.qrc=='full'?[it.k,it.a,it.b,it.c].filter(Boolean).join(' | '):(it.k||it.a),W-m-qs,(H-qs)/2,qs);
 if(hasB)out+=barSvg(it.k,x0,H-m-bh,W-2*m-1.2,bh);
 const build=s=>{const bl=[];if(g.sekolah)bl.push({t:g.sekolah.toUpperCase(),pt:5.5*s,b:true,c:'#667'});
  let pt=11*s;while(pt>8*s&&mw(it.a,pt,true)>tw)pt-=.25;
  if(mw(it.a,pt,true)<=tw)bl.push({t:it.a||' ',pt,b:true});else wrapT(it.a,tw,8*s,true,2).forEach(t=>bl.push({t,pt:8*s,b:true}));
  const d=[it.b,it.c].filter(Boolean).join('  ·  ');if(d){let p=7.5*s;while(p>5.5&&mw(d,p)>tw)p-=.25;bl.push({t:d,pt:p,c:'#333'})}
  if(it.k){let p=9*s;while(p>6&&mw(it.k,p,true)>tw)p-=.25;bl.push({t:it.k,pt:p,b:true,c:ac})}return bl};
 let bl=build(1);for(let s=.95;totH(bl)>areaH&&s>.5;s-=.05)bl=build(s);
 return out+stack(bl,x0,m,areaH,'start',tw)}
function svgNama(it,W,H,m,ac){const g=S.gen,tw=W-2*m-1,avail=H-2*m;let best;
 for(let mx=Math.min(30,H*.8);mx>=6;mx-=.5){const bl=[];if(g.sekolah)bl.push({t:g.sekolah.toUpperCase(),pt:Math.min(6,mx*.4),b:true,c:'#667'});
  let L=wrapT(it.a||' ',tw,mx,true,1),one=mw(it.a||' ',mx,true)<=tw;if(!one)L=wrapT(it.a,tw,mx,true,2);
  const okW=L.every(t=>mw(t,mx,true)<=tw+.01)&&!/…$/.test(L[L.length-1]);
  L.forEach(t=>bl.push({t,pt:mx,b:true,c:'#111'}));if(it.b)bl.push({t:it.b,pt:Math.max(6,Math.min(13,mx*.5)),c:ac,b:true});
  best=bl;if(okW&&totH(bl)<=avail)break}
 return (g.border?`<rect x="1.3" y="1.3" width="${W-2.6}" height="${H-2.6}" rx="1.2" fill="none" stroke="${ac}" stroke-width=".15"/>`:'')+stack(best,W/2,m,avail,'middle',tw)}
function svgAmplop(it,W,H,m,ac){const g=S.gen,tw=W-2*m-1,avail=H-2*m;let best;
 for(let s=1;s>=.45;s-=.05){const bl=[{t:'Kepada Yth.',pt:8*s,c:'#444'}];wrapT(it.a,tw,13*s,true,2).forEach(t=>bl.push({t,pt:13*s,b:true}));wrapT(it.b,tw,10*s,false,5).forEach(t=>bl.push({t,pt:10*s}));
  if(g.sekolah)bl.push({t:'Dari: '+g.sekolah,pt:6.5*s,c:'#666'});best=bl;if(totH(bl)<=avail)break}
 return stack(best,m+.5,m,avail,'start',tw)}
function genSvg(it,L){const g=S.gen,W=L.lw,H=L.lh,ac=g.accent||'#1b4fc4',m=Math.max(1.5,Math.min(2.5,H*.07));let b='';
 if(g.border)b+=`<rect x=".4" y=".4" width="${(W-.8).toFixed(2)}" height="${(H-.8).toFixed(2)}" rx="1.6" fill="none" stroke="${ac}" stroke-width=".35"/>`;
 b+=g.tpl=='nama'?svgNama(it,W,H,m,ac):g.tpl=='amplop'?svgAmplop(it,W,H,m,ac):svgInv(it,W,H,m,ac);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}" style="display:block"><rect width="${W}" height="${H}" fill="#fff"/>${b}</svg>`}
/* ---------- data label umum ---------- */
const pad=(n,d)=>String(n).padStart(d,'0');
function genItems(){const g=S.gen,T=TPL[g.tpl],out=[],dg=Math.min(8,Math.max(1,+g.digits||3));let n=Math.max(0,+g.start||1);
 (g.rows||[]).forEach(r=>{const j=Math.max(1,Math.min(999,+r.j||1));for(let i=0;i<j;i++){let k='';if(T.kode){if(r.k)k=j>1?r.k+'-'+pad(i+1,2):r.k;else if(g.auto)k=(g.prefix||'')+pad(n++,dg)+(g.suffix||'')}out.push({a:r.a||'',b:r.b||'',c:r.c||'',k})}});return out}
function genPlan(pv){const L=layout(),per=L.cols*L.rows,items=genItems();if(!items.length){toast('Belum ada baris label. Tambahkan data dulu');return null}return place(slotItems(items,per),pv,r=>({it:r}))}
function genHtml(b,guide){return b.pages.map(pg=>`<div class="page${guide?' guide':''}" style="width:${b.pw}mm;height:${b.ph}mm">${pg.map(c=>{const st=`left:${c.x}mm;top:${c.y}mm;width:${b.L.lw}mm;height:${b.L.lh}mm`;return c.empty?`<div class="c empty" style="${st}"><span class="pn">${c.j+1}</span></div>`:`<div class="c" style="${st}">${genSvg(c.it,b.L)}${guide?`<span class="pn">${c.j+1}</span>`:''}</div>`}).join('')}</div>`).join('')}
function afterPrint(b){const per=b.L.cols*b.L.rows,rem=b.n%per;S.opt.start=rem+1;S.used=[];save();fillSet();toast(rem?'Lembar terakhir terpakai '+rem+' label. Cetak berikutnya mulai dari label ke-'+(rem+1):'Cetak berikutnya mulai dari lembar baru')}
function genPrint(){const b=genPlan();if(!b)return;printSheet(genHtml(b,false),b.pw,b.ph);afterPrint(b)}
async function genPdf(){const b=genPlan();if(!b)return;if(!window.jspdf){toast('Library PDF belum termuat (perlu internet)');return}toast('Membuat PDF…');
 try{const doc=new jspdf.jsPDF({unit:'mm',format:[b.pw,b.ph],orientation:b.pw>b.ph?'l':'p'});
  for(let i=0;i<b.pages.length;i++){if(i)doc.addPage([b.pw,b.ph],b.pw>b.ph?'l':'p');for(const c of b.pages[i])doc.addImage(await svgJpg(genSvg(c.it,b.L),b.L.lw,b.L.lh),'JPEG',c.x,c.y,b.L.lw,b.L.lh)}
  doc.save('Label_Umum.pdf');toast('PDF dibuat')}catch(e){toast('Gagal membuat PDF')}}
/* ---------- pratinjau umum ---------- */
let curPv=null;
function showPv(h,o){$('#gpb').innerHTML=h;curPv=o;$('#gpPdf').style.display=o.pdf?'':'none';open_('mGPv')}
$('#gpPrint').onclick=()=>{$('#mGPv').classList.remove('on');curPv&&curPv.print()};
$('#gpPdf').onclick=()=>curPv&&curPv.pdf&&curPv.pdf();
/* ---------- UI Label Umum ---------- */
function gFill(){document.querySelectorAll('[data-gs]').forEach(el=>{const v=S.gen[el.dataset.gs];if(el.type=='checkbox')el.checked=!!v;else el.value=v==null?'':v})}
function tplDef(){const g=S.gen;if(DEFP[g.tpl]&&(!g.prefix||Object.values(DEFP).includes(g.prefix))){g.prefix=DEFP[g.tpl];const e=$('[data-gs=prefix]');if(e)e.value=g.prefix}}
function gSample(){const g=S.gen,T=TPL[g.tpl];return Object.assign({a:'',b:'',c:'',k:T.kode&&g.auto?(g.prefix||'')+pad(+g.start||1,Math.min(8,Math.max(1,+g.digits||3)))+(g.suffix||''):''},T.sample)}
function gRender(){const g=S.gen,T=TPL[g.tpl];$('#gKode').style.display=T.kode?'':'none';
 $('#gTh').innerHTML=`<tr><th>#</th><th>${T.a}</th><th>${T.b}</th>${T.c?`<th>${T.c}</th>`:''}${T.kode?'<th>Kode (kosong = otomatis)</th>':''}<th>Jumlah</th><th></th></tr>`;
 const cols=3+(T.c?1:0)+(T.kode?1:0);
 $('#gTb').innerHTML=(g.rows.slice(0,300).map((r,i)=>`<tr><td>${i+1}</td><td contenteditable data-g="${i}" data-f="a">${esc(r.a)}</td><td contenteditable data-g="${i}" data-f="b">${esc(r.b)}</td>${T.c?`<td contenteditable data-g="${i}" data-f="c">${esc(r.c)}</td>`:''}${T.kode?`<td contenteditable data-g="${i}" data-f="k">${esc(r.k)}</td>`:''}<td contenteditable data-g="${i}" data-f="j" style="width:70px">${+r.j||1}</td><td><button class="btn light" data-del="${i}" style="padding:2px 8px;font-size:13px" title="Hapus baris">✕</button></td></tr>`).join('')||`<tr><td colspan="${cols+2}" style="text-align:center;padding:18px;color:#6a7799">Belum ada baris. Klik ➕ Baris, 📥 Tempel, atau 👥 Ambil dari data.</td></tr>`)+(g.rows.length>300?`<tr><td colspan="${cols+2}" style="text-align:center;color:#6a7799">…menampilkan 300 baris pertama dari ${g.rows.length} (semua tetap dicetak)</td></tr>`:'');
 const L=layout(),per=L.cols*L.rows,it=genItems(),n=it.length,pages=n?Math.ceil(((+S.opt.start||1)-1+n)/per):0;
 $('#gSum').innerHTML=`<b>${n}</b> label · 📄 ${pages} lembar`+(T.kode&&n&&it[0].k?` · kode ${esc(it[0].k)} s/d ${esc(it[n-1].k)}`:'')+` · ukuran label ${L.lw}×${L.lh} mm`;
 $('#gHint').textContent='Format tempel (satu baris satu label, dipisah Tab/titik koma/koma): '+T.hint+'. Kolom boleh dikosongkan di belakang.';
 $('#gPv').innerHTML=`<div style="zoom:2.2;display:inline-block;outline:.2mm dashed #bbb;background:#fff">${genSvg(it[0]||gSample(),L)}</div>`}
function openGen(){gFill();gRender();open_('mGen')}
document.querySelectorAll('[data-gs]').forEach(el=>{el.oninput=el.onchange=()=>{const k=el.dataset.gs;S.gen[k]=el.type=='checkbox'?el.checked:(el.type=='number'?(+el.value||0):el.value);if(k=='tpl')tplDef();save();gRender()}});
$('#gTb').addEventListener('focusout',e=>{const t=e.target;if(t.dataset.g==null)return;const r=S.gen.rows[+t.dataset.g];if(!r)return;const f=t.dataset.f,v=t.textContent.trim();if(f=='j')r.j=Math.max(1,Math.min(999,parseInt(v)||1));else r[f]=v;save();gRender()});
$('#gTb').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.g!=null){e.preventDefault();e.target.blur()}});
$('#gTb').addEventListener('click',e=>{const d=e.target.closest('[data-del]');if(!d)return;S.gen.rows.splice(+d.dataset.del,1);save();gRender()});
$('#gAdd').onclick=()=>{S.gen.rows.push({a:'',b:'',c:'',k:'',j:1});save();gRender();$('#mGen .mb').scrollTop=1e7};
$('#gClr').onclick=()=>{if(S.gen.rows.length&&!confirm('Hapus semua baris Label Umum?'))return;S.gen.rows=[];save();gRender()};
$('#gGet').onclick=()=>{const g=S.gen,d=dsrc($('#gSrc').value).filter(r=>r.on);if(!d.length){toast('Data '+($('#gSrc').value=='buku'?'Buku Tulis':'Undangan')+' kosong atau belum ada yang dicentang');return}
 d.forEach(r=>g.rows.push({a:tidy(r.nama),b:g.tpl=='amplop'?(r.alamat||'Di Tempat'):(nk(r.kelas)||(g.tpl=='nama'?'':r.alamat||'')),c:'',k:'',j:1}));save();gRender();toast(d.length+' baris ditambahkan dari data')};
$('#gPaste').onclick=()=>{const w=$('#gPtWrap');w.style.display=w.style.display=='none'?'block':'none'};
$('#gPtGo').onclick=()=>{const g=S.gen,T=TPL[g.tpl],L=$('#gPt').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!L.length){toast('Belum ada teks');return}
 const ord=T.c?['a','b','c','j','k']:['a','b','j'],sp=l=>l.includes('\t')?l.split('\t'):l.includes(';')?l.split(';'):l.split(/\s*[,|]\s*/);let n=0;
 L.forEach(l=>{const c=sp(l).map(x=>x.trim()),r={a:'',b:'',c:'',k:'',j:1};ord.forEach((f,i)=>{if(c[i]==null)return;if(f=='j')r.j=Math.max(1,Math.min(999,parseInt(c[i])||1));else if(f!='k'||T.kode)r[f]=c[i]});if(r.a){g.rows.push(r);n++}});
 save();gRender();$('#gPt').value='';$('#gPtWrap').style.display='none';toast(n+' baris ditambahkan')};
$('#gPrev').onclick=()=>{const b=genPlan(true);if(b)showPv(genHtml(b,true),{print:genPrint,pdf:genPdf})};
$('#gPrint').onclick=genPrint;$('#gPdf').onclick=genPdf;
/* ---------- penanda posisi label terpakai ---------- */
let slSel=new Set();
function slRender(){const L=layout(),per=L.cols*L.rows,g=$('#slGrid');g.style.gridTemplateColumns=`repeat(${L.cols},1fr)`;
 g.innerHTML=Array.from({length:per},(_,i)=>`<button type="button" class="slc${slSel.has(i)?' used':''}" data-i="${i}" style="aspect-ratio:${L.lw}/${L.lh}">${slSel.has(i)?'✕':i+1}</button>`).join('');
 $('#slInfo').textContent=`${slSel.size} posisi ditandai terpakai · ${per-slSel.size} posisi kosong di lembar pertama (${L.cols} × ${L.rows}).`}
function slOpen(){const L=layout(),per=L.cols*L.rows;slSel=new Set(S.used&&S.used.length?S.used.filter(i=>i<per):Array.from({length:Math.max(0,Math.min(per-1,(+S.opt.start||1)-1))},(_,i)=>i));slRender();open_('mSlot')}
$('#slGrid').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;slSel.has(i)?slSel.delete(i):slSel.add(i);slRender()});
$('#slAll').onclick=()=>{const L=layout();slSel=new Set(Array.from({length:L.cols*L.rows},(_,i)=>i));slRender()};
$('#slNone').onclick=()=>{slSel=new Set();slRender()};
$('#slOk').onclick=()=>{const a=[...slSel].sort((x,y)=>x-y),pre=a.every((v,i)=>v==i);if(pre){S.opt.start=a.length+1;S.used=[]}else{S.opt.start=1;S.used=a}save();fillSet();$('#mSlot').classList.remove('on');toast(a.length?a.length+' posisi dilewati saat cetak':'Cetak mulai dari label pertama')};
['#bSlot','#bSlot2','#gSlot'].forEach(q=>{const e=$(q);if(e)e.onclick=ev=>{ev.preventDefault();slOpen()}});
/* ---------- Daftar Hadir & Kartu Nama ---------- */
function dFill(){document.querySelectorAll('[data-ds]').forEach(el=>{const v=S.doc[el.dataset.ds];if(el.type=='checkbox')el.checked=!!v;else el.value=v==null?'':v});dShow()}
function dShow(){const k=S.doc.type=='kartu';document.querySelectorAll('.only-dh').forEach(e=>e.style.display=k?'none':'');document.querySelectorAll('.only-dk').forEach(e=>e.style.display=k?'':'none');const n=$('#dNcBox');if(n)n.style.display=(!k&&S.doc.mode=='n')?'':'none'}
document.querySelectorAll('[data-ds]').forEach(el=>{el.oninput=el.onchange=()=>{const k=el.dataset.ds;S.doc[k]=el.type=='checkbox'?el.checked:(el.type=='number'?(+el.value||0):el.value);if(k=='type'||k=='mode')dShow();save()}});
function openDoc(){dFill();open_('mDoc')}
function docRows(){const d=S.doc;return dsrc(d.src).filter(r=>!d.onlyOn||r.on).map(r=>({n:tidy(r.nama),k:nk(r.kelas),a:r.alamat||''}))}
function pagesHadir(){const d=S.doc,rows=docRows();for(let i=0;i<(+d.extra||0);i++)rows.push({n:'',k:'',a:''});if(!rows.length){toast('Tidak ada data. Impor atau centang data dulu');return null}
 const nc=d.mode=='n'?Math.max(1,Math.min(31,+d.nc||4)):1,land=d.mode=='n'&&nc>8,[A,B]=d.paper=='f4'?[215,330]:[210,297],pw=land?B:A,ph=land?A:B,M=12,rh=7.2,th=9,
  bl=d.src=='buku'?'Kelas':'Alamat',showB=!!d.showB,nm=land?80:62,bw=d.src=='buku'?(land?30:24):(land?70:44),rem=pw-2*M-9-nm-(showB?bw:0),cw=rem/nc,
  hh=(d.sekolah?5.5:0)+7+(d.ket?5.5:0)+(d.tgl?5:0)+6,foot=d.ttd?40:0,head2=10;
 const cap1=Math.floor((ph-2*M-hh-th)/rh)-1,cap2=Math.floor((ph-2*M-head2-th)/rh)-1,ch=[];let i=0;
 while(i<rows.length){const cap=ch.length?cap2:cap1;ch.push(rows.slice(i,i+cap));i+=cap}
 const fr=Math.ceil(foot/rh),lastCap=(ch.length==1?cap1:cap2)-fr,last=ch[ch.length-1];
 if(foot&&last.length>lastCap){ch.pop();const keep=last.slice(0,Math.max(0,lastCap)),rest=last.slice(keep.length);if(keep.length)ch.push(keep);ch.push(rest)}
 let no=0;const total=ch.length;
 const thr=`<tr><th style="width:9mm">No</th><th style="width:${nm}mm">Nama</th>${showB?`<th style="width:${bw}mm">${bl}</th>`:''}${d.mode=='n'?Array.from({length:nc},(_,j)=>`<th>${j+1}</th>`).join(''):'<th>Tanda Tangan</th>'}</tr>`;
 const html=ch.map((rs,pi)=>{const first=pi==0,lastP=pi==total-1;
  const head=first?`<div style="text-align:center;line-height:1.35">${d.sekolah?`<div style="font-size:11pt;font-weight:700">${esc(d.sekolah)}</div>`:''}<div style="font-size:14pt;font-weight:700">${esc(d.judul)}</div>${d.ket?`<div style="font-size:10.5pt">${esc(d.ket)}</div>`:''}${d.tgl?`<div style="font-size:10pt">${esc(d.tgl)}</div>`:''}</div><div style="height:4mm"></div>`:`<div style="font-size:9pt;font-weight:700;height:${head2}mm">${esc(d.judul)} (lanjutan)</div>`;
  const body=rs.map(r=>{no++;return `<tr><td style="text-align:center">${no}</td><td>${esc(r.n)}</td>${showB?`<td>${esc(d.src=='buku'?r.k:r.a)}</td>`:''}${d.mode=='n'?Array.from({length:nc},()=>'<td></td>').join(''):`<td style="text-align:${no%2?'left':'center'};padding-left:2mm">${r.n||no<=rows.length?no+'.':''}</td>`}</tr>`}).join('');
  const sg=(t,r,n)=>`<div style="text-align:center;width:${land?80:62}mm">${esc(t)||'&nbsp;'}<br>${esc(r)}<br><br><br><br><b><u>${esc(n)||'.............................'}</u></b></div>`;
  const ft=lastP&&d.ttd?`<div style="display:flex;justify-content:space-between;margin-top:6mm;font-size:10.5pt;line-height:1.4;padding:0 6mm">${sg(d.t1,d.r1,d.n1)}${sg(d.t2,d.r2,d.n2)}</div>`:'';
  return `<div class="page doc" style="width:${pw}mm;height:${ph}mm;padding:${M}mm">${head}<table class="dtb"><colgroup><col style="width:9mm"><col style="width:${nm}mm">${showB?`<col style="width:${bw}mm">`:''}${d.mode=='n'?Array.from({length:nc},()=>`<col style="width:${cw}mm">`).join(''):`<col style="width:${rem}mm">`}</colgroup><thead>${thr}</thead><tbody>${body}</tbody></table>${ft}<div style="position:absolute;right:${M}mm;bottom:5mm;font-size:8pt;color:#555">halaman ${pi+1} / ${total}</div></div>`}).join('');
 return{html,pw,ph}}
function cardSvg(r,o){const W=85,H=54,ac=o.kcolor||'#1b4fc4',qs=o.kqr?22:0,bw=W-8-(qs?qs+3:0);let b=`<rect x=".2" y=".2" width="${W-.4}" height="${H-.4}" rx="2.5" fill="#fff" stroke="#999" stroke-width=".25" stroke-dasharray="1.2 .8"/><path d="M.2 11V2.7a2.5 2.5 0 0 1 2.5-2.5h79.6a2.5 2.5 0 0 1 2.5 2.5V11z" fill="${ac}"/>`;
 b+=stack([{t:o.sekolah||' ',pt:8.5,b:true,c:'#fff'},{t:o.kjudul||' ',pt:6.5,c:'#fff'}],W/2,0,11,'middle',W-8);
 let nl=null;for(let p=16;p>=9;p-=.5){const L=wrapT(r.n||' ',bw,p,true,2);if(L.every(t=>mw(t,p,true)<=bw+.01)&&!/…$/.test(L[L.length-1])){nl={L,p};break}}if(!nl)nl={L:wrapT(r.n,bw,9,true,2),p:9};
 const bl=nl.L.map(t=>({t,pt:nl.p,b:true,c:'#111'}));const sub=o.kb?(S.doc.src=='buku'?(r.k?'Kelas '+r.k:''):r.a):'';if(sub)wrapT(sub,bw,8.5,false,2).forEach(t=>bl.push({t,pt:8.5,c:'#333'}));
 b+=stack(bl,4,13,H-13-4,'start',bw);
 if(qs)b+=qrSvg([r.n,r.k||r.a].filter(Boolean).join(' | '),W-4-qs,H-4-qs,qs);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}" style="display:block"><rect width="${W}" height="${H}" fill="#fff"/>${b}</svg>`}
function pagesKartu(){const d=S.doc,rows=docRows();if(!rows.length){toast('Tidak ada data. Impor atau centang data dulu');return null}
 const [pw,ph]=d.paper=='f4'?[215,330]:[210,297],cols=2,rws=5,per=10,mx=(pw-174)/2,my=(ph-286)/2,html=[];
 for(let i=0;i<rows.length;i+=per){html.push(`<div class="page" style="width:${pw}mm;height:${ph}mm">${rows.slice(i,i+per).map((r,j)=>`<div class="c" style="left:${(mx+(j%cols)*89).toFixed(2)}mm;top:${(my+Math.floor(j/cols)*58).toFixed(2)}mm;width:85mm;height:54mm">${cardSvg(r,d)}</div>`).join('')}</div>`)}
 return{html:html.join(''),pw,ph}}
function docBuild(){return S.doc.type=='kartu'?pagesKartu():pagesHadir()}
function docPrint(){const b=docBuild();if(b)printSheet(b.html,b.pw,b.ph)}
$('#dPrev').onclick=()=>{const b=docBuild();if(b)showPv(b.html,{print:docPrint})};
$('#dPrint').onclick=docPrint;
/* ---------- pintu masuk ---------- */
$('#bGen').onclick=openGen;$('#bDoc').onclick=openDoc;
document.querySelectorAll('[data-go="gen"],[data-go="doc"]').forEach(a=>a.onclick=()=>{document.querySelectorAll('.nav a').forEach(x=>x.classList.remove('act'));a.classList.add('act');a.dataset.go=='gen'?openGen():openDoc()});
/* uji otomatis memakai ini */
window.__extra={gRender,genSvg,genItems,genPlan,genHtml,pagesHadir,pagesKartu,slOpen,openGen,openDoc};
})();
