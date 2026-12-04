export const personal = {
  recipient: 'Desya Amanda Zainal',
  sender: '',
  firstMeeting: '',
  beginningStory: '',
  relationshipTimeline: [],
  music: 'audio/sadrah.mp3',
};

export function media(path) {
  return import.meta.env.BASE_URL + path;
}

export function photo(name) {
  return media(`images/${name}.webp`);
}

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(date) {
  return dateFormatter.format(new Date(date));
}

export const story = {
  opening: [
    'Tidak semua cerita indah harus berakhir dengan bersama. Beberapa cukup menjadi kenangan yang akan selalu memiliki tempat di hati.',
    'Aku membuat ini bukan untuk memintamu kembali, tetapi karena ada sesuatu yang ingin kusampaikan dari lubuk hatiku.',
  ],
  beginning: [
    'Dari sekian banyak manusia di dunia ini, aku bersyukur semesta pernah mempertemukan kita.',
    'Saat itu aku belum tahu bahwa seseorang yang baru hadir akan menjadi bagian dari begitu banyak kenangan yang berarti.',
  ],
  memories: [
    'Jika waktu bisa diputar kembali, ada beberapa hari bersamamu yang ingin aku rasakan sekali lagi.',
    'Mungkin bagi dunia ini hanyalah foto biasa, tetapi bagiku, di dalamnya tersimpan kebahagiaan yang pernah nyata.',
  ],
  littleThings: [
    'Aku rindu percakapan sederhana kita, tawamu, perhatian kecilmu, dan caramu membuat hari yang biasa terasa begitu istimewa.',
    'Terkadang bukan momen besar yang paling melekat, melainkan hal-hal kecil yang dulu terasa begitu biasa.',
  ],
  gratitude: [
    'Terima kasih karena pernah memilihku, mempercayaiku, dan menjadikanku seseorang yang berarti dalam hidupmu.',
    'Terima kasih untuk waktu, perhatian, kesabaran, tawa, dan setiap kebahagiaan yang pernah kita bagi. Semua itu akan selalu memiliki tempat tersendiri dalam kenanganku.',
  ],
  apology: [
    'Maaf untuk setiap air mata yang pernah jatuh karenaku, untuk setiap kata yang menyakitimu, dan untuk segala hal yang belum mampu aku lakukan dengan baik.',
    'Aku tidak dapat mengubah apa yang telah terjadi, tetapi aku ingin belajar darinya dan menjadi pribadi yang lebih baik.',
  ],
  unspoken: [
    'Mungkin aku tidak selalu pandai menunjukkan betapa berharganya dirimu. Namun kehadiranmu pernah menjadi salah satu hal terindah dalam hidupku.',
    'Ada begitu banyak hal yang mungkin tidak pernah terucapkan dengan baik. Salah satunya adalah betapa bersyukurnya aku karena pernah mengenalmu.',
  ],
  wishes: [
    'Semoga dunia memperlakukanmu dengan lembut. Semoga kamu menemukan kebahagiaan yang selama ini kamu cari, meskipun kebahagiaan itu bukan lagi bersamaku.',
    'Semoga langkahmu selalu dimudahkan, impianmu satu per satu menjadi nyata, dan hatimu menemukan ketenangan yang layak kamu dapatkan.',
  ],
  letter: {
    salutation: 'Haloo, Ca.',
    paragraphs: [
      'Aku bersyukur banget bisa ketemu kamu. Makasih yaa, udah datang ke kehidupan aku, udah memberikan banyak warna, kebahagiaan, dan kenangan yang mungkin bakal selalu aku inget. Sebenernya, aku sendiri gak pernah nyangka kalau pada akhirnya aku bisa dipertemukan sama kamu, dari sekian banyak orang yang ada di dunia ini.',
      'Jujur, dari awal aku deket sama kamu, aku emang udah punya rasa sama kamu. Aku juga gak tau kenapa perasaan itu bisa muncul begitu aja. Tapi setiap kali aku mandang kamu, setiap kali aku denger suara kamu, setiap kali aku liat kamu senyum, rasanya aku selalu punya alasan baru buat makin suka sama kamu.',
      'Lucunya, sampai sekarang pun aku masih ngerasain hal yang sama. Aku gak tau perasaan ini bakal bertahan sampai kapan. Aku juga gak tau kapan aku bisa berhenti merasakan semua ini. Meskipun sekarang kita udah gak bareng lagi, ternyata rasa sayang aku ke kamu gak ikut hilang begitu aja.',
      'Mungkin selama ini kamu ngeliat aku sebagai seseorang yang cuek, yang kurang peka, atau bahkan seseorang yang gak terlalu peduli sama kamu. Tapi di balik semua sikap aku itu, ada banyak hal tentang kamu yang selalu aku pikirin. Aku sering bertanya-tanya, kamu lagi apa, gimana hari kamu, kamu udah makan atau belum, kamu lagi bahagia atau justru lagi capek sama keadaan.',
      'Aku mungkin gak selalu bisa menunjukkan rasa sayang aku dengan cara yang kamu inginkan, tapi bukan berarti rasa sayang itu gak ada. Ada banyak perasaan yang ternyata gak berhasil aku tunjukin dengan baik.',
      'Aku juga mau minta maaf yaa, Ca.',
      'Maaf kalau selama ini aku masih jauh dari ekspektasi kamu. Maaf kalau aku kurang peka, kurang perhatian, kurang dalam hal *act of service*, dan masih punya banyak kekurangan yang mungkin bikin kamu kecewa. Maaf kalau aku belum bisa memenuhi apa yang kamu inginkan dan belum bisa menjadi pasangan yang kamu harapkan.',
      'Maaf kalau ada saat-saat di mana kamu merasa sendirian, padahal seharusnya aku bisa ada di samping kamu. Maaf kalau ada perhatian yang seharusnya kamu dapatkan, tapi justru gak aku berikan. Maaf juga untuk setiap sikap dan perkataan aku yang mungkin tanpa sadar pernah menyakiti hati kamu.',
      'Kalau ada satu hal yang aku sesali, mungkin itu adalah karena aku belum cukup baik dalam menunjukkan betapa berharganya kamu buat aku ketika kita masih punya kesempatan untuk bersama.',
      'Aku sadar, rasa sayang aja terkadang gak cukup. Ada perhatian, usaha, pengertian, dan tindakan yang seharusnya berjalan beriringan. Sayangnya, mungkin ada banyak hal yang baru benar-benar aku pahami setelah kita gak lagi bersama.',
      'Tapi satu hal yang perlu kamu tau, Ca. Aku gak pernah menyesal udah kenal sama kamu. Aku gak pernah menyesal udah punya perasaan sama kamu, dan aku gak pernah menyesal atas waktu yang pernah kita habiskan bersama.',
      'Kalaupun aku bisa kembali ke hari pertama aku kenal kamu, aku rasa aku akan tetap memilih untuk mengenal kamu, meskipun aku udah tau bagaimana cerita kita akan berakhir. Karena buat aku, kebahagiaan yang pernah kamu kasih terlalu berharga untuk aku sesali hanya karena pada akhirnya kita gak lagi bersama.',
      'Makasih udah pernah menjadi alasan aku tersenyum. Makasih udah pernah menjadi seseorang yang selalu aku tunggu kabarnya. Makasih udah mengizinkan aku menjadi bagian dari kehidupan kamu, meskipun ternyata aku gak bisa menjadi bagian dari seluruh perjalanan hidup kamu.',
      'Selama hati aku masih memiliki rasa ini, aku akan tetap sayang sama kamu, Ca. Selama aku masih mampu, aku akan tetap mengusahakan apa yang bisa aku usahakan untuk kamu, selama kamu juga merasa nyaman dengan kehadiran aku.',
      'Aku gak menulis semua ini untuk memaksa kamu kembali, ataupun membuat kamu merasa harus membalas perasaan aku. Aku cuma pengen kamu tau bahwa ada seseorang di sini yang benar-benar bersyukur pernah memiliki kesempatan untuk mengenal dan menyayangi kamu.',
      'Aku gak tau ke depannya semesta punya rencana apa buat kita. Apakah suatu hari nanti jalan kita akan kembali bertemu, atau justru kita akan semakin jauh dan menjalani kehidupan masing-masing.',
      'Tapi apa pun yang terjadi nanti, aku selalu berharap kamu bahagia. Aku berharap semua hal yang kamu impikan bisa tercapai. Aku berharap kamu selalu dikelilingi orang-orang baik, diberikan kesehatan, dan mendapatkan kasih sayang yang pantas kamu terima.',
      'Kalau suatu hari nanti kamu merasa dunia terlalu berat, semoga kamu selalu menemukan tempat yang membuat kamu merasa aman dan tenang.',
      'Dan kalau suatu hari nanti kamu mengingat aku, aku harap kamu gak cuma mengingat semua kekurangan dan kesalahan aku, tapi juga mengingat bahwa kita pernah tertawa, pernah bahagia, dan pernah saling menyayangi dengan cara kita masing-masing.',
      'Jaga diri baik-baik yaa, Ca. Jangan lupa makan, jangan terlalu memaksakan diri, jangan lupa istirahat, dan jangan lupa buat selalu menyayangi diri kamu sendiri.',
      'Aku mungkin udah gak punya kesempatan yang sama untuk menjaga dan menemani kamu seperti dulu. Tapi doa-doa baik aku akan selalu menyertai perjalanan kamu.',
      'Aku selalu ada di sini, Ca. Bukan untuk menahan langkah kamu, bukan juga untuk menghalangi kebahagiaan kamu, tapi sebagai seseorang yang akan selalu menghargai kehadiran kamu di dalam cerita hidup aku.',
      'Terima kasih udah datang.\nTerima kasih udah pernah bertahan.\nTerima kasih udah memberikan aku kesempatan untuk menyayangi kamu.',
      'Dan terima kasih udah menjadi kamu, seseorang yang tanpa sadar berhasil mengambil tempat yang begitu istimewa di hati aku.',
      'Kalau pada akhirnya kita memang gak ditakdirkan untuk memiliki satu sama lain, setidaknya aku pernah diberikan kesempatan untuk mengenal seseorang seindah kamu.',
    ],
    closing: 'Aku sayang kamu, Ca. Dulu, sekarang, dan entah sampai kapan. ♡',
  },
  ending: [
    'Jika suatu hari kamu mengingatku, semoga yang kamu ingat bukan hanya bagaimana kita berakhir, tetapi juga betapa bahagianya kita ketika semuanya dimulai.',
    'Terima kasih telah menjadi bagian dari ceritaku. Semoga hidup memberimu banyak alasan untuk tersenyum.',
  ],
};

export const memories = [
  { date: '2026-10-21', caption: 'Di seberang meja', alt: 'Potret di depan dinding bata dengan minuman di atas meja', position: '50% 47%' },
  { date: '2026-10-24', caption: 'Sore di meja makan', alt: 'Potret di bangku kayu dengan dedaunan di latar', position: '28% 50%' },
  { date: '2026-10-24', caption: 'Cahaya malam', alt: 'Foto berdua di bawah lampu malam', position: '80% 50%' },
  { date: '2026-10-25', caption: 'Sajian di atas meja', alt: 'Potret dengan beberapa piring makanan di meja', position: '50% 45%' },
  { date: '2026-10-28', caption: 'Di sela aktivitas', alt: 'Potret seseorang yang sedang melihat layar laptop', position: '50% 40%' },
  { date: '2026-10-28', caption: 'Di bawah bunga ungu', alt: 'Potret di taman dengan bunga ungu yang rimbun', position: '50% 56%' },
  { date: '2026-10-30', caption: 'Buket ungu', alt: 'Buket bunga ungu dengan pembungkus abu-abu' },
  { date: '2026-10-31', caption: 'Segelas minuman hijau', alt: 'Foto berdua dengan dua gelas minuman', position: '56% 50%' },
  { date: '2026-11-01', caption: 'Senyum di tengah hari', alt: 'Potret seseorang yang tersenyum di dekat meja', position: '59% 35%' },
  { date: '2026-11-05', caption: 'Semangkuk makan malam', alt: 'Potret sedang makan dari mangkuk kuning', position: '50% 45%' },
  { date: '2026-11-06', caption: 'Dua wajah, satu bingkai', alt: 'Foto berdua dalam jarak dekat' },
  { date: '2026-11-06', caption: 'Salam kecil ke kamera', alt: 'Potret membuat tanda damai di depan semangkuk makanan', position: '46% 50%' },
  { date: '2026-11-06', caption: 'Berdua di malam hari', alt: 'Foto berdua di bawah struktur yang diterangi lampu' },
  { date: '2026-11-06', caption: 'Pantulan lampu di air', alt: 'Cahaya bangunan terpantul di permukaan air' },
  { date: '2026-11-06', caption: 'Di tepi air', alt: 'Potret di malam hari dengan lampu dan air di belakang', position: '50% 65%' },
  { date: '2026-11-10', caption: 'Dari balik layar laptop', alt: 'Suasana di kedai dengan laptop di bagian depan', position: '50% 53%' },
].map((entry, index) => ({
  ...entry,
  asset: `memory-${String(index + 1).padStart(2, '0')}`,
}));
