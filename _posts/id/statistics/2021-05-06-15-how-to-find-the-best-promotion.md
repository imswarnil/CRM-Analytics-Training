---
title: Prediksi campaign dan cari promosi terbaik
nav: Prediksi dan perbaiki
description: Masukkan skenario, periksa prediksinya bar demi bar, dan biarkan Einstein Discovery membandingkan promosi. Pelajari mengapa bar baseline bisa diabaikan.
lang: id
section: statistics
number: 15
slug: how-to-find-the-best-promotion
icon: trending-up
permalink: "/id/statistics/how-to-find-the-best-promotion/"
video: o2_2j4X1KQI
start: 795.5
end: 1019.4
moments:
- at: 795
  label: Masukkan skenario
- at: 825
  label: Prediksi dan alasannya
- at: 891
  label: Cek dengan yang Anda ketahui
- at: 903
  label: Promosi mana lebih baik?
- at: 941
  label: Apa itu bar baseline
- at: 973
  label: Gaji pada usia nol
questions:
- q: Apa itu actionable variable?
  a: Kolom yang bisa diubah orang, seperti promosi atau diskon. Model menguji nilai lainnya dan menyarankan yang terbaik. Kolom seperti city bisa menjelaskan hasil, tetapi tidak ada yang bisa mengubahnya.
- q: Apa itu intercept model regresi?
  a: Nilai yang diberikan saat setiap input nol. Sering berada di luar data nyata, jadi tidak punya arti bisnis sendiri.
---
Buka **predictions and improvements** dan gambarkan sebuah campaign: Mei, San Francisco, syal, rabat mail-in, diskon 10%. Jawabannya sekitar 806 unit.

Tidak ada yang percaya angka tanpa alasan, jadi telusuri barnya. Rabat mail-in di San Francisco mengurangi sekitar 294 unit. Mei bulan lemah di sana. Syal laku di kota itu, dan kotanya kuat secara umum. Tiap poin cocok dengan yang Anda lihat sebelumnya di story, jadi prediksinya bisa dipercaya.

Sekarang katakan kolom mana yang bisa Anda ubah. Pilih promotion, dan alat membandingkan opsinya:

- mail-in: sekitar 806
- display: sekitar 1.765
- coupon: sekitar 1.780

Ini perkiraan dari data lama. Uji perubahan pada campaign kecil dulu.

Satu bar bernama **baseline**. Itu nilai awal formula, bukan rata-rata. Tarik garis pada usia dan gaji dan ia mungkin menyatakan bayi baru lahir berpenghasilan 23.697 dolar. Itu jauh di luar data dan tidak berarti apa-apa. Lewati bar ini.
