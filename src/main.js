
import { createClient } from '@supabase/supabase-js';
import './style.css';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase = url && key ? createClient(url, key) : null;

const agents = [
  { name: 'Direktur AI', icon: '🧠', desc: 'Mengatur seluruh proses produksi konten.' },
  { name: 'Riset Produk', icon: '🔎', desc: 'Menganalisis keunggulan dan target pembeli.' },
  { name: 'Strategi', icon: '📈', desc: 'Menyusun strategi pemasaran affiliate.' },
  { name: 'Penulis Skrip', icon: '✍️', desc: 'Menulis naskah video promosi.' },
  { name: 'Copywriter', icon: '📝', desc: 'Membuat hook, caption, dan CTA.' },
  { name: 'Storyboard', icon: '🎬', desc: 'Menyusun urutan adegan video.' },
  { name: 'Visual', icon: '🎨', desc: 'Menyusun konsep visual setiap adegan.' },
  { name: 'Voice Over', icon: '🎙️', desc: 'Menyiapkan narasi suara.' },
  { name: 'Editor', icon: '✂️', desc: 'Menyusun instruksi editing video.' },
  { name: 'Quality Control', icon: '✅', desc: 'Memeriksa kualitas konten.' }
];

const tasks = {
  'Direktur AI': 'Susun rencana produksi konten affiliate dari awal sampai akhir.',
  'Riset Produk': 'Identifikasi manfaat, masalah konsumen, keunggulan, dan target pasar.',
  'Strategi': 'Buat strategi promosi yang menarik dan tidak berlebihan.',
  'Penulis Skrip': 'Buat naskah video dengan pembuka, isi, dan ajakan membeli.',
  'Copywriter': 'Buat 5 hook, caption, dan call to action.',
  'Storyboard': 'Buat urutan adegan video dari pembuka sampai penutup.',
  'Visual': 'Buat arahan visual, angle kamera, dan pencahayaan.',
  'Voice Over': 'Buat narasi suara yang natural dan persuasif.',
  'Editor': 'Buat panduan editing, transisi, teks, dan musik.',
  'Quality Control': 'Buat daftar pemeriksaan kualitas konten affiliate.'
};

const app = document.querySelector('#app');

app.innerHTML = `
<main>
  <header>
    <div class="logo">🏠</div>
    <div>
      <h1>Rumah AI</h1>
      <p>Affiliate Studio</p>
    </div>
    <span class="pill">MVP</span>
  </header>

  <section class="office">
    <div class="room">
      <div class="big">🏢</div>
      <div>
        <h2>Kantor Virtual</h2>
        <p>Direktur AI mengatur tim produksi konten</p>
      </div>
    </div>
    <div class="agents">
      ${agents.map((agent, i) => `
        <button type="button" class="agent" data-agent="${i}">
          <div>${agent.icon}</div>
          <small>${agent.name}</small>
          <span>Siap • Klik untuk membuka</span>
        </button>
      `).join('')}
    </div>
  </section>

  <section class="panel" id="workspace">
    <h2>Ruang Kerja Agen AI</h2>
    <p>Pilih salah satu agen di atas untuk memulai pekerjaan.</p>
    <div id="agent-work"></div>
  </section>

  <section class="panel">
    <h2>Mulai Produksi Affiliate</h2>
    <form id="form">
      <label>Nama / deskripsi produk
        <input id="product" placeholder="Contoh: botol minum stainless" required>
      </label>
      <label>Durasi video
        <select id="duration">
          <option value="10">10 detik</option>
          <option value="15">15 detik</option>
        </select>
      </label>
      <label>Gaya video
        <select id="style">
          <option>Otomatis sesuai produk</option>
          <option>Review natural</option>
          <option>Problem-solution</option>
          <option>Unboxing</option>
        </select>
      </label>
      <button type="submit">Jalankan Direktur AI</button>
    </form>
    <div id="result"></div>
  </section>

  <section class="panel affiliate">
    <h2>Shopee Affiliate - Akun Kesatu</h2>
    <p>Gunakan tautan affiliate akun kesatu.</p>
    <a href="https://s.shopee.co.id/2BGpuUEOVW"
       target="_blank" rel="noopener noreferrer">
       Buka Link Affiliate Shopee
    </a>
  </section>

  <footer>Rumah AI Affiliate Studio • MVP</footer>
</main>
`;

const productInput = document.querySelector('#product');
const work = document.querySelector('#agent-work');

function openAgent(index) {
  const agent = agents[index];
  if (!agent) return;

  work.innerHTML = `
    <div class="agent-detail">
      <div class="agent-heading">
        <span>${agent.icon}</span>
        <div>
          <h3>${agent.name}</h3>
          <p>${agent.desc}</p>
        </div>
      </div>

      <p class="task-description">${tasks[agent.name]}</p>

      <button type="button" id="run-agent">
        Buat Draft Pekerjaan
      </button>

      <div id="agent-output"></div>
    </div>
  `;

  document.querySelector('#run-agent').addEventListener('click', () => {
    const product = productInput.value.trim();

    if (!product) {
      alert('Masukkan nama produk terlebih dahulu pada formulir produksi.');
      productInput.focus();
      return;
    }

    const output = document.querySelector('#agent-output');

    output.textContent =
      `${agent.name}\n\n` +
      `Produk: ${product}\n\n` +
      `${tasks[agent.name]}\n\n` +
      `Arahan pekerjaan:\n` +
      `Buat konten yang relevan dengan manfaat produk ${product}. ` +
      `Gunakan bahasa natural, jelas, menarik, dan hindari klaim yang belum terbukti.\n\n` +
      `Catatan: Ini adalah draft awal berbasis template lokal, belum merupakan hasil generasi AI.`;

    output.className = 'agent-output';
  });

  document.querySelectorAll('.agent').forEach((button, i) => {
    button.classList.toggle('selected', i === index);
  });

  document.querySelector('#workspace').scrollIntoView({
    behavior: 'smooth',
    block: 'nearest'
  });
}

// Aktifkan semua kartu agen
document.querySelectorAll('.agent').forEach(button => {
  button.addEventListener('click', () => {
    openAgent(Number(button.dataset.agent));
  });
});

// Direktur AI: hubungkan ke Supabase Edge Function
document.querySelector('#form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const result = document.querySelector('#result');
  const product = productInput.value.trim();
  const duration = Number(document.querySelector('#duration').value);
  const style = document.querySelector('#style').value;

  if (!product) return;

  if (!supabase) {
    result.innerHTML = `
      <p class="warn">
        Supabase belum dikonfigurasi.
        Atur VITE_SUPABASE_URL dan
        VITE_SUPABASE_PUBLISHABLE_KEY.
      </p>
    `;
    return;
  }

  result.textContent = 'Direktur AI sedang menyiapkan storyboard...';

  const submitButton = e.submitter;
  submitButton.disabled = true;

  try {
    const { data: sessionData, error: authError } =
      await supabase.auth.getSession();

    if (authError) throw authError;

    if (!sessionData.session) {
      const { error } = await supabase.auth.signInAnonymously();
      if (error) throw error;
    }

    const { data, error } = await supabase.functions.invoke(
      'affiliate-generate',
      {
        body: {
          product,
          duration_seconds: duration,
          style
        }
      }
    );

    if (error) throw error;

    const heading = document.createElement('h3');
    heading.textContent = 'Hasil Storyboard';

    const pre = document.createElement('pre');
    pre.textContent = JSON.stringify(data, null, 2);

    result.replaceChildren(heading, pre);

  } catch (error) {
    result.textContent = 'Belum berhasil: ' + error.message;
  } finally {
    submitButton.disabled = false;
  }
});
