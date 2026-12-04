/* ===== DATA ===== */
const U = "?w=900&auto=format&fit=crop&q=85";
const P = [
 ["Kaos Basic Putih","Kaos","#ffffff",89000,"t","https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"+U,"Kaos katun combed 24s, potongan regular, mudah dipadukan."],
 ["Kaos Oversize Hitam","Kaos","#222222",119000,"t","https://ribsgold.com/wp-content/uploads/2025/06/MJB05053-copy-1-scaled.jpg","Siluet oversize dengan bahu jatuh, bahan tebal 20s."],
 ["Kaos Sage Green","Kaos","#9db89a",99000,"t","https://i.pinimg.com/1200x/e6/a3/ac/e6a3ac2b5dca2792f7ac271fd8bc2d8c.jpg","Warna hijau lembut yang cocok untuk harian."],
 ["Kaos Terracotta","Kaos","#c9714d",99000,"t","https://i.pinimg.com/1200x/be/35/61/be356187f72bd36b78843b7f48e20b51.jpg","Warna tanah hangat, kain adem dan tidak mudah kusut."],
 ["Longsleeve Navy","Lengan Panjang","#2b3a5c",149000,"l","https://i.pinimg.com/1200x/af/9c/4f/af9c4f34af1f21d439b47f1fbdd876a5.jpg","Lengan panjang rib di ujung, nyaman untuk ruangan ber-AC."],
 ["Longsleeve Cream","Lengan Panjang","#efe4cd",149000,"l","https://i.pinimg.com/1200x/0e/e8/38/0ee8381b6eafd87d88dd37942af210f4.jpg","Warna krem netral, cocok dipakai berlapis."],
 ["Longsleeve Maroon","Lengan Panjang","#7a2a35",159000,"l","https://i.pinimg.com/1200x/af/1f/6b/af1f6bc671a6e3c630e1e917e360e3be.jpg","Maroon pekat dengan bahan halus dan jatuh."],
 ["Hoodie Abu Misty","Hoodie","#b5bcc0",259000,"h","https://images.unsplash.com/photo-1556821840-3a63f95609a7"+U,"Fleece tebal 280gsm, kantong kanguru, tudung berdrawstring."],
 ["Hoodie Hitam Zip","Hoodie","#1c1c1c",289000,"h","https://images.unsplash.com/photo-1556821840-3a63f95609a7"+U,"Hoodie resleting penuh dengan dua kantong samping."],
 ["Hoodie Olive","Hoodie","#6d7a4b",269000,"h","https://images.unsplash.com/photo-1578681994506-b8f463449011"+U,"Hijau olive dengan bagian dalam fleece lembut."],
 ["Hoodie Mocca","Hoodie","#8a6b52",269000,"h","https://images.unsplash.com/photo-1578681994506-b8f463449011"+U,"Cokelat mocca hangat, potongan boxy."],
 ["Longsleeve Stripe","Lengan Panjang","#f4f1ea",169000,"l","https://images.unsplash.com/photo-1576566588028-4147f3842f27"+U,"Motif garis klasik dengan bahan katun jersey."]
].map((a,i)=>({id:i,name:a[0],cat:a[1],color:a[2],price:a[3],k:a[4],img:a[5],desc:a[6]}));
const CATS=["Semua","Kaos","Lengan Panjang","Hoodie","Favorit"],SIZES=["S","M","L","XL"];
const FREE_SHIP_MIN=500000,PROMOS={LUNARIA10:{pct:10,label:"Diskon 10%"},ONGKIRFREE:{ship:true,label:"Gratis ongkir"}};
const API_URL=window.LUNARIA_API_URL||"http://127.0.0.1:8000";
const WA_NUMBER="6281234567890";

/* ===== STORAGE ===== */
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cur="Semua",query="",sortBy="def",sizes={},cart=store.get("lunaria_cart",{}),orders=store.get("lunaria_orders",[]),favs=store.get("lunaria_favs",[]),promo=store.get("lunaria_promo",null),viewing=null;
cart=Object.fromEntries(Object.entries(cart).filter(([k])=>P[k.split("|")[0]]));

/* ===== HELPER ===== */
const $=id=>document.getElementById(id);
const rp=n=>"Rp "+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,".");
const pad=n=>n<10?"0"+n:""+n;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const show=(id,on)=>$(id).classList.toggle("on",on);
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2000)}
function cloth(c,k){const b={t:"M60 20L85 10Q100 26 115 10L140 20L172 52L148 66L138 56V150H62V56L52 66L28 52Z",l:"M60 20L85 10Q100 26 115 10L140 20L182 122L158 130L138 66V150H62V66L42 130L18 122Z",h:"M58 24L84 12Q100 30 116 12L142 24L184 124L160 132L140 70V152H60V70L40 132L16 124Z"}[k];return `<svg viewBox="0 0 200 160"><rect width="200" height="160" fill="#e8e1d3"/><path d="${b}" fill="${c}" stroke="#1f2419" stroke-width="2.5" stroke-linejoin="round"/></svg>`}
const picHTML=p=>`<img src="${p.img}" alt="${esc(p.name)}" loading="lazy" onerror="this.outerHTML=cloth('${p.color}','${p.k}')">`;

/* ===== KATALOG ===== */
function drawChips(){$("chips").innerHTML=CATS.map(c=>`<button class="chip${c===cur?" on":""}" data-c="${c}">${c}${c==="Favorit"?" ("+favs.length+")":""}</button>`).join("")}
function list(){let l=P.filter(p=>(cur==="Semua"||(cur==="Favorit"?favs.includes(p.id):p.cat===cur))&&p.name.toLowerCase().includes(query));if(sortBy==="lo")l=[...l].sort((a,b)=>a.price-b.price);if(sortBy==="hi")l=[...l].sort((a,b)=>b.price-a.price);return l}
function drawGrid(){const l=list();$("resultInfo").textContent=l.length+" produk";
 $("grid").innerHTML=l.length?l.map(p=>{const s=sizes[p.id]||"M";
 return `<div class="card"><button class="pic" data-v="${p.id}" aria-label="Lihat ${esc(p.name)}">${picHTML(p)}</button><button class="fav${favs.includes(p.id)?" on":""}" data-f="${p.id}" aria-label="Favorit">${favs.includes(p.id)?"♥":"♡"}</button><small>${p.cat}</small><h3>${p.name}</h3><div class="sz">${SIZES.map(z=>`<button class="${z===s?"on":""}" data-s="${p.id}|${z}">${z}</button>`).join("")}</div><div class="row"><b>${rp(p.price)}</b><button class="btn" data-a="${p.id}">Tambah</button></div></div>`}).join(""):'<p class="empty">Produk tidak ditemukan. Coba kata kunci lain atau ganti kategori.</p>'}
function openProduct(id){const p=P[id],s=sizes[id]||"M";viewing=id;
 $("pBody").innerHTML=`<div class="p-pic">${picHTML(p)}</div><div class="p-info"><div class="row"><small>${p.cat}</small><button class="x" data-close="mProduct" aria-label="Tutup">✕</button></div><h2>${p.name}</h2><p class="price">${rp(p.price)}</p><p>${p.desc}</p><ul><li>Bahan katun nyaman, tidak panas</li><li>Cuci mesin suhu normal</li><li>Tukar ukuran dalam 7 hari</li></ul><label>Ukuran</label><div class="sz">${SIZES.map(z=>`<button class="${z===s?"on":""}" data-ps="${id}|${z}">${z}</button>`).join("")}</div><div class="row"><button class="btn full" data-pa="${id}">Tambah ke keranjang</button><button class="btn alt" data-f="${id}">${favs.includes(id)?"♥":"♡"}</button></div></div>`;show("mProduct",true)}

/* ===== KERANJANG ===== */
function totals(){let s=0,n=0;for(const k in cart){s+=cart[k]*P[k.split("|")[0]].price;n+=cart[k]}
 const disc=promo&&PROMOS[promo]&&PROMOS[promo].pct?Math.round(s*PROMOS[promo].pct/100):0;return{s,n,disc}}
function add(id,z){const k=id+"|"+(z||sizes[id]||"M");cart[k]=(cart[k]||0)+1;drawCart();toast(P[id].name+" masuk keranjang")}
function drawCart(){const ks=Object.keys(cart),t=totals();
 $("items").innerHTML=ks.length?ks.map(k=>{const[i,z]=k.split("|"),p=P[i];return `<div class="ci"><div class="t">${picHTML(p)}</div><div><b>${p.name}</b><br>Ukuran ${z} · ${rp(p.price)}<br><button class="rm" data-d="${k}">Hapus</button></div><div class="q"><button data-m="${k}" aria-label="Kurangi">−</button>${cart[k]}<button data-p="${k}" aria-label="Tambah">+</button></div></div>`}).join(""):'<p class="muted" style="padding:30px 0">Keranjang masih kosong. Pilih produk dari koleksi.</p>';
 $("cnt").textContent=t.n;$("sub").textContent=rp(t.s-t.disc);
 const left=FREE_SHIP_MIN-(t.s-t.disc);$("shipMsg").textContent=left>0?"Belanja "+rp(left)+" lagi untuk gratis ongkir":"Anda mendapat gratis ongkir";$("shipFill").style.width=Math.min(100,(t.s-t.disc)/FREE_SHIP_MIN*100)+"%";
 $("promoMsg").textContent=promo&&PROMOS[promo]?"Kode "+promo+" aktif: "+PROMOS[promo].label:"";store.set("lunaria_cart",cart);store.set("lunaria_promo",promo)}
const openCart=on=>{$("cart").classList.toggle("on",on);$("shade").classList.toggle("on",on)};
function applyPromo(){const c=$("promo").value.trim().toUpperCase();if(!c)return;if(PROMOS[c]){promo=c;$("promo").value="";toast("Kode "+c+" dipakai")}else{$("promoMsg").textContent="Kode tidak dikenali.";return}drawCart()}

/* ===== CHECKOUT ===== */
const shipCost=()=>(totals().s-totals().disc>=FREE_SHIP_MIN||(promo&&PROMOS[promo]&&PROMOS[promo].ship))?0:+$("fShip").value;
function drawSum(){const t=totals(),sh=shipCost();$("coSum").innerHTML=`<div class="row"><span>Subtotal</span><span>${rp(t.s)}</span></div>${t.disc?`<div class="row"><span>Diskon ${promo}</span><span>−${rp(t.disc)}</span></div>`:""}<div class="row"><span>Ongkir${sh===0?" (gratis)":""}</span><span>${rp(sh)}</span></div><div class="row tot"><span>Total</span><span>${rp(t.s-t.disc+sh)}</span></div>`}
function fillCustomer(){const c=store.get("lunaria_customer",null);if(!c)return;$("fName").value=c.name;$("fTel").value=c.tel;$("fMail").value=c.mail||"";$("fAddr").value=c.addr;$("fCity").value=c.city;$("fZip").value=c.zip||""}
function validate(){let ok=true;const chk=(id,err,bad,msg)=>{const b=bad($(id).value.trim());$(err).textContent=b?msg:"";if(b)ok=false};
 chk("fName","eName",v=>v.length<3,"Isi nama lengkap");chk("fTel","eTel",v=>!/^(\+62|62|0)8\d{7,12}$/.test(v),"Nomor WhatsApp tidak valid, contoh 08123456789");
 chk("fMail","eMail",v=>v&&!/^\S+@\S+\.\S+$/.test(v),"Format email tidak valid");chk("fAddr","eAddr",v=>v.length<10,"Alamat terlalu singkat");chk("fCity","eCity",v=>v.length<3,"Isi kota");return ok}
function createOrder(){const d=new Date(),t=totals(),sh=shipCost(),pay=$("fPay").value;
 const items=Object.keys(cart).map(k=>{const[i,z]=k.split("|"),p=P[i];return{name:p.name,size:z,qty:cart[k],price:p.price}});
 const o={inv:"INV/"+d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+"/"+Math.floor(10000+Math.random()*89999),date:d.toISOString(),name:$("fName").value.trim(),tel:$("fTel").value.trim(),mail:$("fMail").value.trim(),addr:$("fAddr").value.trim(),city:$("fCity").value.trim(),zip:$("fZip").value.trim(),note:$("fNote").value.trim(),items,sub:t.s,disc:t.disc,promo:t.disc?promo:"",ship:sh,total:t.s-t.disc+sh,pay,ship_label:$("fShip").selectedOptions[0].text.split(" —")[0],status:pay.indexOf("COD")===0?"Bayar saat terima":"Menunggu pembayaran",mode:"server"};
 store.set("lunaria_customer",{name:o.name,tel:o.tel,mail:o.mail,addr:o.addr,city:o.city,zip:o.zip});return o}

/* ===== BUKTI ===== */
function payInfo(o){return o.pay.indexOf("Transfer")===0?"Transfer ke BCA 123-456-7890 a.n. Lunaria":o.pay==="QRIS"?"Bayar dengan scan QRIS yang dikirim lewat WhatsApp":o.pay.indexOf("GoPay")===0?"Link pembayaran dikirim lewat WhatsApp":"Siapkan uang tunai saat paket tiba"}
function receiptHTML(o){const d=new Date(o.date),st=["Dipesan","Dibayar","Dikemas","Dikirim"],lv=o.status.indexOf("Lunas")===0?2:o.status.indexOf("Bayar saat")===0?1:0;
 const lines=o.items.map(i=>`<div class="line"><span>${esc(i.name)} (${i.size}) × ${i.qty}</span><span>${rp(i.qty*i.price)}</span></div>`).join("");
 return `<b>LUNARIA</b><br>${esc(o.inv)}<br>${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}<hr>Pembeli: ${esc(o.name)}<br>WhatsApp: ${esc(o.tel)}<br>Alamat: ${esc(o.addr)}, ${esc(o.city)} ${esc(o.zip)}${o.note?"<br>Catatan: "+esc(o.note):""}<hr>${lines}<hr><div class="line"><span>Subtotal</span><span>${rp(o.sub)}</span></div>${o.disc?`<div class="line"><span>Diskon ${esc(o.promo)}</span><span>−${rp(o.disc)}</span></div>`:""}<div class="line"><span>Ongkir (${esc(o.ship_label||"")})</span><span>${rp(o.ship)}</span></div><div class="line"><b>TOTAL</b><b>${rp(o.total)}</b></div><hr>Pembayaran: ${esc(o.pay)}<br>${payInfo(o)}<br>Status: <b>${o.status}</b><div class="steps">${st.map((s,i)=>`<span class="${i<=lv?"on":""}">${s}</span>`).join("")}</div>${o.mode==="offline"?"<i>Dicatat di perangkat ini karena server tidak aktif.</i>":""}`}
function showReceipt(o,isNew){$("rcTitle").textContent=isNew?"Pesanan berhasil":"Bukti transaksi";$("rcSub").textContent=isNew?"Terima kasih, "+o.name.split(" ")[0]+". Simpan bukti ini.":"";$("rcBody").innerHTML=receiptHTML(o);
 $("wa").href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent("Halo Lunaria, saya konfirmasi pesanan "+o.inv+" atas nama "+o.name+" total "+rp(o.total)+" ("+o.pay+").");show("mReceipt",true)}
function drawOrders(){$("ordCnt").textContent=orders.length;$("ordList").innerHTML=orders.length?orders.map((o,i)=>{const d=new Date(o.date);return `<div class="ord"><div class="row"><b>${esc(o.inv)}</b><span class="st">${o.status}</span></div><div class="muted" style="text-align:left">${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} · ${o.items.reduce((a,b)=>a+b.qty,0)} barang</div><div class="row" style="margin-top:6px"><b>${rp(o.total)}</b><button class="btn alt" data-r="${i}">Lihat bukti</button></div></div>`}).join(""):'<p class="muted" style="padding:20px 0">Belum ada pesanan.</p>'}

/* ===== EVENT ===== */
document.addEventListener("click",e=>{const b=e.target.closest("[data-c],[data-s],[data-a],[data-p],[data-m],[data-d],[data-close],[data-r],[data-v],[data-f],[data-ps],[data-pa]");if(!b)return;const d=b.dataset;
 if(d.c){cur=d.c;drawChips();drawGrid()}
 if(d.s){const[i,z]=d.s.split("|");sizes[i]=z;drawGrid()}
 if(d.a!==undefined)add(+d.a);
 if(d.v!==undefined)openProduct(+d.v);
 if(d.ps){const[i,z]=d.ps.split("|");sizes[i]=z;openProduct(+i);drawGrid()}
 if(d.pa!==undefined){add(+d.pa);show("mProduct",false)}
 if(d.f!==undefined){const i=+d.f;favs=favs.includes(i)?favs.filter(x=>x!==i):[...favs,i];store.set("lunaria_favs",favs);drawChips();drawGrid();if($("mProduct").classList.contains("on"))openProduct(i)}
 if(d.p){cart[d.p]++;drawCart()}
 if(d.m){if(--cart[d.m]<1)delete cart[d.m];drawCart()}
 if(d.d){delete cart[d.d];drawCart()}
 if(d.close)show(d.close,false);
 if(d.r!==undefined)showReceipt(orders[d.r],false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.querySelectorAll(".modal.on").forEach(m=>m.classList.remove("on"));openCart(false)}});
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("mousedown",e=>{if(e.target===m)m.classList.remove("on")}));
$("openCart").onclick=()=>openCart(true);$("closeCart").onclick=$("shade").onclick=()=>openCart(false);
$("openOrders").onclick=()=>{drawOrders();show("mOrders",true)};
$("heroPromo").onclick=()=>{promo="LUNARIA10";drawCart();toast("Kode LUNARIA10 aktif di keranjang")};
$("applyPromo").onclick=applyPromo;$("promo").onkeydown=e=>{if(e.key==="Enter")applyPromo()};
$("q").oninput=e=>{query=e.target.value.trim().toLowerCase();drawGrid()};$("sort").onchange=e=>{sortBy=e.target.value;drawGrid()};
$("toCheckout").onclick=()=>{if(!totals().n){toast("Keranjang masih kosong");return}openCart(false);fillCustomer();drawSum();$("eServer").textContent="";show("mCheckout",true)};
$("fShip").onchange=drawSum;

$("pay").onclick=async()=>{
 if(!validate())return;const o=createOrder(),btn=$("pay");$("eServer").textContent="";btn.disabled=true;btn.textContent="Memproses pembayaran…";
 try{
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),20000);
  const res=await fetch(`${API_URL}/api/checkout`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:o.name,total:o.total,items:o.items}),signal:ctl.signal});clearTimeout(tm);
  const data=await res.json().catch(()=>({}));
  if(!res.ok){$("eServer").textContent=res.status===400?"Maaf, stok habis. Kurangi jumlah atau coba lagi nanti.":"Server sedang sibuk ("+(data.detail||"HTTP "+res.status)+"). Coba lagi sebentar.";return}
  o.inv=data.invoice||o.inv;o.status=o.pay.indexOf("COD")===0?"Bayar saat terima":"Lunas";
 }catch(err){o.mode="offline";o.status=o.pay.indexOf("COD")===0?"Bayar saat terima":"Menunggu pembayaran"}finally{btn.disabled=false;btn.textContent="Buat pesanan"} /* server mati: pesanan tetap dicatat lokal */
 orders.unshift(o);store.set("lunaria_orders",orders);cart={};promo=null;drawCart();drawOrders();show("mCheckout",false);showReceipt(o,true);
};
$("print").onclick=()=>window.print();
$("clearOrders").onclick=()=>{if(orders.length&&confirm("Hapus semua riwayat pesanan?")){orders=[];store.set("lunaria_orders",orders);drawOrders()}};

/* ===== UJI SERVER ===== */
$("btnSpike").addEventListener("click",async ev=>{ev.preventDefault();
 const n=Number.parseInt($("simUsers").value,10)||100;if(n<1||n>1000){$("simLog").textContent="Masukkan jumlah pengguna antara 1 sampai 1000.";return}
 const btn=$("btnSpike");let ok=0,err=0,done=0;const logs=[],t0=performance.now();btn.disabled=true;btn.textContent="Simulasi berjalan…";
 $("statOk").textContent="0";$("statErr").textContent="0";$("statTime").textContent="…";$("simLog").textContent=`Mengirim ${n} request ke ${API_URL}…`;
 await Promise.all(Array.from({length:n},async(_,i)=>{try{const r=await fetch(`${API_URL}/api/checkout`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:"User_Spike_"+(i+1),total:119000,items:[{name:"Kaos Oversize Hitam",qty:1}]})});
  const d=await r.json().catch(()=>({detail:"Respons bukan JSON (HTTP "+r.status+")"}));if(r.ok)ok++;else{err++;if(logs.length<12)logs.push(`[GAGAL] User_${i+1}: ${d.detail||"HTTP "+r.status}`)}}
  catch(e){err++;if(logs.length<12)logs.push(`[KONEKSI] User_${i+1}: ${e.message}`)}finally{if(++done%10===0||done===n)$("simLog").textContent=`Proses ${done}/${n} · berhasil ${ok} · gagal ${err}`}}));
 $("statOk").textContent=ok;$("statErr").textContent=err;$("statTime").textContent=Math.round(performance.now()-t0)+" ms";
 $("simLog").innerHTML=`<b>Selesai (${n} pengguna)</b><br>Berhasil: ${ok} | Gagal: ${err}<br>`+(logs.length?logs.map(esc).join("<br>"):"Semua request berhasil.");btn.disabled=false;btn.textContent="Jalankan traffic test"});
$("btnResetDb").onclick=async()=>{const b=$("btnResetDb");b.disabled=true;$("simLog").textContent="Mereset stok…";
 try{const r=await fetch(`${API_URL}/api/reset`,{method:"POST"}),d=await r.json();if(!r.ok)throw new Error(d.detail||"HTTP "+r.status);toast(d.message||"Berhasil di-reset");$("statOk").textContent="0";$("statErr").textContent="0";$("statTime").textContent="0 ms";$("simLog").textContent=d.message||"Berhasil di-reset."}
 catch(e){$("simLog").textContent="Tidak terhubung ke backend: "+e.message+". Pastikan server Python berjalan di port 8000."}finally{b.disabled=false}};

/* ===== INIT ===== */
$("simHost").value=API_URL;drawChips();drawGrid();drawCart();drawOrders();
