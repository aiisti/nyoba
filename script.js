const CATS={atk:["Alat Tulis (ATK)","pen"],buku:["Buku & Catatan","book"],gadget:["Aksesori Gadget/Laptop","laptop"],tas:["Tas & Organizer","bag"],meja:["Meja Belajar","desk"]};
/* price: isi angka (mis. 25000) atau null untuk tampil "Rp XX.000"; img: URL foto produk (opsional) */
const DEFAULT_PRODUCTS=[
 {n:"Pulpen Gel Set",c:"atk",price:25000,img:"",top:1},
 {n:"Stabilo & Highlighter Pastel",c:"atk",price:30000,img:""},
 {n:"Buku Catatan A5 Dotted",c:"buku",price:35000,disc:10,img:"",top:1},
 {n:"Planner Mingguan",c:"buku",price:45000,img:""},
 {n:"Stand Laptop Lipat",c:"gadget",price:95000,disc:15,img:"",top:1},
 {n:"Kabel & Charger Organizer",c:"gadget",price:40000,img:""},
 {n:"Tas Laptop",c:"tas",price:185000,disc:20,img:"",top:1},
 {n:"Pouch & Organizer",c:"tas",price:35000,img:""},
 {n:"Lampu Meja Belajar",c:"meja",price:85000,img:""},
 {n:"Desk Mat & Rak Mini",c:"meja",price:75000,img:""}
];
/* Produk dibaca dari database Firestore (koleksi "products"). Kalau kosong atau gagal, pakai DEFAULT_PRODUCTS */
let PRODUCTS=DEFAULT_PRODUCTS.map((p,i)=>({...p,id:String(i+1)}));
const SERVICES=[
 {n:"Paket Mahasiswa Baru",i:"book",d:"Bundling perlengkapan awal kuliah: buku catatan, pulpen gel, highlighter, dan pouch.",p:150000,disc:15},
 {n:"Paket Tugas Akhir / Skripsi",i:"laptop",d:"Bundling perlengkapan garap tugas akhir: notes, pulpen, highlighter, dan organizer kabel.",p:100000,disc:10},
 {n:"Cetak & Jilid",i:"print",d:"Cetak dokumen, tugas, atau berkas kerja plus jilid. Tanyakan ukuran kertas dan estimasi waktunya lewat WhatsApp.",p:5000,pre:"Mulai "}
];
/* ====== SCRIPT ====== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rp=p=>p==null?"Rp XX.000":"Rp "+p.toLocaleString("id-ID");
const fin=p=>p.price==null?null:Math.round(p.price*(100-(+p.disc||0))/100);
const pr=p=>p.disc&&p.price!=null?'<s class="old">'+rp(p.price)+'</s> '+rp(fin(p)):rp(p.price);
const wa=t=>"https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(t.replace(/SoraYume/g,CFG.nama));
const icon=n=>'<svg class="i"><use href="#'+n+'"/></svg>';
const prodCard=p=>{const [cn,ic]=CATS[p.c];return '<article class="card prod"><div class="thumb c-'+p.c+'">'+(p.disc?'<span class="badge">-'+p.disc+'%</span>':'')+(p.img?'<img src="'+esc(p.img)+'" alt="'+esc(p.n)+'" loading="lazy">':icon(ic))+'</div><div class="pb"><small>'+cn+'</small><h3 style="margin:0">'+p.n+'</h3><div class="price">'+pr(p)+'</div><button class="btn sm" data-add="p'+p.id+'">Tambah ke Keranjang</button><a class="btn sm alt" target="_blank" rel="noopener" href="'+wa("Halo SoraYume, saya mau tanya stok: "+p.n)+'">Tanya Stok</a></div></article>'};
function fill(){
 $("#cats").innerHTML=Object.entries(CATS).map(([k,[n,i]])=>'<a class="card cat" href="#produk" data-cat="'+k+'"><div class="t">'+(IM(k)?'<img src="'+esc(IM(k))+'" alt="">':icon(i))+'</div>'+n+'</a>').join("");
 $("#featured").innerHTML=PRODUCTS.filter(p=>p.top).map(prodCard).join("");
 $("#chips").innerHTML=['<button class="chip on" data-k="all">Semua</button>'].concat(Object.entries(CATS).map(([k,[n]])=>'<button class="chip" data-k="'+k+'">'+n+'</button>')).join("");
 const SV=SERVICES.map((s,i)=>'<div class="card"><div class="cat"><div class="t" style="margin:0 0 12px;background:var(--blue)">'+(IM("svc"+i)?'<img src="'+esc(IM("svc"+i))+'" alt="">':icon(s.i))+'</div></div><h3>'+s.n+'</h3><p>'+s.d+'</p><div class="price" style="margin-bottom:12px">'+(s.pre||"")+pr({price:s.p,disc:s.disc})+(s.disc?" · hemat "+s.disc+"%":"")+'</div><button class="btn sm" data-add="s'+i+'">Tambah ke Keranjang</button><a class="btn sm alt" style="margin-top:8px" target="_blank" rel="noopener" href="'+wa("Halo SoraYume, saya mau tanya: "+s.n)+'">Tanya Dulu</a></div>').join("");$("#services").innerHTML=SV;$("#homeSvc").innerHTML=SV;
 $("#selKat").innerHTML=Object.values(CATS).map(c=>c[0]).concat(SERVICES.map((s,i)=>s.n)).map(x=>'<option>'+x+'</option>').join("");
 $$("[data-f]").forEach(e=>e.textContent=CFG[e.dataset.f]);
 $$("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
 $("#yr").textContent=new Date().getFullYear();
 slot("#heroArt","hero",CFG.nama);slot("#aboutArt","about",CFG.nama);slot("#logoMark","logo",CFG.nama);
 $("#orderNote").textContent=CFG.formUrl?"Pertanyaanmu akan terbuka di WhatsApp toko, dan salinannya dikirim ke email toko.":"Pertanyaanmu akan terbuka di WhatsApp toko.";
}
/* Filter kategori + pencarian teks (nama produk atau nama kategori) */
let curK="all",curQ="";
function filter(k){if(k!==undefined)curK=k;$$(".chip").forEach(c=>c.classList.toggle("on",c.dataset.k===curK));
 const q=curQ.trim().toLowerCase(),L=PRODUCTS.filter(p=>(curK==="all"||p.c===curK)&&(!q||(p.n+" "+CATS[p.c][0]).toLowerCase().includes(q)));
 $("#catalog").innerHTML=L.length?L.map(prodCard).join(""):'<p style="grid-column:1/-1">Produk belum ketemu. Coba kata lain, atau <a href="'+wa("Halo SoraYume, saya cari produk: "+curQ)+'" target="_blank" rel="noopener"><b>tanya via WhatsApp</b></a>.</p>';
 if($("#sInput").value!==curQ)$("#sInput").value=curQ}
function route(){
 const h=(location.hash||"#beranda").slice(1),id=$("#p-"+h)?h:"beranda";
 $$(".page").forEach(p=>p.classList.toggle("show",p.id==="p-"+id));
 $$("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+id));
 $("#nav").classList.remove("open");$("#burger").setAttribute("aria-expanded","false");
 if(id==="admin")adminView();if(id==="akun")authView();if(id==="keranjang")cartView();
 window.scrollTo(0,0);
}
$("#chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(b)filter(b.dataset.k)});
$("#cats").addEventListener("click",e=>{const a=e.target.closest("[data-cat]");if(a)filter(a.dataset.cat)});
$("#burger").onclick=()=>{const o=$("#nav").classList.toggle("open");$("#burger").setAttribute("aria-expanded",o)};
const root=document.documentElement,dark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
function setIcon(){$("#theme").textContent=dark()?"☀️":"🌙"}
try{const t=localStorage.getItem("ce-theme");if(t)root.dataset.theme=t}catch(e){}
$("#theme").onclick=()=>{const n=dark()?"light":"dark";root.dataset.theme=n;try{localStorage.setItem("ce-theme",n)}catch(e){}setIcon()};
const msg=()=>{const f=new FormData($("#orderForm"));return "Halo SoraYume, saya mau tanya.\nNama: "+f.get("nama")+"\nWhatsApp: "+f.get("hp")+"\nKategori/Layanan: "+f.get("kat")+"\nDetail: "+f.get("detail")};
onSubmit($("#orderForm"),()=>{notify(msg());window.open(wa(msg()),"_blank","noopener")});
$("#waForm").onclick=()=>{if($("#orderForm").reportValidity())location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent("Order Baru – "+CFG.nama)+"&body="+encodeURIComponent(msg())};
/* ===== ADMIN: CRUD (data di database Firestore) ===== */
const pf=$("#pForm"),E=pf.elements;
let PIMG="",SLOTFILE={},IMGDATA={};
/* kecilkan foto sebelum disimpan di database (paket gratis, tanpa Storage) */
function shrink(file,max,type,q){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));const x=c.getContext("2d");if(type==="image/jpeg"){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height)}x.drawImage(im,0,0,c.width,c.height);const d=c.toDataURL(type,q);d.length>700000?rej(new Error("besar")):res(d)};im.src=r.result};r.readAsDataURL(file)})}
function prev(src){$("#pPrev").src=src||"";$("#pPrev").style.display=src?"block":"none"}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function refresh(){$("#featured").innerHTML=PRODUCTS.filter(p=>p.top).map(prodCard).join("");filter()}
function adminView(){const u=auth&&auth.currentUser,st=!u?"login":ADM?"panel":"no";
 $("#aLogin").hidden=st!=="login";$("#aNo").hidden=st!=="no";$("#aPanel").hidden=st!=="panel";
 if(st==="panel"){vEd();aList()}}
/* READ: tabel produk */
function aList(){aOrd();$("#aBody").innerHTML=(FSPROD?"":'<tr><td colspan="4"><small>Produk ini masih dari kode, belum ada di database. Klik “Isi produk contoh” dulu sebelum menambah atau mengubah.</small></td></tr>')+PRODUCTS.map(p=>'<tr><td>'+esc(p.n)+'</td><td>'+CATS[p.c][0]+'</td><td>'+pr(p)+'</td><td><button class="chip" data-e="'+p.id+'">Edit</button> <button class="chip" data-d="'+p.id+'">Hapus</button></td></tr>').join("")}
function resetForm(){pf.reset();E.pid.value="";PIMG="";prev("");$("#pTitle").textContent="Tambah produk";$("#pSave").textContent="Tambah produk"}
$("#pCat").innerHTML=Object.entries(CATS).map(([k,[n]])=>'<option value="'+k+'">'+n+'</option>').join("");
onSubmit($("#loginForm"),async()=>{if(!ok())return;try{await auth.signInWithEmailAndPassword($("#aEm").value.trim(),$("#pw").value);$("#pw").value="";$("#aMsg").textContent=""}catch(e){$("#aMsg").textContent=authErr(e)}});
$("#logout").onclick=()=>{auth&&auth.signOut();location.hash="#beranda"};
$("#aOut").onclick=()=>{auth&&auth.signOut()};
$("#pCancel").onclick=resetForm;
$("#pFile").addEventListener("change",async e=>{const f=e.target.files[0];if(!f){PIMG="";prev("");return}try{PIMG=await shrink(f,600,"image/jpeg",.72);E.img.value="";prev(PIMG)}catch(err){toast("Foto tidak bisa dipakai atau terlalu besar");PIMG="";e.target.value="";prev("")}});
E.img.addEventListener("input",()=>{if(E.img.value.trim()){PIMG="";$("#pFile").value="";prev(E.img.value.trim())}});
/* CREATE + UPDATE: simpan dari form ke database */
onSubmit(pf,async()=>{if(!FSPROD){toast("Klik “Isi produk contoh” dulu");return}
 const id=E.pid.value,v=E.harga.value,d={n:E.nama.value.trim(),c:E.kat.value,price:v===""?null:+v,disc:+E.disc.value||0,img:PIMG||E.img.value.trim(),top:E.top.checked?1:0};
 try{const col=db.collection("products");await (id?col.doc(id):col.doc()).set(d)}catch(e){fail(e);return}
 resetForm();await loadProducts();aList();toast("Produk disimpan")});
/* tombol Edit (isi form) dan DELETE (hapus dari database) */
$("#aBody").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.d){if(!FSPROD||!confirm("Hapus produk ini?"))return;try{await db.collection("products").doc(b.dataset.d).delete();await loadProducts();aList()}catch(err){fail(err)}}
 if(b.dataset.e){const p=PRODUCTS.find(p=>p.id==b.dataset.e);if(!p)return;E.pid.value=p.id;E.nama.value=p.n;E.kat.value=p.c;E.harga.value=p.price??"";E.disc.value=p.disc||"";if((p.img||"").startsWith("data:")){PIMG=p.img;E.img.value=""}else{PIMG="";E.img.value=p.img||""}prev(p.img||"");E.top.checked=!!p.top;$("#pTitle").textContent="Edit produk";$("#pSave").textContent="Simpan perubahan";pf.scrollIntoView()}});
/* isi produk contoh ke database (sekali saja, saat database masih kosong) */
$("#resetP").onclick=async()=>{if(FSPROD){toast("Database sudah berisi produk");return}
 if(!confirm("Tambahkan produk contoh ke database?"))return;
 try{await Promise.all(DEFAULT_PRODUCTS.map(p=>db.collection("products").doc().set(p)));await loadProducts();aList();toast("Produk contoh ditambahkan")}catch(e){fail(e)}};
/* Helper: form tetap jalan walau browser/sandbox memblokir submit */
function onSubmit(f,fn){const run=e=>{e.preventDefault();if(f.reportValidity())fn()};f.addEventListener("submit",run);$$("button[type=submit]",f).forEach(b=>b.addEventListener("click",run));f.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT")run(e)})}
/* Notifikasi email otomatis: aktif kalau CFG.formUrl diisi */
function notify(text,show){if(!CFG.formUrl){if(show)toast("formUrl belum diisi di config.js");return Promise.resolve(false)}
 return fetch(CFG.formUrl,{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"Pesanan baru – "+CFG.nama,message:text})})
 .then(r=>{if(!r.ok){console.warn("Formspree",r.status);toast("Notifikasi email gagal (kode "+r.status+")",6000)}else if(show)toast("Email tes terkirim. Cek inbox, spam, dan dashboard Formspree",6000);return r.ok})
 .catch(e=>{console.warn(e);toast("Notifikasi email tidak terkirim. Periksa koneksi atau formUrl",6000);return false})}
document.addEventListener("click",e=>{const a=e.target.closest("a[data-n]");if(a)notify(decodeURIComponent(a.dataset.n))});
/* Pencarian */
$("#sInput").addEventListener("input",e=>{curQ=e.target.value;filter()});
onSubmit($("#sForm"),()=>{curQ=$("#sInput").value;filter()});
onSubmit($("#hForm"),()=>{curQ=$("#hInput").value;curK="all";filter();location.hash="#produk"});
/* Laporan bug (dikirim via email / WhatsApp toko) */
const bugMsg=()=>{const f=new FormData($("#bugForm"));return "Laporan bug SoraYume\nBagian: "+f.get("bag")+"\nMasalah: "+f.get("desc")+"\nLangkah: "+(f.get("steps")||"-")+"\nKontak: "+(f.get("kon")||"-")+"\nPerangkat: "+navigator.userAgent+" | layar "+innerWidth+"x"+innerHeight};
onSubmit($("#bugForm"),()=>{location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent("Laporan Bug – "+CFG.nama)+"&body="+encodeURIComponent(bugMsg())});
$("#bugWa").onclick=()=>{if($("#bugForm").reportValidity())window.open(wa(bugMsg()),"_blank","noopener")};
/* ===== AKUN, KERANJANG, PESANAN (disimpan di localStorage browser = mode demo) ===== */
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const STAT=["Menunggu Pembayaran","Dikemas","Menunggu Kurir","Dikirim","Sampai Tujuan","Selesai","Dibatalkan"];
const item=k=>{if(k[0]==="p"){const p=PRODUCTS.find(x=>x.id==k.slice(1));return p&&{k,n:p.n,pr:fin(p)}}const v=SERVICES[+k.slice(1)];return v&&{k,n:v.n,pr:fin({price:v.p,disc:v.disc})}};
const cart=()=>ld("ce-cart",[]);
function toast(t,ms){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),ms||2200)}
function cartCount(){$("#cc").textContent=cart().reduce((a,c)=>a+c.q,0)}
function addCart(k){const it=item(k);if(!it||it.pr==null){toast("Harga belum diisi toko");return}const c=cart(),x=c.find(i=>i.k===k);x?x.q++:c.push({k,q:1});sv("ce-cart",c);cartCount();toast("Masuk keranjang: "+it.n)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addCart(b.dataset.add)});
function cartView(){const c=cart().filter(i=>item(i.k));sv("ce-cart",c);cartCount();$("#cartEmpty").hidden=!!c.length;$("#cartBox").hidden=!c.length;
 let tot=0;$("#cartItems").innerHTML=c.map(i=>{const it=item(i.k);tot+=it.pr*i.q;return'<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)"><div><b>'+esc(it.n)+'</b><br><small>'+rp(it.pr)+'</small></div><div style="display:flex;gap:6px;align-items:center"><button class="chip" data-ck="'+i.k+'" data-q="-1">−</button><b>'+i.q+'</b><button class="chip" data-ck="'+i.k+'" data-q="1">+</button></div></div>'}).join("");
 $("#cartTotal").textContent="Total: "+rp(tot);const u=me();$("#needLogin").hidden=!!u;$("#coForm").hidden=!u;
 if(u){const F=$("#coForm").elements;if(!F.nama.value)F.nama.value=u.nama;if(!F.hp.value)F.hp.value=u.hp;if(!F.alamat.value)F.alamat.value=u.alamat}}
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-ck]");if(!b)return;const c=cart(),x=c.find(i=>i.k===b.dataset.ck);x.q+=+b.dataset.q;sv("ce-cart",c.filter(i=>i.q>0));cartView()});
/* checkout: simpan pesanan ke database + kirim notifikasi email */
onSubmit($("#coForm"),async()=>{const u=me(),F=$("#coForm").elements,c=cart().filter(i=>item(i.k));if(!u||!c.length)return;
 const items=c.map(i=>{const it=item(i.k);return{n:it.n,pr:it.pr,q:i.q}}),total=items.reduce((a,i)=>a+i.pr*i.q,0),bayar=F.bayar.value;
 const o={id:"SY-"+Date.now().toString(36).toUpperCase(),uid:u.uid,email:u.email,nama:F.nama.value.trim(),hp:F.hp.value.trim(),alamat:F.alamat.value.trim(),bayar,cat:F.cat.value.trim(),items,total,status:bayar.startsWith("Transfer")?STAT[0]:STAT[1],tgl:new Date().toLocaleString("id-ID"),ts:Date.now()};
 o.riwayat=[{s:o.status,t:o.ts}];
 try{await db.collection("orders").doc(o.id).set(o)}catch(e){fail(e);return}
 sv("ce-cart",[]);cartCount();
 notify("Pesanan baru "+o.id+"\nPelanggan: "+o.nama+" ("+o.hp+")\nAlamat: "+o.alamat+"\nPembayaran: "+bayar+"\n"+items.map(i=>"- "+i.n+" x"+i.q+" = "+rp(i.pr*i.q)).join("\n")+"\nTotal: "+rp(total)+(o.cat?"\nCatatan: "+o.cat:""));
 F.cat.value="";toast("Pesanan "+o.id+" dibuat");location.hash="#akun"});
/* akun: daftar, masuk, keluar, pesanan saya (akun dan data di Firebase) */
let reg=false,back="";
function authView(){const u=me();$("#authBox").hidden=!!u;$("#meBox").hidden=!u;$("#loginU").hidden=reg;$("#regU").hidden=!reg;$("#tLogin").classList.toggle("on",!reg);$("#tReg").classList.toggle("on",reg);
 if(u){$("#meName").textContent="Hai, "+(u.nama||u.email);$("#meInfo").textContent=[u.email,u.hp,u.alamat].filter(Boolean).join(" · ");myOrders()}}
const byTs=(a,b)=>(b.ts||0)-(a.ts||0);
let MY={};
async function myOrders(){const u=me();if(!u||!db)return;
 try{const sn=await db.collection("orders").where("uid","==",u.uid).get(),L=sn.docs.map(d=>d.data()).sort(byTs);MY={};L.forEach(o=>MY[o.id]=o);
 $("#myOrders").innerHTML=L.length?L.map(orderCard).join(""):'<p>Belum ada pesanan. <a href="#produk"><b>Belanja yuk →</b></a></p>'}catch(e){fail(e)}}
/* pelacakan status ala marketplace: Menunggu Pembayaran > Dikemas > Menunggu Kurir > Dikirim > Sampai Tujuan > Selesai */
function tracker(o){if(o.status===STAT[6])return'<p style="color:var(--ink);margin:8px 0 0"><b>Pesanan dibatalkan</b></p>';
 const rw=o.riwayat||[],at=s=>{const r=rw.filter(x=>x.s===s).pop();return r?'<small>'+new Date(r.t).toLocaleString("id-ID")+'</small>':''};
 const steps=STAT.slice(0,6),cur=Math.max(0,steps.indexOf(o.status==="Diproses"?STAT[1]:o.status)),
 show=steps.map((s,i)=>({s,i})).filter(x=>x.i>0||o.status===STAT[0]||rw.some(r=>r.s===STAT[0]));
 return'<ul class="trk">'+show.map(x=>'<li class="'+(x.i<cur?"done":x.i===cur?"done cur":"")+'">'+x.s+at(x.s)+'</li>').join("")+'</ul>'}
const orderCard=o=>'<div class="card"><b>'+o.id+'</b> · <small>'+o.tgl+'</small><p style="margin:6px 0">'+o.items.map(i=>esc(i.n)+" ×"+i.q).join(", ")+'<br><b>'+rp(o.total)+'</b> · '+esc(o.bayar)+'</p>'+tracker(o)+'<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:8px">'+(o.status===STAT[0]?'<a class="chip" style="text-decoration:none;display:inline-flex;align-items:center" target="_blank" rel="noopener" href="'+wa("Halo SoraYume, saya sudah transfer untuk pesanan "+o.id+" (total "+rp(o.total)+"). Ini bukti bayarnya.")+'">Kirim bukti bayar</a><button class="chip" data-st="'+o.id+'" data-v="'+STAT[6]+'">Batalkan</button>':'')+((o.status===STAT[3]||o.status===STAT[4])?'<button class="chip" data-st="'+o.id+'" data-v="'+STAT[5]+'">Pesanan diterima</button>':'')+'</div></div>';
$("#myOrders").addEventListener("click",async e=>{const b=e.target.closest("[data-st]");if(!b)return;const o=MY[b.dataset.st];if(!o)return;
 const rw=(o.riwayat||[]).concat({s:b.dataset.v,t:Date.now()});
 try{await db.collection("orders").doc(o.id).update({status:b.dataset.v,riwayat:rw});myOrders()}catch(err){fail(err)}});
$("#tLogin").onclick=()=>{reg=false;authView()};$("#tReg").onclick=()=>{reg=true;authView()};
$("#goLogin").addEventListener("click",()=>{back="#keranjang"});
function afterAuth(){const n=back;back="";reg=false;authView();if(n)location.hash=n}
onSubmit($("#regU"),async()=>{if(!ok())return;const F=$("#regU").elements,em=F.email.value.trim();
 try{const c=await auth.createUserWithEmailAndPassword(em,F.pw.value),pro={nama:F.nama.value.trim(),hp:F.hp.value.trim(),alamat:F.alamat.value.trim(),email:em};
  await db.collection("users").doc(c.user.uid).set(pro);PROFILE=pro;$("#regU").reset();$("#authMsg").textContent="";afterAuth()}catch(e){$("#authMsg").textContent=authErr(e)}});
onSubmit($("#loginU"),async()=>{if(!ok())return;const F=$("#loginU").elements;
 try{await auth.signInWithEmailAndPassword(F.id.value.trim(),F.pw.value);$("#loginU").reset();$("#authMsg").textContent="";afterAuth()}catch(e){$("#authMsg").textContent=authErr(e)}});
$("#outU").onclick=()=>{auth&&auth.signOut()};
/* admin: pesanan masuk dari semua pelanggan + ubah status */
let ORD={};
async function aOrd(){if(!db)return;
 try{const sn=await db.collection("orders").get(),L=sn.docs.map(d=>d.data()).sort(byTs);ORD={};L.forEach(o=>ORD[o.id]=o);
 $("#aOrders").innerHTML=L.length?L.map(o=>'<tr><td>'+o.id+'<br><small>'+o.tgl+'</small></td><td>'+esc(o.nama)+'<br><small>'+esc(o.hp)+'<br>'+esc(o.alamat)+'</small></td><td>'+o.items.map(i=>esc(i.n)+" ×"+i.q).join("<br>")+'<br><small>'+esc(o.bayar)+'</small></td><td>'+rp(o.total)+'</td><td><select data-o="'+o.id+'">'+STAT.map(t=>'<option'+(t===(o.status==="Diproses"?STAT[1]:o.status)?' selected':'')+'>'+t+'</option>').join("")+'</select><br><button class="chip" type="button" data-kabari="'+o.id+'">Kabari via WA</button></td></tr>').join(""):'<tr><td colspan="5">Belum ada pesanan.</td></tr>'}catch(e){fail(e)}}
$("#aOrders").addEventListener("change",async e=>{const el=e.target.closest("select[data-o]");if(!el)return;const o=ORD[el.dataset.o],rw=((o&&o.riwayat)||[]).concat({s:el.value,t:Date.now()});
 try{await db.collection("orders").doc(el.dataset.o).update({status:el.value,riwayat:rw});if(o){o.status=el.value;o.riwayat=rw}toast("Status diperbarui")}catch(err){fail(err)}});
/* kabari pembeli lewat WhatsApp dengan status terbaru */
const wnum=h=>{h=String(h).replace(/\D/g,"");return h.startsWith("0")?"62"+h.slice(1):h.startsWith("62")?h:"62"+h};
$("#aOrders").addEventListener("click",e=>{const b=e.target.closest("[data-kabari]");if(!b)return;const o=ORD[b.dataset.kabari],st=b.closest("tr").querySelector("select").value;if(!o)return;
 window.open("https://wa.me/"+wnum(o.hp)+"?text="+encodeURIComponent("Halo "+o.nama+", pesanan "+o.id+" di "+CFG.nama+" statusnya sekarang: "+st+". Kamu juga bisa cek di halaman Akun di website. Terima kasih!"),"_blank","noopener")});
$("#aRef").onclick=()=>aOrd();
$("#tesMail").onclick=()=>notify("Ini email tes dari halaman Admin "+CFG.nama+". Kalau kamu menerima ini, notifikasi pesanan sudah aktif.",true);
setInterval(()=>{if(location.hash==="#admin"&&auth&&auth.currentUser)aOrd()},30000);
/* ===== TAMPILAN: gambar & tulisan yang bisa diganti ===== */
let SET={text:{},img:{},cfg:{}};
const IM=k=>IMGDATA[k]||SET.img[k]||IMG[k]||"";
function slot(id,k,alt){const e=$(id);if(e.dataset.h===undefined)e.dataset.h=e.innerHTML;e.innerHTML=IM(k)?'<img src="'+esc(IM(k))+'" alt="'+esc(alt)+'">':e.dataset.h}
const SLOTS=()=>[["logo","Logo toko (kotak di header)"],["hero","Foto utama Beranda"],["about","Foto halaman Tentang Kami"]].concat(Object.entries(CATS).map(([k,[n]])=>[k,"Kategori: "+n+" (gambar kotak kategori di Beranda)"])).concat(SERVICES.map((v,i)=>["svc"+i,"Paket: "+v.n]));
const EXC="#catalog,#featured,#services,#homeSvc,#cats,#chips,#cartItems,#myOrders,#cartTotal,#p-admin,#toast,#orderNote,#authMsg,#meName,#meInfo,#yr";
const textNodes=()=>$$("header .logo span,header nav a,header .acts a,main h1,main h2,main h3,main p,main summary,main a,main button,main small,footer span,footer a").filter(e=>e.children.length===0&&!e.closest(EXC)&&!e.hasAttribute("data-f")&&(e.dataset.o!==undefined||e.textContent.trim().length>1));
function applyText(){const T=Object.assign({},TEXT,SET.text);textNodes().forEach(e=>{if(e.dataset.o===undefined)e.dataset.o=e.textContent.trim();const o=e.dataset.o;e.textContent=(T[o]!==undefined?T[o]:o).replace(/SoraYume/g,CFG.nama)})}
function vEd(){const o=SET.img,T=Object.assign({},TEXT,SET.text),seen=new Set();
 $("#iList").innerHTML=SLOTS().map(([k,l])=>'<div class="card" style="box-shadow:none;padding:12px"><b>'+esc(l)+'</b><input data-slot="'+k+'" placeholder="link gambar, atau unggah di bawah" value="'+esc(o[k]||IMG[k]||"")+'" style="margin-top:6px"><input type="file" accept="image/*" data-file="'+k+'" style="margin-top:6px">'+(IMGDATA[k]?'<div style="display:flex;gap:10px;align-items:center;margin-top:8px"><img src="'+IMGDATA[k]+'" alt="" style="height:44px;border-radius:8px"><button class="chip" type="button" data-rm="'+k+'">Hapus unggahan</button></div>':'')+'</div>').join("");
 cfgForm();
 $("#tList").innerHTML=textNodes().map(e=>e.dataset.o).filter(t=>t&&!seen.has(t)&&seen.add(t)).map(t=>'<label><small>'+esc(t.length>48?t.slice(0,48)+"…":t)+'</small><input data-orig="'+esc(t)+'" value="'+esc(T[t]!==undefined?T[t]:t)+'"></label>').join("")}
function redraw(){fill();filter();applyText()}
onSubmit($("#iForm"),async()=>{const o={};
 $$("#iList input[data-slot]").forEach(i=>{const k=i.dataset.slot,v=i.value.trim();if(v&&v!==(IMG[k]||"")){o[k]=v;if(v!==(SET.img[k]||"")&&IMGDATA[k]&&!SLOTFILE[k])SLOTFILE[k]=null}});
 try{for(const [k,d] of Object.entries(SLOTFILE)){if(d){await db.collection("images").doc(k).set({data:d});IMGDATA[k]=d}else{await db.collection("images").doc(k).delete();delete IMGDATA[k]}}}catch(e){fail(e);return}
 SLOTFILE={};if(!await saveSet({img:o}))return;redraw();vEd();toast("Gambar disimpan")});
$("#iList").addEventListener("change",async e=>{const f=e.target.closest("[data-file]");if(!f)return;const file=f.files[0],k=f.dataset.file;if(!file)return;
 try{SLOTFILE[k]=await shrink(file,k==="logo"?256:900,k==="logo"?"image/png":"image/jpeg",.78);toast("Foto siap. Klik Simpan gambar")}catch(err){toast("Foto tidak bisa dipakai atau terlalu besar");f.value=""}});
$("#iList").addEventListener("click",async e=>{const b=e.target.closest("[data-rm]");if(!b)return;try{await db.collection("images").doc(b.dataset.rm).delete();delete IMGDATA[b.dataset.rm];redraw();vEd();toast("Unggahan dihapus")}catch(err){fail(err)}});
/* info toko: nama, WhatsApp, email, alamat, jam buka (tersimpan di database) */
const CFGK=["nama","wa","email","alamat","jam"];
function cfgForm(){const F=$("#cForm").elements;CFGK.forEach(k=>F[k].value=CFG[k]||"")}
onSubmit($("#cForm"),async()=>{const F=$("#cForm").elements,c={};CFGK.forEach(k=>c[k]=F[k].value.trim());c.wa=c.wa.replace(/\D/g,"");if(c.wa.startsWith("0"))c.wa="62"+c.wa.slice(1);if(!await saveSet({cfg:c}))return;Object.assign(CFG,c);redraw();toast("Info toko disimpan")});
onSubmit($("#tForm"),async()=>{const o={};$$("#tList input").forEach(i=>{const t=i.dataset.orig,v=i.value.trim(),b=TEXT[t]!==undefined?TEXT[t]:t;if(v&&v!==b)o[t]=v});if(!await saveSet({text:o}))return;applyText();toast("Tulisan disimpan")});
$("#exBtn").onclick=()=>{const T=Object.assign({},TEXT,SET.text),I=Object.assign({},IMG,SET.img);$("#exOut").value="const TEXT="+JSON.stringify(T,null,1)+";\nconst IMG="+JSON.stringify(I,null,1)+";";$("#exOut").select()};
$("#resetV").onclick=async()=>{if(confirm("Kembalikan gambar dan tulisan ke pengaturan di kode?")){if(!await saveSet({text:{},img:{}}))return;try{for(const k of Object.keys(IMGDATA))await db.collection("images").doc(k).delete()}catch(e){fail(e)}IMGDATA={};redraw();vEd()}};
/* ===== FIREBASE: login, database, dan sinkronisasi ===== */
let db=null,auth=null,PROFILE=null,FSPROD=false,ADM=false;
const isAd=u=>!!u&&CFG.adminEmails.some(x=>x.toLowerCase()===(u.email||"").toLowerCase());
const ok=()=>{if(auth)return true;toast("Firebase belum tersambung");return false};
const me=()=>{const u=auth&&auth.currentUser;return u?{uid:u.uid,email:u.email,nama:(PROFILE&&PROFILE.nama)||"",hp:(PROFILE&&PROFILE.hp)||"",alamat:(PROFILE&&PROFILE.alamat)||""}:null};
function fail(e){console.warn(e);const c=(e&&e.code)||"";toast(c==="permission-denied"?"Tidak punya izin. Cek aturan Firestore atau login admin.":"Gagal: "+(c||"cek koneksi"))}
function authErr(e){const c=(e&&e.code)||"";
 if(["auth/invalid-credential","auth/wrong-password","auth/user-not-found","auth/invalid-login-credentials"].includes(c))return"Email atau password salah.";
 if(c==="auth/email-already-in-use")return"Email sudah terdaftar, silakan masuk.";
 if(c==="auth/weak-password")return"Password minimal 6 karakter.";
 if(c==="auth/invalid-email")return"Format email tidak valid.";
 if(c==="auth/too-many-requests")return"Terlalu banyak percobaan, coba lagi nanti.";
 if(c==="auth/network-request-failed")return"Koneksi bermasalah, coba lagi.";
 if(c==="auth/operation-not-allowed")return"Login Email/Password belum diaktifkan di Firebase.";
 if(c==="auth/api-key-not-valid"||c==="auth/invalid-api-key")return"API key Firebase salah. Salin ulang dari Firebase.";
 return"Gagal: "+(c||"coba lagi")}
async function loadProducts(){if(!db)return;
 try{const sn=await db.collection("products").get();FSPROD=!sn.empty;PRODUCTS=FSPROD?sn.docs.map(d=>({...d.data(),id:d.id})):DEFAULT_PRODUCTS.map((p,i)=>({...p,id:String(i+1)}))}catch(e){console.warn(e)}refresh()}
async function loadSet(){if(!db)return;try{const d=await db.collection("settings").doc("site").get();if(d.exists){const v=d.data();SET={text:v.text||{},img:v.img||{},cfg:v.cfg||{}};Object.assign(CFG,SET.cfg)}}catch(e){console.warn(e)}}
async function loadImages(){if(!db)return;try{const sn=await db.collection("images").get();IMGDATA={};sn.docs.forEach(d=>{const v=d.data();if(v&&v.data)IMGDATA[d.id]=v.data})}catch(e){console.warn(e)}}
async function saveSet(part){if(!ok())return false;try{const n=Object.assign({},SET,part);await db.collection("settings").doc("site").set(n);SET=n;return true}catch(e){fail(e);return false}}
function views(){const h=location.hash;if(h==="#admin")adminView();else if(h==="#akun")authView();else if(h==="#keranjang")cartView()}
/* ===== lupa password, ganti password, dan tombol mata ===== */
async function resetPw(email,box){if(!ok())return;if(!email){box.textContent="Isi email dulu, lalu klik Lupa password.";return}
 const done="Kalau emailnya terdaftar, link untuk mengatur ulang password sudah dikirim ke "+email+". Cek inbox dan folder spam.";
 try{await auth.sendPasswordResetEmail(email);box.textContent=done}catch(e){box.textContent=(e&&e.code==="auth/user-not-found")?done:authErr(e)}}
$("#forgotU").onclick=e=>{e.preventDefault();resetPw($("#loginU").elements.id.value.trim(),$("#authMsg"))};
$("#forgotA").onclick=e=>{e.preventDefault();resetPw($("#aEm").value.trim(),$("#aMsg"))};
$("#chgPw").onclick=async()=>{const u=auth&&auth.currentUser;if(!u)return;try{await auth.sendPasswordResetEmail(u.email);toast("Link ganti password dikirim ke "+u.email+". Cek inbox dan folder spam.",6000)}catch(e){fail(e)}};
function eyes(){const ic=o=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'+(o?'<path d="M3 3l18 18"/>':'')+'</svg>';
 $$("input[type=password]").forEach(i=>{const w=document.createElement("div");w.className="pw";i.parentNode.insertBefore(w,i);w.appendChild(i);
  const b=document.createElement("button");b.type="button";b.className="eye";b.setAttribute("aria-label","Tampilkan password");b.setAttribute("aria-pressed","false");b.innerHTML=ic(false);w.appendChild(b);
  b.onclick=()=>{const show=i.type==="password";i.type=show?"text":"password";b.innerHTML=ic(show);b.setAttribute("aria-pressed",String(show));b.setAttribute("aria-label",show?"Sembunyikan password":"Tampilkan password")}})}
function fbStart(){
 if(typeof firebase==="undefined"||!FB.apiKey){toast("Firebase belum tersambung");return}
 firebase.initializeApp(FB);auth=firebase.auth();auth.languageCode="id";db=firebase.firestore();
 Promise.all([loadSet(),loadImages()]).then(redraw);loadProducts();
 auth.onAuthStateChanged(async u=>{if(!u||(PROFILE&&PROFILE.email!==u.email))PROFILE=null;
  if(u&&!PROFILE){try{const d=await db.collection("users").doc(u.uid).get();if(d.exists)PROFILE=d.data()}catch(e){}}
  ADM=isAd(u);if(u&&!ADM){try{ADM=(await db.collection("admins").doc((u.email||"").toLowerCase()).get()).exists}catch(e){}}
  views()})}
cartCount();
window.addEventListener("hashchange",route);
fill();filter("all");applyText();document.title=document.title.replace(/SoraYume/g,CFG.nama);setIcon();route();eyes();fbStart();
