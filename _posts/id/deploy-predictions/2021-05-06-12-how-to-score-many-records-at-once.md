---
title: Beri skor banyak record sekaligus di Model Manager
nav: Bulk scoring
description: Menyimpan record satu per satu tidak cocok untuk ribuan. Temukan prediction field di Setup, lalu biarkan Model Manager memberi skor record terbuka.
lang: id
section: deploy-predictions
number: 12
slug: how-to-score-many-records-at-once
icon: layers
permalink: "/id/deploy-predictions/how-to-score-many-records-at-once/"
video: yS1hQtdjGr4
start: 2260.0
end: 2473.2
moments:
- at: 2260
  label: Field baru di Object Manager
- at: 2294
  label: Bersihkan prediction field lama
- at: 2357
  label: Buka prediksi di Model Manager
- at: 2395
  label: Skor semua, atau hanya record terbuka
- at: 2419
  label: Skor sebagian dengan filter
- at: 2456
  label: Pakai field di report
questions:
- q: Kapan Anda perlu memberi skor semua record lagi?
  a: Setelah deploy model baru atau hasil latih ulang. Kalau tidak, record lama menyimpan skor model lama, dan report mencampur keduanya.
- q: Bisakah menjalankan prediksi pada record selesai, dan mengapa?
  a: Bisa, Anda bisa memasukkannya ke scoring job. Membandingkan skornya dengan hasil yang diketahui menunjukkan seberapa baik model bekerja, tetapi ingat model mungkin dilatih pada record yang sama.
---
Skornya custom field biasa. Temukan di Setup di bawah Object Manager, di field Daily Sales. Video menyebut batas tiga field seperti itu per objek, jadi hapus prediksi yang tidak dipakai sebelum menghapus field-nya. Cari batas terkini di Salesforce Help.

Field ditulis saat record disimpan. Untuk ribuan record yang sudah ada Anda butuh scoring job:

1. Buka Model Manager dan pilih prediksinya.
2. Klik opsi untuk memberi skor data.
3. Pilih record mana: semuanya, hanya yang belum mencapai terminal state, atau sebagian yang Anda filter.
4. Mulai job-nya. Ia berjalan di latar belakang.

Di contoh hanya penjualan dengan jumlah di bawah 500 yang diberi skor.

Saat job selesai, field bekerja seperti field lain. Pakai di report, atau bawa ke dataset dan bandingkan angka prediksi dan nyata. Pengguna yang punya 200 deal terbuka bisa mengurutkan berdasarkannya.
