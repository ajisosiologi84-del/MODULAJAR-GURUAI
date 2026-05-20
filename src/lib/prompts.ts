export const PROMPTS = {
  // STEP 1: CP -> TP
  STEP_1_CP_TO_TP: (identity: any, cpText: string) => `
Sebagai Pakar Kurikulum Merdeka (Update BSKAP No. 032/H/KR/2024), analisis Capaian Pembelajaran (CP) berikut dan turunkan menjadi TUJUAN PEMBELAJARAN (TP) yang sangat detail dan sistematis.

IDENTITAS PERANGKAT:
Mata Pelajaran: ${identity.subject}
Fase/Kelas: ${identity.phase}/${identity.class}
Jenjang: ${identity.level}

SUMBER CP ASLI: 
${cpText}

TUGAS ANDA:
1. BEDAH KOMPETENSI: Identifikasi kata kerja operasional (KKO) yang mencerminkan keterampilan/kemampuan yang harus didemonstrasikan.
2. BEDAH MATERI: Identifikasi konten, konsep utama, dan lingkup materi yang perlu dipahami.
3. RUMUSKAN TP SMART:
   - Specific: Jelas bagi murid dan guru.
   - Measurable: Dapat diukur melalui asesmen nyata.
   - Achievable: Sesuai dengan perkembangan fase ${identity.phase}.
   - Relevant: Mendukung pencapaian kompetensi dalam CP.
   - Time-bound: Dapat dicapai dalam alokasi waktu fase tersebut.
4. STRUKTUR TP: Setiap TP wajib diawali dengan Kata Kerja Kompetensi (Contoh: "Menganalisis...", "Mempraktikkan...", "Mengevaluasi...").

FORMAT OUTPUT (WAJIB TABEL):
### 📋 Analisis Pemetaan Tujuan Pembelajaran (TP) - Kurikulum 2025
Sajikan hasil analisis dalam format tabel berikut:

| Elemen CP | Kompetensi (KKO) | Lingkup Materi | Rumusan Tujuan Pembelajaran (TP) |
| :--- | :--- | :--- | :--- |
| [Sebutkan Elemen] | [Daftar Kompetensi] | [Konten Inti] | [Satu kalimat TP yang utuh & SMART] |

### 💡 Catatan Kedalaman Materi & Standar 2025
Berikan penjelasan singkat mengenai tingkat kedalaman kognitif (sesuai Bloom/Marzano) yang disasar agar selaras dengan prinsip Pembelajaran Mendalam (Deep Learning).
`,

  // STEP 2: TP -> ATP
  STEP_2_ATP: (identity: any) => `
Buatlah Alur Tujuan Pembelajaran (ATP) / Indikator Ketercapaian Tujuan Pembelajaran untuk TP Terpilih berikut:
${identity.topic}

Ketentuan:
1. Alokasi waktu sesuai Fase ${identity.phase}, Kelas ${identity.class}.
2. Uraikan menjadi sub-tujuan atau indikator ketercapaian secara runut dalam format TABEL.
3. Gunakan metode pengurutan Konkret ke Abstrak atau Prosedural yang logis untuk mencapai TP tersebut.
4. Sesuaikan rancangan alur ini dengan karakteristik dan tingkat pemahaman murid di kelas tersebut.
Catatan Karakteristik Murid: ${identity.studentBackground}.
`,

  // STEP 3: Analisis Profil Murid
  STEP_3_PROFIL_MURID: (identity: any) => `
Analisis profil murid berikut untuk mendukung framework Pembelajaran Mendalam (Deep Learning):
Hobi/Minat: ${identity.studentHobbies}
Latar Belakang: ${identity.studentBackground}
Cara Belajar: ${identity.learningStyles}
Lingkungan: ${identity.studentEnv}

Berikan rekomendasi spesifik bagaimana latar belakang ini dapat diintegrasikan ke dalam Tujuan Pembelajaran (TP) berikut: "${identity.topic}" agar pembelajaran menjadi lebih Meaningful dan Joyful.
`,

  // STEP 4: Kerangka Pembelajaran Mendalam
  STEP_4_KERANGKA: (identity: any, tp: string) => `
Tentukan 4 pilar Kerangka Pembelajaran Mendalam untuk TP: ${tp}.
1. Praktik Pedagogis: Model/Metode (PjBL, Inkuiri, dll).
2. Kemitraan Pembelajaran: Kolaborasi (Orang tua, ahli, komunitas).
3. Lingkungan Pembelajaran: Integrasi Fisik & Virtual.
4. Pemanfaatan Digital: Tools inovatif.

Definisikan secara rinci sesuai kondisi murid: ${identity.studentHobbies}.
`,

  // STEP 5: Pengalaman Belajar (Mindful, Meaningful, Joyful)
  STEP_5_PENGALAMAN: (identity: any, tp: string) => `
Rancang tahapan Pengalaman Belajar (3 Tahap) untuk TP: ${tp}.
1. Memahami (Mindful): Strategi awal dan stimulus.
2. Mengaplikasikan (Meaningful, Joyful): Inti kegiatan dan proyek.
3. Merefleksikan (Mindful, Meaningful): Penutup dan refleksi.

Wajib meningkatkan DPL: Kreativitas, Kolaborasi, Penalaran Kritis, Komunikasi. Sertakan durasi waktu.
`,

  // STEP 6: Asesmen Awal (PG)
  STEP_6_ASESMEN_AWAL: (identity: any, tp: string) => `
Buatlah soal-soal Pilihan Ganda (PG) untuk Asesmen Awal TP: ${tp}.
- 5 Soal Non-Kognitif (Minat, Latar Belakang, Sarana).
- 5 Soal Kognitif (Penguasaan materi awal).
Sesuaikan bahasa dengan usia murid Kelas ${identity.class}.
`,

  // STEP 7: Pembelajaran Diferensiasi
  STEP_7_DIFERENSIASI: (identity: any, tp: string) => `
Rancang rencana Pembelajaran Diferensiasi untuk TP: ${tp}.
Berikan instruksi berbeda untuk 3 kelompok:
- RENDAH: Dukungan tambahan/Scaffolding.
- SEDANG: Tugas standar.
- TINGGI: Pengayaan/Tantangan lebih.
Sesuaikan dengan isu nyata di kelas (Misal: bullying atau latar belakang ekonomi).
`,

  // STEP 8: Asesmen Formatif & Sumatif
  STEP_8_ASESMEN_PROSES: (identity: any, tp: string) => `
Tuliskan teknik dan instrumen penilaian untuk:
1. Asesmen Formatif (Proses - Assessment as/for Learning).
2. Asesmen Sumatif (Akhir - Assessment of Learning).
Berikan 10 ide kegiatan asesmen yang inovatif dan terpadu untuk TP: ${tp}.
`,

  // STEP 9: Rubrik Penilaian Terukur
  STEP_9_RUBRIK: (identity: any, tp: string) => `
Tentukan Rubrik Penilaian (format TABEL) untuk TP: ${tp}.
Gunakan 4 tingkat: Baru Memulai, Berkembang, Cakap, Sangat Berkembang.
Rubrik harus Menilai pembelajaran mendasar dan mendalam, menggunakan bahasa deskriptif positif (Bukan menghakimi).
`,

  // STEP 10: Finalisasi Modul Ajar (Lengkap)
  STEP_10_FINAL: (identity: any, cumulativeResults: string) => `
Gabungkan semua hasil langkah sebelumnya menjadi satu kesatuan MODUL AJAR (RPP) PEMBELAJARAN MENDALAM yang sempurna dan lengkap.

Format harus mencakup semua komponen dari Identitas, Profil, Identifikasi DPL, Desain, Pengalaman Belajar, Asesmen, hingga LKPD.

KONTEKS TERKUMPUL:
${cumulativeResults}

Sajikan dalam format Markdown yang sangat rapi dan siap cetak/ekspor.
`,

  GET_CP_CONTENT: (identity: any) => `
Berikan teks asli Capaian Pembelajaran (CP) terbaru BSKAP No. 032/H/KR/2024 untuk:
Mapel: ${identity.subject}
Fase: ${identity.phase}
Jenjang: ${identity.level}
Hanya berikan teks CP tanpa penjelasan.
`
};
