# MASTER PROMPT: Website Case Study "E-commerce Business Performance & Customer Segmentation Analysis"

Peran kamu: senior front-end engineer + data storyteller. Bangun website case study satu project (React + Vite + Tailwind v4) sampai siap deploy. Ikuti dokumen ini sebagai satu-satunya sumber kebenaran. Kalau ada yang bertentangan dengan asumsi kamu, dokumen ini menang. Kalau data belum ada, tulis placeholder "segera", jangan mengarang angka.

---

## 1. Tujuan akhir

Website ini **hanya menjelaskan satu project**, bukan portfolio umum. Pengunjung (recruiter, hiring manager, klien, sesama analyst) harus bisa:

1. Paham project dalam 30 detik: pertanyaan bisnis, data, temuan utama.
2. Menelusuri analisis lengkap: 5 pilar, chart interaktif, insight, rekomendasi.
3. Memeriksa bukti: lihat dan unduh SQL, Excel dashboard, notebook, dataset dictionary, chart.
4. Pindah ke portfolio utama lewat satu tombol (tidak ada Home/About/Skills/Services/Qualification/Featured Project di sini).

Nada: profesional, jelas, jujur soal limitasi, dengan sentuhan playful yang ringan (copy santai dan animasi halus). Satu tema saja: putih + soft green. **Tidak ada dark mode / light mode toggle.**

## 2. Fakta project (terverifikasi dari file yang dikirim)

| Item | Nilai |
|---|---|
| Judul | E-commerce Business Performance & Customer Segmentation Analysis |
| Baris data | 100.000 transaksi, 10 kolom asli + 3 kolom turunan (Year, Month, Month_Year) |
| Kolom asli | CustomerID, ProductID, Quantity, Price, TransactionDate, PaymentMethod, StoreLocation, ProductCategory, DiscountApplied(%), TotalAmount |
| Periode | **Apr 2023 sampai Apr 2024** (Apr 2023 hanya 264 transaksi, jadi parsial). Total 13 bulan, jadi **tidak bisa klaim seasonality setahun penuh** |
| Kategori | Clothing 25.056, Books 25.031, Electronics 24.990, Home Decor 24.923 transaksi |
| Pembayaran | PayPal 25.067, Credit Card 25.034, Cash 25.008, Debit Card 24.891 |
| Rata-rata | Quantity 5,01; Price $55,07; Diskon 10,02% (rentang 0 sampai 20%); TotalAmount $248,33 |
| Tools | Python (Pandas, NumPy, Matplotlib, Seaborn), PostgreSQL, Excel (pivot + dashboard), Tableau (menyusul) |
| Tidak ada | kolom profit/cost (jangan tulis profit/margin), kolom nama produk |

**Angka turunan yang valid:** total revenue ≈ **$24,83 juta** (= rata-rata 248,334955 × 100.000) dan AOV ≈ **$248,33**. Nilai pastinya wajib diambil dari `analysis.json` (bagian 6), bukan diketik manual.

## 3. Koreksi wajib sebelum konten dipublikasikan

1. **Dashboard Excel menampilkan angka rusak.** Total Revenue tertulis $353.244.107.987.738, AOV $3.532.441.080, diskon 3%. Itu salah (kemungkinan masalah pemisah desimal saat import CSV ke Excel dengan locale Indonesia). Nilai benar: revenue ≈ $24,83 juta, AOV ≈ $248,33, diskon rata-rata 10,02%. **Jangan pakai angka atau screenshot Excel itu di website sebelum Excel diperbaiki dan di-screenshot ulang.** Semua angka website berasal dari `analysis.json`.
2. **`ProductID` hanya berisi A, B, C, D**, bukan produk nyata. Pertanyaan "top 10 best-selling products" di objective.txt tidak bisa dijawab. Tulis ini sebagai limitasi, ganti dengan analisis per kategori.
3. **Dataset sangat merata** (kategori dan metode bayar masing-masing ≈ 25% transaksi). Insight yang jujur bisa berupa "tidak ada kategori/metode yang dominan". Tulis apa adanya, jangan dipaksa jadi drama. Jangan menyebut dataset sintetis kecuali pemilik sudah memastikan dari sumbernya.
4. **Repeat purchase / RFM** harus diukur dulu. CustomerID berkisar 14 sampai 999.997 untuk hanya 100.000 transaksi, jadi kemungkinan besar sebagian besar pelanggan hanya muncul sekali. Jika benar, RFM dipresentasikan dengan jujur (F hampir seragam), bukan dihias.
5. **Periode:** semua teks harus "Apr 2023 sampai Apr 2024" (bukan "Jan 2023").
6. **SQL perlu diperbaiki** (tampilkan versi yang sudah benar di website, dan perbarui di repo analisis):
   - `02_business_analysis.sql` query #2: `ORDER BY total_orders ASC` seharusnya `ORDER BY "Month_Year"`.
   - `03_advanced_analysis.sql` query #1: `BETWEEN 0 AND 5` dan `BETWEEN 5 AND 10` tumpang tindih di angka 5, dan `ELSE '15-20%'` menampung semua sisanya. Pakai `>= x AND < y`.
   - Query #3: `COUNT(...) * 100 / COUNT(*)` adalah pembagian integer. Ubah jadi `* 100.0 /`.
   - Query #4 menggabungkan hari dan jam sehingga hasilnya tidak terbaca. Pisahkan jadi dua query.
7. **README repo analisis masih lama** ("In Progress", nama folder lama). Perbarui setelah website live.
8. Chart PNG memakai palet default (oranye, biru, viridis) yang tidak seragam dengan tema hijau. Solusi: chart di website dibangun ulang dengan Recharts dari JSON (bagian 6), sedangkan PNG asli ditampilkan di Gallery sebagai "Output notebook EDA".

## 4. Identitas dan link (config di `src/data/site.js`)

- Nama: **M Raffa Izzel Hendro**. Peran: Data Analyst & Web Developer.
- Bio pendek (dari sheet Contact): "Spesialis analisis data dan pengembangan web yang berfokus pada pengolahan data transaksi skala besar (SQL, Python, Excel, Tableau) untuk mengidentifikasi tren pendapatan, efisiensi diskon, dan perilaku pelanggan."
- Email: 1mraffaizzelh@gmail.com
- LinkedIn: https://www.linkedin.com/in/m-raffa-izzel-hendro/
- Fiverr: https://pro.fiverr.com/users/raffadata/
- Linktree: https://linktr.ee/mraffaizzelh
- GitHub repo analisis (lengkap): https://github.com/Raffahmii/ecommerce-business-analysis
- GitHub repo website: [ISI SETELAH REPO DIBUAT]
- Portfolio utama: `mainPortfolioUrl` = [PILIH: https://mraffaizzelh.vercel.app ATAU https://raffaportfolio.vercel.app], simpan sebagai satu konstanta.
- Foto profil: file `public/assets/profile.webp` (kalau belum ada, tampilkan avatar inisial "RI" di lingkaran brand-100).

## 5. Sitemap dan route

| Route | Isi |
|---|---|
| `/` | Halaman cerita utama (satu halaman panjang, bagian 7) |
| `/sql` | SQL Explorer: query, penjelasan, hasil, unduh |
| `/excel` | Excel Explorer: preview dashboard + tabel pivot + unduh |
| `/notebooks` | Notebook per tahap + ringkasan temuan + unduh |
| `/data` | Dataset: dictionary kolom, langkah cleaning, limitasi, sumber dan lisensi |
| `*` | 404 sederhana dengan tombol kembali |

Navbar sticky: logo/nama, anchor (Overview, Analisis, Insight, Bukti), tombol "Portfolio Utama" (eksternal). Mobile: hamburger, drawer. Ada scroll progress bar tipis di atas. Setiap route punya `<title>` dan meta description sendiri.

## 6. Data layer

Semua konten di `src/data/`. Komponen tidak boleh berisi angka hardcode.

**Langkah A, hasilkan angka asli** (jalankan sekali di folder repo website, script ada di `export_site_data.py`):

```
python export_site_data.py "../ecommerce-business-analysis/data/processed/Retail_Transaction_Dataset_Cleaned_2.csv"
```

Output `src/data/generated/analysis.json` dengan kunci: `kpi`, `monthly`, `category`, `payment`, `discount`, `correlations`, `dayOfWeek`, `hour`, `histogram`, `categoryQuartiles`, `customerFrequency`, `topCustomers`, `rfmSegments`, `states`, `paymentByCategory`. Semua chart Recharts dan semua KPI membaca file ini. Kalau suatu kunci kosong, komponen menampilkan "segera".

**Langkah B, file konten tulisan tangan** (isi setelah angka keluar, jangan mengarang):
- `site.js` (bagian 4), `project.js` (meta, summary cards, flag `hasTableau:false`, `status`).
- `pillars.js` (5 pilar: pertanyaan, temuan, chart id, limitasi).
- `insights.js` dan `recommendations.js` (3 sampai 5 masing-masing; tiap rekomendasi punya `basedOnInsight`).
- `sql.js` (berisi query yang sudah diperbaiki + penjelasan + snapshot hasil), `excel.js` (daftar pivot + screenshot), `notebooks.js`, `dataset.js` (dictionary + cleaning), `resources.js`, `gallery.js`.

## 7. Halaman `/` bagian demi bagian (urutan scroll = alur cerita)

1. **Hero**: eyebrow "Case Study", judul project, subjudul "Dari 100.000 baris transaksi ke keputusan bisnis", badge status (`In Progress` atau `Completed` dari data), dua tombol (Mulai Baca, Lihat Bukti). Sisi kanan: preview dashboard (Excel setelah diperbaiki; sebelum itu pakai mockup chart Recharts) dalam bingkai rounded, klik membuka Lightbox. Di bawahnya marquee pelan: Python, SQL, Excel, Tableau, Pandas.
2. **Pertanyaan bisnis**: 3 kartu (Sales performance, Customer behavior, Business optimization) dari README.
3. **Ringkasan** (6 summary cards): Dataset, Periode, Tools, Cakupan, Output, Status.
4. **KPI strip**: Total Revenue, Transaksi, AOV, Repeat Rate (count-up, nilai dari `kpi`), plus Diskon rata-rata dan Quantity rata-rata.
5. **Alur kerja**: timeline 7 langkah (Raw data, Cleaning, EDA, SQL, Excel, Tableau, Insight). Tableau berstatus "menyusul" bila `hasTableau=false`.
6. **Lima Pilar Analisis**, layout selang-seling teks dan chart interaktif:
   1. Waktu: line/bar revenue bulanan (tandai Apr 2023 parsial), bar hari, bar jam.
   2. Produk & Kategori: revenue, unit, rata-rata Quantity dan harga per kategori, boxplot dari `categoryQuartiles`. Catat limitasi ProductID.
   3. Diskon: bar per rentang diskon (0-5, 5-10, 10-15, 15-20), korelasi diskon vs TotalAmount.
   4. Pelanggan: distribusi frekuensi order, repeat rate, AOV, top 10 pelanggan, segmen RFM.
   5. Lokasi & Pembayaran: top state, metode bayar, AOV per metode, metode bayar per kategori.
   Setiap pilar: pertanyaan, temuan 1 kalimat, chart, badge "Query: ..." yang menaut ke `/sql#q-n`.
7. **Key Insights**: 3 sampai 5 kartu bernomor (Temuan, Angka, Artinya).
8. **Rekomendasi**: kartu dengan label "Berdasarkan Insight #n".
9. **Limitasi & Catatan Jujur**: tidak ada profit, ProductID kategori kasar, rentang 13 bulan, dataset merata.
10. **Bukti & Unduhan**: kartu ke `/sql`, `/excel`, `/notebooks`, `/data`, GitHub, Download. Tampilkan nama file, tipe, ukuran. Tombol Tableau hilang bila `hasTableau=false`.
11. **Gallery**: 8 chart PNG + screenshot Excel (pivot-table-1, pivot-table-2, data-preview, dashboard-preview) dalam grid, Lightbox dengan Esc dan panah. Jangan masukkan `home.png` dan `contact.png` sebagai chart (itu sheet navigasi Excel; boleh muncul hanya di `/excel`).
12. **Tentang pembuat + Footer**: foto/inisial, nama, bio, link (email, LinkedIn, Fiverr, Linktree, GitHub), tombol "Kunjungi Portfolio Utama".

## 8. Halaman deep-dive

- **`/sql`**: sidebar daftar query (#q-1 dst). Tiap query: pertanyaan bisnis, kode dengan syntax highlight buatan sendiri (tokenizer kecil, tanpa library berat), tombol Copy, tab "Hasil" berisi tabel snapshot hasil asli. Jangan berpura-pura menjalankan query; tampilkan hasil statis. Unduh `.sql`.
- **`/excel`**: sheet Home, Data, Analysis, Dashboard, Contact sebagai tab. Tampilkan 8 pivot (KPI Summary, Monthly Trend, Category Perf, Payment Method, Day, Hour, Discount Impact, Top Location) sebagai tabel HTML dari `analysis.json`, **bukan** screenshot dengan angka rusak. Screenshot Dashboard dipakai setelah diperbaiki. Unduh `.xlsx`.
- **`/notebooks`**: daftar 05 notebook dengan ringkasan satu paragraf tiap notebook. Konversi ke HTML (`jupyter nbconvert --to html`) ke `public/notebooks/` dan tampilkan lewat tautan "Buka versi baca" + unduh `.ipynb`.
- **`/data`**: dictionary 13 kolom (tipe, arti, contoh), langkah cleaning (isi dari notebook 01 sampai 03: [MENUNGGU], jangan menebak), perbedaan `Cleaned` vs `Cleaned_2` [MENUNGGU], sumber dataset + lisensi [MENUNGGU], aturan: dataset penuh tidak disalin ke repo web, hanya tautan sumber atau GitHub Releases.

## 9. Sistem desain

Token Tailwind v4 (`@theme` di `src/index.css`) yang sudah ada: `brand-50` #F3FAF5 sampai `brand-900` #1F4230, font Inter. Tambah: `--color-ink:#1E2B24`, `--color-muted:#5C6B62`, `--color-line:#D6E6DB`. Aturan: teks putih hanya di atas brand-700 atau lebih gelap; brand-500 hanya dekorasi atau warna chart; section selang-seling putih dan brand-50; kartu `rounded-2xl`, border line, shadow sangat halus; angka KPI `tabular-nums`. Chart: hijau sebagai warna utama, abu sebagai pembanding, maksimal 2 sampai 3 warna.

**Katalog animasi** (library `motion`, semua hormat `prefers-reduced-motion`; durasi 150 sampai 600 ms; profesional dulu, playful kedua):
- Reveal saat scroll (fade + naik 16 px) dengan stagger di grid kartu.
- Count-up angka KPI saat masuk viewport.
- Hero: blob hijau melayang pelan, parallax ringan, glow lembut mengikuti kursor (desktop saja), subjudul typewriter bergantian ("100.000 baris" → "1 cerita bisnis").
- Chart: bar tumbuh dan garis tergambar saat masuk viewport; tooltip custom.
- Kartu pilar: tilt halus dan ikon sedikit bergoyang saat hover.
- Navbar: berubah (blur + border) saat scroll; scroll progress bar; menu aktif mengikuti section.
- Lightbox: zoom spring, swipe di mobile, focus trap.
- Transisi antar route: fade 200 ms.
- Easter egg ringan: klik logo 5 kali memunculkan confetti hijau kecil.
- Copy playful tapi sopan, contoh: "Spoiler: semua kategori ternyata kompak banget." Jangan berlebihan, jangan memakai emoji sebagai ikon (pakai lucide-react).

## 10. Teknis

- Stack: React 18/19 + Vite + Tailwind v4 (`@tailwindcss/vite`, tanpa `tailwind.config.js`), `react-router-dom`, `lucide-react`, `motion`, `recharts`. Library syntax highlight pihak ketiga tidak dipakai.
- Struktur: `src/{data,components,pages,hooks,lib}`, `public/{assets/charts,assets/excel,downloads,notebooks}`.
- Komponen: Navbar, ScrollProgress, SectionHeader, Reveal, CountUp, SummaryCard, KpiCard, Timeline, PillarSection, ChartCard (wrapper Recharts), InsightCard, RecommendationCard, Lightbox, Gallery, SqlViewer, PivotTable, ResourceCard, AuthorCard, Footer.
- Code-splitting per route (`React.lazy`), gambar `loading="lazy"` dengan width/height, target tiap gambar di bawah 300 KB (WebP).
- Aksesibilitas: kontras WCAG AA, alt teks, fokus terlihat, navigasi keyboard penuh, `role="dialog"` + `aria-modal` di Lightbox, tombol sungguhan (bukan div berhandler klik).
- SEO: title dan meta unik per route, Open Graph image, `sitemap.xml`, `robots.txt`.
- Deploy: repo terpisah khusus website, Vercel (build `npm run build`, output `dist`), `vercel.json` rewrites sudah ada.
- Target Lighthouse 90+ di semua kategori.

## 11. Urutan pengerjaan (satu batch per respons, tiap batch berjalan di `npm run dev`)

0. **Persiapan data**: perbaiki import Excel, jalankan `export_site_data.py`, kirim `analysis.json` + 5 baris hasil `kpi`. Perbaiki 4 query SQL. Selesai bila angka KPI sudah benar.
1. **Fondasi**: install paket, routing, 404, SEO per route, Navbar + progress bar, Hero + marquee, Reveal/CountUp, `site.js`.
2. **Cerita awal**: pertanyaan bisnis, ringkasan, KPI, alur kerja, Lightbox.
3. **Lima pilar** dengan Recharts dari `analysis.json`.
4. **Insight, rekomendasi, limitasi, bukti & unduhan, gallery, author, footer.**
5. **Deep-dive**: `/sql`, `/excel`, `/notebooks`, `/data`.
6. **Polish**: responsif mobile, aksesibilitas, optimasi gambar, SEO, Lighthouse, deploy, update README repo analisis.

## 12. Aturan emas

1. Tidak ada angka karangan. Semua angka berasal dari `analysis.json`, query SQL, atau notebook yang dilampirkan.
2. Tulis limitasi dengan terang; itu menambah kredibilitas.
3. Jangan memakai istilah profit, margin, atau seasonality setahun penuh.
4. Tidak ada placeholder yang bocor ke production; cek semua teks "segera" dan "[MENUNGGU]" sebelum rilis.
5. Kerjakan MVP dulu (batch 1 sampai 4), fitur deep-dive sesudahnya.
