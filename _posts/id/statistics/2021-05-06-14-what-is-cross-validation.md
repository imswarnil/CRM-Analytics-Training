---
title: K-fold cross-validation di Einstein Discovery
nav: Cross-validation
description: Satu pembagian uji bisa memilih model yang salah karena kebetulan. Lihat cara cross-validation memakai tiap baris untuk latih dan uji, serta error jujur.
lang: id
section: statistics
number: 14
slug: what-is-cross-validation
icon: split
permalink: "/id/statistics/what-is-cross-validation/"
video: o2_2j4X1KQI
start: 645.9
end: 795.5
moments:
- at: 645
  label: Tukar data latih dan uji
- at: 676
  label: Kelemahan satu pembagian
- at: 702
  label: Dua separuh, dua nilai terbaik
- at: 728
  label: Pakai rata-rata, lalu semua baris
- at: 756
  label: Perkiraan error yang jujur
- at: 782
  label: Empat fold di Einstein Discovery
questions:
- q: Apa yang dilakukan k-fold cross-validation?
  a: Ia memotong data menjadi k bagian. Tiap bagian menjadi test set sekali sementara model belajar dari yang lain, dan hasilnya dirata-rata.
- q: Berapa fold yang dipakai Einstein Discovery?
  a: Empat. Tiap fold berisi sekitar 25% baris, dan halaman metrik menampilkan hasil tiap fold.
- q: Satu fold jauh lebih buruk daripada yang lain. Apa artinya?
  a: Modelnya tidak stabil. Datanya mungkin terlalu kecil, atau satu kelompok baris sangat berbeda dari yang lain.
links:
- title: 'Einstein Discovery: seberapa bagus model saya?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Lambda terbaik pada uji pertama adalah 0,844. Sekarang tukar kedua separuh: latih pada titik uji lama dan uji pada titik latih lama. Lambda lain yang menang. Jadi dengan satu pembagian, model terbaik Anda bergantung pada keberuntungan.

Cross-validation memecahkannya:

1. Potong data menjadi bagian yang sama.
2. Simpan satu bagian untuk uji dan latih pada yang lain.
3. Ulangi sampai tiap bagian pernah menjadi uji sekali.
4. Ambil pengaturan dengan rata-rata terbaik.
5. Bangun model akhir pada semua baris.

Tidak ada baris terbuang, karena semua akhirnya dipakai untuk melatih.

Anda juga mendapat error yang lebih jujur. Diukur pada baris yang dipelajarinya, model akhir punya mean squared error 1,58. Diukur pada baris yang disisihkan, 2,68. Angka kedua itulah yang diberitahukan ke pengguna.

Contohnya memakai dua bagian. Einstein Discovery memakai empat. Ini sangat mengurangi risiko overfitting, tetapi tidak bisa membantu kalau sebuah kolom sudah berisi jawabannya.
