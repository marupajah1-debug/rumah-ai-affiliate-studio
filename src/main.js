import { createClient } from '@supabase/supabase-js';
import '../style.css';
const url=import.meta.env.VITE_SUPABASE_URL, key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase=(url&&key)?createClient(url,key):null;
const agents=['Direktur AI','Riset Produk','Strategi','Penulis Skrip','Copywriter','Storyboard','Visual','Voice Over','Editor','Quality Control'];
document.querySelector('#app').innerHTML=`<main><header><div class="logo">🏠</div><div><h1>Rumah AI</h1><p>Affiliate Studio</p></div><span class="pill">MVP</span></header><section class="office"><div class="room"><div class="big">🏢</div><h2>Kantor Virtual</h2><p>Direktur AI mengatur tim produksi konten</p></div><div class="agents">${agents.map((a,i)=>`<div class="agent"><div>${['🧠','🔎','📈','✍️','📝','🎬','🎨','🎙️','✂️','✅'][i]}</div><small>${a}</small><span>Siap</span></div>`).join('')}</div></section><section class="panel"><h2>Mulai produksi affiliate</h2><form id="form"><label>Nama / deskripsi produk<input id="product" placeholder="Contoh: botol minum stainless" required></label><label>Durasi video<select id="duration"><option value="10">10 detik</option><option value="15">15 detik</option></select></label><label>Gaya video<select id="style"><option>Otomatis sesuai produk</option><option>Review natural</option><option>Problem-solution</option><option>Unboxing</option></select></label><button>Jalankan Direktur AI</button></form><div id="result"></div></section><footer>Starter MVP • Generasi storyboard • Rendering MP4 belum terhubung</footer></main>`;
const form=document.querySelector('#form');form.addEventListener('submit',async e=>{e.preventDefault();const result=document.querySelector('#result');const product=document.querySelector('#product').value;const duration=Number(document.querySelector('#duration').value);const style=document.querySelector('#style').value;result.textContent='Menyiapkan brief…';if(!supabase){result.innerHTML='<p class="warn">Konfigurasi Supabase belum tersedia. Atur URL dan publishable key dahulu.</p>';return;}try{const {data:sessionData,error:authErr}=await supabase.auth.getSession();if(authErr)throw authErr;if(!sessionData.session){const {error}=await supabase.auth.signInAnonymously();if(error)throw error;}const {data,error}=await supabase.functions.invoke('affiliate-generate',{body:{product,duration_seconds:duration,style}});if(error)throw error;result.innerHTML=`<h3>Storyboard</h3><pre>${JSON.stringify(data,null,2)}</pre>`;}catch(err){result.textContent='Belum berhasil: '+err.message;}});

const affiliateLinkAkunKesatu = 'https://s.shopee.co.id/2BGpuUEOVW';

const affiliateCard = document.createElement('div');
affiliateCard.innerHTML = '<h3>Shopee Affiliate - Akun Kesatu</h3>';

const affiliateButton = document.createElement('a');
affiliateButton.textContent = 'Buka Link Affiliate Shopee';
affiliateButton.href = affiliateLinkAkunKesatu;
affiliateButton.target = '_blank';
affiliateButton.rel = 'noopener noreferrer';

affiliateCard.appendChild(affiliateButton);
document.querySelector('#app').appendChild(affiliateCard);
