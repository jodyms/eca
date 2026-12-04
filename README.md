# surat tuk eca

Website surat digital dengan sepuluh bab. Dibangun dengan React, Vite, Tailwind CSS, Motion, dan Swiper.

## Jalankan secara lokal

```sh
npm ci
npm run dev
```

Buka URL lokal yang ditampilkan Vite. Untuk memeriksa hasil produksi, jalankan `npm run build` lalu `npm run preview`. Hasil build tersimpan di `dist/`.

## Deploy ke Vercel

1. Masuk ke [Vercel New Project](https://vercel.com/new) dengan GitHub, lalu pilih **Import** pada repo `jodyms/eca`. Jika repo belum muncul, beri aplikasi Vercel akses ke repo tersebut di pengaturan GitHub.
2. Isi **Project Name** sesuai keinginan, misalnya `surat-tuk-eca`. Gunakan root repo `./` dan branch produksi `main`. Kosongkan **Environment Variables**.
3. Klik **Deploy**. [`vercel.json`](vercel.json) menetapkan preset **Vite**, perintah instalasi `npm ci --include=dev`, perintah build `npm run build`, dan output `dist`. [`package.json`](package.json) menetapkan Node.js 24.x.
4. Saat deployment berstatus **Ready**, buka URL produksi yang ditampilkan Vercel. Coba buka surat, geser galeri, dan putar musik dari ponsel. Push berikutnya ke `main` akan memperbarui deployment produksi.

## Personalisasi

- Ubah isi bab, nama, tanggal pertemuan, dan caption di [`src/data/story.js`](src/data/story.js). Kolom personal terisi hanya jika datanya tersedia. Isi `relationshipTimeline` dengan entri `{ date, title, description }` jika tanggal perjalanan hubungan telah dikonfirmasi.
- Tanggal di galeri mengikuti nama file foto.
- Foto yang digunakan disimpan sebagai WebP di `public/images/` tanpa metadata lokasi. Galeri memuat versi ringan dan membuka foto resolusi lebih tinggi saat dipilih. Folder `foto/` berisi lampiran asli dan dikecualikan dari build.
- Musik latar menggunakan `Sadrah.mp3` dan mencoba diputar saat halaman dimuat. Jika browser memblokir autoplay, musik mulai saat **Buka Surat Ini** ditekan. Tombol **Musik** tetap tersedia untuk memutar, menjeda, dan mengatur suara. Untuk mengganti lagu, simpan berkas di `public/audio/` dan atur `personal.music` ke jalur relatifnya. Kosongkan `personal.music` untuk menyembunyikan kontrol musik.

## Akses sebelum dibagikan

Untuk deployment privat, aktifkan proteksi akses di Vercel dan uji halaman serta URL aset media dari sesi penyamaran. Proteksi itu berlaku pada deployment Vercel. Kode dan aset yang tersimpan di repo GitHub publik tetap dapat diakses melalui GitHub.
