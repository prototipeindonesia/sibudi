const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const fmt=n=>'Rp '+Math.round(n).toLocaleString('id-ID');
const today=new Date().toISOString().slice(0,10);
$('#dateLabel').textContent=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date()).toUpperCase();
$('#txDate').value=today;
const seed=[
{name:'Penjualan harian',type:'in',category:'Penjualan',wallet:'usaha',amount:750000,date:today,evidence:'proof'},
{name:'Pembelian bahan baku',type:'out',category:'Bahan baku',wallet:'usaha',amount:325000,date:today,evidence:'self'},
{name:'Pesanan pelanggan',type:'in',category:'Penjualan',wallet:'usaha',amount:1200000,date:today,evidence:'confirmed'},
{name:'Pengambilan pemilik',type:'out',category:'Prive',wallet:'pribadi',amount:250000,date:today,evidence:'proof'},
{name:'Biaya listrik',type:'out',category:'Operasional',wallet:'usaha',amount:180000,date:today,evidence:'confirmed'}
];
let transactions=JSON.parse(localStorage.getItem('sibudiTransactions')||'null')||seed;
function save(){localStorage.setItem('sibudiTransactions',JSON.stringify(transactions));render();}
function toast(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
const walletName={usaha:'Usaha',pribadi:'Pribadi',cadangan:'Cadangan'};
const evidenceName={self:'Catatan mandiri',proof:'Bukti pendukung',confirmed:'Terkonfirmasi'};
function render(){
 const ins=transactions.filter(t=>t.type==='in').reduce((a,t)=>a+Number(t.amount),0);
 const outs=transactions.filter(t=>t.type==='out').reduce((a,t)=>a+Number(t.amount),0);
 $('#totalIn').textContent=fmt(ins||8450000);$('#totalOut').textContent=fmt(outs||3280000);$('#netCash').textContent=fmt(ins-outs||5170000);
 const documented=transactions.filter(t=>t.evidence!=='self').length;
 $('#evidencePct').textContent=(transactions.length?Math.round(documented/transactions.length*100):0)+'%';
 $('#txCount').textContent=transactions.length;$('#missingCount').textContent=transactions.filter(t=>t.evidence==='self').length;
 const rows=transactions.slice().reverse().map(t=>`<tr><td><div class="tx-name"><span class="tx-badge ${t.type==='in'?'green':'orange'}">${t.type==='in'?'↙':'↗'}</span><b>${esc(t.name)}</b></div></td><td>${t.date}</td><td>${esc(t.category)}</td><td>${walletName[t.wallet]||'Usaha'}</td><td><span class="status ${t.evidence}">${evidenceName[t.evidence]}</span></td><td class="${t.type==='in'?'amount-in':'amount-out'}">${t.type==='in'?'+':'−'} ${fmt(t.amount)}</td></tr>`).join('');
 $('#transactionRows').innerHTML=rows||'<tr><td colspan="6">Belum ada transaksi.</td></tr>';
 $('#evidenceRows').innerHTML=transactions.slice().reverse().map((t,i)=>`<tr><td><b>${esc(t.name)}</b></td><td>${fmt(t.amount)}</td><td><span class="status ${t.evidence}">${evidenceName[t.evidence]}</span></td><td><button class="text-btn confirm-btn" data-index="${transactions.length-1-i}">Ubah status</button></td></tr>`).join('');
 $('#recentList').innerHTML=transactions.slice().reverse().slice(0,3).map(t=>`<div class="activity"><span class="activity-icon ${t.type==='in'?'green':'orange'}">${t.type==='in'?'↙':'↗'}</span><div><b>${esc(t.name)}</b><small>${t.date} • ${t.type==='in'?'Pemasukan':'Pengeluaran'}</small></div><strong class="${t.type==='in'?'positive':''}">${t.type==='in'?'+':'−'} ${fmt(t.amount)}</strong></div>`).join('');
 const b=transactions.filter(t=>t.wallet==='usaha').reduce((s,t)=>s+(t.type==='in'?1:-1)*Number(t.amount),4250000);
 const p=transactions.filter(t=>t.wallet==='pribadi').reduce((s,t)=>s+Number(t.amount),850000);
 const r=transactions.filter(t=>t.wallet==='cadangan').reduce((s,t)=>s+(t.type==='in'?1:-1)*Number(t.amount),1200000);
 $('#businessBalance').textContent=fmt(b);$('#personalBalance').textContent=fmt(p);$('#reserveBalance').textContent=fmt(r);
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
render();
const titles={dashboard:'Ringkasan Usaha',transactions:'Transaksi',wallets:'Tiga Kantong Keuangan',evidence:'Bukti & Validasi',passport:'Paspor Jejak Usaha',readiness:'Kesiapan Modal'};
function go(page){$$('.page').forEach(p=>p.classList.remove('active'));$('#page-'+page).classList.add('active');$$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.page===page));$('#pageTitle').textContent=titles[page];$('.sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});}
$$('[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
$('#menuBtn').addEventListener('click',()=>$('.sidebar').classList.toggle('open'));
function openModal(){$('#transactionModal').classList.add('show')}
function closeModal(){$('#transactionModal').classList.remove('show')}
$('#addTransaction').addEventListener('click',openModal);
$$('[data-close]').forEach(b=>b.addEventListener('click',closeModal));
$('#transactionModal').addEventListener('click',e=>{if(e.target.id==='transactionModal')closeModal()});
$('#transactionForm').addEventListener('submit',e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));transactions.push({...d,amount:Number(d.amount)});save();e.target.reset();$('#txDate').value=today;closeModal();toast('Transaksi berhasil disimpan di perangkat ini.');});
$('#txSearch').addEventListener('input',filterRows);$('#txFilter').addEventListener('change',filterRows);
function filterRows(){let q=$('#txSearch').value.toLowerCase(),f=$('#txFilter').value;$$('#transactionRows tr').forEach(row=>{let text=row.textContent.toLowerCase();row.style.display=(text.includes(q)&&(f==='all'||(f==='in'?row.querySelector('.amount-in'):row.querySelector('.amount-out'))))?'':'none';});}
$('#evidenceRows').addEventListener('click',e=>{let b=e.target.closest('.confirm-btn');if(!b)return;let t=transactions[Number(b.dataset.index)];t.evidence=t.evidence==='self'?'proof':t.evidence==='proof'?'confirmed':'self';save();toast('Status dokumentasi diperbarui.');});
$('#scanBtn').addEventListener('click',()=>toast('Mode pemindai QR demo siap. Integrasi kamera belum diaktifkan.'));
$('#createQr').addEventListener('click',()=>{toast('QR konfirmasi demo dibuat. Pemasok dapat dikonfirmasi melalui simulasi ini.');});
$('#copyLink').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('https://sibudi.demo/paspor/andi-retail');toast('Tautan demo disalin.')}catch(e){toast('Tautan: sibudi.demo/paspor/andi-retail')}});
$('#exportBtn').addEventListener('click',()=>window.print());
$('#reminderBtn').addEventListener('click',()=>toast('Pengingat: luangkan 2 menit untuk mencatat transaksi hari ini.'));
$$('[data-wallet]').forEach(b=>b.addEventListener('click',()=>toast('Menampilkan aktivitas Kantong '+b.dataset.wallet+'.')));
const sales=$('#salesRange'),cost=$('#costRange'),install=$('#installment');
function simulate(){let s=Number(sales.value),c=Number(cost.value),i=Number(install.value);$('#salesVal').textContent=(s>0?'+':'')+s+'%';$('#costVal').textContent='+'+c+'%';$('#installmentVal').textContent=fmt(i);let cash=5170000*(1+s/100)-900000*(c/100)-i;$('#afterInstallment').textContent=fmt(cash);let score=Math.max(0,Math.min(100,72+Math.round(s*.35)-Math.round(c*.4)-(i>1500000?12:i>800000?6:0)));$('#scoreValue').textContent=score;$('#scoreLabel').textContent=score>=75?'Relatif siap':score>=55?'Perlu perhatian':'Perlu perbaikan';$('#scoreMessage').textContent=score>=75?'Simulasi menunjukkan kondisi arus kas relatif kuat. Tetap periksa kewajiban dan bukti transaksi.':score>=55?'Perhatikan perubahan penjualan, biaya bahan baku, dan kewajiban cicilan sebelum mengambil keputusan.':'Skenario ini memberi tekanan pada kas. Evaluasi biaya dan tunda komitmen baru sampai kondisi membaik.';$('#simulationNote').textContent=cash>=0?'Arus kas simulasi masih positif.':'Perhatian: estimasi kas setelah cicilan menjadi negatif.';}
[sales,cost,install].forEach(el=>el.addEventListener('input',simulate));simulate();
$('#periodSelect').addEventListener('change',()=>toast('Grafik demo: tampilan periode '+($('#periodSelect').value==='week'?'7 hari terakhir':'bulan ini')+'.'));
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
