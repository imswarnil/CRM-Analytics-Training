---
title: 'R² dan MAE: apakah model penjualan ini cukup baik?'
nav: Nilai R² dan MAE
description: Error rata-rata 129 bisa cukup untuk satu toko dan tak berguna untuk toko lain. Baca R², MAE, dan sampel baris, lalu tetapkan maksimum untuk versi berikut.
lang: id
section: stories
number: 15
slug: is-this-model-good-enough
icon: gauge
permalink: "/id/stories/is-this-model-good-enough/"
video: N1Z7GYS16Ug
start: 1050.6
end: 1397.1
moments:
- at: 1050
  label: R² sebagai pemeriksaan pertama
- at: 1126
  label: 'MAE: 129 barang naik atau turun'
- at: 1199
  label: Bagus untuk toko besar, buruk untuk kecil
- at: 1236
  label: Empat run dengan hasil mirip
- at: 1291
  label: Baris prediksi vs nyata
- at: 1317
  label: Tetapkan maksimum 1.100
questions:
- q: Sebuah model punya MAE 129. Apakah itu bagus?
  a: Anda tidak bisa menjawab tanpa ukuran outcome yang biasa. Itu sekitar 10% untuk toko yang menjual 1.300 barang dan lebih dari 100% untuk toko yang menjual 100.
- q: Mengapa melihat baris satuan kalau sudah punya metrik?
  a: Metrik adalah rata-rata dari semua baris. Baris satuan menunjukkan di mana model gagal, misalnya selalu pada satu kota atau nilai sangat besar.
links:
- title: 'Trailhead: evaluasi sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: Bagaimana menilai kualitas model saya?
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Versi pertama punya R² sekitar 0,76. Itu terlihat bagus, tetapi satu angka tidak cukup.

**MAE** adalah mean absolute error: rata-rata seberapa jauh prediksi dari nilai nyata. Di sini 129 barang. Bandingkan dengan ukuran angka Anda. Kebanyakan toko menjual antara 0 dan 600 per hari, jadi ini error 20% atau lebih. Untuk toko yang menjual 1.300, mungkin bisa diterima. Untuk toko yang menjual 100, prediksinya tidak berguna.

**Cross-validation** mengulang pelatihan empat kali pada bagian data berbeda. Hasilnya mirip, jadi model tidak bergantung pada pembagian yang kebetulan.

**Prediction examination** menampilkan sampel baris. Satu punya nilai nyata 206 dan prediksi 353. Klik beberapa dan cari polanya.

Model ini masih perlu dikerjakan. Ide pertama adalah menetapkan maksimum 1.100 untuk jumlah harian dan menjalankannya lagi. Hasilnya akan Anda lihat sebentar lagi.
