---
title: 'Buat story: insight saja atau dengan prediksi?'
nav: Buat story pertama
description: Tetapkan goal, pilih antara insight saja dan insight dengan prediksi, dan pelajari mengapa opsi cepat lebih baik untuk run pertama pada data lebar.
lang: id
section: einstein-discovery
number: 16
slug: insights-only-or-with-predictions
icon: circle-plus
permalink: "/id/einstein-discovery/insights-only-or-with-predictions/"
video: ihmdSFf7-6Y
start: 340.5
end: 520.0
moments:
- at: 340
  label: Mulai dari dataset
- at: 356
  label: 'Maximize Survived: Yes'
- at: 373
  label: Dua tipe story
- at: 415
  label: Mengapa run pertama harus cepat
- at: 469
  label: Harga sebuah field yang salah
- at: 500
  label: Kolom otomatis atau manual
questions:
- q: Anda memfilter lens lalu mengklik Create Story. Baris mana yang dipakai story?
  a: Semua baris dataset. Filter dan group di lens tidak diteruskan, jadi atur filter di story itu sendiri.
- q: Kapan Anda membuat story dengan insight saja?
  a: Untuk run pertama pada dataset besar dengan banyak kolom. Lebih cepat karena tidak ada model yang dibangun, dan Anda cepat melihat field mana yang harus dibuang.
links:
- title: 'Trailhead: buat sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Anda bisa memulai story langsung dari lens yang sedang dijelajahi. Satu peringatan: filter dan group di lens itu tidak ikut. Story membaca seluruh dataset.

1. Tetapkan goal: maximize **Survived** dengan nilai **Yes**.
2. Pilih app tempat story disimpan.
3. Pilih tipenya. **Insights only** mencari hubungan di data. **Insights and predictions** juga membangun model, dan butuh waktu lebih lama.
4. Biarkan alat memilih kolom, atau pilih sendiri.
5. Buat story.

Bayangkan Anda menunggu setengah jam, membuka hasilnya, dan langsung melihat satu field seharusnya tidak ada. Membuangnya butuh beberapa detik, tetapi lalu Anda menunggu lagi. Lakukan putaran pertama dengan insights only, bersihkan kolomnya, dan bangun model saat daftarnya sudah benar.

Tampilan sudah berubah sejak 2021. Salesforce sekarang menyebutnya membuat model, dan beberapa opsi terlihat berbeda, tetapi pilihan soal goal dan kolom sama.
