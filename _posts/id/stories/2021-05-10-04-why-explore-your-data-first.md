---
title: Jelajahi data sebelum membuat model
nav: Jelajahi data dulu
description: Buka dataset sebagai lens sebelum melatih. Periksa jumlah baris per nilai, beralih ke rata-rata, dan catat yang Anda lihat untuk diuji nanti.
lang: id
section: stories
number: 4
slug: why-explore-your-data-first
icon: telescope
permalink: "/id/stories/why-explore-your-data-first/"
video: yys0c9zPyj4
start: 707.0
end: 1009.7
moments:
- at: 707
  label: Buka dataset sebagai lens
- at: 802
  label: Beralih ke jumlah rata-rata
- at: 855
  label: November dan Desember tinggi
- at: 886
  label: Dua kota menonjol
- at: 898
  label: Mail-in umum dan lemah
- at: 980
  label: Yang bisa diungkap sekilas
questions:
- q: Mengapa melihat rata-rata dan jumlah baris bersama?
  a: Rata-rata menunjukkan grup mana yang bagus, dan jumlah menunjukkan berapa banyak data di belakangnya. Rata-rata tinggi dari segelintir baris adalah bukti lemah.
- q: Data latih Anda merata sempurna di semua kategori. Apakah itu normal?
  a: Tidak. Data nyata tidak merata, jadi data merata sering dibuat untuk demo atau sudah disampel. Tanyakan asalnya sebelum memercayai hasil berdasarkan itu.
---
Klik dataset untuk membukanya sebagai lens. Lima menit di sini bisa menghemat berjam-jam nanti.

**Pertama, hitung baris.** Ada sekitar 30.000. Kelompokkan per kota, item, diskon, dan bulan. Setiap nilai punya jumlah baris yang mirip, yang tanda data demo. Data nyata jauh kurang rapi.

**Lalu ubah measure menjadi rata-rata jumlah harian.** Sum hanya akan menunjukkan siapa punya lebih banyak baris. Sekarang Anda melihat perbedaan:

- November dan Desember jauh di atas bulan lain.
- Boston dan San Francisco mengalahkan kota lain, dengan jumlah baris yang sama.
- Diskon terlihat hampir sama.
- Promosi mail-in lebih dari setengah baris, sekitar 17.000, dan rata-ratanya paling rendah.

Orang di bisnis mungkin sudah tahu fakta ini. Yang biasanya tidak bisa mereka katakan adalah mengapa. Catat pertanyaan Anda dan simpan untuk model.

Lihat juga field ya atau tidak. Kalau hampir semua baris punya jawaban sama, model sedikit bahan belajarnya.
