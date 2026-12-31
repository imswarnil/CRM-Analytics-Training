---
title: Buang kolom ganda dengan model improvements
nav: Perbaiki kolom ganda
description: Dua kolom dengan informasi sama membelah satu efek jadi dua. Pakai saran perbaikan untuk menemukannya, lalu putuskan sendiri apa yang dibuang.
lang: id
section: advanced-models
number: 8
slug: how-to-remove-duplicate-columns
icon: wand-sparkles
permalink: "/id/advanced-models/how-to-remove-duplicate-columns/"
video: OIrIw3kVJ9c
start: 1010.1
end: 1169.6
moments:
- at: 1010
  label: Dua setengah efek dalam satu prediksi
- at: 1040
  label: Mengapa run begitu lama
- at: 1065
  label: Contoh Chicago dan Illinois
- at: 1089
  label: Buka daftar improvements
- at: 1132
  label: Putuskan apa yang dibuang
questions:
- q: Apakah kolom ganda selalu merusak prediksinya sendiri?
  a: 'Biasanya tidak banyak, karena efek yang terbelah tetap dijumlahkan. Yang menderita adalah penjelasannya: tiap kolom tampak lebih lemah, dan hasilnya mudah berubah antar run.'
- q: Haruskah Anda menerima setiap saran alat tentang kolom Anda?
  a: Tidak. Ia melihat statistik, bukan bisnis Anda. Buang salinan persis, tetapi pikir dulu sebelum membuang kolom yang bisa ditindaklanjuti orang atau menjelaskan hal berbeda.
links:
- title: 'Trailhead: buat sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Minta story memberi prediksi dan lihat barnya. Vertical dan VCode masing-masing menunjukkan efek kecil yang hampir sama, -0,35 dan -0,31. Sebenarnya satu efek yang dipotong dua.

Ini membuat angkanya sulit dijelaskan. Misalkan model memberi Chicago +5 dan Illinois +5. Kalau ada yang bertanya berapa nilai pelanggan Chicago, jawaban benarnya 10, karena Chicago ada di Illinois. Baca satu angka saja dan Anda salah separuh.

Tombol **Improvements** mendaftar masalah seperti itu untuk Anda:

- VCode dan vertical identik
- region dan account executive 99,9% mirip
- amount dan promotion berkaitan, mungkin karena promosi diberikan ke deal lebih besar

Sekarang saran serupa muncul sebagai peringatan di halaman model.

Anda tetap yang memutuskan. Contohnya membuang VCode, karena vertical lebih mudah dibaca. Ia mempertahankan region, amount, dan promotion, lalu membuat story baru. Sekarang ada dua kandidat bagus, dan Anda butuh cara adil membandingkannya.
