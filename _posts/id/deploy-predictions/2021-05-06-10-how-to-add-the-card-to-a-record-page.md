---
title: Tambahkan kartu Einstein Predictions ke record page
nav: Tambahkan kartu ke halaman
description: Taruh komponen Einstein Predictions di Lightning record page, pilih prediksi yang benar, dan tampilkan ke kelompok uji kecil sebelum semua orang.
lang: id
section: deploy-predictions
number: 10
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: "/id/deploy-predictions/how-to-add-the-card-to-a-record-page/"
video: yS1hQtdjGr4
start: 1916.8
end: 2110.5
moments:
- at: 1916
  label: Apa yang akan dilihat pengguna akhir
- at: 1945
  label: Buka record Daily Sales
- at: 1972
  label: Edit halaman
- at: 1997
  label: Cari komponennya
- at: 2010
  label: Pilih prediksi
- at: 2025
  label: Skor langsung muncul
- at: 2078
  label: Tampilkan ke sebagian pengguna dulu
questions:
- q: Anda menambah komponen Einstein Predictions tetapi tidak menemukan prediksi Anda. Apa yang diperiksa?
  a: Prediksi harus di-deploy ke objek yang sama dengan halamannya. Prediksi yang di-deploy tanpa objek tidak muncul di sana. Periksa juga bahwa ia aktif di Model Manager.
- q: Bagaimana menguji prediksi dengan sepuluh pengguna sebelum rollout?
  a: Atur component visibility di Lightning page, misalnya dengan custom permission atau profile. Yang lain melihat halaman tanpa kartu.
links:
- title: 'Trailhead: prediksi dan perbaiki outcome'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
Prediksi sudah di-deploy, tetapi pengguna belum melihatnya. Admin menambahkannya ke halaman.

1. Buka record Daily Sales apa saja. Kalau daftarnya kosong, ubah view dari recently viewed ke semua record.
2. Klik ikon gear dan pilih **Edit Page**.
3. Seret **Einstein Predictions** ke halaman.
4. Di properties di kanan, pilih prediksinya. Periksa namanya, karena beberapa bisa mirip.
5. Simpan, dan aktifkan halaman kalau Salesforce memintanya.

Kartu langsung menampilkan skor, dengan alasan dan saran. Ia menghitungnya saat halaman dibuka. Ini tidak sama dengan field tersimpan, yang diisi dengan cara lain.

Belum yakin modelnya siap? Pakai pengaturan visibility komponen dan tampilkan ke sedikit orang. Ini sering disebut dark launch. Anda mengumpulkan masukan dan memantau akurasi, sementara tidak ada yang lain mengubah pekerjaannya karena angka yang belum Anda percaya.
