---
title: Logistic regression untuk prediksi ya atau tidak
nav: Prediksi ya atau tidak
description: Pakai logistic regression saat hasilnya menang atau kalah, bukan angka. Lihat mengapa cocok, cara mengatur goal, dan mengelompokkan kolom angka.
lang: id
section: advanced-models
number: 1
slug: what-is-logistic-regression
icon: toggle-right
permalink: "/id/advanced-models/what-is-logistic-regression/"
video: OIrIw3kVJ9c
start: 6.7
end: 184.3
moments:
- at: 6
  label: Saat hasilnya bukan angka
- at: 37
  label: Mengapa garis lurus gagal
- at: 77
  label: Contoh penjualan
- at: 114
  label: Atur goal ke Is Won = true
- at: 141
  label: Kelompokkan angka ke bucket
questions:
- q: Mengapa tidak memakai linear regression untuk memprediksi menang atau kalah?
  a: Garis lurus tidak punya batas, jadi bisa memprediksi 110% atau di bawah 0%. Logistic regression memberi kurva berbentuk S yang selalu tetap antara 0 dan 1, sehingga hasilnya bisa dibaca sebagai probabilitas.
- q: Apa beda bucket equal count dan equal width?
  a: Equal count menaruh jumlah baris yang hampir sama di tiap bucket, jadi tiap rata-rata didasarkan pada bukti serupa. Equal width memberi tiap bucket rentang angka sama, tetapi jumlah barisnya bisa sangat berbeda.
links:
- title: 'Trailhead: buat sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Banyak pertanyaan bisnis hanya punya dua jawaban. Apakah kita akan memenangkan deal ini? Apakah pelanggan ini akan pergi? Untuk ini, Einstein Discovery memakai logistic regression secara default saat Anda memilih kolom ya atau tidak sebagai hasil.

Garis lurus tidak berfungsi di sini. Bayangkan jam belajar dan lulus ujian: setelah cukup jam, garis akan menjanjikan lebih dari 100%. Kurva logistik mendatar dekat 0 dan dekat 1.

Contohnya memprediksi opportunity yang dimenangkan:

1. Buat story dari dataset opportunities.
2. Ubah goal. Alat awalnya menyarankan Amount, karena ia mengambil kolom pertama yang bisa jadi hasil.
3. Pilih maximize **Is Won: true**. Meminimalkan "false" secara matematika sama, tetapi insight-nya lebih sulit dibaca.

Kolom angka dipotong menjadi sepuluh grup dengan jumlah baris hampir sama. Pertahankan itu sebagai awal. Untuk kolom seperti usia, grup berlebar sama bisa lebih mudah dibaca, tetapi beberapa bar lalu berisi sangat sedikit baris.
