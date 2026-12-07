// Semua data undangan ada di sini. Ganti isinya, komponen tidak perlu disentuh.
const dummy = (seed: string, w = 800, h = 1000) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const wedding = {
  groom: { nickname: "Rizky", fullName: "Rizky Pratama", parents: "Putra dari Bpk. A & Ibu B", photo: dummy("groom", 600, 600) },
  bride: { nickname: "Nadya", fullName: "Nadya Safitri", parents: "Putri dari Bpk. C & Ibu D", photo: dummy("bride", 600, 600) },
  // Format ISO dengan zona waktu WIB (+07:00)
  date: "2026-12-20T08:00:00+07:00",
  endDate: "2026-12-20T13:00:00+07:00",
  dateLabel: "Ahad, 20 Desember 2026",
  venue: {
    name: "Gedung Serbaguna Contoh",
    address: "Jl. Contoh No. 1, Bandung, Jawa Barat",
    lat: -6.9175,
    lng: 107.6191,
    mapsUrl: "https://maps.google.com/?q=-6.9175,107.6191",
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
  gallery: ["g1", "g2", "g3", "g4", "g5", "g6"].map((s) => dummy(s)),
  gift: {
    note: "Doa restu Anda adalah hadiah terbaik bagi kami. Namun jika ingin memberikan tanda kasih, dapat melalui:",
    accounts: [
      { bank: "BCA", number: "1234567890", holder: "Rizky Pratama" },
      { bank: "DANA", number: "081234567890", holder: "Nadya Safitri" },
    ],
    qris: null as string | null, // contoh: "/qris.png" (taruh gambar di public/qris.png)
  },
  music: "/audio/music.mp3", // taruh file lagu di public/audio/music.mp3
};

export const coupleTitle = `${wedding.groom.nickname} & ${wedding.bride.nickname}`;
