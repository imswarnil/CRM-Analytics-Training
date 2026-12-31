---
title: Deploy prediksi tanpa objek Salesforce
nav: Deploy tanpa objek
description: 'Untuk memberi skor dataset atau memanggil prediksi lewat API, deploy model yang sama lagi tanpa objek. Wizard lebih singkat: tanpa field map dan end state.'
lang: id
section: deploy-predictions
number: 14
slug: how-to-deploy-without-an-object
icon: package
permalink: "/id/deploy-predictions/how-to-deploy-without-an-object/"
video: rrJG90wzjqw
start: 134.7
end: 319.1
moments:
- at: 134
  label: Beri skor dataset
- at: 168
  label: Uji model diam-diam
- at: 182
  label: Daftar deal teratas di dashboard
- at: 209
  label: Butuh prediksi kedua
- at: 253
  label: Deploy model yang sama lagi
- at: 284
  label: Pilih tanpa objek Salesforce
questions:
- q: Seorang sales rep ingin melihat deal paling menjanjikan dulu. Apakah kartu di record page cukup?
  a: Tidak, karena kartu menampilkan satu deal saja. Beri skor semua deal terbuka dan tampilkan di daftar atau dashboard terurut, lalu pakai kartu untuk detailnya.
- q: Bisakah model yang sama berada di balik dua prediksi?
  a: Bisa. Anda bisa deploy sekali untuk objek dan sekali tanpa objek. Saat memperbaiki model, perbarui keduanya, atau jawabannya akan berbeda.
---
Kartu bagus untuk satu record. Sales rep dengan 80 deal terbuka ingin daftar dengan peluang terbaik di atas. Untuk itu Anda menambahkan prediksi ke dataset dan membuat dashboard di atasnya.

Ini juga membantu pengujian. Beri skor data setiap hari, tanpa memberi tahu siapa pun, dan lihat seberapa dekat model dengan hasil nyata.

Prediksi dari video sebelumnya milik objek Daily Sales. Untuk dataset Anda deploy model yang sama untuk kedua kalinya:

1. Buka model dan klik **Deploy Model**.
2. Buat prediksi baru. Taruh sesuatu seperti EXT di namanya, supaya keduanya bisa dibedakan.
3. Pilih deploy tanpa menghubungkan ke objek Salesforce.
4. Atur segment kalau punya beberapa model, dan field yang bisa diubah pengguna.
5. Deploy.

Di versi ini tidak ada field mapping, prediction field, maupun terminal state. Anda menghubungkan kolom nanti, di tempat prediksi dipakai. API juga bisa memakainya.
