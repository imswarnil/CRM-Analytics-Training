---
title: "Tur Data Manager"
description: "Lihat letak job, dataflow, recipe, dataset, dan data terhubung di Data Manager, serta cara menambah objek Salesforce atau koneksi luar."
lang: id
section: crm-analytics-basics
number: 8
slug: data-manager
nav: "Tur Data Manager"
icon: server-cog
permalink: /id/crm-analytics-basics/data-manager/
video: "aPwndqsmaGk"
start: 1166
end: 1362
moments:
  - at: 1182
    label: "Job, dataflow, dan recipe"
  - at: 1243
    label: "Data terhubung"
  - at: 1286
    label: "Tambahkan koneksi"
questions:
  - q: "Sebuah dataset tidak diperbarui pagi ini. Apa yang diperiksa dulu?"
    a: "Buka monitor job di Data Manager. Temukan sync, recipe, atau dataflow yang gagal, baca error-nya, perbaiki penyebabnya, dan jalankan lagi."
  - q: "Bagaimana menambahkan field Salesforce baru ke dataset?"
    a: "Pastikan Integration User bisa membaca field itu. Tambahkan ke objek yang disinkronkan, jalankan data sync, lalu tambahkan field di recipe dan jalankan recipe."
---
Data Manager adalah tempat kerja untuk lapisan data. Anda bisa membukanya dari Analytics Studio. Area utamanya:

- **Job**: apa yang sudah berjalan, sedang berjalan, dan gagal.
- **Dataflow dan recipe**: instruksi yang membangun dataset.
- **Dataset**: semua dataset di org, baik dibuat orang maupun app.
- **Data terhubung**: objek dan tabel yang dimasukkan oleh sync.
- **Koneksi**: asal data dan ke mana data bisa dikirim.

Untuk mengambil lebih banyak data Salesforce, buka koneksi lokal, pilih objeknya, lalu pilih field di layar berikutnya. Anda juga bisa mulai dari recipe dan menambahkan objek di sana.

Untuk menambah sumber luar, buat koneksi baru dan pilih konektor. Konektor umumnya menjangkau sistem cloud. Untuk database di dalam jaringan Anda, pakai alat seperti MuleSoft atau produk ETL lain untuk mengirim datanya. Data yang dikirim bisa langsung datang sebagai dataset, jadi jangan mencarinya di bagian data terhubung.
