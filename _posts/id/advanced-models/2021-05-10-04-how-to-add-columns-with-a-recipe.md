---
title: Tambah kolom ke dataset dengan recipe untuk story baru
nav: Tambah kolom lewat recipe
description: Gabungkan tiga kolom tambahan ke dataset opportunities dengan recipe, jalankan, dan buat story Einstein Discovery kedua dari hasilnya.
lang: id
section: advanced-models
number: 4
slug: how-to-add-columns-with-a-recipe
icon: table-properties
permalink: "/id/advanced-models/how-to-add-columns-with-a-recipe/"
video: OIrIw3kVJ9c
start: 502.9
end: 604.7
moments:
- at: 502
  label: Mengapa menambah kolom
- at: 521
  label: Mulai recipe
- at: 547
  label: Join dataset kedua
- at: 566
  label: Buang ID ganda dan jalankan
- at: 595
  label: Buat story kedua
questions:
- q: Join mana yang dipakai untuk menambah kolom tanpa kehilangan baris?
  a: Lookup atau Left Join dari dataset utama, dicocokkan pada key unik. Lookup mengembalikan satu baris yang cocok, jadi jumlah baris tetap sama.
- q: Mengapa kolom ID harus di luar model?
  a: Nilainya berbeda di setiap baris, jadi tidak ada pola yang bisa dipelajari. Ia hanya memperlambat run dan bisa menyesatkan model.
links:
- title: 'Trailhead: buat sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Story pertama sudah cukup baik, tetapi beberapa kolom berguna ada di dataset lain: account executive, porsi management consulting, dan kode bernama VCode. Recipe bisa menyatukannya.

1. Buat recipe dari dataset opportunities dan beri nama yang jelas.
2. Tambahkan dataset kedua dan cocokkan pada ID opportunity.
3. Pilih tiga kolom baru.
4. Hapus centang ID opportunity kedua, karena Anda sudah punya satu.
5. Jalankan recipe dan ikuti progresnya di Data Manager.
6. Buka dataset baru di Analytics Studio dan buat story darinya.

Periksa goal lagi. Alat menyarankan Amount setiap kali, jadi Anda harus memilih **Is Won: true** sekali lagi. Kalau terlewat, Anda mendapat story lengkap tentang pertanyaan yang salah.

Editor recipe hari ini terlihat berbeda. Anda menambahkan node Join dan memilih sendiri tipe join. Bandingkan jumlah baris sebelum dan sesudah: kalau bertambah, key-nya tidak unik di dataset kedua.
