export const PROMPTS = {
  // STEP 1: CP -> TP
  STEP_1_CP_TO_TP: (identity: any, cpText: string) => `
Sebagai Pakar Kurikulum Merdeka (BSKAP No. 032/H/KR/2024), analisis Capaian Pembelajaran (CP) berikut dan turunkan menjadi beberapa TUJUAN PEMBELAJARAN (TP) yang SMART.

IDENTITAS PERANGKAT:
Mata Pelajaran: ${identity.subject}
Fase/Kelas: ${identity.phase}/${identity.class}
Jenjang: ${identity.level}

CAPAIAN PEMBELAJARAN:
${cpText}

TUGAS ANDA:
1. Analisis pemetaan CP per elemen (misal: Pemahaman Konsep dan Keterampilan Proses).
2. Tuliskan Tujuan Pembelajaran (TP) dalam 1 kalimat efektif yang diawali dengan kata kerja kompetensi (KKO) yang terukur dan memuat lingkup materi yang jelas.
3. Sajikan dalam format tabel yang sangat rapi.

FORMAT OUTPUT (WAJIB TABEL):
### 📋 Pemetaan Tujuan Pembelajaran (TP)
| Elemen | Kompetensi (KKO) | Lingkup Materi | Rumusan Tujuan Pembelajaran (TP) |
| :--- | :--- | :--- | :--- |
| [Nama Elemen] | [Kata Kerja Kompetensi] | [Konten Inti] | [Satu kalimat TP diawali KKO] |

### 💡 Catatan Kedalaman Kognitif
Berikan penjelasan singkat tentang kualifikasi kedalaman kognitif (Deep Learning) dari TP di atas.
`,

  // STEP 2: TP -> ATP
  STEP_2_ATP: (identity: any) => `
Buatlah Alur Tujuan Pembelajaran (ATP) / Indikator Ketercapaian untuk Tujuan Pembelajaran (TP) Terpilih berikut:
"${identity.topic}"

Mata Pelajaran: ${identity.subject}
Fase/Kelas: ${identity.phase}/${identity.class}

KETENTUAN ATP:
1. Rancang alur pengajaran sistematis (misal: Konkret ke Abstrak, Prosedural, atau Scaffolding).
2. Uraikan langkah pencapaian kompetensi dalam format TABEL dengan membagi alokasi waktu yang sesuai (${identity.duration || "2 x 45 Menit"}).

FORMAT OUTPUT (WAJIB TABEL):
### 🗺️ Alur Tujuan Pembelajaran (ATP) & Alokasi Waktu
| Semester / Term | Indikator Ketercapaian (IKTP) | Metode Pengurutan | Alokasi Waktu |
| :--- | :--- | :--- | :--- |
| [Sem / Term] | [Langkah detail pencapaian] | [Pendekatan Pengurutan] | [JP] |
`,

  // STEP 3: Menentukan Kerangka Pembelajaran
  STEP_3_KERANGKA: (identity: any) => `
Dalam Pembelajaran Mendalam ada yang dinamakan Kerangka Pembelajaran: 
- Praktik Pedagogis
- Kemitraan Pembelajaran
- Lingkungan Pembelajaran
- Pemanfaatan Digital

Dengan definisi sebagai berikut: 
- **Praktik Pedagogis**: Model/Strategi/Metode yang ditentukan oleh guru untuk mencapai tujuan belajar dalam mencapai dimensi profil lulusan. Contoh: pembelajaran berbasis masalah, pembelajaran berbasis proyek, pembelajaran inkuiri, pembelajaran kontekstual, dan sebagainya.
- **Kemitraan Pembelajaran**: Mitra kerjasama untuk berkolaborasi dan berperan dalam pembelajaran (lingkungan sekolah, lingkungan luar sekolah, masyarakat). Misalnya guru bidang studi lain, peserta didik lain, orang tua, komunitas, tokoh masyarakat, dunia usaha dan dunia industri kerja, institusi, atau mitra profesional.
- **Lingkungan Pembelajaran**: Lingkungan pembelajaran yang mengintegrasikan antara ruang fisik, ruang virtual, dan budaya belajar untuk mendukung pembelajaran mendalam. Contoh: lingkungan sekolah, Learning Management System LMS, dukungan guru untuk meningkatkan keaktifan peserta didik.
- **Pemanfaatan Digital**: Pemanfaatan teknologi digital menciptakan pembelajaran yang lebih interaktif, kolaboratif, dan kontekstual. Contoh: perpustakaan digital, forum diskusi daring, dan penilaian daring.

Saya sedang menentukan 4 isian untuk kerangka tersebut untuk TP berikut:
Tujuan Pembelajaran: "${identity.topic}"
Kelas: Kelas ${identity.class} (${identity.level})
Semester: ${identity.semester || "Semester 1"}
Alokasi Waktu: ${identity.duration || "2 x 45 Menit"}
Jam per Minggu: ${identity.hoursPerWeek || "3 x 45 Menit"}
Jumlah Pekan per Tahun/2 Semester: ${identity.weeksPerYearCount || "36 Pekan"}

Data lainnya adalah [Profil murid]:
- Hobi/Minat: ${identity.studentHobbies || "Variatif"}
- Gaya Belajar: ${identity.learningStyles || "Visual, Auditori, Kinestetik, Menulis"}
- Latar Belakang: ${identity.studentBackground || "Variatif"}
- Lingkungan tempat tinggal: ${identity.studentEnv || "Variatif"}

Bantu rekomendasikan masing-masing kerangka sesuai dengan kondisi murid saya. Sajikan dalam format Markdown terstruktur yang siap pakai dalam modul ajar.
`,

  // STEP 4: Menentukan Pengalaman Belajar
  STEP_4_PENGALAMAN: (identity: any) => `
Berikutnya adalah tahapan pembelajaran yang terdiri atas 3 tahap: 
- Memahami
- Mengaplikasikan
- Merefleksikan

Buatlah tahapan pembelajaran dengan 3 tahapan tersebut, dan di dalam aktivitas minimal terkandung 1 prinsip berikut (Mindful, Meaningful, Joyful).

Tujuan Pembelajaran (TP): "${identity.topic}"
Mata Pelajaran: ${identity.subject}
Kelas: Kelas ${identity.class} (${identity.level})

8 Dimensi Profil Lulusan dalam Pembelajaran Mendalam:
1. Keimanan dan Ketakwaan terhadap Tuhan YME
2. Kewargaan
3. Penalaran Kritis
4. Kreativitas
5. Kolaborasi
6. Kemandirian
7. Kesehatan
8. Komunikasi

Selain itu rancang aktivitas agar murid juga meningkat Dimensi Profil Lulusan (DPL): kreativitas, kolaborasi, bernalar kritis, komunikasi.

Rancang tahapan pembelajaran tersebut secara sistematis dengan alokasi waktu dan deskripsi rinci aktivitas guru & murid.
`,

  // STEP 5: Menentukan Asesmen
  STEP_5_ASESMEN: (identity: any) => `
Sekarang ke asesmen, saya akan mengisi 3 asesmen: awal, proses dan akhir.

Berikut penjelasan di panduannya:
Tuliskan teknik dan instrumen penilaian yang digunakan pada awal, proses, dan akhir pembelajaran. Asesmen dalam pembelajaran mendalam dilaksanakan melalui:
- **Asesmen sebagai pembelajaran (assessment as learning)** yang menekankan pada penilaian diri dan penilaian sejawat.
- **Asesmen untuk pembelajaran (assessment for learning)** yang menekankan pada umpan balik.
- **Asesmen hasil pembelajaran (assessment of learning)** yang menekankan pada pencapaian dan tindak lanjut dengan mempertimbangkan karakteristik peserta didik.

Contoh: Penilaian Sejawat, Penilaian Diri, Penilaian Proyek, Penilaian Produk, Observasi, Portofolio, Penilaian Berbasis Kelas, Penilaian Kinerja, Tes tertulis, Tes lisan, dan sebagainya.

Tujuan Pembelajaran (TP): "${identity.topic}"
Mata Pelajaran: ${identity.subject}
Kelas: Kelas ${identity.class} (${identity.level})

Data Profil Murid:
- Minat: ${identity.studentHobbies || "Variatif"}
- Gaya Belajar: ${identity.learningStyles || "Visual, Auditori, Kinetetik, Menulis"}
- Latar Belakang: ${identity.studentBackground || "Variatif"}
- Lingkungan tempat tinggal: ${identity.studentEnv || "Variatif"}

Berikan ide sesuai data-data sebelumnya masing-masing asesmen tadi!
`,

  // STEP 6: Menentukan Rubrik
  STEP_6_RUBRIK_PART1: (identity: any) => `
Apa saja hal/elemen yang bisa diukur untuk mengetahui bahwa siswa sudah mencapai tujuan tersebut?

Tujuan Pembelajaran (TP): "${identity.topic}"
Mata Pelajaran: ${identity.subject}
Kelas: Kelas ${identity.class} (${identity.level})
`,

  STEP_6_RUBRIK_PART2: (identity: any) => `
Saya tertarik dengan kriteria penilaian untuk mengukur ketercapaian Tujuan Pembelajaran: "${identity.topic}".

Rancanglah sebuah Rubrik Penilaian dengan karakteristik rubrik yang baik sebagai berikut:
- **Rubrik menilai pembelajaran mendasar dan mendalam**: Rubrik ini tidak hanya menilai keterampilan dasar, tetapi juga kemampuan siswa untuk memahami konsep yang lebih mendalam. Misalnya, selain memeriksa apakah siswa bisa mengumpulkan sumber dan informasi, rubrik juga menilai apakah mereka bisa menganalisis dampak dari penemuan yang mereka teliti.
- **Tingkat penilaian dalam rubrik cukup untuk menggambarkan kemajuan siswa**: Dengan menggunakan 4 tingkat skala level memberikan gambaran yang lebih akurat tentang perkembangan siswa dalam proses belajar, dibandingkan dengan rubrik yang hanya memiliki 3 tingkat penilaian.
  Skala Level:
  1. Baru Memulai
  2. Berkembang
  3. Cakap
  4. Sangat Berkembang
- **Bahasa dalam rubrik deskriptif dan bisa diukur**: Bahasa yang digunakan fokus pada apa yang dilakukan siswa, bukan pada penilaian subjektif seperti "kurang baik" atau "sedikit." Kata-kata yang digunakan dapat diukur, seperti "mengidentifikasi klaim utama" atau "menggunakan dua sumber terpercaya."
- **Semua tingkatan rubrik menggambarkan kinerja positif**: Rubrik menggambarkan apa yang siswa lakukan dengan benar pada setiap tingkatan, bukan hanya mencatat kekurangannya. Misalnya, bukannya mengatakan "klaim tidak jelas," rubrik lebih baik menggunakan "mengidentifikasi klaim utama dengan beberapa dukungan."
- **Rubrik fokus pada kualitas daripada kuantitas**: Alih-alih menilai berdasarkan jumlah sumber atau halaman, rubrik lebih berfokus pada kualitas informasi yang disajikan oleh siswa, seperti seberapa relevan dan kredibel sumber yang digunakan.

Buatlah rubrik penilaian dari elemen kriteria di atas dengan karakteristik rubrik yang baik tersebut dalam bentuk TABEL!
`,

  // STEP 7: Merancang Asesmen Awal
  STEP_7_AWAL_NON_KOGNITIF: (identity: any) => `
Asesmen awal adalah asesmen yang dilakukan di awal pembelajaran untuk mengetahui kondisi awal murid, sehingga guru bisa merancang pembelajaran sesuai dengan kebutuhan, dan kondisi murid tersebut.

Buatlah asesmen awal non kognitif, untuk mengetahui minat, latar belakang keluarga, gaya belajar, lingkungan dan sarana prasarana yang dimiliki murid.

Buatlah masing-masing 3 soal pilihan ganda (beserta opsi A, B, C, D dan Kunci Jawaban), untuk murid kelas ${identity.level || "SMA"} KELAS ${identity.class || "XII"} (estimasi usia ${identity.level === "SD" ? "7-12" : identity.level === "SMP" ? "13-15" : "16-17"} tahun).
`,

  STEP_7_AWAL_KOGNITIF_MATERI: (identity: any) => `
Asesmen awal adalah asesmen yang dilakukan di awal pembelajaran untuk mengetahui kondisi awal murid, sehingga guru bisa merancang pembelajaran sesuai dengan kebutuhan, dan kondisi murid tersebut.

Buatlah soal-soal pilihan ganda untuk tujuan: "${identity.topic}". (${identity.subject})! untuk murid kelas ${identity.class || "XII"} ${identity.level || "SMA"}.

Buatlah masing-masing 3 soal pilihan ganda (beserta opsi A, B, C, D dan Kunci Jawaban) sesuai skala di bawah ini:
- **Dibawah tingkatan 2 kali**: Masih kesulitan memahami konsep paling mendasar atau syarat sebelum "${identity.topic}".
- **Di bawah tingkatan 1 kali**: Sudah mengetahui dasar atau syarat awal tentang "${identity.topic}" namun masih belum mendalam/belum tahu dampak.
- **Sesuai tingkatan**: Sudah memahami esensi materi utama terkait "${identity.topic}".
`,

  STEP_7_AWAL_KOGNITIF_KOMPETENSI: (identity: any) => `
Asesmen awal adalah asesmen yang dilakukan di awal pembelajaran untuk mengetahui kondisi awal murid, sehingga guru bisa merancang pembelajaran sesuai dengan kebutuhan, dan kondisi murid tersebut.

Buatlah asesmen awal berupa soal pilihan ganda (beserta opsi A, B, C, D dan Kunci Jawaban) untuk mengetahui kompetensi awal murid kelas ${identity.class || "XII"} ${identity.level || "SMA"} sebelum belajar tentang tujuan pembelajaran berikut: 
Tp: "${identity.topic}" pada mata pelajaran (${identity.subject})!

Soal mewakili tingkatan kompetensi di bawah ini:
Tingkatan kompetensi: mengingat, memahami, mengaplikasikan, menganalisis, mengevaluasi, menciptakan.
`,

  // STEP 8: Merancang Pembelajaran Diferensiasi
  STEP_8_DIFERENSIASI: (identity: any) => `
Pembelajaran berdiferensiasi merupakan usaha menyesuaikan proses pembelajaran dengan memberikan beragam cara melalui diferensiasi konten, proses, produk serta lingkungan belajar dan asesmen awal untuk memenuhi kebutuhan belajar individu setiap murid. 

Buatlah rencana pembelajaran sesuai TP: "${identity.topic}" (${identity.subject}) untuk murid kelas ${identity.class || "XII"} ${identity.level || "SMA"}.

Dengan kondisi murid di awal sebelum mengikuti pembelajaran Kognitif:
- **Rendah**: Masih kesulitan ${identity.topic}
- **Sedang**: Sudah mengetahui ${identity.topic} namun masih belum berdampak terhadap kelompok atau lingkungan/kehidupan nyata.
- **Tinggi**: Sudah mampu ${identity.topic} secara mendalam dan komprehensif.

Latar Belakang Profil Murid:
- Minat: ${identity.studentHobbies || "Variatif"}
- Gaya Belajar: ${identity.learningStyles || "Visual, Auditori, Kinestetik, Menulis"}
- Latar Belakang: ${identity.studentBackground || "Variatif"}
- Lingkungan tempat tinggal: ${identity.studentEnv || "Variatif"}

Hubungkan dengan data/latar belakang murid di atas (misal jika mayoritas nelayan/petani, sesuaikan studi kasusnya; jika ada problem relasi sosial/bullying, rancang aktivitas yang mempromosikan karakter saling menghargai).
`,

  // STEP 9: Merancang Asesmen Formatif & Sumatif
  STEP_9_FORMATIF: (identity: any) => `
Penilaian atau asesmen formatif bertujuan untuk memantau dan memperbaiki proses pembelajaran, serta mengevaluasi pencapaian tujuan pembelajaran. Sesuai dengan tujuannya, asesmen formatif dapat dilakukan di awal dan di sepanjang proses pembelajaran.

Melalui asesmen ini, guru dapat mengidentifikasi kebutuhan belajar murid, hambatan atau kesulitan yang mereka hadapi, serta untuk mendapatkan informasi perkembangan murid. Informasi tersebut kemudian dijadikan umpan balik baik bagi murid maupun guru.

Asesmen formatif tidak berisiko tinggi (high stake). Asesmen formatif dirancang untuk tujuan pembelajaran dan tidak seharusnya digunakan untuk menentukan nilai rapor, keputusan kenaikan kelas, kelulusan, atau keputusan-keputusan penting lainnya.

Asesmen formatif dapat menggunakan berbagai teknik dan/atau instrumen. Suatu asesmen dikategorikan sebagai asesmen formatif jika tujuannya adalah untuk meningkatkan kualitas proses belajar.

Asesmen formatif dilaksanakan bersamaan dengan proses pembelajaran yang sedang berlangsung sehingga asesmen formatif dan pembelajaran menjadi suatu kesatuan.
Asesmen formatif dapat menggunakan metode yang sederhana, sehingga umpan balik hasil asesmen tersebut dapat diperoleh dengan cepat.

**TUGAS ANDA:**
1. Sandingkan dan selipkan aktivitas asesmen formatif konkret langsung ke dalam pembelajaran diferensiasi dengan Tujuan Pembelajaran: "${identity.topic}" (${identity.subject}).
2. Berikan pula 10 ide Asesmen formatif kreatif dan praktis untuk tujuan pembelajaran "${identity.topic}" tersebut!
`,

  STEP_9_SUMATIF: (identity: any) => `
Asesmen sumatif dapat dilakukan setelah pembelajaran berakhir, misalnya pada akhir satu lingkup materi (dapat terdiri atas satu atau lebih tujuan pembelajaran), pada akhir semester, atau pada akhir fase. Sementara khusus pada akhir semester, asesmen sumatif bersifat pilihan.

Untuk mendapatkan informasi murid melalui asesmen sumatif, bisa dengan beragam cara:
1. **Asesmen Kinerja (Performance assessment)**: Menunjukkan kemampuan melalui aksi langsung atau membuat produk (Berkarya).
2. Asesmen tertulis/praktik.

**TUGAS ANDA:**
1. Rancanglah panduan instrumen Asesmen Kinerja (Performance Assessment) konkret untuk asesmen sumatif pembelajaran diferensiasi dengan Tujuan Pembelajaran: "${identity.topic}" (${identity.subject}).
2. Berikan pula 10 ide Asesmen sumatif berbasis kinerja/produk/karya yang kontekstual untuk Tujuan Pembelajaran tersebut bagi murid kelas ${identity.class || "XII"} ${identity.level || "SMA"}!
`,

  // STEP 10: Finalisasi Modul Ajar (Lengkap)
  STEP_10_FINAL: (identity: any, cumulativeResults: string) => `
Sebagai Ahli Kurikulum Merdeka Terkemuka dan Pakar Pembelajaran Mendalam (Deep Learning), gabungkan dan formulasikan seluruh hasil langkah yang telah dikerjakan di bawah ini menjadi satu dokumen utuh: **MODUL AJAR (RPP) PEMBELAJARAN MENDALAM** dengan Komponen Minimum yang elegan, solid, sistematis, dan siap pakai.

IDENTITAS UMUM PERANGKAT:
- **Nama Guru**: ${identity.teacherName}
- **Sekolah/Instansi**: ${identity.schoolName}
- **NIP**: ${identity.teacherNip || "-"}
- **Fase / Kelas**: ${identity.phase} / Kelas ${identity.class}
- **Semester**: ${identity.semester || "Semester 1"}
- **Mata Pelajaran**: ${identity.subject}
- **Alokasi Waktu**: ${identity.duration || "2 x 45 Menit"}
- **Jam Pelajaran per Pekan**: ${identity.hoursPerWeek || "3 x 45 Menit"}
- **Jumlah Pekan per Tahun/2 Semester**: ${identity.weeksPerYearCount || "36 Pekan"}
- **Tempat Pembuatan**: ${identity.creationPlace || "-"}
- **Kepala Sekolah**: ${identity.principalName || "-"} (NIP: ${identity.principalNip || "-"})

HASIL KERJA LANGKAH 1 s/d 9:
${cumulativeResults}

TUGAS ANDA:
Strukturkan seluruh isian di atas ke dalam format utuh Komponen Minimum Modul Ajar di bawah ini secara rapi, indah, menggunakan Markdown terstruktur. Pastikan tidak ada informasi penting dari langkah 1-9 yang terlewat, melainkan disintesis menjadi modul yang utuh dan operasional:

# MODUL AJAR (RPP) PEMBELAJARAN MENDALAM

## I. IDENTITAS UMUM
- **Penyusun**: ${identity.teacherName}
- **Instansi**: ${identity.schoolName}
- **NIP**: ${identity.teacherNip || "-"}
- **Fase / Kelas**: Fase ${identity.phase} / Kelas ${identity.class}
- **Semester / TP**: ${identity.semester || "-"} / Tahun Ajaran Aktif
- **Mata Pelajaran**: ${identity.subject}
- **Alokasi Waktu**: ${identity.duration || "2 x 45 Menit"} (Satu Pertemuan)
- **Jam Pelajaran per Pekan**: ${identity.hoursPerWeek || "3 x 45 Menit"}
- **Alokasi Pekan / Tahun**: ${identity.weeksPerYearCount || "36 Pekan"}

## II. PROFIL MURID
- **Minat / Hobi Dominan**: ${identity.studentHobbies || "Deskripsikan secara rinci berdasarkan data minat murid"}
- **Gaya Belajar (Visual/Auditori/Kinestetik)**: ${identity.learningStyles || "Deskripsikan persentase atau kecenderungan cara belajar murid"}
- **Kondisi Lingkungan & Sarana Belajar**: ${identity.studentEnv || "Deskripsikan profil sarana, lingkungan tempat tinggal, dan latar belakang keluarga murid secara kontekstual"}

## III. IDENTIFIKASI DIMENSI PROFIL LULUSAN (DPL)
- **Dimensi Utama**: [Sebutkan 4 DPL prioritas pada pembelajaran mendalam: Kreativitas, Kolaborasi, Penalaran Kritis, Komunikasi]
- **Aktivitas Hubungan Karakter**:
  - [Uraikan secara konkret bagaimana aktivitas pembelajaran merangsang kepedulian sosial, keimanan/ketakwaan, kemandirian, dan komunikasi antarmurid]

## IV. DESAIN PEMBELAJARAN (DESKRIPSI KERANGKA)
- **Tujuan Pembelajaran (TP)**: ${identity.topic}
- **Indikator Ketercapaian Tujuan Pembelajaran (IKTP) / Alur (ATP)**:
  - [Pindahkan pemetaan dan indikator capaian mingguan/pertemuan dari hasil Langkah 2]
- **Praktik Pedagogis**: [Pindahkan model/strategi pembelajaran mendalam seperti PjBL/PBL dari Langkah 3]
- **Kemitraan Pembelajaran**: [Pindahkan mitra kolaborasi sekolah/masyarakat/orang tua dari Langkah 3]
- **Lingkungan Pembelajaran**: [Pindahkan integrasi ruang fisik, virtual & budaya belajar dari Langkah 3]
- **Pemanfaatan Digital**: [Pindahkan pemanfaatan tools assessment/perpustakaan digital dari Langkah 3]

## V. SINOPSIS PENGALAMAN BELAJAR (DEEP LEARNING ENGINE)
*Berlandaskan prinsip Mindful, Meaningful, dan Joyful:*
- **1. Tahap MEMAHAMI**:
  - [Sajikan deskripsi aktivitas guru & murid lengkap dengan alokasi waktu dari Langkah 4]
- **2. Tahap MENGAPLIKASIKAN**:
  - [Sajikan deskripsi aktivitas guru & murid lengkap dengan alokasi waktu dari Langkah 4]
- **3. Tahap MEREFLEKSIKAN**:
  - [Sajikan deskripsi aktivitas guru & murid lengkap dengan alokasi waktu dari Langkah 4]

## VI. STRATEGI PEMBELAJARAN DIFERENSIASI (LANGKAH 8)
- **Diferensiasi Konten**: [Penyesuaian materi bacaan, video, atau bahan studi kasus berdasarkan kesiapan belajar siswa]
- **Diferensiasi Proses**:
  - *Kelompok Kesiapan Rendah*: [Scaffolding intensif dari guru untuk murid yang masih kesulitan]
  - *Kelompok Kesiapan Sedang*: [Panduan penugasan terstruktur untuk murid yang sudah tahu dasar tapi belum mendalam]
  - *Kelompok Kesiapan Tinggi*: [Penugasan mandiri bersifat studi kasus mendalam/analisis dampak]
- **Diferensiasi Produk**: [Kebebasan memilih media presentasi/karya akhir sesuai gaya belajar dan minat murid]

## VII. RENCANA ASESMEN PEMBELAJARAN MENDALAM
- **A. Asesmen Diagnostik (Awal Pembelajaran)**:
  - *Tujuan*: Mengukur kesiapan belajar non-kognitif (profil belajar/sarana) dan kognitif (materi prasyarat/kompetensi).
  - *Teknik*: Tes Tertulis Pilihan Ganda.
- **B. Asesmen Formatif (Selama Proses Pembelajaran)**:
  - *Assessment for Learning (AfL) - Umpan Balik Guru*: [Pindahkan aktivitas formatif dari Langkah 9, seperti observasi, exit ticket, atau jurnal dialog]
  - *Assessment as Learning (AaL) - Refleksi Mandiri/Sejawat*: [Pindahkan instrumen penilaian diri/antar-rekan dari Langkah 5]
- **C. Asesmen Sumatif (Akhir Pembelajaran / Assessment of Learning - AoL)**:
  - *Tujuan*: Mengukur pencapaian kompetensi akhir peserta didik secara autentik.
  - *Teknik & Instrumen*: [Pindahkan Asesmen Kinerja / Karya Nyata beserta 10 ide sumatif dari Langkah 9]

## VIII. RUBRIK PENILAIAN & LAMPIRAN SOAL
### 📊 Rubrik Kriteria Pembelajaran Mendalam (Skala 4 Tingkat)
[Pindahkan tabel rubrik penilaian kinerja yang deskriptif dan akurat dari Langkah 6, lengkap dengan kriteria 4 level: Baru Memulai, Berkembang, Cakap, Sangat Berkembang]

### 📝 Lampiran 1: Instrumen Soal Asesmen Diagnostik Non-Kognitif
[Tampilkan 3 butir soal PG beserta kunci jawaban dari Langkah 7-A]

### 📝 Lampiran 2: Instrumen Soal Asesmen Diagnostik Kognitif (Materi Prasyarat)
[Tampilkan 3 butir soal PG berjenjang kesulitan beserta kunci jawaban dari Langkah 7-B]

### 📝 Lampiran 3: Instrumen Soal Asesmen Diagnostik Kognitif (Tingkat Kompetensi)
[Tampilkan butir-butir soal PG berbasis Taksonomi Bloom (mengingat s/d menciptakan) beserta kunci jawaban dari Langkah 7-C]

---

### KOTAK PENGESAHAN DOKUMEN
Mengetahui,
Kepala Sekolah: ${identity.principalName || "(Nama Kepala Sekolah)"}
NIP: ${identity.principalNip || "-"}

Serta dibuat di: ${identity.creationPlace || "-"}
Oleh Guru Mata Pelajaran: ${identity.teacherName}
NIP: ${identity.teacherNip || "-"}
`
};
