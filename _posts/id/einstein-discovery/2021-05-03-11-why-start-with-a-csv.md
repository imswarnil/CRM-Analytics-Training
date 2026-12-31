---
title: 'Mulai dari CSV: dua fase proyek prediksi'
nav: Mulai kecil, lalu bangun
description: Muat CSV cepat dulu, temukan 25 sampai 30 field yang penting, baru bangun data flow yang sebenarnya. Jangan menunggu data sempurna.
lang: id
section: einstein-discovery
number: 11
slug: why-start-with-a-csv
icon: footprints
permalink: "/id/einstein-discovery/why-start-with-a-csv/"
video: 8j8znCSR_SU
start: 1108.6
end: 1438.1
moments:
- at: 1108
  label: 'Fase 1: CSV cepat'
- at: 1143
  label: Jangan mulai dari data pipeline
- at: 1233
  label: Cukup baik, dan sudah dipakai
- at: 1259
  label: Bagaimana dengan data berantakan?
- at: 1314
  label: Refresh, durasi, dan flag
- at: 1406
  label: Bagaimana orang akan memakainya?
questions:
- q: Mengapa memulai proyek Einstein Discovery dengan file CSV?
  a: Dalam hitungan jam Anda tahu field mana yang penting. Kalau membangun data pipeline penuh dulu, Anda menghabiskan berminggu-minggu pada field yang mungkin tidak pernah dipakai model.
- q: Seberapa sering me-refresh model yang sudah di-deploy?
  a: Tidak setiap hari. Refresh saat akurasi turun, saat bisnis berubah, atau sesuai jadwal seperti beberapa bulan sekali. Skor tetap bisa diperbarui harian.
- q: Mengapa durasi sering menjadi input lebih baik daripada tanggal?
  a: Tanggal seperti 3 Mei 2019 tidak akan datang lagi. "24 bulan dengan ponsel yang sama" bisa dibandingkan antar pelanggan dan tetap masuk akal tahun depan.
---
Banyak proyek macet sebelum model pertama, karena tim mencoba menghubungkan setiap sistem dulu. Bekerjalah dalam dua fase.

**Fase 1.** Ekspor beberapa file CSV dan muat. Jalankan story, baca peringatannya, ubah sesuatu, dan jalankan lagi. Anda boleh mulai dengan 200 field, tetapi pada akhirnya model biasanya memakai sekitar 25 sampai 30.

**Fase 2.** Sekarang Anda tahu field mana yang penting. Bangun data flow sebenarnya hanya untuk itu, dengan join, durasi seperti "bulan sejak pesanan terakhir", dan flag berdasarkan kondisi.

Datanya tidak harus sempurna. Kalau error tersebar merata di semua kelompok, dampaknya lebih kecil. Kalau satu wilayah punya data jauh lebih buruk daripada yang lain, perbaiki itu dulu, karena model akan mempelajari error seolah fakta.

Model yang membantu pengguna hari ini sering lebih bernilai daripada sebulan kerja tambahan demi akurasi 2% lebih baik.

Putuskan juga sejak awal di mana orang akan melihat hasilnya: di record page, di dashboard sepuluh teratas, atau di sistem lain.
