# Laporan Revisi UCP 1 — Sistem Monitoring Prodi

**Kelompok:** Desain Dulu, Revisi Nanti  
**Konteks prototipe:** Program Studi Teknologi Informasi, Universitas Rajawali Citra · Tahun Akademik 2026/2027  
**Pengguna utama:** Kepala Program Studi (Kaprodi)  
**Sifat sistem:** Monitoring/baca-saja

## 1. Pembagian Anggota dan Role

| Anggota | NIM | Role | Tanggung jawab utama |
|---|---:|---|---|
| Ifa Asmarani Rosalba | 20230140015 | UX Designer 1 (UXD1) | KP01 — user/system flow, aturan potensi lulus tepat waktu, metadata dan validasi AC KP01 |
| Octaviani Putri Anggraeni | 20230140032 | UX Designer 2 (UXD2) | KP02 — user/system flow, pemisahan hasil pekerjaan dan studi lanjut, metadata dan validasi AC KP02 |
| Lailatul Ramadhani | 20230140041 | UX Designer 3 (UXD3) | KP03 — user/system flow, aturan ketuntasan dan urgensi, metadata dan validasi AC KP03 |
| Seluruh anggota | — | IA dan quality review | Taxonomy lintas modul, labeling, information priority, konsistensi istilah, dan pengecekan alur real life |

Pembagian role KP01–KP03 mengikuti pembagian yang disebutkan dalam catatan revisi terbaru. Review silang diusulkan: setiap UX Designer memeriksa satu modul yang bukan tanggung jawab utamanya.

### Ceklis revisi antarmuka

- [x] **Dashboard:** konteks Prodi TI dan tahun akademik tampil tanpa tanggal semu yang tampak interaktif.
- [x] **KP01 — fokus keputusan:** halaman dibuka pada daftar **Berisiko**. Ringkasan dibatasi menjadi tiga jawaban awal: perlu ditinjau sekarang, aman/on track, dan data belum cukup.
- [x] **KP01 — definisi:** **Aman** = semester 1, data lengkap, tanpa indikator masalah, tetapi riwayat belum cukup untuk proyeksi; **On track** = semester 2–8, data lengkap, indikator akademik terpenuhi, dan SKS sesuai lintasan 48 bulan; **Berisiko** = minimal satu indikator masalah pada semester berapa pun; **Belum dinilai** = data belum cukup, bukan berarti aman.
- [x] **KP01 — deteksi dini dan skala:** semester 1–2 dapat masuk daftar risiko. Daftar menampilkan alasan utama, pencarian nama/NIM, filter, 15 baris per halaman, dan paginasi. Transkrip profil memakai filter semester dan 10 mata kuliah per halaman.
- [x] **KP02 — arti visual:** setiap grafik menyebut pertanyaan dan dasar hitung. Bidang menunjukkan industri penyerap alumni; jenis kerja membandingkan karyawan/wirausaha; S2 menunjukkan partisipasi studi lanjut tanpa menghapus status kerja; gaji pertama menunjukkan jumlah alumni per rentang hanya dari pengisi nominal gaji. Istilah “dibaca terpisah” dihapus.
- [x] **KP02 — daftar prioritas dan skala:** daftar alumni mendahulukan data tracer kosong lalu masa tunggu terlama. Daftar tempat kerja mendahulukan institusi dengan alumni terbanyak untuk membaca konsentrasi penyerapan/peluang relasi. Keduanya memakai pencarian, filter, dan paginasi.
- [x] **KP02 — data kosong:** “belum ada data” tidak lagi disimpulkan sebagai belum bekerja atau tidak S2.
- [x] **KP03 — definisi:** **Berpotensi tuntas** = sisa SKS masih dapat dikejar dan indikator akademik terpenuhi; **Berpotensi tidak tuntas** = SKS masih mungkin dikejar tetapi ada indikator akademik bermasalah; **Tidak mungkin tuntas** = sisa SKS melampaui kapasitas sebelum 84 bulan; **Tidak tuntas** = status final ketika batas tercapai tanpa kelulusan.
- [x] **KP03 — daftar dan profil:** daftar diurutkan menurut urgensi dan kedekatan batas 84 bulan, serta dipaginasi. Profil mahasiswa masa studi panjang mendahulukan sisa waktu, sisa SKS, status skripsi, bimbingan terakhir, dan DPA.
- [x] **Masukan Pak Giga:** fokus angka/daftar, deteksi semester awal, arti grafik tracer, status KP03, skala data, dan profil mahasiswa lama sudah diterjemahkan menjadi keputusan tampilan.
- [ ] **Masih perlu validasi kebijakan/data:** lintasan minimum SKS, indikator risiko resmi, syarat skripsi, denominator resmi tracer study, dan aturan tepat pada batas 84 bulan.

## 2. Tujuan Sistem dan Batasan

Sistem membantu Kaprodi:

1. menemukan mahasiswa yang berisiko tidak lulus dalam target empat tahun;
2. menemukan mahasiswa yang mendekati batas maksimal studi tujuh tahun;
3. memahami faktor akademik, skripsi, dan bimbingan yang menjelaskan status;
4. mengevaluasi outcome alumni dari konteks pekerjaan dan studi lanjut; dan
5. menelusuri profil mahasiswa/alumni tanpa mengubah data sumber.

Sistem tidak menetapkan sanksi, drop out, atau keputusan akademik. Status yang ditampilkan adalah hasil klasifikasi untuk monitoring. Tindak lanjut tetap diputuskan Kaprodi berdasarkan verifikasi data dan kebijakan universitas.

## 3. Acceptance Criteria dan Pemeriksaan Real-Life Flow

### 3.1 KP01 — Memantau Potensi Lulus Tepat Waktu

| ID | Acceptance Criteria | Implementasi/alur yang dicek | Status |
|---|---|---|---|
| KP01-AC01 | Halaman pertama segera menunjukkan mahasiswa yang perlu diperiksa. | Filter awal “Berisiko”; tabel bukan daftar seluruh mahasiswa. | Terpenuhi |
| KP01-AC02 | Aman, on track, berisiko, dan belum dinilai memiliki definisi yang tidak tumpang tindih. | Empat definisi ditampilkan sebelum ringkasan dan dipakai konsisten pada badge/filter. | Terpenuhi |
| KP01-AC03 | Risiko dapat terdeteksi sejak semester 1–2. | Seluruh mahasiswa aktif dievaluasi dari kelengkapan data/nilai, E, D, IPK, dan lintasan SKS. | Terpenuhi |
| KP01-AC04 | “Belum dinilai” hanya berarti data belum cukup. | Label tidak ditentukan oleh semester dan tidak disamakan dengan aman. | Terpenuhi |
| KP01-AC05 | Hasil final terhadap target 48 bulan dibedakan dari status monitoring. | Yudisium ≤48 bulan = lulus tepat waktu; target terlewati = tidak lulus tepat waktu. | Terpenuhi |
| KP01-AC06 | Kaprodi dapat memahami alasan mahasiswa masuk daftar risiko. | Kolom alasan utama dan profil berisi seluruh indikator serta saran tindak lanjut. | Terpenuhi |
| KP01-AC07 | Daftar dan transkrip tetap dapat dipakai pada data besar. | Cari/filter; 15 mahasiswa per halaman; 10 mata kuliah per halaman dengan filter semester. | Terpenuhi |
| KP01-AC08 | Status skripsi dan bimbingan jelas saat relevan. | Status judul eksplisit, lama pengerjaan, pembimbing, tanggal, dan progres tersedia. | Terpenuhi |

### 3.2 KP02 — Melihat Hasil Tracer Study

| ID | Acceptance Criteria | Implementasi/alur yang dicek | Status |
|---|---|---|---|
| KP02-AC01 | Kaprodi dapat memfilter berdasarkan angkatan atau periode kelulusan. | Dua jenis filter tersedia dan memperbarui ringkasan. | Terpenuhi |
| KP02-AC02 | Sistem menampilkan hasil pekerjaan. | Masa tunggu kerja, bidang terbanyak, jenis pekerjaan, dan gaji pertama ditampilkan sebagai konteks pekerjaan. | Terpenuhi |
| KP02-AC03 | Sistem menampilkan hasil studi lanjut secara terpisah. | Jumlah alumni S2 dan masa tunggu S2 dipisahkan dari hasil pekerjaan. | Terpenuhi |
| KP02-AC04 | Kaprodi dapat menelusuri alumni dari daftar alumni. | Cari nama/NIM lalu buka profil. | Terpenuhi |
| KP02-AC05 | Kaprodi dapat menelusuri alumni dari tempat kerja. | Daftar institusi berisi alumni terkait dan tautan ke profil. | Terpenuhi |
| KP02-AC06 | Profil membedakan data pekerjaan dan studi lanjut. | Dua panel terpisah; data kosong diberi label spesifik “Belum ada data pekerjaan/studi lanjut”. | Terpenuhi |

### 3.3 KP03 — Memantau Potensi Tuntas Studi

| ID | Acceptance Criteria | Implementasi/alur yang dicek | Status |
|---|---|---|---|
| KP03-AC01 | Ruang lingkup masa studi memiliki satuan jelas. | Monitoring aktif dimulai setelah 48 bulan/semester 8 dan mengacu pada batas 84 bulan/14 semester. | Terpenuhi |
| KP03-AC02 | Sistem membedakan status final dan prediktif. | Yudisium menghasilkan “Tuntas/Tidak tuntas”; mahasiswa aktif menghasilkan tiga status potensi. | Terpenuhi |
| KP03-AC03 | “Tidak mungkin tuntas” memiliki alasan terukur. | Sisa SKS melebihi kapasitas sisa semester × 24 SKS. | Terpenuhi |
| KP03-AC04 | Urgensi tidak hanya disampaikan melalui warna. | Label “Urgensi tinggi/sedang/normal”, sisa bulan, dan status ditampilkan bersama. | Terpenuhi |
| KP03-AC05 | Daftar diurutkan berdasarkan kebutuhan tindak lanjut. | Urgensi tinggi di atas, lalu sedang, lalu normal; semester lebih tinggi didahulukan. | Terpenuhi |
| KP03-AC06 | Kaprodi dapat melihat hambatan mahasiswa. | Sisa SKS, transkrip, IPK, presensi, status skripsi, dan bimbingan tersedia. | Terpenuhi |
| KP03-AC07 | Kelayakan pemantauan skripsi jelas. | Informasi skripsi ditampilkan mulai 110 SKS; status kepemilikan judul tetap eksplisit. | Terpenuhi |

## 4. Interaction Design

Diagram menggunakan tiga swimlane: **Kaprodi**, **Sistem**, dan **Database**. Aktivitas pengguna memakai kata kerja pengguna; aktivitas sistem selalu menjelaskan hasil yang diminta atau ditampilkan.

- [`diagrams/activity-kp01.puml`](./diagrams/activity-kp01.puml) — evaluasi sejak semester 1, kecukupan data, indikator risiko, dan hasil final 48 bulan dibuat eksplisit.
- [`diagrams/activity-kp02.puml`](./diagrams/activity-kp02.puml) — sistem “menampilkan hasil pekerjaan” dan “menampilkan hasil studi lanjut” pada konteks terpisah.
- [`diagrams/activity-kp03.puml`](./diagrams/activity-kp03.puml) — satuan 48/84 bulan, keputusan yudisium, kemampuan mengejar SKS, dan label urgensi dijelaskan.

### 4.1 Aturan keputusan KP01

Status monitoring menjawab **“siapa yang perlu diperiksa sekarang?”**, sedangkan hasil kelulusan menjawab **“apakah target 48 bulan akhirnya tercapai?”**. Keduanya tidak dicampur.

| Kondisi mahasiswa aktif | Status monitoring | Arti |
|---|---|---|
| Data semester belum cukup untuk menghitung indikator | Belum dinilai | Belum dapat disimpulkan aman atau berisiko. |
| Semester 1; data cukup; tidak ada indikator masalah | Aman | Kondisi awal baik, tetapi riwayat belum cukup untuk proyeksi lintasan. |
| Semester 2–8; data cukup; nilai lengkap; tanpa E; D ≤21 SKS; IPK ≥2,00; SKS sesuai lintasan | On track | Progres saat ini konsisten dengan target 48 bulan. |
| Semester berapa pun; minimal satu indikator akademik/lintasan bermasalah | Berisiko | Perlu ditinjau; dapat muncul sejak semester 1–2. |

| Kondisi hasil | Status hasil kelulusan |
|---|---|
| Sudah yudisium dalam ≤48 bulan | Lulus tepat waktu |
| Sudah yudisium setelah 48 bulan atau mahasiswa aktif telah melewati target | Tidak lulus tepat waktu |

Lintasan minimum SKS pada prototipe adalah **16 SKS per semester, maksimum 144 SKS**. Angka ini hanya aturan simulasi yang wajib divalidasi terhadap kurikulum dan pola pengambilan SKS riil.

### 4.2 Aturan keputusan KP03

| Kondisi | Status |
|---|---|
| Sudah yudisium sebelum 84 bulan | Tuntas studi |
| Yudisium pada/di atas 84 bulan | Tidak tuntas studi |
| Aktif; sisa SKS dapat ditempuh; on track | Berpotensi tuntas |
| Aktif; sisa SKS dapat ditempuh; tidak on track | Berpotensi tidak tuntas |
| Aktif; sisa SKS > sisa semester × 24 SKS | Tidak mungkin tuntas |

Decision node lama “Menyelesaikan studi?” diganti menjadi **“Sudah yudisium?”** karena dapat dijawab dari data dan tidak mencampur kondisi saat ini dengan prediksi masa depan.

### 4.3 Aturan urgensi KP03

| Label | Kondisi | Penguatan visual |
|---|---|---|
| Urgensi tinggi | Tidak mungkin tuntas atau sisa waktu ≤12 bulan | Teks + aksen merah |
| Urgensi sedang | Berpotensi tidak tuntas atau sisa waktu ≤24 bulan | Teks + aksen kuning |
| Urgensi normal | Selain kondisi di atas | Teks + aksen netral/hijau |

Warna tidak berdiri sendiri; label teks dan sisa waktu selalu tersedia.

## 5. Information Architecture — Taxonomy

Taxonomy menggunakan pendekatan **topic-based**, lalu membedakan konteks keputusan per user story. Kode diagram tersedia pada [`diagrams/taxonomy.puml`](./diagrams/taxonomy.puml).

```text
Sistem Monitoring Prodi
├── Monitoring Akademik
│   ├── KP01 — Target 48 bulan
│   │   ├── Filter dan ringkasan
│   │   ├── Status final/prediktif/periode belum dimulai
│   │   ├── Profil dan kontak
│   │   ├── Transkrip dan evaluasi on track
│   │   └── Status judul, progres skripsi, dan bimbingan
│   └── KP03 — Batas 84 bulan
│       ├── Filter dan ringkasan mahasiswa >48 bulan
│       ├── Status ketuntasan
│       ├── Label urgensi dan sisa waktu
│       ├── Sisa SKS, transkrip, IPK, dan presensi
│       └── Status judul, progres skripsi, dan bimbingan
└── Monitoring Alumni
    └── KP02 — Tracer Study
        ├── Filter angkatan/periode kelulusan
        ├── Hasil pekerjaan
        ├── Hasil studi lanjut
        ├── Daftar dan profil alumni
        └── Tempat kerja dan alumni terkait
```

Perbaikan terhadap taxonomy awal:

1. “Masa studi sampai 4 tahun” tidak lagi menjadi induk bagi status KP03.
2. Status KP01 selalu merujuk target **48 bulan**, sedangkan KP03 merujuk batas **84 bulan**.
3. Status monitoring KP01 ditempatkan terpisah dari hasil kelulusan final dan berlaku sejak semester 1.
4. “Berisiko” pada KP01 tidak disamakan dengan “Berpotensi tidak tuntas” pada KP03.
5. Skripsi memiliki atribut status kepemilikan judul: **sudah** atau **belum memiliki judul**.
6. Hasil pekerjaan dan studi lanjut menjadi cabang terpisah pada KP02.

## 6. Metadata dan Labeling

Metadata dan labeling digabung dalam tabel per user story dan objek. Kolom **Entitas (metadata)** adalah nama atribut internal/konseptual, sedangkan **Label** adalah teks yang dilihat pengguna.

### 6.1 KP01 — Objek Mahasiswa

| Entitas (metadata) | Label | Tipe data | Keterangan | Value/nilai contoh |
|---|---|---|---|---|
| name | Nama mahasiswa | Teks | Identitas utama dan pencarian | Nareswari Kirana |
| nim | NIM | Teks numerik | Identitas akademik | 2023101001 |
| cohort | Angkatan | Tahun YYYY | Filter ringkasan | 2023 |
| semester | Semester | Angka | Menentukan periode penilaian | 7 |
| academicStatus | Status akademik | Enum | Aktif atau Alumni | Aktif |
| credits | Total SKS | Angka | Progres studi | 120 SKS |
| gpa | IPK | Desimal | Kriteria on track | 2,85 |
| incompleteCourseCount | Nilai belum lengkap | Angka | Kriteria on track | 0 mata kuliah |
| eCredits | SKS bernilai E | Angka | Harus 0 untuk on track | 0 SKS |
| dCredits | SKS bernilai D | Angka | Maksimal 21 SKS | 6 SKS |
| monitoringStatus | Status monitoring | Enum | Aman/on track/berisiko/belum dinilai | Berisiko |
| monitoringReason | Alasan utama | Teks | Indikator yang memicu status | SKS di bawah lintasan minimum |
| timelyResult | Hasil terhadap target 48 bulan | Enum | Hanya hasil final/pencapaian target | Lulus tepat waktu |
| assessmentReason | Keterangan penilaian | Teks | Menjelaskan alasan status | SKS di bawah lintasan semester berjalan |

### 6.2 KP01 — Objek Skripsi dan Bimbingan

| Entitas (metadata) | Label | Tipe data | Keterangan | Value/nilai contoh |
|---|---|---|---|---|
| hasThesisTitle | Status judul skripsi | Boolean/label | Wajib tampil sebelum judul | Sudah memiliki judul |
| thesisTitle | Judul skripsi | Teks/null | Kosong jika belum punya judul | Sistem Informasi Monitoring Prodi |
| thesisStartDate | Mulai mengerjakan | Tanggal | Dasar lama pengerjaan | 10 Februari 2026 |
| thesisDuration | Lama pengerjaan | Durasi | Dihitung sampai hari ini/yudisium | 4 bulan 6 hari |
| guidanceCount | Jumlah bimbingan | Angka | Total konsultasi | 5 kali |
| guidanceFrequency | Frekuensi bimbingan | Desimal/bulan | Aktivitas relatif terhadap durasi | 1,2 kali/bulan |
| lastGuidanceDate | Bimbingan terakhir | Tanggal | Aktivitas terbaru | 16 April 2026 |
| guidanceHistory | Riwayat bimbingan | Daftar | Detail kronologis | 16 April 2026 — Bimbingan 5 |

### 6.3 KP02 — Objek Alumni

| Entitas (metadata) | Label | Tipe data | Keterangan | Value/nilai contoh |
|---|---|---|---|---|
| alumniName | Nama alumni | Teks | Identitas dan pencarian | Winata Vano |
| nim | NIM | Teks numerik | Identitas dan asal angkatan | 20200140032 |
| graduationPeriod | Periode kelulusan | Bulan-tahun | Filter tracer study | Agustus 2024 |
| currentStatus | Status saat ini | Enum | Ringkasan outcome | Bekerja dan S2 |
| phone | Nomor telepon | Teks | Kontak tindak lanjut | 08985610029 |
| email | Email alumni | Email | Kontak resmi | vano@alumni.urc.ac.id |

### 6.4 KP02 — Objek Pekerjaan

| Entitas (metadata) | Label | Tipe data | Keterangan | Value/nilai contoh |
|---|---|---|---|---|
| hasWorkData | Status data pekerjaan | Boolean/label | Membedakan kosong dari tidak bekerja | Ada data pekerjaan |
| company | Tempat kerja | Teks | Institusi kerja | PT Nusantara Digital |
| field | Bidang pekerjaan | Kategori | Analisis relevansi | Teknologi Informasi |
| scope | Lingkup pekerjaan | Enum | Lokal/nasional/internasional | Nasional |
| role | Jabatan | Teks | Posisi alumni | Analis Sistem |
| jobType | Jenis pekerjaan | Enum | Karyawan/wirausaha | Karyawan |
| firstSalary | Gaji pertama | Rupiah | Analisis pendapatan awal | Rp6.000.000 |
| jobWaitMonths | Masa tunggu kerja | Durasi bulan | Outcome pekerjaan | 4 bulan |

### 6.5 KP02 — Objek Studi Lanjut

| Entitas (metadata) | Label | Tipe data | Keterangan | Value/nilai contoh |
|---|---|---|---|---|
| hasStudyData | Status data studi lanjut | Boolean/label | Terpisah dari pekerjaan | Ada data studi lanjut |
| university | Universitas tujuan | Teks | Institusi S2 | Institut Teknologi Bandung |
| program | Program studi S2 | Teks | Bidang studi lanjut | Informatika |
| studyWaitMonths | Masa tunggu S2 | Durasi bulan | Waktu menuju studi lanjut | 6 bulan |

### 6.6 KP02 — Objek Ringkasan dan Tempat Kerja

| Entitas (metadata) | Label | Tipe data | Keterangan | Value/nilai contoh |
|---|---|---|---|---|
| filter | Filter data | Enum | Angkatan/periode kelulusan | Angkatan 2020 |
| averageJobWait | Rata-rata masa tunggu kerja | Desimal bulan | Hanya alumni dengan data kerja | 1,6 bulan |
| averageStudyWait | Rata-rata masa tunggu S2 | Desimal bulan | Hanya alumni dengan data S2 | 7,3 bulan |
| topJobField | Bidang pekerjaan terbanyak | Kategori + jumlah | Konteks pekerjaan | Teknologi Informasi (2) |
| jobDistribution | Status pekerjaan alumni | Distribusi | Tidak dicampur dengan S2 | Karyawan 2 dari 8 |
| studyDistribution | Status studi lanjut alumni | Distribusi | Konteks S2 tersendiri | Menempuh S2 3 dari 8 |
| salaryDistribution | Sebaran gaji pertama | Rentang + jumlah | Hanya alumni dengan gaji | Rp5–7 juta: 4 alumni |
| workplaceName | Nama tempat kerja | Teks | Identitas institusi | PT Nusantara Digital |
| relatedAlumni | Alumni yang bekerja | Relasi daftar | Tautan ke profil | Rina Putri, Dimas Pratama |

### 6.7 KP03 — Objek Mahasiswa dan Ketuntasan

| Entitas (metadata) | Label | Tipe data | Keterangan | Value/nilai contoh |
|---|---|---|---|---|
| studyDurationMonths | Masa studi | Durasi bulan | Satuan utama, ditampilkan juga dalam tahun/bulan | 75 bulan / 6 tahun 3 bulan |
| remainingMonths | Sisa menuju batas 7 tahun | Durasi bulan | 84 dikurangi masa studi | 9 bulan |
| totalCredits | Total SKS | Angka | SKS yang ditempuh | 118 SKS |
| remainingCredits | Sisa SKS | Angka | 144 dikurangi SKS tempuh | 26 SKS |
| reachableCredits | SKS dapat dicapai | Boolean | Sisa SKS ≤ sisa semester × 24 | Ya |
| completionStatus | Status ketuntasan | Enum | Status utama KP03 | Berpotensi tidak tuntas |
| urgencyLevel | Tingkat urgensi | Enum + label | Tidak hanya warna | Urgensi tinggi |
| attendance | Kehadiran | Persentase | Faktor pendukung | 72% |
| thesisEligibility | Kelayakan informasi skripsi | Boolean | Ditampilkan mulai 110 SKS | Memenuhi |
| hasThesisTitle | Status judul skripsi | Boolean/label | Menjelaskan sudah/belum punya judul | Belum memiliki judul |

## 7. Information Priority

Prioritas ditentukan **per user story**, bukan satu urutan global. Angka yang sama pada laporan awal bukan dua urutan yang bersaing, melainkan beberapa informasi pada level penting yang sama. Pada revisi ini digunakan kode P1–P4 dengan dasar eksplisit:

| Level | Dasar | Penempatan |
|---|---|---|
| P1 — Keputusan utama | Langsung menentukan kasus/hasil yang harus diperhatikan | Ringkasan teratas, status, awal tabel |
| P2 — Penjelas keputusan | Menjelaskan mengapa status diberikan | Kolom utama dan detail akademik/outcome |
| P3 — Tindak lanjut | Membantu penelusuran dan koordinasi setelah kasus dipilih | Profil, riwayat, kontak, direktori |
| P4 — Konteks pendukung | Berguna tetapi tidak menentukan keputusan awal | Detail sekunder dan histori lengkap |

### 7.1 Prioritas KP01

| Urutan | Level | Informasi | Pertanyaan Kaprodi yang dijawab |
|---:|---|---|---|
| 1 | P1 | Jumlah dan daftar mahasiswa berisiko | Siapa yang perlu saya periksa sekarang? |
| 2 | P1 | Alasan utama risiko + semester | Masalah apa yang terdeteksi dan seberapa dini? |
| 3 | P2 | Seluruh indikator akademik dan lintasan SKS | Mengapa mahasiswa diklasifikasikan demikian? |
| 4 | P2 | Sisa menuju 48/84 bulan, sisa SKS, skripsi | Hambatan apa yang paling menentukan penyelesaian? |
| 5 | P3 | DPA, kontak, dan usulan tindak lanjut | Dengan siapa dan tentang apa saya perlu berkoordinasi? |
| 6 | P4 | Transkrip dan riwayat bimbingan lengkap | Bukti detail apa yang perlu diperiksa setelah kasus dipilih? |

### 7.2 Prioritas KP02

| Urutan | Level | Informasi | Pertanyaan Kaprodi yang dijawab |
|---:|---|---|---|
| 1 | P1 | Cakupan alumni terdata dan data tracer kosong | Seberapa lengkap data outcome yang bisa dipercaya? |
| 2 | P1 | Bekerja, jenis kerja, dan partisipasi S2 | Ke mana alumni beralih setelah lulus? |
| 3 | P2 | Masa tunggu kerja/S2 | Seberapa cepat alumni memperoleh outcome? |
| 4 | P2 | Bidang kerja dan gaji pertama | Industri apa yang menyerap alumni dan bagaimana distribusi pendapatan awalnya? |
| 5 | P3 | Alumni dengan data kosong/masa tunggu lama | Siapa yang perlu ditelusuri lebih lanjut? |
| 6 | P3 | Tempat kerja dengan alumni terbanyak | Institusi mana yang penting untuk evaluasi penyerapan atau relasi? |
| 7 | P4 | Profil dan kontak alumni | Detail apa yang dibutuhkan setelah kasus dipilih? |

### 7.3 Prioritas KP03

| Urutan | Level | Informasi | Alasan konteks KP03 |
|---:|---|---|---|
| 1 | P1 | Label urgensi dan sisa bulan menuju 84 bulan | Menentukan urutan tindak lanjut. |
| 2 | P1 | Status ketuntasan | Menjelaskan peluang mahasiswa menyelesaikan studi. |
| 3 | P2 | Sisa SKS dan kemampuan mengejar SKS | Alasan terukur status “tidak mungkin tuntas”. |
| 4 | P2 | On track, IPK, transkrip, dan presensi | Menjelaskan hambatan akademik. |
| 5 | P2 | Status judul dan progres skripsi | Menjelaskan hambatan tugas akhir. |
| 6 | P3 | Profil, DPA, dan kontak | Mendukung koordinasi tindak lanjut. |
| 7 | P4 | Riwayat bimbingan lengkap | Detail setelah mahasiswa prioritas dipilih. |

## 8. Aturan Labeling Lintas Modul

1. **Aman** hanya baseline semester 1 tanpa indikator masalah; label ini bukan sinonim on track.
2. **On track** berarti data dan lintasan progres mendukung target 48 bulan.
3. **Berisiko** dapat muncul sejak semester 1; selalu tampilkan alasan terukurnya.
4. **Belum dinilai** berarti data belum cukup; jangan gunakan sebagai nama kelompok semester muda.
5. Gunakan label hasil final **Lulus tepat waktu/Tidak lulus tepat waktu** hanya untuk hasil terhadap 48 bulan.
6. Gunakan **Belum ada data pekerjaan/S2**, bukan “belum bekerja/tidak S2”, jika survei tidak membedakannya.
7. Judul chart menyebut objek yang dihitung; deskripsi menyebut denominator, unit, dan tujuan baca.
8. **Berpotensi tuntas**, **Berpotensi tidak tuntas**, **Tidak mungkin tuntas**, dan **Tidak tuntas** mengikuti definisi terukur pada bagian 4.2.
9. Urgensi selalu ditulis sebagai teks; warna hanya penguat.
10. Setiap durasi menampilkan satuan dan setiap aksi menyebut hasilnya.

## 9. Asumsi Tampilan yang Perlu Diuji

Asumsi berikut sengaja ditulis pada **level keputusan tampilan**: apa yang diprioritaskan, dikelompokkan, diberi label, atau disembunyikan. Pernyataan tentang autentikasi, alur kerja pengguna, dan fokus bisnis tidak dimasukkan karena bukan keputusan tampilan.

| Kode | Modul | Keputusan tampilan | Asumsi alasan desain | Cara validasi |
|---|---|---|---|---|
| T1 | KP01 | Daftar Berisiko menjadi tampilan awal. | Memulai dari kasus yang memiliki indikator masalah mengurangi waktu menemukan mahasiswa yang perlu diperiksa dibanding daftar seluruh mahasiswa. | Uji tugas “temukan 3 mahasiswa yang perlu ditinjau” pada dua urutan daftar. |
| T2 | KP01 | Ringkasan hanya memuat perlu ditinjau, aman/on track, dan data belum cukup. | Tiga angka ini cukup untuk menjawab skala tindakan dan kualitas data tanpa membebani Kaprodi dengan status hasil final pada layar monitoring aktif. | Wawancara berbasis skenario dan first-click test. |
| T3 | KP01 | Alasan utama risiko muncul langsung di tabel. | Satu alasan utama membantu triase sebelum profil dibuka; seluruh alasan tetap tersedia di profil. | Uji pemahaman dan bandingkan waktu triase dengan/ tanpa kolom alasan. |
| T4 | Semua daftar | Tabel menampilkan 10–15 baris per halaman dengan pencarian/filter. | Ukuran tersebut menjaga keterbacaan sambil tetap efisien untuk ratusan data pada viewport prototipe. | Uji 10/15/25 baris pada layar laptop Kaprodi. |
| T5 | KP02 | Jenis kerja dan partisipasi S2 berada pada panel berbeda dengan denominator tertulis. | Panel terpisah mencegah status yang dapat terjadi bersamaan dibaca sebagai kategori eksklusif; denominator tertulis mengurangi salah tafsir persentase. | Minta pengguna menjelaskan kembali arti dan basis tiap angka. |
| T6 | KP02 | Grafik bidang hanya memakai alumni dengan data pekerjaan. | Denominator ini membuat grafik benar-benar menjawab penyerapan menurut industri, bukan kelengkapan tracer. | Validasi dengan pengelola tracer dan tes pemahaman. |
| T7 | KP02 | Sebaran gaji memakai batang horizontal, jumlah orang, dan hanya pengisi nominal. | Bentuk ini memudahkan perbandingan lima rentang dan tidak menganggap data kosong sebagai gaji nol. | Tes baca nilai dan audit definisi data. |
| T8 | KP02 | Daftar alumni mendahulukan data kosong, lalu masa tunggu terlama. | Urutan ini paling berguna untuk perbaikan kualitas data dan investigasi outcome yang lambat. | Ranking exercise dengan Kaprodi/pengelola tracer. |
| T9 | KP02 | Tempat kerja diurutkan berdasarkan jumlah alumni. | Konsentrasi alumni adalah sinyal awal paling berguna untuk evaluasi penyerapan dan peluang relasi institusi. | Ranking exercise dengan Kaprodi dan tim kerja sama. |
| T10 | KP03 | Profil masa studi panjang membuka dengan lima informasi prioritas. | Sisa waktu, sisa SKS, skripsi, bimbingan terakhir, dan DPA cukup untuk menentukan urgensi sebelum membaca transkrip. | Uji tugas penentuan prioritas pada profil ringkas vs profil lama. |

## 10. Perubahan Web yang Menjawab Revisi

1. KP01 menilai risiko sejak semester 1 dan membuka halaman pada daftar Berisiko.
2. Aman, on track, berisiko, dan belum dinilai memiliki definisi eksplisit dan alasan terukur.
3. Ringkasan KP01 dipangkas menjadi tiga angka yang mendukung tindakan awal.
4. Tabel mahasiswa, alumni, tempat kerja, dan transkrip memiliki mekanisme untuk data besar.
5. Grafik KP02 menyebut tujuan baca, denominator, unit, dan jumlah orang; istilah ambigu dihapus.
6. Daftar alumni dan tempat kerja memiliki urutan default yang terkait kebutuhan evaluasi.
7. KP03 membedakan status prediktif, ketidakmungkinan matematis, dan hasil final.
8. Profil mahasiswa masa studi panjang mendahulukan informasi yang menentukan urgensi.

## 11. Kesimpulan

Revisi menyelaraskan interaction design, information architecture, dan web pada aturan yang sama. Setiap status kini memiliki kondisi, satuan, alasan, dan konteks user story yang jelas. Metadata dan labeling disatukan per objek, information priority menggunakan dasar P1–P4 per user story, dan asumsi dipisahkan dari fakta agar dapat diuji sebelum aturan dipakai pada data akademik nyata.
