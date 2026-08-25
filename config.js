/* =========================================================
   ✦ FILE INI ADALAH TEMPAT UTAMA UNTUK MENGEDIT ISI WEBSITE
   Tidak perlu mengubah HTML untuk mengganti nama, teks, anggota,
   program, foto, kontak, dll.
   ========================================================= */

window.MPK_CONFIG = {
  // LOGO WEBSITE — gunakan path absolut seperti gambar lokal lain saat deploy ke Vercel.
  logos: {
    mpk: "./logo-mpk-transparent.png",
    school: "./logo-sekolah.png"
  },

  site: {
    name: "MPK SMAN 4 KOTA SERANG",
    shortName: "MPK SMAN 4",
    tagline: "Majelis Permusyawaratan Kelas",
    period: "2025/2026",
    description: "Website resmi MPK SMAN 4 Kota Serang.",
    // Mengambil dari config logos agar hanya perlu mengubah bagian logos di atas.
    logo: "./logo-mpk-transparent.png",
    schoolLogo: "./logo-sekolah.png",
    theme: "system" // system | light | dark
  },

  // FOTO PROFIL
  // PNG/WebP yang sudah transparan harus dipakai apa adanya.
  // Jangan proses ulang alpha channel karena dapat membuat area transparan
  // berubah menjadi putih.
  media: {
    removeWhiteBackground: false,
    preserveOriginalTransparency: true
  },

  hero: {
    eyebrow: "✦ MAJELIS PERMUSYAWARATAN KELAS",
    title: "Membangun Representasi",
    accentTitle: "Mengawal Perubahan.",
    description: "MPK SMAN 4 Kota Serang hadir sebagai ruang representasi siswa, pengawas organisasi, serta mitra strategis dalam menciptakan lingkungan sekolah yang aktif, transparan, dan berintegritas.",
    primaryButton: { label: "Kenal Lebih Dekat", href: "#tentang" },
    secondaryButton: { label: "Lihat Program Kerja", href: "#program" },
    visualImage: "./logo-mpk-transparent.png",
    stats: [
      ["28", "Pengurus Aktif"],
      ["5", "Program Kerja"],
      ["2025/2026", "Periode Kepengurusan"]
    ]
  },

  stats: [
    { value: 28, suffix: "", label: "Pengurus Aktif" },
    { value: 5, suffix: "", label: "Program Kerja" },
    { value: 3, suffix: "", label: "Komisi MPK" },
    { value: 2, suffix: "", label: "Periode Kepengurusan" }
  ],

  about: {
    eyebrow: "TENTANG MPK",
    title: "Apa Itu",
    accentTitle: "MPK?",
    lead: "Majelis Permusyawaratan Kelas merupakan organisasi siswa yang berperan sebagai wadah aspirasi, pengawasan, evaluasi, serta penghubung antara siswa, OSIS, dan pihak sekolah.",
    description: "MPK menjadi bagian dari organisasi siswa yang berperan dalam menampung aspirasi, melakukan pengawasan, serta menjaga keseimbangan dalam kehidupan organisasi sekolah.",
    button: { label: "Selengkapnya Tentang MPK", href: "#visi" },
    features: [
      ["◈", "Aspirasi Siswa", "Menampung dan menyampaikan aspirasi siswa secara konstruktif."],
      ["◎", "Mengawasi OSIS", "Melakukan pengawasan terhadap pelaksanaan program kerja OSIS."],
      ["✦", "Evaluasi & Transparansi", "Mendorong evaluasi yang objektif serta keterbukaan informasi organisasi."],
      ["⌘", "Penghubung Siswa", "Menjadi jembatan komunikasi antara siswa dan sekolah."],
      
    ]
  },

  leader: {
    eyebrow: "“MPK bukan sekadar organisasi. Ini adalah ruang untuk tumbuh, berani bersuara, membangun chemistry, menciptakan perubahan dan berdampak positif bagi murid.”",
    name: "Aryasetya Maulana Irawan",
    role: "Ketua Umum MPK",
    photo: "https://cdn.imageurlgenerator.com/uploads/be95f235-b280-4610-a1e8-8cec3910ea8e.png", // isi URL/path foto, contoh: assets/ketua.jpg
    quote: "Kepemimpinan bukan hanya tentang memimpin, tetapi tentang mendengar, mengawal, dan bergerak bersama.",
    message: "Selamat datang di website resmi MPK SMAN 4 Kota Serang. Mari membangun organisasi yang terbuka, tertib, dan mampu memberi dampak nyata bagi lingkungan sekolah.",
    signature: "Aryasetya Maulana Irawan"
  },

  vision: {
    eyebrow: "ARAH ORGANISASI",
    title: "Visi &",
    accentTitle: "Misi",
    statement: "Menjadikan MPK SMAN 4 KOTA SERANG sebagai wadah pengembangan karakter integritas, inklusif, demokratis, aspiratif, dan bermanfaat bagi siswa-siswi.",
    missions: [
      ["Aspiratif", "Menjadikan MPK sebagai wadah penyalur aspirasi siswa."],
      ["Komunikatif", "Membangun komunikasi yang efektif antar siswa."],
      ["Edukatif", "Meningkatkan kesadaran siswa terhadap isu-isu sosial lingkungan."],
      ["Pembinaaan", "Secara berkala membangun tim pengurus yang berintegritas."],
      
    ]
  },

  leadership: {
    note: "Mengenal lebih dekat jajaran kepengurusan MPK yang berkomitmen menjalankan organisasi secara bertanggung jawab, transparan, dan mewakili aspirasi siswa.",
    chairman: { id: "chairman", role: "Ketua Umum", name: "Aryasetya Maulana Irawan", initials: "KU", photo: "https://cdn.imageurlgenerator.com/uploads/be95f235-b280-4610-a1e8-8cec3910ea8e.png", cls: "XII SAINS 3", division: "Ketua", motto: "hidup itu layaknya seperti batuan metamorf, terbentuk dari tekanan" },
    officers: [
      { id: "bph-1", role: "Ketua 1", name: "Kirana Maulida", initials: "WK", photo: "https://cdn.imageurlgenerator.com/uploads/7a161b07-771f-46db-b754-73386d17b140.png", cls: "XII SAINS 5", division: "Ketua", motto: "”bandingkan dirimu dengan siapa kamu kemarin, bukan dengan siapa orang lain hari ini” - Prof. Jordan peterson" },
      { id: "bph-2", role: "Ketua 2", name: "Feni Mulya Khalifah", initials: "WK", photo: "https://cdn.imageurlgenerator.com/uploads/d0d2cd40-df01-4b0a-b7ef-5eeb1637bc4b.png", cls: "XI-D2", division: "Ketua", motto: "percaya pada diri sendiri, bahwa segala proses yang telah di jalani itu ada hasil yang baik di kemudian hari" },
      { id: "bph-3", role: "Sekretaris 1", name: "Damia Halwa Fithri", initials: "SK", photo: "https://cdn.imageurlgenerator.com/uploads/a6f68ee6-3270-44d3-ba7b-38c5b3190255.png", cls: "XII SAINS 1", division: "Badan Pengurus Harian", motto: "[Motto Sekretaris]" },
      { id: "bph-4", role: "Sekretaris 2", name: "Putri Humayaroh", initials: "SK", photo: "https://cdn.imageurlgenerator.com/uploads/d967b65f-0bf8-4649-9742-9f725a841ed1.png", cls: "XI-C1", division: "Badan Pengurus Harian", motto: "Hidup sekali, tumbuh berkali-kali" },
      { id: "bph-5", role: "Bendahara 1", name: "Tubagus Ahmad Arifin Rahmat", initials: "BD", photo: "https://cdn.imageurlgenerator.com/uploads/c408af69-d102-412b-8131-943b39b06e40.png", cls: "XII SAINS 3", division: "Badan Pengurus Harian", motto: "hidup ya, dijalani saja" },
      { id: "bph-6", role: "Bendahara 2", name: "Adinda Rasya", initials: "BD", photo: "https://cdn.imageurlgenerator.com/uploads/d9fb7740-a0ad-4f1f-b4b6-c49eeae1f3fb.png", cls: "XI-A2", division: "Badan Pengurus Harian", motto: "Jadikan hari ini sebagai pelajaran tuk esok" },
    ]
  },

  commissions: {
    "Komisi A": {
      letter: "A", title: "Hukum & Etika",
      description: "sebagai penjaga aturan dan etika di lingkungan MPK dan OSIS. Komisi ini memastikan semua kegiatan organisasi berjalan sesuai dengan AD/ART dan Kode Etik yang berlaku.",
      tasks: ["Membuat AD/ART (Anggaran Dasar/Anggaran Rumah Tangga) dan Kode Etik Siswa yang telah disusun dan ditetapkan bersama.", "Mengawasi kinerja OSIS.", "Menginformasikan setiap permasalahan Peraturan/ADART.", "Memberi saran/masukan kepada ketua dalam mengambil keputusan."]
    },
    "Komisi B": {
      letter: "B", title: "Program & Ekstrakurikuler",
      description: "mengawal jalannya program kerja OSIS dan membina seluruh kegiatan ekstrakurikuler di sekolah. Komisi ini juga menjadi jembatan MPK dengan organisasi luar.",
      tasks: ["Menyusun GBPK (Garis Besar Program Kerja) OSIS.", "Mengawasi dan meninjau langsung kegiatan setiap ekstrakulilkuler di sekolah.", "Sebagai tempat bernaung apabila ada permasalahan dari ekstrakurikuler.", "Berhak Membekukan dan mengesahkan ekstrakurikuler dengan syarat yang telah ditetapkan dalam rapat.", "Mengawasi kinerja OSIS.", "Memberi saran/masukan kepada ketua MPK dalam mengambil keputusan.", "Ikut dan berperan aktif dalam Majelis permusyaratan kelas Kota Serang (MPK Kota Serang)"]
    },
    "Komisi C": {
      letter: "C", title: "Informasi & Media",
      description: "mengatur administrasi, kelancaran rapat, dan menjadi corong informasi MPK kepada publik.",
      tasks: ["Membuat tata peraturan setiap rapat secara berkala.", "Mengawasi dan meninjau langsung kegiatan OSIS dalam rapat.", "Membantu dalam penginformasian rapat.", "Memberi saran/masukan kepada ketua MPK dalam mengambil keputusan.", "Mengawasi kinerja OSIS.", "Berperan aktif dalam mengelola media sosial MPK SMAN 4 KOTA SERANG."]
    }
  },

  // =======================================================
  // DATA ANGGOTA — INI ADALAH DATA YANG DIPAKAI MODAL PROFIL & MODAL KOMISI.
  // Edit name / role / cls / division / photo / motto di sini.
  // Jangan perlu mengubah HTML. Setelah mengedit, refresh website.
  // ID anggota komisi memakai pola komisi-a-001, komisi-a-002, dst.
  // ID dibuat unik dan stabil agar profil tidak tertukar meskipun nama/jabatan sama.
  // division menentukan komisi saat kartu komisi dibuka.
  // =======================================================
  members: [
    { id: "chairman", name: "Aryasetya Maulana Irawan", role: "Ketua Umum", cls: "XII SAINS 3", division: "Ketua", photo: "https://cdn.imageurlgenerator.com/uploads/be95f235-b280-4610-a1e8-8cec3910ea8e.png", motto: "Semua orang berhak mendapatkan MBG" },
    { id: "bph-1", name: "Kirana Maulida", role: "Ketua 1", cls: "XII SAINS 5", division: "Ketua", photo: "https://cdn.imageurlgenerator.com/uploads/7a161b07-771f-46db-b754-73386d17b140.png", motto: "”bandingkan dirimu dengan siapa kamu kemarin, bukan dengan siapa orang lain hari ini” - Prof. Jordan peterson”" },
    { id: "bph-2", name: "Feni Mulya Khalifah", role: "Ketua 2", cls: "XI-D2", division: "Ketua", photo: "https://cdn.imageurlgenerator.com/uploads/d0d2cd40-df01-4b0a-b7ef-5eeb1637bc4b.png", motto: "percaya pada diri sendiri, bahwa segala proses yang telah di jalani itu ada hasil yang baik di kemudian hari" },
    { id: "bph-3", name: "Damia Halwa Fithri", role: "Sekretaris 1", cls: "XII SAINS 1", division: "Badan Pengurus Harian", photo: "https://cdn.imageurlgenerator.com/uploads/a6f68ee6-3270-44d3-ba7b-38c5b3190255.png", motto: "Jangan Buru-Buru Nilai. Pahami Dulu Prosesnya" },
    { id: "bph-4", name: "Putri Humayaroh", role: "Sekretaris 2", cls: "XI-C1", division: "Badan Pengurus Harian", photo: "https://cdn.imageurlgenerator.com/uploads/d967b65f-0bf8-4649-9742-9f725a841ed1.png", motto: "Hidup sekali, tumbuh berkali-kali" },
    { id: "bph-5", name: "Tubagus Ahmad Arifin Rahmat", role: "Bendahara 1", cls: "XII SAINS 3", division: "Badan Pengurus Harian", photo: "https://cdn.imageurlgenerator.com/uploads/c408af69-d102-412b-8131-943b39b06e40.png", motto: "hidup ya, dijalani saja" },
    { id: "bph-6", name: "Adinda Rasya", role: "Bendahara 2", cls: "XI-A2", division: "Badan Pengurus Harian", photo: "https://cdn.imageurlgenerator.com/uploads/d9fb7740-a0ad-4f1f-b4b6-c49eeae1f3fb.png", motto: "Jadikan hari ini sebagai pelajaran tuk esok" },
    { id: "komisi-a-001", name: "Yulia Maharani", role: "Koordinator", cls: "XII SAINS 4", division: "Komisi A", photo: "https://cdn.imageurlgenerator.com/uploads/c438afd5-7240-49fa-8251-e76ff802eb75.png", motto: "Wake up, dress up, make up, and never give up." },
    { id: "komisi-a-002", name: "Putri Alia", role: "Penanggung Jawab", cls: "XI-B2", division: "Komisi A", photo: "https://cdn.imageurlgenerator.com/uploads/f17d98ea-e616-4945-b991-9cb393207d41.png", motto: "Fokus Sama Tujuan. Bukan Sama Gangguan" },
    { id: "komisi-a-003", name: "Nadzira Fathonita", role: "Anggota", cls: "XII HUMANIORA 5", division: "Komisi A", photo: "https://cdn.imageurlgenerator.com/uploads/dcd8838d-5bf2-4ee2-b502-0be6f3f9379e.png", motto: "Takut Itu Wajar. Diam Karena Takut Itu Rugi" },
    { id: "komisi-a-004", name: "Zilvi Wihdatul Ummah", role: "Anggota", cls: "XI-C3", division: "Komisi A", photo: "https://cdn.imageurlgenerator.com/uploads/2820c869-c195-41c8-b410-5941dd99c135.png", motto: "Rendah hati saat berhasil, tetap kuat saat gagal, dan selalu bersyukur atas setiap hal yang dimiliki" },
    { id: "komisi-a-005", name: "Muhammad Zimaamu Syuhada", role: "Anggota", cls: "XI-C1", division: "Komisi A", photo: "https://cdn.imageurlgenerator.com/uploads/b29738e8-ad7f-4c8a-83b2-18fe1481ccd0.png", motto: "kalau soal memilih atau di pilih saya lebih milih masuk mpk" },
    { id: "komisi-a-006", name: "Roby Alfualfath", role: "Anggota", cls: "XI-D1", division: "Komisi A", photo: "https://cdn.imageurlgenerator.com/uploads/ae6ac92f-bf3c-448e-89bd-d81c3674a785.png", motto: "jadilah apa yang membuat mu ada disini" },
    { id: "komisi-b-001", name: "Eka Saputra", role: "Koordinator", cls: "XII SAINS 3", division: "Komisi B", photo: "https://cdn.imageurlgenerator.com/uploads/1d1388a4-a88a-4c45-be25-b47dffa73362.png", motto: "Disiplin Mengalahkan Bakat Yang Malas" },
    { id: "komisi-b-002", name: "Ratu Balqis Maulida", role: "Penanggung Jawab", cls: "XI-C1", division: "Komisi B", photo: "https://cdn.imageurlgenerator.com/uploads/99b74974-0239-4a5d-adbc-3e706c7e3f64.png", motto: "leave a little light everywhere.” — tinggalkan sedikit kebaikan di mana pun kamu berada." },
    { id: "komisi-b-003", name: "Repa Apriliyani", role: "Anggota", cls: "XII HUMANIORA 3", division: "Komisi B", photo: "https://cdn.imageurlgenerator.com/uploads/c51a5f31-5a53-4633-b675-adaa8c19d9a4.png", motto: "hidup sekali, berbuat baik berkali kali" },
    { id: "komisi-b-004", name: "Nadira Suci Rahayu", role: "Anggota", cls: "XI-A3", division: "Komisi B", photo: "https://cdn.imageurlgenerator.com/uploads/95d1b876-ad11-4578-b128-b759357b6e09.png", motto: "Grow through what you go through" },
    { id: "komisi-b-005", name: "Viera El-Shirazy Arifin", role: "Anggota", cls: "XI-B3", division: "Komisi B", photo: "https://cdn.imageurlgenerator.com/uploads/c7f22dbc-1843-4f01-bbe0-7c349e786801.png", motto: "Jadilah Versi Diri Yang Bikin Diri Lama Kamu Bangga" },
    { id: "komisi-b-006", name: "Refan Febrian", role: "Anggota", cls: "XII SAINS 1", division: "Komisi B", photo: "https://cdn.imageurlgenerator.com/uploads/7862ed0f-38e8-46e5-9e11-9a38b4bb3e2e.png", motto: "Jangan takut untuk mencoba hal baru" },
    { id: "komisi-c-001", name: "Najlla Azizah Maharani", role: "Koordinator", cls: "XII SAINS 2", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/4f4073be-b961-40c2-9fa0-19101080c835.png", motto: "Hasil Besar Lahir Dari Kebiasaan Kecil Yang Konsisten" },
    { id: "komisi-c-002", name: "Moch Tirta Al Falah Haerudin", role: "Penanggung Jawab", cls: "XI-B2", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/7ab990c9-9dc0-4d29-a117-db904a2c07f6.png", motto: "Masih ada besok untuk melakukan sesuatu" },
    { id: "komisi-c-003", name: "Kesya Nur Afriani", role: "Anggota", cls: "XII SAINS 4", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/2acb6608-d1d4-4dad-8d13-2d005ab8f440.png", motto: "apapun yg terjadi hadapin" },
    { id: "komisi-c-004", name: "Icha Oktavia Salsabila", role: "Anggota", cls: "XII SAINS 4", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/315349bb-b1d2-49d3-834c-769ce26ea787.png", motto: "tidak harus cepat yang terpenting terus maju berani mimpi berarti harus berani berusaha" },
    { id: "komisi-c-005", name: "Ayu Diana Safitri", role: "Anggota", cls: "XI-D1", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/c8257471-09ed-417e-b15e-a2757f016314.png", motto: "jadilah dirimu sendiri, bukan demi diterima, tetapi demi tetap menjadi dirimu" },
    { id: "komisi-c-006", name: "Kinantia Halimah Tussa'diah", role: "Anggota", cls: "XI-A1", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/c967ca3a-1fb8-42e4-8fd3-1af7ce04b943.png", motto: "Jangan mudah menyerah" },
    { id: "komisi-c-007", name: "Feni Ferawati", role: "Anggota", cls: "XI-B1", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/5acbbfde-57d9-49b9-ae53-2eb4f8c6b3a0.png", motto: "setiap orang membutuhkan seseorang" },
    { id: "komisi-c-008", name: "Muhammad Alkhalifi", role: "Anggota", cls: "XII SAINS 3", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/c806033f-e3b8-47b5-b514-765e29b35d60.png", motto: "Belajar Dari Semua Orang. Tapi Jangan Jadi Semua Orang" },
    { id: "komisi-c-009", name: "Doni Setiawan", role: "Anggota", cls: "XII SAINS 4", division: "Komisi C", photo: "https://cdn.imageurlgenerator.com/uploads/1583aedb-06c6-41bb-855c-831929887e29.png", motto: "Bismillah, Alhamdulillah" },
  ],


  aspirations: {
    enabled: true,
    endpoint: "https://formspree.io/f/xrpzdoew",
    title: "Aspirasi Siswa",
    description: "Sampaikan saran, kritik, atau ide untuk membantu MPK dan sekolah menjadi lebih baik.",
    categories: ["Saran", "Kritik", "Ide Kegiatan", "Lainnya"],
    note: "Aspirasi dapat dikirim tanpa menampilkan nama. Gunakan bahasa yang sopan dan jelas."
  },

  programs: [
    ["VO4", "Kegiatan", "VOICE OF FOUR atau ARUS (Aspirasi & Ruang untuk Siswa.", 0],
    ["Small Talk Podcast", "Kegiatan", "obrolan ringan, random, dan ngalir aja tanpa topik berat.", 10],
    ["N.A.R.A", "Kegiatan", "program media digital MPK SMAN 4 Kota Serang yang berfungsi sebagai sarana edukasi bagi warga sekolah melalui berbagai konten kreatif.", 50],
    ["Ramadhan With OSIS MPK", "Kegiatan", "Menjalankan dan Melakukan Aktivitas Bersama Pengurus OSIS", 0],
    ["STUDY BANDING", "Kegiatan", "Belajar Langsung ke Sekolah SMAN 5 Kota Serang"]
  ],

  agenda: [
    ["01", "Sidang Pleno", "Forum pengambilan keputusan tertinggi MPK untuk membahas GBPK dan kebijakan organisasi."],
    ["02", "Sidang Paripurna", "Sidang gabungan MPK dan OSIS untuk mengesahkan AD/ART, LPJ, dan program kerja besar."],
    ["03", "Rapat Mendengar Pendapat", "MPK mendengarkan aspirasi, keluhan, dan masukan langsung dari siswa/ekstrakurikuler."],
    ["04", "Rapat Konsultasi", "Pertemuan MPK dengan Pembina/OSIS untuk membahas dan mencari solusi permasalahan organisasi."],
    ["05", "Rapat Kerja", "Penyusunan program kerja 1 periode MPK dan OSIS bersama-sama secara teknis dan rinci."],
    ["06", "Rapat Kabinet", "Rapat internal pengurus OSIS yang dikoordinasi MPK untuk evaluasi kinerja tiap bidang."],
    ["07", "Pemilihan Ketua OSIS", "Agenda demokrasi sekolah untuk memilih pemimpin OSIS periode berikutnya secara langsung."],
    ["08", "Pemilihan Ketua Umum MPK", "Proses pemilihan ketua MPK oleh anggota MPK untuk memimpin jalannya lembaga 1 periode."]
  ],

  gallery: [
    ["RAPAT\nMPK", "https://cdn.imageurlgenerator.com/uploads/eac23b5d-c08d-4846-aad0-a865f68b9efe.jpeg", "tall"],
    ["SIDANG\nMPK", "https://cdn.imageurlgenerator.com/uploads/a86358c3-3b0a-4cc1-8d6a-1495c3d6ca66.jpeg", ""],
    ["PROGRAM\nKERJA", "https://cdn.imageurlgenerator.com/uploads/4c1362bb-2353-44c5-b4f2-6f91d055945c.jpeg", ""],
    ["KEGIATAN\nSEKOLAH", "https://cdn.imageurlgenerator.com/uploads/30782060-b491-40d5-9dc3-b1fb689d8b0a.jpeg", ""],
    ["KEBERSAMAAN\nMPK SMAN 4 KOTA SERANG", "https://cdn.imageurlgenerator.com/uploads/95e83805-dae1-4007-866c-3feec67d47b8.jpeg", ""],
    
    ["KEPANITIAAN\nMPK SMAN 4 KOTA SERANG", "https://cdn.imageurlgenerator.com/uploads/71ed627d-ea2c-4bfc-8938-ac5b7a342a75.jpeg", "wide"]
  ],

  relation: ["SISWA", "PERWAKILAN", "MPK", "PENGAWASAN & EVALUASI", "OSIS", "PROGRAM KERJA", "SISWA"],

  faq: [
    ["Apa itu MPK?", "MPK adalah organisasi siswa yang menjadi wadah aspirasi, pengawasan, evaluasi, dan komunikasi organisasi di lingkungan sekolah."],
    ["Apa tugas MPK?", "Menampung aspirasi siswa, mengawasi kinerja OSIS, melakukan evaluasi, serta membantu menjaga transparansi organisasi."],
    ["Apa hubungan MPK dengan OSIS?", "MPK berperan dalam pengawasan dan evaluasi, sedangkan OSIS menjalankan berbagai program kerja siswa."]
  ],

  contact: {
    school: "SMAN 4 Kota Serang",
    address: "JI. Raya Banten No.Km. 5, Kasemen, Kec. Kasemen, Kota Serang, Banten 42111, Serang",
    email: "mpksmanfour@gmail.com",
    instagram: "https://www.instagram.com/mpksmanfour?igsi=bDc0bG5sNDVuYWkw&utm_source=qr",
    tiktok: "https://www.tiktok.com/@mpksmanfour?_r=1&_t=ZS-99BB1jELqvV",
    
  },

  footer: {
    copyright: "© 2026 MPK SMAN 4 Kota Serang. All Rights Reserved.",
    quote: "Jadilah bagian dari perubahan. Mulai dengan bersuara"
  }
};
