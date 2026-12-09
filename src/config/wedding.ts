// Semua data undangan ada di sini. Ganti isinya, komponen tidak perlu disentuh.
export const wedding = {
  groom: { nickname: "Regi", fullName: "Andrian Reginald", parents: "Putra dari Bpk. Suhana & Ibu Tiwi", photo: "/couple/groom.jpeg" },
  bride: { nickname: "Upi", fullName: "Lutfi Latipah", parents: "Putri dari Bpk. M. Ade Sopian & Ibu Siti Nur Hasanah", photo: "/couple/bride.jpeg" },
  // Format ISO dengan zona waktu WIB (+07:00)
  date: "2026-12-20T08:00:00+07:00",
  endDate: "2026-12-20T13:00:00+07:00",
  dateLabel: "Ahad, 20 Desember 2026",
  venue: {
    name: "Gedung Serbaguna Contoh",
    address: "Jl. Sariwangi Kp. Lembur Tengah No. 11 Rt 02/Rw 05 Desa Sariwangi Kec. Parongpong Kab. Bandung barat, Jawa Barat",
    lat: -6.869648922320592,
    lng: 107.56845071647824,
    mapsUrl: "https://maps.app.goo.gl/C3QRQfSFDw3c5AJ5A",
  },
  story: [
    { year: "2019", title: "Pertama Bertemu", text: "Kami bertemu di sebuah acara kampus. Awalnya hanya saling sapa." },
    { year: "2022", title: "Memulai Perjalanan", text: "Setelah bertahun-tahun berteman, kami memutuskan berjalan bersama." },
    { year: "2026", title: "Lamaran", text: "Dengan restu keluarga, kami melangkah ke jenjang yang lebih serius." },
  ],
  rundown: [
    { time: "08:00", title: "Akad Nikah", note: "Dimohon hadir tepat waktu" },
    { time: "11:00", title: "Resepsi", note: "Ramah tamah dan makan siang" },
    { time: "13:00", title: "Selesai", note: "Terima kasih atas doa restunya" },
  ],
  gallery: ["/gallery/g1.jpeg", "/gallery/g2.jpeg", "/gallery/g3.jpeg", "/gallery/g4.jpeg", "/gallery/g5.jpeg", "/gallery/g6.jpeg"],
  gift: {
    note: "Doa restu Anda adalah hadiah terbaik bagi kami. Namun jika ingin memberikan tanda kasih, dapat melalui:",
    accounts: [
      { bank: "BCA", number: "1393999326", holder: "LUTFI LATIPAH" },
    ],
    qris: "/qris.png" as string | null, // contoh: "/qris.png" (taruh gambar di public/qris.png)
  },
  music: "/audio/music.mp3", // taruh file lagu di public/audio/music.mp3
};

export const coupleTitle = `${wedding.groom.nickname} & ${wedding.bride.nickname}`;
