---
title: Prediksi what-if, metrik model, dan peringatan
nav: What-if dan kualitas model
description: Uji satu penumpang dengan prediksi what-if, lihat halaman metrik, dan putuskan apa yang dilakukan saat alat berkata dua field hampir sama.
lang: id
section: einstein-discovery
number: 19
slug: how-to-try-what-if-predictions
icon: sliders-horizontal
permalink: "/id/einstein-discovery/how-to-try-what-if-predictions/"
video: ihmdSFf7-6Y
start: 1015.9
end: 1248.0
moments:
- at: 1015
  label: Coba satu penumpang
- at: 1041
  label: Prediksi dan perbaikan
- at: 1066
  label: Halaman metrik
- at: 1117
  label: Koefisien dan threshold
- at: 1173
  label: Kelas dan tarif terlihat sama
- at: 1224
  label: Uji kedua versi
questions:
- q: Apa itu analisis what-if di Einstein Discovery?
  a: Anda memasukkan nilai untuk record khayalan dan melihat outcome yang diprediksi, alasannya, dan kemungkinan perbaikan. Ini cara cepat memeriksa apakah model masuk akal.
- q: Dua field input sangat berkaitan. Bagaimana memutuskan mana yang dipertahankan?
  a: Tanyakan bisnis apakah keduanya benar-benar selalu bergerak bersama. Lalu bangun satu model untuk tiap versi dan bandingkan kualitasnya. Kalau hasilnya mirip, pertahankan yang lebih mudah dijelaskan.
links:
- title: 'Trailhead: evaluasi sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Sebelum memercayai model, uji dengan tiga cara.

**1. Coba satu kasus.** Di halaman predictions, masukkan penumpang: usia 28, kelas dua, tanpa kerabat di kapal. Model memperkirakan orang ini meninggal dan menunjukkan apa yang akan mengubahnya, seperti tarif lain.

**2. Lihat kualitasnya.** Karena outcome-nya ya atau tidak, Anda melihat AUC, confusion matrix, dan threshold yang bisa digeser. Sampel baris menampilkan hasil prediksi dan nyata berdampingan. Ambil keputusan dengan metrik dari data penuh.

**3. Baca recommended updates.** Di sini alat berkata kelas dan tarif hampir sama. Apakah itu selalu benar? Mungkin sebagian tiket kelas satu dijual dengan diskon. Data saja tidak bisa memberi tahu, tetapi orang yang menjual tiket bisa.

Kalau tidak ada yang tahu, buat versi tanpa salah satu field dan bandingkan. Jangan membuang field hanya karena sebuah pesan menyarankannya.
