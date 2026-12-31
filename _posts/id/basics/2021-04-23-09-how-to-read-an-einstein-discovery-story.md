---
title: "Cara membaca story Einstein Discovery"
description: "Buka story yang sudah jadi, lihat faktor terpenting, coba prediksi what-if, dan periksa kualitas model dengan R², MAE, dan RMSE."
lang: id
section: basics
number: 9
slug: how-to-read-an-einstein-discovery-story
nav: "Membaca sebuah story"
icon: book-open
permalink: /id/basics/how-to-read-an-einstein-discovery-story/
video: "aPwndqsmaGk"
start: 1362
end: 1504
moments:
  - at: 1396
    label: "Temukan faktor terkuat"
  - at: 1442
    label: "Coba prediksi what-if"
  - at: 1457
    label: "Periksa kualitas model"
questions:
  - q: "Apa arti R² pada sebuah model?"
    a: "Seberapa besar perubahan suatu angka yang bisa dijelaskan model, dari 0 sampai 1. Makin tinggi makin baik, tetapi nilai yang sangat dekat dengan 1 bisa berarti ada field yang membocorkan jawabannya."
  - q: "Apa itu data leakage?"
    a: "Memakai field yang baru diisi setelah hasilnya diketahui, misalnya alasan kalah. Model tampak akurat saat diuji tetapi gagal pada record baru, jadi jangan sertakan field itu."
links:
  - title: "Trailhead: membuat model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Story dibangun dari satu dataset dan satu tujuan. Di contoh ini, tujuannya memaksimalkan jumlah yang terjual per hari.

Baca dengan urutan ini:

1. Mulai dari faktor terkuat. Di sini kota berpengaruh besar, dan bulan juga penting.
2. Baca pembaruan yang disarankan.
3. Coba prediksi what-if. Pilih kota, bulan, dan barang, lalu lihat jumlah yang diperkirakan model.
4. Periksa kualitasnya. R² menunjukkan seberapa besar variasi yang dijelaskan model. MAE dan RMSE menunjukkan seberapa jauh prediksi meleset, dalam satuan tujuannya. Validasi silang menguji apakah hasilnya tetap berlaku di bagian data yang berbeda.
5. Deploy model setelah Anda puas.

Layar ini untuk pembuat model, bukan untuk tim penjualan. Pengguna akhir hanya melihat prediksi yang sudah jadi. Hubungan kuat antara sebuah field dan hasil tidak membuktikan bahwa yang satu menyebabkan yang lain.
