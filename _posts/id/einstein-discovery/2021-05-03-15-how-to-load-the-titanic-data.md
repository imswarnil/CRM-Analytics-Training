---
title: 'Latihan Titanic: muat CSV dan periksa data'
nav: Muat data Titanic
description: Muat CSV Titanic ke CRM Analytics, atur tipe field yang benar, dan periksa bahwa kedua outcome punya cukup baris sebelum membuat story.
lang: id
section: einstein-discovery
number: 15
slug: how-to-load-the-titanic-data
icon: ship
permalink: "/id/einstein-discovery/how-to-load-the-titanic-data/"
video: ihmdSFf7-6Y
start: 4.1
end: 340.7
moments:
- at: 4
  label: Ambil file Titanic
- at: 43
  label: Buat dataset dari CSV
- at: 100
  label: Outcome sebagai teks
- at: 145
  label: Angka yang hanya label
- at: 240
  label: Jelajahi sebelum story
- at: 268
  label: Apakah outcome seimbang?
questions:
- q: Mengapa kelas penumpang 1, 2, atau 3 harus berupa dimension?
  a: Itu label. Menjumlahkan kelas atau merata-ratakannya tidak berarti apa-apa. Begitu juga kode pos.
- q: Apa itu dataset tidak seimbang, dan mengapa jadi masalah?
  a: Satu outcome sangat jarang, misalnya 10 dari 887 baris. Model sedikit bahan belajarnya, dan bisa tampak akurat dengan selalu memprediksi hasil yang umum.
links:
- title: 'Stanford CS109: dataset Titanic berisi 887 penumpang'
  url: https://web.stanford.edu/class/archive/cs/cs109/cs109.1166/problem12.html
---
Latihan ini memakai daftar publik penumpang Titanic. Pertanyaannya: siapa yang lebih mungkin selamat?

1. Di Analytics Studio, buat dataset dan pilih file CSV.
2. Lihat **Survived**. Di file mentah nilainya 0 atau 1. Ubah dulu menjadi No dan Yes di CSV, supaya dibaca sebagai teks dengan dua nilai.
3. Jadikan **Pclass** dimension. Angka 1, 2, dan 3 adalah nama kelas.
4. Biarkan jumlah kerabat dan tarif tiket sebagai measure.
5. Upload filenya.

Video juga menjadikan usia dimension. Anda juga bisa membiarkannya sebagai angka, lalu Einstein Discovery memasukkan usia ke rentang.

Selanjutnya, jelajahi dataset sebelum membangun apa pun. Kelompokkan per Survived: 545 penumpang meninggal dan 342 selamat, jadi kedua hasil punya cukup baris. Periksa juga gender dan kelas.

Kesalahan umum adalah memercayai tipe field yang disarankan saat upload. Ia melihat digit dan membuat measure, bahkan untuk kode pos.
