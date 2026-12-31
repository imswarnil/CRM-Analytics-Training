---
title: Beri skor baris dengan Discovery Predict di recipe
nav: Discovery Predict
description: Tambahkan prediksi Einstein Discovery ke setiap baris dataset. Pilih prediksi yang di-deploy, petakan field-nya, dan tentukan jumlah alasan yang disertakan.
lang: id
section: recipes
number: 21
slug: how-to-score-rows-with-a-prediction
icon: wand-sparkles
permalink: "/id/recipes/how-to-score-rows-with-a-prediction/"
video: 2wrjldh2BIE
start: 15.4
end: 118.8
moments:
- at: 15
  label: Recipe dengan prediksi
- at: 41
  label: Petakan field
- at: 65
  label: Top predictors dan improvements
- at: 97
  label: Langkah-langkah singkatnya
questions:
- q: Apa yang Anda butuhkan sebelum memakai Discovery Predict di recipe?
  a: Prediksi yang sudah di-deploy, dan satu kolom untuk tiap field yang diharapkan model. Kalau namanya berbeda, hubungkan di langkah pemetaan.
- q: Mengapa memberi skor baris di recipe padahal prediksinya sudah ada di halaman record?
  a: Halaman record membantu satu record. Skor di dataset memungkinkan Anda mengurutkan, memfilter, dan membuat chart semua record sekaligus, misalnya deal paling berisiko.
links:
- title: 'Salesforce Blogger: node predict di recipe'
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Kalau Anda punya prediksi dari Einstein Discovery, recipe bisa menerapkannya ke setiap baris dan menyimpan skornya sebagai field biasa.

1. Muat dataset yang ingin diberi skor.
2. Tambahkan node Transform dan pilih **Discovery Predict**.
3. Pilih prediksi yang sudah di-deploy.
4. Petakan field-nya. Model di contoh mengharapkan lima, seperti barang, bulan, dan promosi. Periksa tiap pasangan, meskipun namanya sama.
5. Pilih berapa top predictors yang ditambahkan, sampai tiga, dan apakah menambah improvements. Improvements tidak berfungsi di semua jenis model.
6. Klik Apply, lalu tambahkan node output.

Kolom barunya adalah skor, alasan utama beserta pengaruhnya, dan tindakan yang disarankan.

Tambahkan alasan hanya kalau dashboard menampilkannya. Masing-masing membawa kolom tambahan.

Skor seusia run terakhir. Kalau model atau data berubah, jalankan recipe lagi sebelum ada yang memakai angkanya.
