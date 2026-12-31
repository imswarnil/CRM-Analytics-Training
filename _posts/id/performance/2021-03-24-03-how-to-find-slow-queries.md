---
title: Cari query lambat dengan Dashboard Inspector
description: Buka Dashboard Inspector untuk melihat lama tiap query dan menemukan yang paling lambat. Siapkan juga file besar dan key join, lalu uji volume nyata.
lang: id
section: performance
number: 3
slug: how-to-find-slow-queries
nav: Dashboard Inspector
icon: scan-search
permalink: "/id/performance/how-to-find-slow-queries/"
video: 7GnANeEAS60
start: 270.6
end: 366.2
moments:
- at: 270
  label: Urutkan file besar sebelum unggah
- at: 287
  label: Ganti composite key
- at: 305
  label: Uji dengan dataset besar
- at: 319
  label: Buka Dashboard Inspector
- at: 337
  label: Cari query paling lambat
questions:
- q: Apa yang ditampilkan Dashboard Inspector?
  a: Query yang berjalan di dashboard dan lama masing-masing. Ini membantu memutuskan query mana yang diperbaiki dulu.
- q: Bagaimana menggabungkan dua dataset yang cocok pada dua field?
  a: Anda bisa memakai kedua field sebagai key, tetapi pada data besar lebih baik digabung menjadi satu field teks di tiap sisi dan join pada field itu.
snippets:
- title: Satu key dari dua field
  lang: saql
  code: '''AccountId'' + "-" + ''ProductCode''

    '
---
Jangan menebak chart mana yang lambat. Dashboard Inspector memberi tahu Anda.

1. Buka dashboard dalam mode lihat.
2. Buka menu dan pilih Dashboard Inspector.
3. Lihat daftar query dan waktu masing-masing.
4. Mulai dari angka terbesar. Sederhanakan query itu, atau pindahkan pekerjaannya ke recipe.
5. Muat ulang dan bandingkan.

Perbaiki satu query sekali waktu, atau Anda tidak tahu perubahan mana yang membantu. Kalau dashboard punya halaman, periksa tiap halaman, karena Anda hanya melihat yang terbuka. Sekarang inspector juga punya pemeriksaan performa yang menampilkan saran.

Tiga tips lagi untuk data besar:

- **File besar:** urutkan baris berdasarkan field yang paling sering difilter, seperti wilayah, negara, atau tanggal, sebelum mengunggah.
- **Join pada beberapa field:** buat satu field key di kedua sisi dan join pada field itu.
- **Uji sejak awal dengan banyak baris.** Kalau uji besar pertama terjadi di produksi, pengguna Andalah yang menemukan masalahnya.
