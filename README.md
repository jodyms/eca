# surat tuk eca

Website surat digital dengan sepuluh bab. Dibangun dengan React, Vite, Tailwind CSS, Motion, dan Swiper.

## Jalankan secara lokal

```sh
npm ci
npm run dev
```

Buka URL lokal yang ditampilkan Vite. Untuk memeriksa hasil produksi, jalankan `npm run build` lalu `npm run preview`. Hasil build tersimpan di `dist/`.

## Personalisasi

- Ubah isi bab, nama, tanggal pertemuan, dan caption di [`src/data/story.js`](src/data/story.js). Kolom personal terisi hanya jika datanya tersedia. Isi `relationshipTimeline` dengan entri `{ date, title, description }` jika tanggal perjalanan hubungan telah dikonfirmasi.
- Tanggal di galeri mengikuti nama file foto.
- Foto yang digunakan disimpan sebagai WebP di `public/images/` tanpa metadata lokasi. Galeri memuat versi ringan dan membuka foto resolusi lebih tinggi saat dipilih. Folder `foto/` berisi lampiran asli dan dikecualikan dari build.
- Musik latar menggunakan `Sadrah.mp3` dan mencoba diputar saat halaman dimuat. Jika browser memblokir autoplay, musik mulai saat **Buka Surat Ini** ditekan. Tombol **Musik** tetap tersedia untuk memutar, menjeda, dan mengatur suara. Untuk mengganti lagu, simpan berkas di `public/audio/` dan atur `personal.music` ke jalur relatifnya. Kosongkan `personal.music` untuk menyembunyikan kontrol musik.

## Akses sebelum dibagikan

Build ini siap ditinjau secara lokal. Jika menerbitkannya, aktifkan autentikasi di hosting sebelum mengunggah `dist/`. Pastikan penerima mendapat akses dan proteksi berlaku pada halaman, aset gambar, serta aset audio. Uji dari sesi browser yang sudah masuk dan sesi penyamaran. Tinjau kembali surat, pilihan foto, dan caption sebelum membagikan tautannya.
