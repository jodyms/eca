# Website Planning — Thank You for Being Part of My Life

> A little letter from my heart, for someone who once meant everything.

## 1. Project Overview

| Item | Detail |
|---|---|
| Nama proyek | Thank You for Being Part of My Life |
| Konsep | Premium Romantic Cinematic Storytelling |
| Tema | Romantic, Nostalgic & Bittersweet |
| Platform | Mobile-first responsive website |
| Bahasa | Indonesia dengan aksen bahasa Inggris |
| Target perangkat | Android, iPhone, tablet, desktop, browser WhatsApp |
| Status | Planning — menunggu foto dan informasi personal |

### Tujuan

Membangun sebuah website personal berbentuk surat cinta digital untuk menyampaikan rasa terima kasih kepada mantan pasangan, mengenang perjalanan hubungan, menyampaikan permintaan maaf, dan memberikan doa serta harapan terbaik untuk masa depannya.

Website bukan untuk menuntut pasangan kembali atau memberikan tekanan emosional, melainkan untuk menghargai kebahagiaan dan kenangan yang pernah tercipta.

### Prinsip pengalaman

- Romantis, elegan, hangat, personal, dan menyentuh.
- Mengalir seperti film pendek atau buku kenangan interaktif.
- Menggunakan foto asli yang nantinya dilampirkan oleh pengguna.
- Tidak mengandung iklan, navigasi rumit, atau elemen yang mengganggu.
- Memberikan kebebasan kepada penerima untuk membaca, melewati bagian, mematikan musik, atau menutup website kapan saja.

## 2. UI/UX Design Direction

### 2.1 Color Palette

| Warna | HEX | Penggunaan |
|---|---|---|
| Midnight | `#17131E` | Background utama |
| Plum | `#493445` | Background sekunder |
| Dusty Rose | `#B77C89` | Aksen, tombol, dekorasi |
| Soft Pink | `#E8C5BE` | Heading dan highlight |
| Cream | `#F8EFE5` | Surat dan galeri polaroid |

### 2.2 Typography

| Font | Penggunaan |
|---|---|
| Playfair Display | Judul dan heading romantis |
| Dancing Script | Kutipan, tanda tangan, aksen tulisan tangan |
| Poppins | Body text, tombol, caption |

### 2.3 Visual Style

- Cinematic photography dan gradient bernuansa malam, senja, serta dusty rose.
- Foto dengan frame polaroid, bayangan lembut, dan tekstur kertas vintage.
- Elemen amplop surat, bulan, bintang, dan partikel hati yang halus.
- Ruang kosong yang cukup agar pesan terasa intim dan mudah dibaca.
- Peralihan visual dari suasana malam yang melankolis menuju penutup yang lebih hangat dan damai.

### 2.4 Mobile-first Layout

- Desain utama untuk viewport 320–430 px, responsif pada layar lebih besar.
- Vertical scrolling dengan chapter yang mengalir secara natural.
- Opening dan ending menggunakan tinggi layar dinamis (`100svh`), sementara bagian surat dapat memanjang mengikuti isi.
- Body text minimal 16 px, line-height sekitar 1.7.
- Tombol dengan area sentuh minimal 44 × 44 px.
- Galeri mendukung swipe dan navigasi tombol.
- Musik dapat dikontrol melalui tombol kecil yang mudah dijangkau.
- Perhatikan safe area pada iPhone, kontras teks, dan tidak ada horizontal overflow.
- Pada desktop, konten utama tetap memiliki lebar baca yang nyaman.

## 3. Storyboard & Content Structure

Website terdiri dari 10 chapter dalam satu halaman, dengan transisi emosional yang lembut.

### Chapter 01 — The Beginning

**Tujuan:** Memberikan kesan pertama yang intim dan mengundang penerima membuka surat.

**Visual:** Langit malam, amplop tertutup, partikel bintang, dan animasi membuka surat.

**Heading:** Thank You for Being Part of My Life.

**Copywriting:**

> Tidak semua cerita indah harus berakhir dengan bersama. Beberapa cukup menjadi kenangan yang akan selalu memiliki tempat di hati.
>
> Aku membuat ini bukan untuk memintamu kembali, tetapi karena ada sesuatu yang ingin kusampaikan dari lubuk hatiku.

**CTA:** Buka Surat Ini ♡

**Interaksi:** Setelah tombol ditekan, amplop terbuka dan perjalanan dimulai. Musik boleh dimulai melalui interaksi tersebut apabila penerima memilih mengaktifkannya.

### Chapter 02 — How It All Started

**Tujuan:** Mengingat kembali awal perkenalan.

**Visual:** Foto awal pertemuan atau foto paling awal yang tersedia, dengan tanggal apabila diketahui.

**Copywriting:**

> Dari sekian banyak manusia di dunia ini, aku bersyukur semesta pernah mempertemukan kita.
>
> Saat itu aku belum tahu bahwa seseorang yang baru hadir akan menjadi bagian dari begitu banyak kenangan yang berarti.

**Data:** `[TANGGAL_PERTAMA_BERTEMU]`, `[CERITA_AWAL_PERTEMUAN]`, `[FOTO_AWAL]`.

### Chapter 03 — Our Beautiful Memories

**Tujuan:** Menampilkan momen-momen bahagia bersama.

**Visual:** Galeri polaroid, slideshow opsional, dan timeline kenangan.

**Copywriting:**

> Jika waktu bisa diputar kembali, ada beberapa hari bersamamu yang ingin aku rasakan sekali lagi.
>
> Mungkin bagi dunia ini hanyalah foto biasa, tetapi bagiku, di dalamnya tersimpan kebahagiaan yang pernah nyata.

**Interaksi:** Swipe foto, buka foto untuk melihat lebih besar, tampilkan caption dan tanggal jika tersedia.

### Chapter 04 — The Little Things I Miss

**Tujuan:** Menghargai hal-hal sederhana yang pernah membuat hubungan terasa istimewa.

**Visual:** Foto candid, percakapan, perjalanan, makanan, atau aktivitas sehari-hari yang benar-benar pernah dilakukan bersama.

**Copywriting:**

> Aku rindu percakapan sederhana kita, tawamu, perhatian kecilmu, dan caramu membuat hari yang biasa terasa begitu istimewa.
>
> Terkadang bukan momen besar yang paling melekat, melainkan hal-hal kecil yang dulu terasa begitu biasa.

### Chapter 05 — Thank You for Everything

**Tujuan:** Menyampaikan rasa terima kasih atas kehadiran dan pengalaman bersama.

**Visual:** Foto favorit dengan pencahayaan hangat dan tipografi minimalis.

**Copywriting:**

> Terima kasih karena pernah memilihku, mempercayaiku, dan menjadikanku seseorang yang berarti dalam hidupmu.
>
> Terima kasih untuk waktu, perhatian, kesabaran, tawa, dan setiap kebahagiaan yang pernah kita bagi. Semua itu akan selalu memiliki tempat tersendiri dalam kenanganku.

### Chapter 06 — I'm Sorry

**Tujuan:** Menyampaikan permintaan maaf dengan tulus, tanpa menyalahkan atau meminta balasan.

**Visual:** Warna malam, efek hujan atau partikel lembut, fokus pada teks.

**Copywriting:**

> Maaf untuk setiap air mata yang pernah jatuh karenaku, untuk setiap kata yang menyakitimu, dan untuk segala hal yang belum mampu aku lakukan dengan baik.
>
> Aku tidak dapat mengubah apa yang telah terjadi, tetapi aku ingin belajar darinya dan menjadi pribadi yang lebih baik.

### Chapter 07 — Things I Never Said

**Tujuan:** Mengungkapkan perasaan yang belum sempat disampaikan.

**Visual:** Kertas surat, tulisan tangan sebagai aksen, dan animasi kemunculan teks.

**Copywriting:**

> Mungkin aku tidak selalu pandai menunjukkan betapa berharganya dirimu. Namun kehadiranmu pernah menjadi salah satu hal terindah dalam hidupku.
>
> Ada begitu banyak hal yang mungkin tidak pernah terucapkan dengan baik. Salah satunya adalah betapa bersyukurnya aku karena pernah mengenalmu.

### Chapter 08 — My Wishes for You

**Tujuan:** Memberikan harapan yang tulus untuk masa depannya.

**Visual:** Cahaya matahari terbit, bunga, warna cream dan pink yang hangat.

**Copywriting:**

> Semoga dunia memperlakukanmu dengan lembut. Semoga kamu menemukan kebahagiaan yang selama ini kamu cari, meskipun kebahagiaan itu bukan lagi bersamaku.
>
> Semoga langkahmu selalu dimudahkan, impianmu satu per satu menjadi nyata, dan hatimu menemukan ketenangan yang layak kamu dapatkan.

### Chapter 09 — One Last Letter

**Tujuan:** Menjadi puncak emosional website melalui surat utama yang utuh.

**Visual:** Surat digital pada kertas cream, tipografi elegan, ornamen minimalis, tanda tangan personal.

**Isi:** Lihat bagian 4.

### Chapter 10 — Until We Meet Again

**Tujuan:** Menutup perjalanan dengan rasa syukur dan ketenangan.

**Visual:** Foto kenangan terbaik yang disetujui, langit senja menuju malam, animasi bintang dan fade-in.

**Copywriting:**

> Jika suatu hari kamu mengingatku, semoga yang kamu ingat bukan hanya bagaimana kita berakhir, tetapi juga betapa bahagianya kita ketika semuanya dimulai.
>
> Terima kasih telah menjadi bagian dari ceritaku. Semoga hidup memberimu banyak alasan untuk tersenyum.

**Closing:** Be happy, even if it's without me. ♡

**CTA:** Baca Kembali / Selesai Membaca.

## 4. Main Love Letter — One Last Letter

**Untuk seseorang yang pernah menjadi rumah bagiku,**

Aku tidak tahu bagaimana perasaanmu ketika membaca ini. Namun, ada beberapa hal yang ingin kusampaikan, sebelum waktu membawa kita semakin jauh ke kehidupan masing-masing.

Terima kasih sudah pernah hadir dalam hidupku. Terima kasih sudah mengizinkanku mengenalmu, mencintaimu, dan merasakan bagaimana indahnya memiliki seseorang yang begitu berarti.

Bersamamu, aku belajar bahwa kebahagiaan tidak selalu datang dari sesuatu yang besar. Terkadang, kebahagiaan itu sesederhana melihat namamu muncul di layar ponselku, mendengar suaramu, melihat tawamu, atau mengetahui bahwa ada seseorang yang menunggu kabarku.

Jika pada akhirnya cerita kita tidak berjalan seperti yang pernah kita impikan, aku tetap tidak menyesali pertemuan kita.

Jika aku diberi kesempatan untuk kembali ke hari pertama kita bertemu, dengan mengetahui bagaimana semuanya akan berakhir, aku rasa aku tetap akan bersyukur dipertemukan denganmu.

Maaf jika selama bersamaku, ada bagian dari hatimu yang terluka. Maaf jika aku belum mampu menjadi seseorang yang kamu harapkan.

Aku mungkin tidak lagi menjadi orang yang menemanimu menjalani hari, tidak lagi menjadi orang pertama yang mendengar ceritamu, dan tidak lagi menjadi bagian dari rencana masa depanmu.

Namun, aku akan tetap menghargai setiap kenangan yang pernah kita ciptakan.

Aku membuat ini bukan untuk memintamu kembali. Aku hanya ingin kamu tahu bahwa kehadiranmu pernah begitu berarti. Kamu tidak perlu membalas surat ini.

Semoga setelah ini kamu lebih banyak tersenyum, lebih banyak tertawa, dan menemukan kebahagiaan yang kamu inginkan.

Jika suatu hari nanti jalan kita kembali bersinggungan, semoga kita bisa saling tersenyum tanpa menyimpan luka.

Dan jika ternyata ini adalah akhir dari cerita kita, izinkan aku mengucapkan satu hal terakhir.

**Terima kasih sudah pernah menjadi bagian terindah dari perjalanan hidupku.**

*Be happy, even if it's without me.*

With love, always. ♡

`[NAMA_PENGIRIM]`

## 5. Features & Priorities

| Fitur | Deskripsi | Prioritas |
|---|---|---|
| Opening Envelope | Animasi membuka amplop surat | P0 |
| Responsive Layout | Tampilan mobile-first | P0 |
| Chapter Storytelling | Sepuluh bagian cerita | P0 |
| Memory Gallery | Swipe foto dan caption personal | P0 |
| Main Love Letter | Surat utama yang nyaman dibaca | P0 |
| Background Music | Audio pilihan pengguna, dengan persetujuan pemutaran | P1 |
| Music Control | Play, pause, mute | P1 |
| Scroll Animation | Fade-in dan transisi lembut | P1 |
| Photo Slideshow | Pergantian foto dengan kontrol pause | P1 |
| Relationship Timeline | Perjalanan hubungan jika tanggal tersedia | P1 |
| Cinematic Ending | Penutup yang hangat | P1 |
| Floating Hearts & Stars | Dekorasi animasi ringan | P2 |
| Memory Counter | Durasi hubungan jika tanggal diketahui | P2 |
| Typing Animation | Efek teks pendek, bukan seluruh surat | P2 |
| Secret Message | Pesan tambahan opsional | P2 |
| Private Access | Proteksi akses jika website memuat foto pribadi | P0 untuk publikasi privat |
| PWA | Pengalaman menyerupai aplikasi, jika diperlukan | P2 |

P0 = wajib; P1 = peningkatan pengalaman; P2 = opsional.

## 6. Photo & Audio Asset Planning

### Foto

- Rekomendasi 10–30 foto; jumlah dapat disesuaikan.
- Foto asli tidak diganti dengan foto pasangan stok atau foto AI.
- Pertahankan rasio dan kualitas asli; gunakan crop yang tidak memotong wajah secara tidak sengaja.
- Kompres ke WebP atau AVIF sesuai kebutuhan, hapus metadata lokasi (EXIF), gunakan lazy loading pada galeri.
- Foto yang belum tersedia menggunakan placeholder yang jelas dan tidak dipublikasikan sebagai kenangan nyata.
- Gunakan foto yang layak dibagikan dan hindari foto sensitif tanpa persetujuan.

| Asset | Penempatan | Status |
|---|---|---|
| `cover.webp` | Opening atau foto utama | Menunggu foto |
| `first-meeting.webp` | Chapter 02 | Menunggu foto |
| `memory-01.webp` dan seterusnya | Chapter 03 | Menunggu foto |
| `little-things.webp` | Chapter 04 | Menunggu foto |
| `favorite.webp` | Chapter 05 | Menunggu foto |
| `ending.webp` | Chapter 10 | Menunggu foto |
| `background.mp3` | Musik latar | Menunggu pilihan lagu berizin |

### Audio

- Musik instrumental piano romantis atau lagu kenangan yang memiliki izin penggunaan yang sesuai.
- Tidak memaksa autoplay sebelum interaksi pengguna.
- Sediakan play/pause/mute dan ingat preferensi musik jika memungkinkan.
- Website tetap nyaman digunakan tanpa musik.

## 7. Technical Architecture

| Teknologi | Kegunaan |
|---|---|
| React + Vite | Frontend dan build tooling |
| Tailwind CSS | Styling dan responsive layout |
| Framer Motion / Motion | Animasi dan transisi |
| Swiper JS | Galeri swipe dan slideshow |
| HTML5 Audio | Pemutaran musik |
| Local Storage | Preferensi audio non-sensitif |
| Vercel / Netlify | Opsi hosting, dengan proteksi akses yang sesuai |
| PWA | Opsional, bila diperlukan |

Tidak memerlukan database untuk versi statis. Jika akses privat diperlukan, tambahkan autentikasi atau proteksi server/hosting yang juga melindungi file media, bukan hanya password di frontend.

### Proposed Directory Structure

```text
thank-you-website/
├── public/
│   ├── images/
│   ├── audio/
│   └── icons/
├── src/
│   ├── components/
│   │   ├── Envelope.jsx
│   │   ├── Chapter.jsx
│   │   ├── MusicPlayer.jsx
│   │   ├── PhotoGallery.jsx
│   │   ├── Timeline.jsx
│   │   └── FloatingParticles.jsx
│   ├── sections/
│   │   ├── Opening.jsx
│   │   ├── Beginning.jsx
│   │   ├── Memories.jsx
│   │   ├── LittleThings.jsx
│   │   ├── Gratitude.jsx
│   │   ├── Apology.jsx
│   │   ├── UnspokenWords.jsx
│   │   ├── Wishes.jsx
│   │   ├── LastLetter.jsx
│   │   └── Ending.jsx
│   ├── data/
│   │   └── story.js
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

Catatan: Struktur di atas adalah rancangan awal. Media pribadi harus ditempatkan pada penyimpanan yang dilindungi jika website diterbitkan secara privat.

## 8. Development Roadmap

| Tahap | Pekerjaan | Deliverable |
|---|---|---|
| 1. Preparation | Kumpulkan foto, nama, tanggal, dan cerita | Asset dan konten terverifikasi |
| 2. UI/UX Design | Rancang layout, storyboard, warna, dan tipografi | Desain mobile |
| 3. Development | Bangun komponen, chapter, dan navigasi | Website fungsional |
| 4. Personalization | Masukkan foto asli, caption, surat, dan tanggal | Website personal |
| 5. Animation & Audio | Tambahkan transisi, galeri, dan kontrol musik | Pengalaman cinematic |
| 6. Testing | Uji mobile, performa, aksesibilitas, dan privasi | Website siap rilis |
| 7. Deployment | Konfigurasi akses, hosting, dan pengujian link | Link website siap dibagikan |

## 9. Testing & Acceptance Criteria

- [ ] Semua 10 chapter dapat diakses dan dibaca.
- [ ] Layout tidak mengalami overflow horizontal pada layar 320–430 px.
- [ ] Diuji pada Safari iOS, Chrome Android, dan browser bawaan WhatsApp jika tersedia.
- [ ] Galeri dapat digeser dan foto dapat diperbesar serta ditutup.
- [ ] Foto tidak terdistorsi; tidak ada foto rusak atau placeholder yang tidak disengaja.
- [ ] Musik tidak diputar paksa dan kontrol berfungsi.
- [ ] Animasi tidak menghalangi pembacaan; dukung `prefers-reduced-motion`.
- [ ] Kontras teks memadai dan tombol nyaman disentuh.
- [ ] Target LCP ≤ 2,5 detik dalam kondisi pengujian mobile yang wajar; ukur setelah aset final tersedia.
- [ ] Nama, tanggal, caption, dan surat telah diperiksa pengguna.
- [ ] Akses file pribadi terlindungi jika memilih publikasi privat; `noindex` bukan pengganti autentikasi.
- [ ] Link final dapat dibuka oleh penerima yang berwenang.

## 10. Personalization Checklist

- [ ] Nama atau panggilan mantan pasangan.
- [ ] Nama atau panggilan pengirim.
- [ ] Tanggal pertama berkenalan (opsional).
- [ ] Tanggal mulai hubungan (opsional).
- [ ] Tanggal berakhirnya hubungan (opsional).
- [ ] Foto-foto kenangan.
- [ ] Foto yang paling berkesan.
- [ ] Lagu favorit atau lagu kenangan (opsional).
- [ ] Cerita awal pertemuan.
- [ ] Kenangan paling membahagiakan.
- [ ] Hal-hal yang dirindukan.
- [ ] Permintaan maaf yang ingin disampaikan.
- [ ] Pesan yang belum sempat diucapkan.
- [ ] Doa dan harapan terakhir.
- [ ] Pilihan akses privat atau publikasi dengan persetujuan yang sesuai.

Tidak semua data wajib tersedia. Jangan mengarang nama, tanggal, aktivitas, maupun kenangan yang belum diberikan.

## 11. Expected Final Result

Sebuah website personal yang dapat dibuka melalui satu link di perangkat mobile, dengan pengalaman visual menyerupai film pendek romantis: mulai dari membuka amplop, mengunjungi galeri kenangan, membaca ucapan terima kasih dan permintaan maaf, hingga menutup perjalanan dengan sebuah surat terakhir.

Website diharapkan tidak hanya indah ketika dilihat, tetapi juga bermakna ketika dibaca hingga halaman terakhir.

## 12. Current Status & Assumptions

- Dokumen ini merupakan planning, bukan website yang sudah diimplementasikan.
- Judul, warna, teknologi, pembagian chapter, dan copywriting adalah usulan awal yang dapat disesuaikan.
- Foto, lagu, nama, tanggal, dan cerita asli belum diberikan.
- Seluruh copywriting perlu ditinjau agar sesuai dengan pengalaman hubungan yang sebenarnya.
- Hosting, proteksi akses, dan pengujian perangkat belum dilakukan.

---

*Made with love, for someone who once meant everything.* ♡
