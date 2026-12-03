# 🛒 E-commerce Business Performance & Customer Segmentation Analysis

An end-to-end Data Analytics project transforming 100,000 retail transaction records into actionable business insights. This project covers the entire pipeline: from data cleaning in Python, business querying in SQL, dashboarding in Excel, to an interactive web presentation.

> **📊 [Lihat Live Case Study Website](https://raffaportfolio.vercel.app/)** *(Ganti dengan URL Vercel lu nanti)*

---

## 📌 Project Overview
Perusahaan e-commerce ingin memahami performa penjualan dan perilaku pelanggan mereka. Analisis ini menjawab tiga pertanyaan utama:
1. **Sales Performance:** Bagaimana tren pendapatan dan kategori produk mana yang paling berkontribusi?
2. **Customer Behavior:** Siapa pelanggan paling bernilai dan berapa *repeat purchase rate*-nya?
3. **Business Optimization:** Apakah strategi diskon yang ada efektif menaikkan nilai transaksi?

## 📈 Key Insights (Ringkasan Eksekutif)
Dari 100.000 transaksi (Apr 2023 – Apr 2024), ditemukan:
* **Total Revenue:** **$24,83 Juta** dengan Average Order Value (AOV) **$248,33**.
* **Kategori Merata:** Tidak ada kategori yang mendominasi. Books (25,2%), Clothing (25,0%), Electronics (25,0%), dan Home Decor (24,9%) nyaris imbang.
* **Diskon Kurang Efektif:** Korelasi antara besaran diskon dan nilai transaksi bernilai negatif (-0,088). Diskon 0-5% justru menghasilkan rata-rata transaksi tertinggi ($268). Diskon agresif >15% menurunkan nilai keranjang.
* **Pelanggan Sekali Beli:** *Repeat rate* hanya **4,85%**. Sebagian besar pelanggan (95%) hanya bertransaksi satu kali.

## 🛠️ Tools & Technologies
* **Python (Pandas, NumPy, Matplotlib, Seaborn):** Data cleaning, EDA, & visualisasi.
* **PostgreSQL:** Business & advanced SQL analysis.
* **Microsoft Excel:** Pivot tables & Executive Dashboard.
* **Tableau:** Interactive dashboard *(In Progress)*.
* **React + Vite + Tailwind CSS:** Project presentation website.

## 📂 Repository Structure
```text
ecommerce-business-analysis/
├── charts/          # 8 PNG hasil visualisasi EDA
├── excel/           # File Excel Dashboard & Pivot Tables
├── notebooks/       # 5 Jupyter Notebooks (Cleaning -> EDA)
├── reports/         # Dokumen insight & objective bisnis
├── sql/             # Query SQL (Data Quality, Business, Advanced)
├── tableau/         # (Menyusul)
└── README.md

⚠️ Data Limitations (Catatan Jujur)
Tidak ada kolom profit/cost: Analisis efisiensi hanya berpatokan pada revenue, bukan margin.

ProductID hanya A, B, C, D: Tidak ada nama produk nyata, sehingga analisis produk dilakukan di level kategori.

Periode 13 Bulan: April 2023 hanya data parsial (264 transaksi), sehingga klaim seasonality setahun penuh tidak valid.

Dataset Sangat Merata: Distribusi kategori dan metode bayar mendekati 25% sempurna.

👨‍💻 Author
M Raffa Izzel Hendro
Data Analyst & Web Developer
LinkedIn · Portfolio

text

---

### TAHAP 6: Bikin File `.gitignore` di Root Folder (Penting!)

Karena lu sekarang ada di folder root `Project_2026`, lu harus nge-*ignore* folder `website` dan `_panduan_lokal` supaya **tidak masuk ke repo analisis**.

1. Di folder root `Project_2026`, buka/buat file `.gitignore`.
2. Isi dengan ini:
```text
# Abaikan folder website (karena punya repo sendiri)
website/

# Abaikan file panduan lokal dan AI
_panduan_lokal/
planning/

# Abaikan file system
.vscode/
.DS_Store
TAHAP 7: Push Repo Analisis (Update Repo Lama)
Sekarang kita bersihin repo lama lu dan push update-nya:

Buka terminal di folder root (Project_2026).

Hapus file planning/ dan MASTER_PROMPT... dari tracking Git (karena udah dipindah ke _panduan_lokal). Ketik:

powershell
git rm -r --cached planning/
git rm --cached MASTER_PROMPT_portfolio_web.md
git rm --cached .vscode/settings.json
Masukkan perubahan .gitignore dan README baru:

powershell
git add .gitignore
git add ecommerce-business-analysis/.gitignore
git add ecommerce-business-analysis/README.md
Commit dan Push:

powershell
git commit -m "chore: update README, add root gitignore, and untrack local folders"
git push origin main