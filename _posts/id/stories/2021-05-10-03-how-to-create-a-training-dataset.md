---
title: Buat dataset latih dari objek Salesforce
nav: Bangun dataset
description: 'Ubah objek Salesforce yang disinkronkan menjadi dataset latih dengan recipe singkat: satu input, field yang dibutuhkan, dan satu output. Lalu periksa.'
lang: id
section: stories
number: 3
slug: how-to-create-a-training-dataset
icon: database-zap
permalink: "/id/stories/how-to-create-a-training-dataset/"
video: yys0c9zPyj4
start: 441.9
end: 707.2
moments:
- at: 441
  label: Buat dataset di Analytics Studio
- at: 463
  label: Mengapa recipe
- at: 532
  label: Pilih objek yang disinkronkan
- at: 571
  label: Pilih field
- at: 583
  label: Di mana data lain ditambahkan
- at: 637
  label: Tambahkan output dan simpan
questions:
- q: Anda tidak mendapat baris dari objek Salesforce di recipe. Apa yang diperiksa dulu?
  a: Periksa bahwa objeknya ada di data sync dan sync sudah berjalan. Recipe yang memakai connected object membaca salinan hasil sync, bukan objek live.
- q: Kapan dataset latih butuh lebih dari satu objek?
  a: Saat alasan hasilnya disimpan di tempat lain. Untuk memprediksi deal Anda mungkin butuh industri akun, pemilik, dan jumlah aktivitas, jadi Anda menggabungkannya dengan opportunity.
---
CSV cukup untuk uji pertama. Kali ini datanya dari objek Salesforce, karena prediksi nanti kembali ke objek yang sama.

1. Jalankan data sync, supaya CRM Analytics punya salinan objek yang baru.
2. Di Analytics Studio pilih **Create**, lalu **Dataset**, dan mulai recipe baru.
3. Pilih Daily Sales dari connected objects dan pertahankan field yang Anda butuhkan. ID atau nomor record tidak membantu model.
4. Tambahkan node output dan beri dataset nama yang jelas, misalnya dengan bulan di dalamnya.
5. Simpan dan jalankan recipe. Lihat job di Data Manager sampai selesai.

Recipe ini tidak punya langkah antara input dan output, karena contohnya sederhana. Di proyek nyata bagian tengah adalah tempat kerjanya: menggabungkan akun dan pengguna, atau menambah flag untuk minggu saat promosi berjalan.

Kalau objeknya hilang atau kosong, periksa sync dulu.
