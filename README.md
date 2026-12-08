# Peta Bajak Laut: Algoritma

Media pembelajaran interaktif berbasis web untuk mata pelajaran **Informatika (Fase E)** yang melatih pemahaman **algoritma**, meliputi urutan instruksi (*sequence*), parameter jumlah langkah, perulangan (*loop* & *nested loop*), serta perencanaan jalur (*path planning*) pada papan grid **7×7**.

Aplikasi berjalan sepenuhnya di sisi klien (*client-side*) tanpa backend, dengan penyimpanan progres otomatis menggunakan `localStorage`.

---

## Fitur Utama

- **8 Level Bertahap** (dari *Sequence* dasar hingga *Tantangan Gabungan*):
  1. **Gerbang Utara** — Urutan (*Sequence*)
  2. **Arus Berliku** — Urutan & Parameter
  3. **Tangga Harta** — Perulangan Dasar (`Ulangi`) & Batas Blok
  4. **Kait Bajak Laut** — Perulangan Tiga Perintah
  5. **Puncak dan Lembah** — Perulangan Bersarang (*Nested Loop*) & Koin
  6. **Jembatan Putus** — Perencanaan Jalur Sekali Lewat (`1×`) & Koin
  7. **Hancurkan Semua Jembatan** — Urutan Kunjungan Wajib Jembatan
  8. **Sisir Pusaran** — Tantangan Gabungan (Koin, Wajib Jembatan, & Batas Blok)
- **Editor Blok Perintah**:
  - Blok arah (`Atas`, `Bawah`, `Kiri`, `Kanan`) dengan form angka langkah (`1–7`).
  - Blok pengulangan (`Ulangi` `2–9` kali) yang mendukung **drag-and-drop** maupun tombol panah naik-turun, termasuk **perulangan bersarang hingga 2 tingkat**.
- **Mekanik Tantangan**:
  - **Koin**: harus dikumpulkan seluruhnya sebelum peti harta dapat terbuka.
  - **Jembatan Sekali Lewat (`1×`)**: runtuh setelah kapal melewatinya dan tidak dapat dimasuki lagi; pada level tertentu semua jembatan wajib diruntuhkan.
  - **Batas Blok (`maxBlocks`)**: membatasi jumlah blok yang boleh digunakan pada level tertentu.
- **Rekap Hasil & Angket**:
  - Pencatatan otomatis jumlah blok terbaik, bintang (1–3), jumlah *debug*, penggunaan petunjuk, percobaan, serta algoritma akhir.
  - Ekspor rekap ke **CSV**, cetak/simpan **PDF**, dan **Angket Respons Siswa**.

---

## Teknologi

- HTML5, CSS3, Vanilla JavaScript (`ES6+`)
- [Tailwind CSS (CDN)](https://cdn.tailwindcss.com/) & [daisyUI 4](https://daisyui.com/)
- Google Fonts (`Plus Jakarta Sans` & `JetBrains Mono`)

---

## Cara Instalasi & Menjalankan

Aplikasi ini tidak memerlukan instalasi *package* atau *backend*.

> **Catatan:** Pastikan perangkat terhubung ke internet saat membuka aplikasi agar Tailwind CSS, daisyUI, dan font dari CDN dapat dimuat dengan sempurna.

### 1. Clone Repository

```bash
git clone https://github.com/Rynr615/tubes-pape.git
cd tubes-pape
```

### 2. Jalankan Aplikasi

Pilih salah satu cara berikut:

- **Cara Langsung:** Klik dua kali file `index.html` untuk membukanya di browser (Chrome, Edge, Firefox).
- **Menggunakan Local Server (disarankan):**
  - Dengan Python:
    ```bash
    python -m http.server 8000
    ```
    Lalu buka `http://localhost:8000` di browser.
  - Atau menggunakan ekstensi **Live Server** di VS Code (klik kanan `index.html` → *Open with Live Server*).

---

## Cara Menggunakan

1. **Isi Identitas Kelompok**: Masukkan nama kelompok, kelas, dan daftar anggota pada halaman awal.
2. **Pilih Level**: Buka **Mulai Bermain** atau **Pilih Level** untuk memilih misi yang tersedia.
3. **Susun Algoritma**:
   - Klik atau seret tombol perintah (`Atas`, `Bawah`, `Kiri`, `Kanan`, `Ulangi`) ke area **Urutan Program**.
   - Atur angka langkah/pengulangan menggunakan tombol `−` / `+` atau ketik langsung.
   - Untuk membuat perulangan bersarang, seret ikon pegangan `⠿` pada blok `Ulangi` ke dalam kotak anak blok `Ulangi` lainnya.
4. **Jalankan & Debug**: Tekan **Jalankan** untuk melihat pergerakan kapal pada peta `7×7`. Gunakan **Reset Posisi** jika ingin mengulang posisi kapal tanpa menghapus susunan blok.
5. **Lihat Rekap & Unduh Laporan**: Setelah menyelesaikan level (dan mengisi angket di akhir), buka menu **Rekap Hasil** untuk mencetak PDF atau mengunduh file `.csv`.

---

## Struktur Proyek

```text
.
├── index.html          # Halaman utama aplikasi
├── style.css           # Gaya papan grid, token, blok, dan cetak
├── script.js           # Data 8 level, logika game, editor blok, & ekspor
├── README.md           # Dokumentasi proyek
└── asset/
    └── images/
        ├── Boulder.png             # Aset karang (obstacle)
        ├── Chest.png               # Aset peti harta tertutup (tujuan)
        ├── Open(GoldLoot)16.png    # Aset peti harta terbuka
        └── Ship_full.png           # Aset kapal pemain
```

---

## Kredit Aset

Seluruh aset *pixel-art* pada peta menggunakan aset gratis dari itch.io:

- **Peti Harta** (`Chest.png`, `Open(GoldLoot)16.png`): https://otsoga.itch.io/free-treasure-chest
- **Kapal** (`Ship_full.png`): https://rishikiram.itch.io/ship-pixel-sprite
- **Batu / Karang** (`Boulder.png`): https://shrimpcat.itch.io/pixel-boulder-rock-with-grass
