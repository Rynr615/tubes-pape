/* Peta Bajak Laut: Algoritma — aplikasi satu halaman tanpa backend. */
'use strict';

const STORE_KEY = 'peta-bajak-laut-v2';

const DIRECTIONS = {
  atas: { label: 'Atas', dx: 0, dy: -1 },
  bawah: { label: 'Bawah', dx: 0, dy: 1 },
  kiri: { label: 'Kiri', dx: -1, dy: 0 },
  kanan: { label: 'Kanan', dx: 1, dy: 0 }
};

const LEVELS = [
  {
    id: 1,
    judul: 'Gerbang Utara',
    topik: 'Urutan (Sequence)',
    gridSize: 7,
    start: { x: 0, y: 4 },
    goal: { x: 5, y: 3 },
    obstacles: [{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 3, y: 1 }, { x: 4, y: 1 }, { x: 6, y: 1 }, { x: 1, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 2 }, { x: 5, y: 2 }, { x: 6, y: 2 }, { x: 1, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 3 }, { x: 6, y: 3 }, { x: 1, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 6, y: 4 }, { x: 1, y: 5 }, { x: 6, y: 5 }, { x: 0, y: 6 }, { x: 1, y: 6 }, { x: 2, y: 6 }, { x: 3, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 }],
    fragileTiles: [],
    coins: [],
    wajibJembatan: false,
    allowedBlocks: ['atas', 'kanan', 'bawah'],
    maxBlocks: null,
    useParameter: true,
    optimalBlocks: 5,
    solusi: 'Atas 3, Kanan 2, Bawah 4, Kanan 3, Atas 2',
    hint: 'Tidak semua celah menuju peti. Telusuri mundur dari tujuan: dari sisi mana peti bisa dimasuki?',
    instruksiAwal: 'Kapal tidak bisa mundur ke Kiri. Temukan urutan Atas, Kanan, dan Bawah yang menembus karang.'
  },
  {
    id: 2,
    judul: 'Arus Berliku',
    topik: 'Urutan & Parameter',
    gridSize: 7,
    start: { x: 5, y: 0 },
    goal: { x: 3, y: 5 },
    obstacles: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 }, { x: 4, y: 1 }, { x: 5, y: 1 }, { x: 6, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }, { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 3 }, { x: 6, y: 3 }, { x: 0, y: 4 }, { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 6, y: 4 }, { x: 1, y: 5 }, { x: 2, y: 5 }, { x: 0, y: 6 }, { x: 1, y: 6 }, { x: 2, y: 6 }, { x: 3, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 }],
    fragileTiles: [],
    coins: [],
    wajibJembatan: false,
    allowedBlocks: ['kiri', 'bawah', 'kanan'],
    maxBlocks: null,
    useParameter: true,
    optimalBlocks: 5,
    solusi: 'Kiri 4, Bawah 2, Kanan 4, Bawah 3, Kiri 2',
    hint: 'Hitung petak sebelum mengisi angka. Berhenti satu petak terlalu cepat membuat belokan berikutnya salah.',
    instruksiAwal: 'Tidak ada perintah Atas. Setiap angka langkah harus tepat agar kapal berbelok di celah yang benar.'
  },
  {
    id: 3,
    judul: 'Tangga Harta',
    topik: 'Perulangan Dasar',
    gridSize: 7,
    start: { x: 0, y: 6 },
    goal: { x: 6, y: 3 },
    obstacles: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 4, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 3, y: 2 }, { x: 0, y: 3 }, { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 5, y: 3 }, { x: 0, y: 4 }, { x: 5, y: 4 }, { x: 6, y: 4 }, { x: 0, y: 5 }, { x: 1, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 }, { x: 5, y: 5 }, { x: 6, y: 5 }, { x: 3, y: 6 }, { x: 4, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 }],
    fragileTiles: [],
    coins: [],
    wajibJembatan: false,
    allowedBlocks: ['atas', 'kanan', 'bawah', 'ulang'],
    maxBlocks: 5,
    useParameter: true,
    optimalBlocks: 4,
    solusi: 'Ulangi 3x [Kanan 2, Atas 2], Bawah 3',
    hint: 'Cari potongan rute yang bentuknya sama persis. Berapa kali potongan itu muncul?',
    instruksiAwal: 'Blok dibatasi! Temukan pola yang berulang, lalu perhatikan bahwa akhir rutenya berbeda dari polanya.'
  },
  {
    id: 4,
    judul: 'Kait Bajak Laut',
    topik: 'Perulangan Tiga Perintah',
    gridSize: 7,
    start: { x: 1, y: 0 },
    goal: { x: 1, y: 3 },
    obstacles: [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 4, y: 1 }, { x: 5, y: 1 }, { x: 6, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 5, y: 2 }, { x: 6, y: 2 }, { x: 0, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 5, y: 3 }, { x: 6, y: 3 }, { x: 0, y: 4 }, { x: 2, y: 4 }, { x: 6, y: 4 }, { x: 0, y: 5 }, { x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 }, { x: 6, y: 5 }, { x: 0, y: 6 }, { x: 6, y: 6 }],
    fragileTiles: [],
    coins: [],
    wajibJembatan: false,
    allowedBlocks: ['atas', 'bawah', 'kiri', 'kanan', 'ulang'],
    maxBlocks: 7,
    useParameter: true,
    optimalBlocks: 6,
    solusi: 'Ulangi 3x [Kanan 2, Bawah 2, Kiri 1], Kiri 3, Atas 3',
    hint: 'Satu pola terdiri dari tiga perintah, dan salah satunya bergerak ke arah yang berlawanan.',
    instruksiAwal: 'Rutenya berbentuk kait yang berulang. Susun satu kait dengan benar, ulangi, lalu cari jalan pulang ke peti.'
  },
  {
    id: 5,
    judul: 'Puncak dan Lembah',
    topik: 'Perulangan Bersarang',
    gridSize: 7,
    start: { x: 1, y: 4 },
    goal: { x: 6, y: 4 },
    obstacles: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 }, { x: 4, y: 1 }, { x: 5, y: 1 }, { x: 6, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 6, y: 2 }, { x: 0, y: 3 }, { x: 6, y: 3 }, { x: 0, y: 4 }, { x: 2, y: 4 }, { x: 4, y: 4 }, { x: 0, y: 5 }, { x: 1, y: 5 }, { x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 }, { x: 5, y: 5 }, { x: 6, y: 5 }, { x: 0, y: 6 }, { x: 1, y: 6 }, { x: 2, y: 6 }, { x: 3, y: 6 }, { x: 4, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 }],
    fragileTiles: [],
    coins: [{ x: 2, y: 2 }, { x: 4, y: 2 }, { x: 3, y: 4 }, { x: 5, y: 4 }],
    wajibJembatan: false,
    allowedBlocks: ['atas', 'bawah', 'kanan', 'ulang'],
    maxBlocks: 7,
    useParameter: true,
    optimalBlocks: 6,
    solusi: 'Ulangi 2x [Ulangi 2x [Atas 1, Kanan 1], Bawah 2], Kanan 1',
    hint: 'Lihat satu gunung: bagian mana di dalamnya yang juga berulang? Seret blok Ulangi ke dalam blok Ulangi.',
    instruksiAwal: 'Ambil SEMUA koin di puncak dan lembah agar peti terbuka. Ada pola di dalam pola!'
  },
  {
    id: 6,
    judul: 'Jembatan Putus',
    topik: 'Perencanaan Jalur Sekali Lewat',
    gridSize: 7,
    start: { x: 1, y: 2 },
    goal: { x: 5, y: 2 },
    obstacles: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 }, { x: 4, y: 1 }, { x: 5, y: 1 }, { x: 6, y: 1 }, { x: 0, y: 2 }, { x: 4, y: 2 }, { x: 6, y: 2 }, { x: 0, y: 3 }, { x: 2, y: 3 }, { x: 6, y: 3 }, { x: 0, y: 4 }, { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 4, y: 4 }, { x: 0, y: 5 }, { x: 1, y: 5 }, { x: 2, y: 5 }, { x: 5, y: 5 }, { x: 0, y: 6 }, { x: 1, y: 6 }, { x: 2, y: 6 }],
    fragileTiles: [{ x: 5, y: 3 }, { x: 5, y: 6 }, { x: 6, y: 6 }],
    coins: [{ x: 5, y: 4 }],
    wajibJembatan: false,
    allowedBlocks: ['atas', 'bawah', 'kiri', 'kanan', 'ulang'],
    maxBlocks: null,
    useParameter: true,
    optimalBlocks: 6,
    solusi: 'Kanan 2, Bawah 4, Kanan 3, Atas 2, Kiri 1, Atas 2',
    hint: 'Sebelum mengambil koin, tanyakan: setelah koin didapat, lewat mana kapal akan menuju peti?',
    instruksiAwal: 'Ambil koin lalu buka peti. Hati-hati: jembatan 1× runtuh setelah ditinggalkan, jalan tercepat bisa menjadi jebakan.'
  },
  {
    id: 7,
    judul: 'Hancurkan Semua Jembatan',
    topik: 'Urutan Kunjungan',
    gridSize: 7,
    start: { x: 4, y: 4 },
    goal: { x: 0, y: 4 },
    obstacles: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 5, y: 1 }, { x: 6, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 5, y: 2 }, { x: 6, y: 2 }, { x: 6, y: 3 }, { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 3, y: 4 }, { x: 5, y: 4 }, { x: 6, y: 4 }, { x: 0, y: 5 }, { x: 1, y: 5 }, { x: 2, y: 5 }, { x: 3, y: 5 }, { x: 5, y: 5 }, { x: 6, y: 5 }, { x: 0, y: 6 }, { x: 1, y: 6 }, { x: 2, y: 6 }, { x: 3, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 }],
    fragileTiles: [{ x: 4, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 3 }, { x: 4, y: 5 }],
    coins: [],
    wajibJembatan: true,
    allowedBlocks: ['atas', 'bawah', 'kiri', 'kanan', 'ulang'],
    maxBlocks: null,
    useParameter: true,
    optimalBlocks: 7,
    solusi: 'Bawah 1, Atas 2, Kiri 3, Atas 2, Kanan 3, Kiri 4, Bawah 3',
    hint: 'Jembatan mana yang hanya bisa dikunjungi sekarang, dan akan sulit dijangkau jika ditinggal untuk nanti?',
    instruksiAwal: 'Peti baru terbuka jika SEMUA jembatan 1× sudah dilewati dan runtuh. Rencanakan urutannya.'
  },
  {
    id: 8,
    judul: 'Sisir Pusaran',
    topik: 'Tantangan Gabungan',
    gridSize: 7,
    start: { x: 0, y: 0 },
    goal: { x: 2, y: 5 },
    obstacles: [{ x: 0, y: 1 }, { x: 1, y: 1 }, { x: 3, y: 1 }, { x: 5, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 3, y: 2 }, { x: 5, y: 2 }, { x: 0, y: 3 }, { x: 1, y: 3 }, { x: 3, y: 3 }, { x: 5, y: 3 }, { x: 0, y: 4 }, { x: 1, y: 4 }, { x: 0, y: 5 }, { x: 1, y: 5 }, { x: 5, y: 5 }, { x: 6, y: 5 }, { x: 0, y: 6 }, { x: 1, y: 6 }, { x: 2, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 }],
    fragileTiles: [{ x: 4, y: 2 }, { x: 2, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 6, y: 4 }],
    coins: [{ x: 1, y: 0 }, { x: 2, y: 2 }],
    wajibJembatan: true,
    allowedBlocks: ['atas', 'bawah', 'kiri', 'kanan', 'ulang'],
    maxBlocks: 8,
    useParameter: true,
    optimalBlocks: 7,
    solusi: 'Ulangi 3x [Kanan 2, Bawah 2, Atas 2], Bawah 4, Kiri 4, Bawah 1',
    hint: 'Perhatikan gigi-gigi di bagian atas peta. Mana yang sebaiknya diselesaikan dulu sebelum turun?',
    instruksiAwal: 'Ambil semua koin, runtuhkan semua jembatan 1×, dan hemat blok. Peti dibuka paling akhir.'
  }
];

const slides = [
  ['01', 'Tujuan & Koin', 'Arahkan kapal menuju peti harta. Jika level memiliki koin emas, ambil semua koin terlebih dahulu agar peti dapat terbuka.'],
  ['02', 'Susun & Batas Blok', 'Pilih blok perintah dari palet dan atur jumlah langkahnya. Pada level tertentu, perhatikan batas maksimal blok yang tersedia.'],
  ['03', 'Ulangi & Bersarang', 'Blok Ulangi menjalankan blok di dalamnya berkali-kali. Seret blok Ulangi ke dalam blok Ulangi lain (maksimal 2 tingkat) menggunakan mouse maupun sentuhan pada ikon ⠿.'],
  ['04', 'Jembatan Sekali Lewat', 'Petak 1× akan runtuh setelah kapal meninggalkannya dan tidak bisa dilewati lagi. Pada level wajib jembatan, semua petak 1× harus diruntuhkan agar peti terbuka.'],
  ['05', 'Jalankan & Debug', 'Tekan Jalankan untuk menguji rute. Jika peti masih terkunci atau jalur tertutup, periksa syarat yang tersisa lalu perbaiki algoritmanya.']
];

const surveyQuestions = [
  'Permainan ini mudah digunakan bersama kelompok.',
  'Petunjuk permainan mudah dipahami.',
  'Tampilan dan misi permainan menarik.',
  'Permainan membantu saya memahami urutan instruksi.',
  'Saya memahami penggunaan angka sebagai parameter langkah.',
  'Saya memahami cara kerja perulangan melalui blok Ulangi.',
  'Hasil gerak kapal membantu saya menemukan dan memperbaiki kesalahan.',
  'Permainan mendorong kelompok saya berdiskusi dan bekerja sama.',
  'Saya termotivasi mencoba cara yang lebih efisien.'
];

const freshState = () => ({
  identity: null,
  unlocked: 1,
  levels: {},
  survey: null,
  activeLevel: 1,
  workspace: null,
  workspaces: {}
});

let state = loadState();
let screen = 'identity';
let levelId = 1;
let program = [];
let running = false;
let runToken = 0;
let guideSlide = 0;
let dragInfo = null;

const app = document.querySelector('#app');

function cloneData(value) {
  return globalThis.structuredClone ? structuredClone(value) : JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    const workspaces = saved.workspaces && typeof saved.workspaces === 'object' && !Array.isArray(saved.workspaces)
      ? saved.workspaces
      : {};
    const loaded = { ...freshState(), ...saved, workspaces };
    if (saved.workspace?.level && !loaded.workspaces[saved.workspace.level]) {
      loaded.workspaces[saved.workspace.level] = saved.workspace;
    }
    return loaded;
  } catch (e) {
    console.warn('Data tersimpan tidak dapat dibaca', e);
    return freshState();
  }
}

function saveState() {
  try {
    if (state.workspace?.level) {
      state.workspaces = state.workspaces || {};
      state.workspaces[state.workspace.level] = cloneData(state.workspace);
    }
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    toast('Penyimpanan browser penuh atau tidak tersedia. Unduh rekap sebagai CSV.', 'error');
    console.warn(e);
    return false;
  }
}

function escapeHtml(v = '') {
  return String(v).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function toast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `alert alert-${type} shadow-md text-sm font-medium`;
  el.innerHTML = `<span>${escapeHtml(msg)}</span>`;
  document.querySelector('#toast').append(el);
  setTimeout(() => el.remove(), 3400);
}

function openModal(html) {
  document.querySelector('#modal-root').innerHTML = `
    <dialog class="modal modal-open">
      <div class="modal-box max-w-md border border-base-300 shadow-xl">
        ${html}
      </div>
      <form method="dialog" class="modal-backdrop bg-slate-900/40 backdrop-blur-[1px]">
        <button type="button" data-action="dismiss-modal">tutup</button>
      </form>
    </dialog>
  `;
}

function closeModal() {
  document.querySelector('#modal-root').innerHTML = '';
}

function setScreen(name) {
  screen = name;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function header(title = 'Peta Bajak Laut: Algoritma', back = 'menu', backLabel = 'Menu Utama') {
  return `
    <header class="navbar bg-base-100 rounded-2xl border border-base-300/70 shadow-sm px-4 py-3 mb-6 gap-3">
      <div class="flex-1 min-w-0">
        <div>
          <div class="text-[11px] font-bold tracking-wider uppercase text-primary">Media Pembelajaran Informatika · Fase E</div>
          <h1 class="text-lg sm:text-xl font-extrabold truncate">${title}</h1>
        </div>
      </div>
      <div class="flex-none">
        <button class="btn btn-ghost btn-sm sm:btn-md border border-base-300" data-action="${back}">
          ${backLabel}
        </button>
      </div>
    </header>
  `;
}

function render() {
  if (screen === 'identity') renderIdentity();
  else if (screen === 'menu') renderMenu();
  else if (screen === 'guide') renderGuide();
  else if (screen === 'levels') renderLevels();
  else if (screen === 'game') renderGame();
  else if (screen === 'report') renderReport();
  else if (screen === 'survey') renderSurvey();
}

function renderIdentity() {
  const saved = state.identity;
  app.innerHTML = `
    <div class="app-shell screen min-h-screen flex items-center justify-center">
      <div class="card bg-base-100 w-full max-w-xl border border-base-300/70 shadow-sm">
        <div class="card-body p-6 sm:p-9">
          <div class="text-center">
            <span class="badge badge-primary badge-outline font-bold uppercase tracking-wider mb-2">Selamat Datang</span>
            <h1 class="text-2xl sm:text-3xl font-extrabold mt-1">Peta Bajak Laut: Algoritma</h1>
            <p class="text-sm text-base-content/70 mt-2">Isi identitas kelompok untuk menyimpan perjalanan dan rekap belajar.</p>
          </div>

          ${saved ? `
            <div class="alert bg-primary/10 border border-primary/20 text-base-content mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div class="text-sm">
                Data kelompok <b>${escapeHtml(saved.group)}</b> (${escapeHtml(saved.className)}) sudah tersimpan.
              </div>
              <div class="flex gap-2 w-full sm:w-auto">
                <button class="btn btn-primary btn-sm flex-1 sm:flex-none" data-action="continue">Lanjutkan</button>
                <button class="btn btn-ghost btn-sm border border-base-300 flex-1 sm:flex-none" data-action="new">Mulai Baru</button>
              </div>
            </div>
          ` : ''}

          <form id="identity-form" class="space-y-4 mt-5">
            <label class="form-control w-full">
              <div class="label pb-1">
                <span class="label-text font-semibold">Nama Kelompok <span class="text-error">*</span></span>
              </div>
              <input class="input input-bordered w-full focus:input-primary" name="group" required maxlength="60" placeholder="Contoh: Kelompok 1" value="${escapeHtml(saved?.group || '')}">
            </label>

            <label class="form-control w-full">
              <div class="label pb-1">
                <span class="label-text font-semibold">Kelas <span class="text-error">*</span></span>
              </div>
              <input class="input input-bordered w-full focus:input-primary" name="className" required maxlength="30" placeholder="Contoh: X IPA 1" value="${escapeHtml(saved?.className || '')}">
            </label>

            <label class="form-control w-full">
              <div class="label pb-1">
                <span class="label-text font-semibold">Nama Anggota <span class="font-normal text-base-content/60">(satu nama per baris)</span></span>
              </div>
              <textarea class="textarea textarea-bordered min-h-24 focus:textarea-primary" name="members" placeholder="Nama anggota kelompok">${escapeHtml(saved?.members || '')}</textarea>
            </label>

            <button class="btn btn-primary w-full mt-2" type="submit">Simpan Identitas & Mulai</button>
          </form>
        </div>
      </div>
    </div>
  `;
}

function renderMenu() {
  const done = Object.values(state.levels).filter(x => x?.selesai).length;
  app.innerHTML = `
    <div class="app-shell screen">
      ${header('Peta Bajak Laut: Algoritma', 'identity', 'Ganti Kelompok')}

      <section class="card bg-base-100 border border-base-300/70 shadow-sm mb-6">
        <div class="card-body p-6 sm:p-10 text-center items-center">
          <div class="badge badge-primary badge-outline font-semibold mb-2">
            Kelompok: ${escapeHtml(state.identity?.group || 'Belum diisi')} · ${escapeHtml(state.identity?.className || '')}
          </div>
          <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight max-w-2xl">
            Misi: Temukan Pulau Harta
          </h2>
          <p class="text-base-content/70 max-w-xl mt-2 text-sm sm:text-base">
            Kapten kehilangan kompas. Amati peta, susun algoritma, jalankan kapal, lalu perbaiki rute sampai mencapai tujuan.
          </p>

          <div class="flex flex-wrap justify-center gap-3 mt-6 w-full sm:w-auto">
            <button class="btn btn-primary min-w-40" data-action="play">Mulai Bermain</button>
            <button class="btn btn-outline min-w-36" data-action="levels">Pilih Level</button>
            <button class="btn btn-ghost border border-base-300" data-action="guide">Cara Bermain</button>
            <button class="btn btn-ghost border border-base-300" data-action="report">Rekap Hasil</button>
          </div>

          <div class="w-full max-w-md mt-7 pt-5 border-t border-base-200">
            <div class="flex justify-between text-xs font-semibold text-base-content/70 mb-1.5">
              <span>Progres Misi</span>
              <span>${done}/${LEVELS.length} Level Selesai</span>
            </div>
            <progress class="progress progress-primary w-full h-2.5" value="${done}" max="${LEVELS.length}"></progress>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <article class="card bg-base-100 border border-base-300/70 shadow-sm">
          <div class="card-body p-5">
            <span class="badge badge-primary badge-sm font-mono-code font-bold mb-1">01</span>
            <h3 class="card-title text-base font-bold">Amati</h3>
            <p class="text-sm text-base-content/70">Temukan jalur aman di antara karang menuju titik tujuan.</p>
          </div>
        </article>
        <article class="card bg-base-100 border border-base-300/70 shadow-sm">
          <div class="card-body p-5">
            <span class="badge badge-primary badge-sm font-mono-code font-bold mb-1">02</span>
            <h3 class="card-title text-base font-bold">Susun & Uji</h3>
            <p class="text-sm text-base-content/70">Gunakan urutan instruksi, parameter angka, dan perulangan.</p>
          </div>
        </article>
        <article class="card bg-base-100 border border-base-300/70 shadow-sm">
          <div class="card-body p-5">
            <span class="badge badge-primary badge-sm font-mono-code font-bold mb-1">03</span>
            <h3 class="card-title text-base font-bold">Debug & Optimalkan</h3>
            <p class="text-sm text-base-content/70">Perbaiki kesalahan algoritma dan hemat jumlah blok.</p>
          </div>
        </article>
      </div>
    </div>
  `;
}

function renderGuide() {
  const [stepNum, title, body] = slides[guideSlide];
  app.innerHTML = `
    <div class="app-shell screen">
      ${header('Cara Bermain')}
      <section class="card bg-base-100 border border-base-300/70 shadow-sm max-w-2xl mx-auto">
        <div class="card-body p-6 sm:p-10 text-center">
          <ul class="steps steps-horizontal w-full mb-6 text-xs">
            ${slides.map((_, i) => `<li class="step ${i <= guideSlide ? 'step-primary' : ''}">Langkah ${i + 1}</li>`).join('')}
          </ul>

          <div class="w-14 h-14 rounded-2xl bg-primary/10 text-primary font-mono-code text-xl font-extrabold grid place-items-center mx-auto">${stepNum}</div>
          <h2 class="text-2xl font-extrabold mt-4">${title}</h2>
          <p class="text-base-content/75 mt-2 min-h-16 max-w-lg mx-auto leading-relaxed">${body}</p>

          <div class="flex justify-between items-center mt-8 pt-4 border-t border-base-200">
            <button class="btn btn-ghost border border-base-300" data-action="slide-prev" ${guideSlide === 0 ? 'disabled' : ''}>
              Sebelumnya
            </button>
            <span class="text-xs font-semibold text-base-content/50">${guideSlide + 1} / ${slides.length}</span>
            <button class="btn btn-primary" data-action="slide-next">
              ${guideSlide === slides.length - 1 ? 'Pilih Level' : 'Berikutnya'}
            </button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function stars(n) {
  return '★'.repeat(n || 0) + '☆'.repeat(3 - (n || 0));
}

function renderLevels() {
  const done = Object.values(state.levels).filter(x => x?.selesai).length;
  app.innerHTML = `
    <div class="app-shell screen">
      ${header('Pilih Level')}

      <div class="card bg-base-100 border border-base-300/70 shadow-sm mb-6">
        <div class="card-body p-4 sm:p-5">
          <div class="flex justify-between items-center text-sm font-bold mb-2">
            <span>Progres Petualangan</span>
            <span class="text-primary">${done}/${LEVELS.length} level selesai</span>
          </div>
          <progress class="progress progress-primary w-full" value="${done}" max="${LEVELS.length}"></progress>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${LEVELS.map(l => {
          const rec = state.levels[l.id];
          const locked = l.id > state.unlocked;
          return `
            <article class="card bg-base-100 border border-base-300/70 shadow-sm transition-all ${locked ? 'opacity-60' : 'hover:border-primary/50 hover:shadow-md'}">
              <div class="card-body p-5">
                <div class="flex justify-between items-center">
                  <span class="badge ${rec?.selesai ? 'badge-success text-white' : 'badge-primary badge-outline'} font-bold">
                    LEVEL ${l.id}
                  </span>
                  <span class="text-amber-500 font-bold tracking-wider text-base" aria-label="${rec?.bintang || 0} bintang">
                    ${stars(rec?.bintang || 0)}
                  </span>
                </div>

                <h2 class="card-title text-lg font-extrabold mt-2">${l.judul}</h2>
                <p class="text-xs font-semibold text-primary">${l.topik}</p>

                <div class="mt-3 pt-3 border-t border-base-200 flex items-center justify-between text-xs text-base-content/70">
                  <span>Target optimal: <b>${l.optimalBlocks} blok</b></span>
                  <span class="font-semibold ${rec?.selesai ? 'text-success' : ''}">${rec?.selesai ? 'Selesai' : locked ? 'Terkunci' : 'Siap dimainkan'}</span>
                </div>

                <div class="card-actions mt-4">
                  <button class="btn ${locked ? 'btn-disabled' : rec?.selesai ? 'btn-outline btn-primary' : 'btn-primary'} btn-sm sm:btn-md w-full"
                    data-action="open-level" data-level="${l.id}" ${locked ? 'disabled' : ''}>
                    ${locked ? 'Selesaikan level sebelumnya' : rec?.selesai ? 'Mainkan lagi' : 'Mulai Level'}
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function cellMarkup(l, x, y, pos, closedTiles = [], collectedCoins = []) {
  const reef = l.obstacles.some(o => o.x === x && o.y === y);
  const closed = closedTiles.includes(`${x},${y}`);
  const fragile = !closed && (l.fragileTiles || []).some(f => f.x === x && f.y === y);
  const hasCoin = (l.coins || []).some(c => c.x === x && c.y === y) && !collectedCoins.includes(`${x},${y}`);
  const goal = l.goal.x === x && l.goal.y === y;
  const ship = pos.x === x && pos.y === y;
  const coinsDone = collectedCoins.length >= (l.coins || []).length;
  const bridgesDone = !l.wajibJembatan || closedTiles.length >= (l.fragileTiles || []).length;
  const goalUnlocked = coinsDone && bridgesDone;

  let cls = 'cell';
  if (reef) cls += ' reef';
  if (closed) cls += ' closed';
  if (fragile) cls += ' fragile';
  if (goal) cls += ' goal';
  if (ship) cls += ' ship';

  let content = '';
  if (ship && goal && goalUnlocked) {
    content = `
      <span class="board-asset-stack" aria-label="Kapal tiba di tujuan" title="Kapal tiba di tujuan">
        <img class="board-asset asset-goal-open" src="asset/images/Open(GoldLoot)16.png" alt="Peti harta terbuka" draggable="false">
        <img class="board-asset asset-ship-on-goal" src="asset/images/Ship_full.png" alt="Kapal" draggable="false">
      </span>
    `;
  } else if (ship) {
    content = `<img class="board-asset asset-ship" src="asset/images/Ship_full.png" alt="Kapal" title="Kapal" draggable="false">`;
  } else if (goal) {
    content = `<img class="board-asset asset-goal" src="asset/images/Chest.png" alt="Tujuan" title="Tujuan" draggable="false">`;
  } else if (reef) {
    content = `<img class="board-asset asset-reef" src="asset/images/Boulder.png" alt="Karang" title="Karang" draggable="false">`;
  } else if (closed) {
    content = `<span class="board-token token-closed" aria-label="Jalur tertutup" title="Jalur sudah tertutup">✕</span>`;
  } else if (hasCoin) {
    content = `<span class="board-token token-coin" aria-label="Koin" title="Koin emas">●</span>`;
  } else if (fragile) {
    content = `<span class="board-token token-fragile" aria-label="Sekali lewat" title="Hanya bisa dilewati 1 kali">1×</span>`;
  }

  return `
    <div class="${cls}" data-x="${x}" data-y="${y}">
      ${(x === 0 || y === 0) ? `<span class="cell-label">${String.fromCharCode(65 + x)}${y + 1}</span>` : ''}
      ${content}
    </div>
  `;
}

function boardHtml(l, pos, closedTiles = [], collectedCoins = []) {
  let s = '<div class="grid-board"><div></div>' +
    Array.from({ length: 7 }, (_, x) => `<div class="axis">${String.fromCharCode(65 + x)}</div>`).join('');
  for (let y = 0; y < 7; y++) {
    s += `<div class="axis">${y + 1}</div>`;
    for (let x = 0; x < 7; x++) s += cellMarkup(l, x, y, pos, closedTiles, collectedCoins);
  }
  return s + '</div>';
}

function countBlocks(nodes = program) {
  return nodes.reduce((n, b) => n + 1 + (b.type === 'ulang' ? countBlocks(b.children || []) : 0), 0);
}

function newBlock(type) {
  return {
    id: globalThis.crypto?.randomUUID?.() || String(Date.now() + Math.random()),
    type,
    value: type === 'ulang' ? 2 : 1,
    children: type === 'ulang' ? [] : undefined
  };
}

function numInput(value, min, max, kind, id) {
  const label = kind === 'loop' ? 'Jumlah pengulangan' : 'Jumlah langkah';
  return `
    <span class="inline-flex items-center gap-1" onpointerdown="event.stopPropagation()">
      <button class="btn btn-xs btn-outline border-base-300 bg-base-100 min-w-7 px-1.5" type="button" data-action="step-value" data-delta="-1" data-min="${min}" data-max="${max}" data-block-id="${id}" aria-label="Kurangi ${label}" title="Kurangi">−</button>
      <input class="input input-bordered input-xs block-num-input w-14 text-center font-mono-code font-bold text-sm bg-base-100" type="number" inputmode="numeric" min="${min}" max="${max}" value="${value}" aria-label="${label}" data-param="${kind}" data-block-id="${id}">
      <button class="btn btn-xs btn-outline border-base-300 bg-base-100 min-w-7 px-1.5" type="button" data-action="step-value" data-delta="1" data-min="${min}" data-max="${max}" data-block-id="${id}" aria-label="Tambah ${label}" title="Tambah">+</button>
    </span>
  `;
}

function blockView(b, index, path) {
  const isLoop = b.type === 'ulang';
  const label = isLoop ? 'Ulangi' : DIRECTIONS[b.type].label;
  const pathText = path.join('.');

  return `
    <div class="drop-hint" data-drop-path="${pathText}" data-drop-index="${index}"></div>
    <div class="code-block ${isLoop ? 'loop' : ''}" data-block-id="${b.id}" data-path="${pathText}" draggable="false">
      <div class="code-head">
        <span class="cursor-grab" aria-hidden="true" title="Tarik untuk memindahkan">⠿</span>
        <span class="text-sm font-bold">${label}</span>
        ${isLoop
          ? `<span class="inline-flex items-center gap-1.5 text-xs">${numInput(b.value, 2, 9, 'loop', b.id)} <span class="opacity-70 font-semibold">kali</span></span>`
          : gameLevel().useParameter
            ? numInput(b.value, 1, 7, 'step', b.id)
            : ''}
        <div class="ml-auto flex items-center gap-1">
          <button class="btn btn-ghost btn-xs px-1.5" data-action="move-up" data-path="${pathText}" data-index="${index}" aria-label="Pindah ke atas" title="Pindah ke atas">↑</button>
          <button class="btn btn-ghost btn-xs px-1.5" data-action="move-down" data-path="${pathText}" data-index="${index}" aria-label="Pindah ke bawah" title="Pindah ke bawah">↓</button>
          <button class="btn btn-ghost btn-xs text-error px-1.5" data-action="remove" data-path="${pathText}" data-index="${index}" aria-label="Hapus blok" title="Hapus blok">×</button>
        </div>
      </div>
      ${isLoop ? `
        <div class="block-children" data-children="${path.concat(index).join('.')}">
          ${(b.children || []).map((c, j) => blockView(c, j, path.concat(index))).join('')}
          <div class="drop-hint" data-drop-path="${path.concat(index).join('.')}.children" data-drop-index="${(b.children || []).length}"></div>
          ${(b.children || []).length === 0 ? '<p class="text-xs text-base-content/50 py-1 pointer-events-none">Letakkan blok di dalam Ulangi</p>' : ''}
        </div>
      ` : ''}
    </div>
  `;
}

function gameLevel() {
  return LEVELS.find(l => l.id === levelId);
}

function renderGame() {
  const l = gameLevel();
  if (!l) {
    setScreen('levels');
    return;
  }
  const pos = state.workspace?.level === levelId ? state.workspace.pos : { ...l.start };
  const closedTiles = state.workspace?.level === levelId ? (state.workspace.closedTiles || []) : [];
  const collectedCoins = state.workspace?.level === levelId ? (state.workspace.collectedCoins || []) : [];
  const attempt = state.levels[levelId] || { debug: 0, jumlahHint: 0, percobaan: 0 };
  const target = program.length ? countBlocks() : 0;
  const overLimit = l.maxBlocks != null && target > l.maxBlocks;
  const totalCoins = (l.coins || []).length;
  const totalBridges = (l.fragileTiles || []).length;

  app.innerHTML = `
    <div class="app-shell screen">
      <header class="navbar bg-base-100 rounded-2xl border border-base-300/70 shadow-sm px-3 sm:px-5 py-2.5 mb-4 gap-2">
        <div class="navbar-start w-auto">
          <button class="btn btn-ghost btn-sm border border-base-300" data-action="menu">Menu</button>
        </div>
        <div class="navbar-center flex-1 justify-center text-center min-w-0 px-2">
          <div class="truncate">
            <span class="badge badge-primary badge-sm font-bold mr-1">LEVEL ${l.id}</span>
            <span class="font-extrabold text-sm sm:text-base">${l.judul}</span>
          </div>
        </div>
        <div class="navbar-end w-auto flex items-center gap-1.5">
          <span id="header-block-stat" class="badge ${overLimit ? 'badge-error text-white' : 'badge-ghost'} font-mono-code text-xs font-bold">${l.maxBlocks != null ? `Blok ${target}/${l.maxBlocks}` : `Blok ${target}/${l.optimalBlocks}`}</span>
          <span class="badge badge-warning badge-outline font-mono-code text-xs font-bold">Debug ${attempt.debug || 0}×</span>
        </div>
      </header>

      <div class="alert bg-base-100 border border-base-300/70 shadow-sm py-3 px-4 mb-4 text-sm">
        <span class="badge badge-primary badge-sm font-bold shrink-0">Misi</span>
        <span>${l.instruksiAwal}</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Kolom Peta -->
        <section class="card bg-base-100 border border-base-300/70 shadow-sm lg:col-span-5">
          <div class="card-body p-4 sm:p-5">
            <div class="flex flex-wrap justify-between items-center gap-2 mb-3">
              <h2 class="font-extrabold text-base sm:text-lg">Peta Petualangan</h2>
              <div class="flex flex-wrap items-center gap-1.5">
                ${totalCoins > 0 ? `<span id="coin-stat" class="badge badge-warning badge-outline font-mono-code text-xs font-bold">Koin ${collectedCoins.length}/${totalCoins}</span>` : ''}
                ${l.wajibJembatan ? `<span id="bridge-stat" class="badge badge-info badge-outline font-mono-code text-xs font-bold">Jembatan runtuh ${closedTiles.length}/${totalBridges}</span>` : ''}
                <span class="badge badge-outline font-mono-code text-xs">7 × 7</span>
              </div>
            </div>

            ${boardHtml(l, pos, closedTiles, collectedCoins)}

            <div class="flex flex-wrap justify-center gap-4 text-xs font-semibold text-base-content/80 mt-3 pt-3 border-t border-base-200">
              <span class="inline-flex items-center gap-1.5">
                <span class="legend-asset-box"><img class="legend-asset" src="asset/images/Ship_full.png" alt="Kapal" draggable="false"></span>
                Kapal
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="legend-asset-box"><img class="legend-asset legend-asset-goal" src="asset/images/Chest.png" alt="Tujuan" draggable="false"></span>
                Tujuan
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="legend-asset-box"><img class="legend-asset" src="asset/images/Boulder.png" alt="Karang" draggable="false"></span>
                Karang
              </span>
              ${totalCoins > 0 ? `
                <span class="inline-flex items-center gap-1.5">
                  <span class="board-token token-coin legend-coin" aria-hidden="true">●</span>
                  Koin
                </span>
              ` : ''}
              ${totalBridges > 0 ? `
                <span class="inline-flex items-center gap-1.5">
                  <span class="inline-grid place-items-center w-6 h-6 rounded border border-dashed border-amber-500 bg-amber-100 text-amber-800 font-mono-code text-[10px] font-bold">1×</span>
                  Sekali Lewat
                </span>
              ` : ''}
            </div>

            <div class="flex justify-between text-xs font-mono-code text-base-content/70 mt-2">
              <span>Awal: ${String.fromCharCode(65 + l.start.x)}${l.start.y + 1}</span>
              <span>Tujuan: ${String.fromCharCode(65 + l.goal.x)}${l.goal.y + 1}</span>
            </div>
          </div>
        </section>

        <!-- Kolom Susun Algoritma -->
        <section class="card bg-base-100 border border-base-300/70 shadow-sm lg:col-span-7">
          <div class="card-body p-4 sm:p-5">
            <div class="flex justify-between items-center gap-2">
              <h2 class="font-extrabold text-base sm:text-lg">Susun Algoritma</h2>
              <span id="workspace-block-badge" class="badge ${overLimit ? 'badge-error text-white' : 'badge-primary badge-outline'} font-mono-code font-bold">${l.maxBlocks != null ? `${target}/${l.maxBlocks} blok` : `${target} blok`}</span>
            </div>

            <div class="mt-3">
              <div class="text-xs font-bold uppercase tracking-wider text-base-content/60 mb-2">Tambah Blok Perintah</div>
              <div class="palette grid grid-cols-2 sm:grid-cols-5 gap-2">
                ${l.allowedBlocks.map(t => `
                  <button class="btn btn-sm sm:btn-md btn-outline border-base-300 hover:border-primary hover:bg-primary/5 font-bold" data-action="add-block" data-type="${t}">
                    ${t === 'ulang' ? 'Ulangi' : DIRECTIONS[t].label}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="mt-4">
              <div class="flex justify-between items-center mb-1.5">
                <span class="text-xs font-bold uppercase tracking-wider text-base-content/60">Urutan Program</span>
                <span class="text-xs text-base-content/55">Tarik ikon ⠿ untuk memindahkan</span>
              </div>
              <div class="workspace" id="workspace">
                <div class="drop-hint" data-drop-path="" data-drop-index="0"></div>
                ${program.map((b, i) => blockView(b, i, [])).join('')}
                <div class="drop-hint" data-drop-path="" data-drop-index="${program.length}"></div>
                ${program.length === 0 ? '<p class="text-center text-sm text-base-content/50 py-10 pointer-events-none">Tekan tombol perintah untuk mulai menyusun program.</p>' : ''}
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4">
              <button class="btn btn-primary sm:col-span-2" data-action="run" ${running ? 'disabled' : ''}>Jalankan</button>
              <button class="btn btn-outline border-base-300" data-action="reset" ${running ? 'disabled' : ''}>Reset Posisi</button>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 mt-2 pt-3 border-t border-base-200">
              <div class="flex gap-2">
                <button class="btn btn-ghost btn-sm text-error" data-action="clear" ${running ? 'disabled' : ''}>Hapus Semua Blok</button>
                <button class="btn btn-ghost btn-sm border border-base-300" data-action="hint">Petunjuk</button>
              </div>
              <label class="flex items-center gap-2 text-xs font-semibold text-base-content/70">
                <span>Kecepatan</span>
                <input id="speed" class="range range-xs range-primary w-24 sm:w-28" type="range" min="120" max="800" step="40" value="350">
                <span id="speed-label" class="font-mono-code w-14 text-right">350 ms</span>
              </label>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
  bindWorkspace();
}

function renderWorkspace() {
  const w = document.querySelector('#workspace');
  if (!w) return;
  w.innerHTML = `
    <div class="drop-hint" data-drop-path="" data-drop-index="0"></div>
    ${program.map((b, i) => blockView(b, i, [])).join('')}
    <div class="drop-hint" data-drop-path="" data-drop-index="${program.length}"></div>
    ${program.length === 0 ? '<p class="text-center text-sm text-base-content/50 py-10 pointer-events-none">Tekan tombol perintah untuk mulai menyusun program.</p>' : ''}
  `;
  bindWorkspace();
  const l = gameLevel();
  const n = countBlocks();
  const overLimit = l.maxBlocks != null && n > l.maxBlocks;
  const badge = document.querySelector('#workspace-block-badge');
  if (badge) {
    badge.textContent = l.maxBlocks != null ? `${n}/${l.maxBlocks} blok` : `${n} blok`;
    badge.className = `badge ${overLimit ? 'badge-error text-white' : 'badge-primary badge-outline'} font-mono-code font-bold`;
  }
  const total = document.querySelector('#header-block-stat');
  if (total) {
    total.textContent = l.maxBlocks != null ? `Blok ${n}/${l.maxBlocks}` : `Blok ${n}/${l.optimalBlocks}`;
    total.className = `badge ${overLimit ? 'badge-error text-white' : 'badge-ghost'} font-mono-code text-xs font-bold`;
  }
  setEditorLocked(running);
}

function setEditorLocked(locked) {
  document.querySelectorAll('[data-action="add-block"],[data-action="remove"],[data-action="move-up"],[data-action="move-down"],[data-action="step-value"],[data-param],[data-action="run"],[data-action="reset"],[data-action="clear"]')
    .forEach(el => { el.disabled = locked; });
}

function updateBoard(pos, closedTiles = [], collectedCoins = []) {
  const l = gameLevel();
  const board = document.querySelector('.grid-board');
  if (board) board.outerHTML = boardHtml(l, pos, closedTiles, collectedCoins);
  const coinStat = document.querySelector('#coin-stat');
  if (coinStat) coinStat.textContent = `Koin ${collectedCoins.length}/${(l.coins || []).length}`;
  const bridgeStat = document.querySelector('#bridge-stat');
  if (bridgeStat) bridgeStat.textContent = `Jembatan runtuh ${closedTiles.length}/${(l.fragileTiles || []).length}`;
}

function getList(path) {
  let list = program;
  for (const idx of path) {
    if (!list[idx] || list[idx].type !== 'ulang') return null;
    list = list[idx].children;
  }
  return list;
}

function findBlock(id, nodes = program) {
  for (const b of nodes) {
    if (b.id === id) return b;
    if (b.type === 'ulang') {
      const f = findBlock(id, b.children);
      if (f) return f;
    }
  }
  return null;
}

function containsChildList(block, list) {
  if (block.type !== 'ulang') return false;
  if (block.children === list) return true;
  return block.children.some(child => containsChildList(child, list));
}

function loopDepth(block) {
  if (block.type !== 'ulang') return 0;
  return 1 + Math.max(0, ...(block.children || []).map(loopDepth));
}

function bindWorkspace() {
  const w = document.querySelector('#workspace');
  if (!w) return;
  w.querySelectorAll('.cursor-grab').forEach(handle => {
    handle.addEventListener('pointerdown', e => {
      if (running) return;
      const block = handle.closest('.code-block');
      if (!block) return;
      dragInfo = {
        id: block.dataset.blockId,
        element: block,
        sourcePath: block.dataset.path ? block.dataset.path.split('.').filter(Boolean).map(Number) : [],
        source: 'workspace',
        pointerId: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        moved: false
      };
      handle.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    });
  });
}

function finishDrop(path, index) {
  if (!dragInfo) return;
  const info = dragInfo;
  const destPath = path.slice();
  if (destPath.at(-1) === 'children') destPath.pop();
  const dest = getList(destPath);
  if (!dest) {
    dragInfo = null;
    return;
  }

  if (info.source === 'palette') {
    if (info.type === 'ulang' && destPath.length >= 2) {
      dragInfo = null;
      toast('Blok Ulangi dapat disusun maksimal dua tingkat.', 'warning');
      clearDropMarkers();
      return;
    }
    dest.splice(Math.max(0, Math.min(index, dest.length)), 0, newBlock(info.type));
  } else {
    const src = getList(info.sourcePath);
    const sourceBlock = findBlock(info.id);
    if (sourceBlock?.type === 'ulang' && containsChildList(sourceBlock, dest)) {
      dragInfo = null;
      toast('Blok Ulangi tidak dapat dimasukkan ke dalam dirinya sendiri.', 'warning');
      clearDropMarkers();
      return;
    }
    if (sourceBlock?.type === 'ulang' && loopDepth(sourceBlock) + destPath.length > 2) {
      dragInfo = null;
      toast('Blok Ulangi dapat disusun maksimal dua tingkat.', 'warning');
      clearDropMarkers();
      return;
    }
    const si = src?.findIndex(b => b.id === info.id);
    if (si < 0) {
      dragInfo = null;
      return;
    }
    const [block] = src.splice(si, 1);
    let adjusted = index;
    if (src === dest && si < index) adjusted--;
    dest.splice(Math.max(0, Math.min(adjusted, dest.length)), 0, block);
  }

  dragInfo = null;
  clearDropMarkers();
  saveWorkspace();
  renderWorkspace();
}

function clearDropMarkers() {
  document.querySelectorAll('.drop-hint.active, .code-block.dragging').forEach(el => {
    el.classList.remove('active', 'dragging');
  });
}

function saveWorkspace() {
  state.workspace = {
    level: levelId,
    program: cloneData(program),
    pos: state.workspace?.level === levelId ? state.workspace.pos : { ...gameLevel().start },
    closedTiles: state.workspace?.level === levelId ? (state.workspace.closedTiles || []) : [],
    collectedCoins: state.workspace?.level === levelId ? (state.workspace.collectedCoins || []) : []
  };
  state.workspaces = state.workspaces || {};
  state.workspaces[levelId] = cloneData(state.workspace);
  saveState();
}

function setParam(el, clampNow = false) {
  const b = findBlock(el.dataset.blockId);
  if (!b) return;
  const max = el.dataset.param === 'loop' ? 9 : 7;
  const min = el.dataset.param === 'loop' ? 2 : 1;
  if (el.value === '' && !clampNow) return;
  const num = Math.trunc(Number(el.value));
  if (Number.isNaN(num)) {
    if (clampNow) {
      b.value = min;
      el.value = min;
      saveWorkspace();
    }
    return;
  }
  b.value = Math.min(max, Math.max(min, num));
  if (clampNow) el.value = b.value;
  saveWorkspace();
}

function stepParam(button) {
  if (running) return;
  const block = findBlock(button.dataset.blockId);
  if (!block) return;
  const step = Number(button.dataset.delta);
  const min = Number(button.dataset.min || 1);
  const max = Number(button.dataset.max || 7);
  block.value = Math.max(min, Math.min(max, (Number(block.value) || min) + step));
  saveWorkspace();
  renderWorkspace();
}

function serialize(nodes = program) {
  return nodes.map(b =>
    b.type === 'ulang'
      ? `Ulangi ${b.value}x [${serialize(b.children)}]`
      : `${DIRECTIONS[b.type].label}${gameLevel().useParameter && Number(b.value) > 1 ? ' ' + b.value : ''}`
  ).join(', ');
}

function expand(nodes = program, owners = [], out = []) {
  for (const block of nodes) {
    if (block.type === 'ulang') {
      const children = Array.isArray(block.children) ? block.children : [];
      if (!children.length) throw Error('Blok Ulangi masih kosong. Tambahkan setidaknya satu blok.');
      if (owners.length >= 2) throw Error('Perulangan hanya boleh disusun maksimal dua tingkat.');
      const repeat = Math.max(2, Math.min(9, Math.trunc(Number(block.value) || 2)));
      for (let n = 0; n < repeat; n++) expand(children, owners.concat(block.id), out);
    } else {
      const direction = DIRECTIONS[block.type];
      if (!direction) throw Error('Ada blok perintah yang tidak dikenali. Hapus lalu tambahkan kembali blok tersebut.');
      const steps = gameLevel().useParameter ? Math.max(1, Math.min(7, Math.trunc(Number(block.value) || 1))) : 1;
      for (let i = 0; i < steps; i++) {
        if (out.length >= 500) throw Error('Algoritma menghasilkan lebih dari 500 langkah. Ringkas perulangan atau parameternya sebelum dijalankan.');
        out.push({ type: block.type, dx: direction.dx, dy: direction.dy, blockId: block.id, owners });
      }
    }
  }
  return out;
}

async function runProgram() {
  if (running) return;
  document.querySelectorAll('[data-param]').forEach(el => setParam(el, true));

  if (!program.length) {
    toast('Workspace masih kosong. Tambahkan blok perintah terlebih dahulu.', 'warning');
    return;
  }

  const startLevel = gameLevel();
  if (startLevel.maxBlocks != null && countBlocks() > startLevel.maxBlocks) {
    toast(`Jumlah blok melebihi batas maksimal (${startLevel.maxBlocks} blok). Ringkas programmu terlebih dahulu.`, 'warning');
    return;
  }

  let steps;
  try {
    steps = expand();
  } catch (e) {
    toast(e.message, 'warning');
    return;
  }

  running = true;
  runToken++;
  const token = runToken;
  setEditorLocked(true);

  let pos = { ...startLevel.start };
  const closedTiles = new Set();
  const collectedCoins = new Set();
  if ((startLevel.coins || []).some(c => c.x === pos.x && c.y === pos.y)) {
    collectedCoins.add(`${pos.x},${pos.y}`);
  }
  state.workspace.pos = pos;
  state.workspace.closedTiles = [];
  state.workspace.collectedCoins = [...collectedCoins];
  updateBoard(pos, [], state.workspace.collectedCoins);
  saveState();

  let failure = null;

  for (let i = 0; i < steps.length; i++) {
    if (token !== runToken) return;
    const speed = Number(document.querySelector('#speed')?.value || 350);
    await new Promise(resolve => setTimeout(resolve, speed));
    if (token !== runToken) return;

    document.querySelectorAll('.code-block.executing').forEach(el => el.classList.remove('executing'));
    const step = steps[i];
    const level = gameLevel();
    const prevPos = { ...pos };
    if ((level.fragileTiles || []).some(f => f.x === prevPos.x && f.y === prevPos.y)) {
      closedTiles.add(`${prevPos.x},${prevPos.y}`);
    }
    pos = { x: pos.x + step.dx, y: pos.y + step.dy };
    if ((level.coins || []).some(c => c.x === pos.x && c.y === pos.y)) {
      collectedCoins.add(`${pos.x},${pos.y}`);
    }
    state.workspace.pos = pos;
    state.workspace.closedTiles = [...closedTiles];
    state.workspace.collectedCoins = [...collectedCoins];
    updateBoard(pos, state.workspace.closedTiles, state.workspace.collectedCoins);
    document.querySelectorAll(`[data-block-id="${step.blockId}"]`).forEach(el => el.classList.add('executing'));

    const outside = pos.x < 0 || pos.y < 0 || pos.x >= level.gridSize || pos.y >= level.gridSize;
    if (outside) {
      failure = { type: 'edge', step: i + 1, pos };
      break;
    }
    if (level.obstacles.some(o => o.x === pos.x && o.y === pos.y)) {
      document.querySelector(`.cell[data-x="${pos.x}"][data-y="${pos.y}"]`)?.classList.add('shake');
      failure = { type: 'reef', step: i + 1, pos };
      break;
    }
    if (closedTiles.has(`${pos.x},${pos.y}`)) {
      document.querySelector(`.cell[data-x="${pos.x}"][data-y="${pos.y}"]`)?.classList.add('shake');
      failure = { type: 'closed', step: i + 1, pos };
      break;
    }
    saveState();
  }

  running = false;
  if (token !== runToken) return;
  setEditorLocked(false);
  document.querySelectorAll('.code-block.executing').forEach(el => el.classList.remove('executing'));

  const rec = state.levels[levelId] || { debug: 0, jumlahHint: 0, percobaan: 0, selesai: false };
  rec.percobaan = (rec.percobaan || 0) + 1;

  if (failure) {
    rec.debug = (rec.debug || 0) + 1;
    state.levels[levelId] = rec;
    state.workspace.pos = { ...gameLevel().start };
    state.workspace.closedTiles = [];
    state.workspace.collectedCoins = [];
    saveState();
    showFailure(failure);
    return;
  }

  const level = gameLevel();
  if (pos.x === level.goal.x && pos.y === level.goal.y) {
    const remainingCoins = (level.coins || []).length - collectedCoins.size;
    const remainingBridges = level.wajibJembatan ? ((level.fragileTiles || []).length - closedTiles.size) : 0;
    if (remainingCoins > 0 || remainingBridges > 0) {
      rec.debug = (rec.debug || 0) + 1;
      state.levels[levelId] = rec;
      state.workspace.pos = { ...level.start };
      state.workspace.closedTiles = [];
      state.workspace.collectedCoins = [];
      saveState();
      showFailure({ type: 'locked', step: steps.length, pos, remainingCoins, remainingBridges });
      return;
    }

    const blocks = countBlocks();
    const score = blocks <= level.optimalBlocks ? 3 : blocks <= level.optimalBlocks + 2 ? 2 : 1;
    rec.selesai = true;
    rec.bintang = Math.max(rec.bintang || 0, score);
    rec.blokTerbaik = rec.blokTerbaik == null ? blocks : Math.min(rec.blokTerbaik, blocks);
    rec.algoritmaAkhir = serialize();
    rec.debug = rec.debug || 0;
    rec.jumlahHint = rec.jumlahHint || 0;
    state.levels[levelId] = rec;
    state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length, levelId + 1));
    state.workspace.pos = { ...pos };
    saveState();
    celebrate();
    showSuccess(blocks, score);
    return;
  }

  rec.debug = (rec.debug || 0) + 1;
  state.levels[levelId] = rec;
  state.workspace.pos = { ...gameLevel().start };
  state.workspace.closedTiles = [];
  state.workspace.collectedCoins = [];
  saveState();
  showFailure({ type: 'goal', step: steps.length, pos });
}

function showFailure(f) {
  const heading = f.type === 'reef'
    ? 'KAMU MENABRAK KARANG'
    : f.type === 'closed'
      ? 'JALUR SUDAH TERTUTUP'
      : f.type === 'locked'
        ? 'PETI MASIH TERKUNCI'
        : f.type === 'edge'
          ? 'KAPAL KELUAR PETA'
          : 'BELUM SAMPAI TUJUAN';

  const coord = (f.pos.x < 0 || f.pos.y < 0 || f.pos.x >= gameLevel().gridSize || f.pos.y >= gameLevel().gridSize)
    ? `di luar peta (kolom ${f.pos.x + 1}, baris ${f.pos.y + 1})`
    : `<b>${String.fromCharCode(65 + f.pos.x)}${f.pos.y + 1}</b>`;

  const lockedParts = [];
  if (f.remainingCoins > 0) lockedParts.push(`<b>${f.remainingCoins}</b> koin belum diambil`);
  if (f.remainingBridges > 0) lockedParts.push(`<b>${f.remainingBridges}</b> jembatan 1× belum runtuh`);

  const detail = f.type === 'locked'
    ? `Kapal sudah sampai di ${coord}, tetapi syarat membuka peti belum terpenuhi: ${lockedParts.join(' dan ')}.`
    : `Kegagalan terjadi pada instruksi ke-<b>${f.step}</b>, saat kapal berada di posisi ${coord}.`;

  openModal(`
    <div class="text-center">
      <span class="badge badge-error text-white font-bold">Gagal</span>
      <h3 class="text-xl font-extrabold text-error mt-3">${heading}</h3>
      <p class="text-sm text-base-content/80 mt-2">
        ${detail}
      </p>
      <p class="text-xs text-base-content/60 mt-1">Periksa kembali urutan blok dan jalur pada peta, lalu coba lagi.</p>
      <div class="modal-action justify-center mt-5">
        <button class="btn btn-primary w-full" data-action="close-modal">Coba Lagi</button>
      </div>
    </div>
  `);
}

function showSuccess(blocks, score) {
  const optimal = gameLevel().optimalBlocks;
  openModal(`
    <div class="text-center">
      <span class="badge badge-success text-white font-bold">Misi Selesai</span>
      <h3 class="text-xl font-extrabold text-success mt-3">SELAMAT KAMU BERHASIL MENYELESAIKAN LEVEL</h3>
      <p class="text-amber-500 text-3xl tracking-widest mt-1">${stars(score)}</p>
      <div class="stats stats-horizontal bg-base-200/70 border border-base-300 w-full mt-4 text-xs">
        <div class="stat py-2 px-3">
          <div class="stat-title text-xs">Jumlah Blok</div>
          <div class="stat-value text-lg">${blocks} <span class="text-xs font-normal text-base-content/60">/ ${optimal}</span></div>
        </div>
        <div class="stat py-2 px-3">
          <div class="stat-title text-xs">Jumlah Debug</div>
          <div class="stat-value text-lg">${state.levels[levelId].debug}×</div>
        </div>
      </div>
      <div class="modal-action grid grid-cols-2 gap-2 mt-5">
        <button class="btn btn-outline border-base-300" data-action="menu">Menu</button>
        <button class="btn btn-primary" data-action="next-level">${levelId < LEVELS.length ? 'Lanjut' : 'Isi Angket'}</button>
      </div>
    </div>
  `);
}

function celebrate() {
  const c = document.createElement('div');
  c.className = 'confetti';
  for (let i = 0; i < 45; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + '%';
    p.style.setProperty('--h', Math.random() * 360);
    p.style.animationDelay = Math.random() * 0.5 + 's';
    c.append(p);
  }
  document.body.append(c);
  setTimeout(() => c.remove(), 2900);
}

function showHint() {
  const rec = state.levels[levelId] || { debug: 0, jumlahHint: 0, percobaan: 0 };
  rec.jumlahHint = (rec.jumlahHint || 0) + 1;
  state.levels[levelId] = rec;
  saveState();

  openModal(`
    <div>
      <div>
        <span class="badge badge-warning badge-outline font-bold text-xs mb-1">Petunjuk Kapten</span>
        <h3 class="font-extrabold text-lg">Level ${levelId}: ${gameLevel().judul}</h3>
      </div>
      <p class="text-sm leading-relaxed text-base-content/85 mt-3 p-3.5 rounded-xl bg-base-200/70">
        ${escapeHtml(gameLevel().hint)}
      </p>
      <div class="modal-action mt-5">
        <button class="btn btn-primary btn-sm sm:btn-md" data-action="dismiss-modal">Mengerti</button>
      </div>
    </div>
  `);
}

function goLevel(id) {
  levelId = id;
  state.activeLevel = id;
  const saved = state.workspaces?.[id] || (state.workspace?.level === id ? state.workspace : null);
  program = Array.isArray(saved?.program) ? cloneData(saved.program) : [];
  state.workspace = { level: id, program: cloneData(program), pos: { ...gameLevel().start }, closedTiles: [], collectedCoins: [] };
  saveWorkspace();
  setScreen('game');
}

function renderReport() {
  const rows = LEVELS.map(l => {
    const r = state.levels[l.id] || {};
    return `
      <tr>
        <td class="font-semibold whitespace-nowrap">Level ${l.id} · ${l.judul}</td>
        <td>
          <span class="badge badge-sm ${r.selesai ? 'badge-success text-white' : 'badge-ghost'}">
            ${r.selesai ? 'Selesai' : 'Belum selesai'}
          </span>
        </td>
        <td class="font-mono-code text-xs max-w-xs">${escapeHtml(r.algoritmaAkhir || '—')}</td>
        <td class="text-center font-mono-code">${r.blokTerbaik ?? '—'}</td>
        <td class="text-center font-mono-code">${r.debug ?? 0}</td>
        <td class="text-amber-500 whitespace-nowrap">${stars(r.bintang || 0)}</td>
        <td class="text-center font-mono-code">${r.jumlahHint ?? 0}</td>
        <td class="text-center font-mono-code">${r.percobaan ?? 0}</td>
      </tr>
    `;
  }).join('');

  const done = Object.values(state.levels).filter(r => r?.selesai).length;

  app.innerHTML = `
    <div id="screen-report" class="app-shell screen">
      ${header('Rekap Hasil')}

      <section class="card bg-base-100 border border-base-300/70 shadow-sm mb-5">
        <div class="card-body p-5">
          <div class="flex flex-wrap justify-between items-start gap-3">
            <div>
              <h2 class="text-lg font-extrabold">Rekap Perjalanan Kelompok</h2>
              <p class="text-xs text-base-content/60">Ringkasan capaian pembelajaran algoritma</p>
            </div>
            <span class="badge badge-primary font-bold">Total level selesai: ${done}/${LEVELS.length}</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-base-200 text-sm">
            <div>
              <span class="text-xs text-base-content/60 block">Kelompok</span>
              <b>${escapeHtml(state.identity?.group || '—')}</b>
            </div>
            <div>
              <span class="text-xs text-base-content/60 block">Kelas</span>
              <b>${escapeHtml(state.identity?.className || '—')}</b>
            </div>
            <div>
              <span class="text-xs text-base-content/60 block">Anggota</span>
              <b>${escapeHtml((state.identity?.members || '').split('\n').filter(Boolean).join(', ') || '—')}</b>
            </div>
          </div>
        </div>
      </section>

      <section class="card bg-base-100 border border-base-300/70 shadow-sm mb-5">
        <div class="card-body p-5">
          <h2 class="text-lg font-extrabold mb-3">Hasil per Level</h2>
          <div class="overflow-x-auto">
            <table class="table table-zebra table-sm sm:table-md report-table">
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Status</th>
                  <th>Algoritma akhir</th>
                  <th class="text-center">Blok terbaik</th>
                  <th class="text-center">Debug</th>
                  <th>Bintang</th>
                  <th class="text-center">Petunjuk</th>
                  <th class="text-center">Percobaan</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="card bg-base-100 border border-base-300/70 shadow-sm mb-5">
        <div class="card-body p-5">
          <h2 class="text-lg font-extrabold">Hasil Angket Respons</h2>
          ${state.survey ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 mt-3 text-sm">
              ${surveyQuestions.map((q, i) => `
                <div class="p-2.5 rounded-xl bg-base-200/60 flex justify-between items-center gap-3">
                  <span><b>${i + 1}.</b> ${q}</span>
                  <span class="badge badge-primary font-mono-code font-bold shrink-0">${state.survey.ratings[i]}/5</span>
                </div>
              `).join('')}
            </div>
            <p class="mt-4 text-sm"><b>Saran:</b> ${escapeHtml(state.survey.suggestion || '—')}</p>
          ` : '<p class="text-sm text-base-content/65 mt-2">Angket belum diisi.</p>'}
        </div>
      </section>

      <div class="flex flex-wrap gap-2.5 no-print">
        <button class="btn btn-primary" data-action="print">Cetak / Simpan PDF</button>
        <button class="btn btn-outline border-base-300 bg-base-100" data-action="csv">Unduh CSV</button>
        <button class="btn btn-outline border-base-300 bg-base-100" data-action="survey">Isi Angket</button>
        <button class="btn btn-ghost text-error ml-auto" data-action="confirm-delete">Hapus Semua Data</button>
      </div>
    </div>
  `;
}

function renderSurvey() {
  app.innerHTML = `
    <div class="app-shell screen">
      ${header('Angket Respons Siswa')}
      <section class="card bg-base-100 border border-base-300/70 shadow-sm max-w-3xl mx-auto">
        <div class="card-body p-5 sm:p-8">
          <h2 class="text-xl sm:text-2xl font-extrabold">Bagikan Pendapat Kru</h2>
          <p class="text-sm text-base-content/70 mt-1">Pilih jawaban 1 (sangat tidak setuju) sampai 5 (sangat setuju). Angket boleh dilewati.</p>

          <form id="survey-form" class="divide-y divide-base-200 mt-4">
            ${surveyQuestions.map((q, i) => `
              <div class="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <p class="text-sm font-medium"><b>${i + 1}.</b> ${q}</p>
                <div class="rating rating-md shrink-0">
                  <input type="radio" name="q${i}" class="rating-hidden" value="0" checked aria-label="Belum memilih">
                  <input type="radio" name="q${i}" class="mask mask-star-2 bg-amber-400" value="1" aria-label="1">
                  <input type="radio" name="q${i}" class="mask mask-star-2 bg-amber-400" value="2" aria-label="2">
                  <input type="radio" name="q${i}" class="mask mask-star-2 bg-amber-400" value="3" aria-label="3">
                  <input type="radio" name="q${i}" class="mask mask-star-2 bg-amber-400" value="4" aria-label="4">
                  <input type="radio" name="q${i}" class="mask mask-star-2 bg-amber-400" value="5" aria-label="5">
                </div>
              </div>
            `).join('')}

            <div class="pt-4">
              <label class="form-control w-full">
                <div class="label pb-1">
                  <span class="label-text font-semibold">Saran untuk permainan</span>
                </div>
                <textarea class="textarea textarea-bordered min-h-24" name="suggestion" placeholder="Tuliskan ide atau masukan kelompok...">${escapeHtml(state.survey?.suggestion || '')}</textarea>
              </label>

              <div class="flex flex-wrap gap-2.5 mt-5">
                <button class="btn btn-primary" type="submit">Simpan Angket</button>
                <button class="btn btn-ghost border border-base-300" type="button" data-action="skip-survey">Lewati</button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  `;

  if (state.survey) {
    state.survey.ratings.forEach((v, i) => {
      const input = document.querySelector(`input[name="q${i}"][value="${v}"]`);
      if (input) input.checked = true;
    });
  }
}

function downloadCsv() {
  const ident = state.identity || {};
  const rows = [
    ['Bagian', 'Kelompok', 'Kelas', 'Anggota', 'Level', 'Judul', 'Status', 'Algoritma akhir', 'Blok terbaik', 'Debug', 'Bintang', 'Jumlah petunjuk', 'Percobaan', 'Jawaban', 'Nilai', 'Saran']
  ];

  for (const l of LEVELS) {
    const r = state.levels[l.id] || {};
    rows.push([
      'Level', ident.group || '', ident.className || '', ident.members || '',
      l.id, l.judul, r.selesai ? 'Selesai' : 'Belum selesai', r.algoritmaAkhir || '',
      r.blokTerbaik ?? '', r.debug ?? 0, r.bintang ?? 0, r.jumlahHint ?? 0, r.percobaan ?? '',
      '', '', ''
    ]);
  }

  surveyQuestions.forEach((q, i) => {
    rows.push([
      'Angket', ident.group || '', ident.className || '', ident.members || '',
      '', '', '', '', '', '', '', '', '',
      '' + q, state.survey?.ratings[i] ?? '', state.survey?.suggestion || ''
    ]);
  });

  const csv = '\ufeff' + rows.map(r => r.map(v => '"' + String(v).replaceAll('"', '""') + '"').join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `rekap-peta-bajak-laut-${(ident.group || 'kelompok').replace(/[^\p{L}\p{N}-]+/gu, '-')}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

// Delegasi klik utama
document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  const action = b.dataset.action;

  if (action === 'continue') { setScreen('menu'); return; }
  if (action === 'new') { state = freshState(); program = []; saveState(); setScreen('identity'); return; }
  if (action === 'menu') { running = false; runToken++; closeModal(); setScreen('menu'); return; }
  if (action === 'identity') { setScreen('identity'); return; }
  if (action === 'play') { goLevel(Math.min(state.unlocked, Math.max(1, state.activeLevel || 1))); return; }
  if (action === 'levels') { setScreen('levels'); return; }
  if (action === 'guide') { guideSlide = 0; setScreen('guide'); return; }
  if (action === 'slide-prev') { guideSlide = Math.max(0, guideSlide - 1); render(); return; }
  if (action === 'slide-next') { if (guideSlide < slides.length - 1) { guideSlide++; render(); } else setScreen('levels'); return; }
  if (action === 'open-level') { const id = Number(b.dataset.level); if (id <= state.unlocked) goLevel(id); return; }
  if (action === 'add-block') { if (running) return; program.push(newBlock(b.dataset.type)); saveWorkspace(); renderWorkspace(); return; }
  if (action === 'step-value') { stepParam(b); return; }
  if (action === 'run') { runProgram(); return; }
  if (action === 'reset') {
    if (running) return;
    document.querySelectorAll('.code-block.executing').forEach(el => el.classList.remove('executing'));
    state.workspace.pos = { ...gameLevel().start };
    state.workspace.closedTiles = [];
    state.workspace.collectedCoins = [];
    saveState();
    updateBoard(state.workspace.pos, [], []);
    return;
  }
  if (action === 'clear') { if (running) return; program = []; saveWorkspace(); renderWorkspace(); return; }
  if (action === 'hint') { showHint(); return; }
  if (action === 'dismiss-modal') { closeModal(); return; }
  if (action === 'close-modal') {
    closeModal();
    state.workspace.pos = { ...gameLevel().start };
    state.workspace.closedTiles = [];
    state.workspace.collectedCoins = [];
    saveState();
    renderGame();
    return;
  }
  if (action === 'next-level') { closeModal(); if (levelId === LEVELS.length) setScreen('survey'); else goLevel(levelId + 1); return; }

  if (action === 'move-up' || action === 'move-down' || action === 'remove') {
    if (running) return;
    const path = b.dataset.path ? b.dataset.path.split('.').filter(Boolean).map(Number) : [];
    const list = getList(path);
    const i = Number(b.dataset.index);
    if (!list) return;
    if (action === 'remove') {
      list.splice(i, 1);
    } else {
      const next = i + (action === 'move-up' ? -1 : 1);
      if (next < 0 || next >= list.length) return;
      [list[i], list[next]] = [list[next], list[i]];
    }
    saveWorkspace();
    renderWorkspace();
    return;
  }

  if (action === 'report') { setScreen('report'); return; }
  if (action === 'survey') { setScreen('survey'); return; }
  if (action === 'skip-survey') { setScreen('report'); return; }
  if (action === 'print') { window.print(); return; }
  if (action === 'csv') { downloadCsv(); return; }

  if (action === 'confirm-delete') {
    openModal(`
      <div>
        <h3 class="font-extrabold text-lg text-error">Hapus Semua Data?</h3>
        <p class="text-sm text-base-content/80 mt-2">
          Hapus identitas, progres level, dan jawaban angket dari perangkat ini? Data yang sudah dihapus tidak dapat dipulihkan.
        </p>
        <div class="modal-action mt-5">
          <button class="btn btn-ghost" data-action="dismiss-modal">Batal</button>
          <button class="btn btn-error text-white" data-action="delete-data">Hapus Semua Data</button>
        </div>
      </div>
    `);
    return;
  }

  if (action === 'delete-data') {
    try { localStorage.removeItem(STORE_KEY); } catch (error) {}
    state = freshState();
    program = [];
    closeModal();
    setScreen('identity');
  }
});

app.addEventListener('input', e => {
  if (e.target.matches('[data-param]')) setParam(e.target, false);
  if (e.target.id === 'speed') {
    const label = document.querySelector('#speed-label');
    if (label) label.textContent = `${e.target.value} ms`;
  }
});

app.addEventListener('change', e => {
  if (e.target.matches('[data-param]')) setParam(e.target, true);
});

app.addEventListener('submit', e => {
  if (e.target.id === 'identity-form') {
    e.preventDefault();
    const f = new FormData(e.target);
    state.identity = {
      group: String(f.get('group')).trim(),
      className: String(f.get('className')).trim(),
      members: String(f.get('members') || '').trim()
    };
    if (!state.unlocked) state.unlocked = 1;
    saveState();
    setScreen('menu');
  } else if (e.target.id === 'survey-form') {
    e.preventDefault();
    const f = new FormData(e.target);
    const ratings = surveyQuestions.map((_, i) => Number(f.get(`q${i}`) || 0));
    if (ratings.some(v => v < 1)) {
      toast('Lengkapi semua pilihan skala 1–5 atau lewati angket.', 'warning');
      return;
    }
    state.survey = {
      ratings,
      suggestion: String(f.get('suggestion') || '').trim()
    };
    saveState();
    setScreen('report');
  }
});

// Drag & drop pointer
document.addEventListener('pointerdown', e => {
  const target = e.target.closest('[data-action="add-block"]');
  if (target && !running) {
    dragInfo = {
      source: 'palette',
      element: target,
      type: target.dataset.type,
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      moved: false
    };
  }
});

function findDropHint(clientX, clientY) {
  const target = document.elementFromPoint(clientX, clientY);
  if (!target) return null;
  const direct = target.closest('.drop-hint');
  if (direct) return direct;
  const childrenBox = target.closest('.block-children');
  if (childrenBox) {
    const hints = childrenBox.querySelectorAll(':scope > .drop-hint');
    return hints[hints.length - 1] || null;
  }
  const workspace = target.closest('#workspace');
  if (workspace) {
    const hints = workspace.querySelectorAll(':scope > .drop-hint');
    return hints[hints.length - 1] || null;
  }
  return null;
}

document.addEventListener('pointermove', e => {
  if (!dragInfo || e.pointerId !== dragInfo.pointerId || Math.hypot(e.clientX - dragInfo.x, e.clientY - dragInfo.y) <= 8) return;
  dragInfo.moved = true;
  if (dragInfo.source === 'workspace' && dragInfo.element) {
    dragInfo.element.classList.add('dragging');
  }
  const hint = findDropHint(e.clientX, e.clientY);
  document.querySelectorAll('.drop-hint.active').forEach(el => el.classList.remove('active'));
  hint?.classList.add('active');
});

document.addEventListener('pointerup', e => {
  if (!dragInfo || e.pointerId !== dragInfo.pointerId) return;
  const info = dragInfo;
  const hint = findDropHint(e.clientX, e.clientY);

  if (info.source === 'palette') {
    if (info.moved && hint) {
      const raw = hint.dataset.dropPath;
      const path = raw ? raw.split('.').filter(Boolean).map(part => part === 'children' ? 'children' : Number(part)) : [];
      finishDrop(path, Number(hint.dataset.dropIndex));
    } else {
      dragInfo = null;
    }
    clearDropMarkers();
    return;
  }

  if (info.source === 'workspace' && info.moved && hint) {
    const raw = hint.dataset.dropPath;
    const path = raw ? raw.split('.').filter(Boolean).map(part => part === 'children' ? 'children' : Number(part)) : [];
    finishDrop(path, Number(hint.dataset.dropIndex));
    return;
  }

  dragInfo = null;
  clearDropMarkers();
});

document.addEventListener('pointercancel', () => {
  dragInfo = null;
  clearDropMarkers();
});

// Pemulihan workspace saat halaman dimuat ulang
if (state.identity) {
  screen = 'menu';
  if (state.workspace?.level) {
    levelId = state.workspace.level;
    program = Array.isArray(state.workspace.program) ? state.workspace.program : [];
  }
}

render();