---
title: 'Angka atau ya/tidak: use case untuk Einstein Discovery'
nav: Angka atau ya/tidak
description: Einstein Discovery memprediksi angka atau satu dari dua hasil. Lihat contoh per industri dan belajar mengubah masalah bisnis menjadi metrik.
lang: id
section: einstein-discovery
number: 4
slug: which-use-cases-fit
icon: binary
permalink: "/id/einstein-discovery/which-use-cases-fit/"
video: R1xLX3gdl0Q
start: 879.3
end: 1149.9
moments:
- at: 879
  label: Dua tipe utama outcome
- at: 921
  label: Alat mendeteksi tipenya
- at: 975
  label: Seperti apa tiap tipe
- at: 1023
  label: Pertanyaan bisnis sebagai contoh
- at: 1084
  label: Dari masalah ke metrik
- at: 1117
  label: Use case per industri
questions:
- q: Regresi apa yang dipakai Einstein Discovery secara default untuk angka, dan yang mana untuk ya atau tidak?
  a: Regresi linear untuk angka dan regresi logistik untuk outcome ya atau tidak. Ia menentukannya dari tipe kolom outcome.
- q: Bisakah Einstein Discovery memprediksi lebih dari dua kategori?
  a: Bisa, sekarang. Model multiclass menangani outcome teks dengan lebih dari dua nilai. Pada 2021 terbatas pada angka dan outcome dua nilai.
- q: Seorang manajer berkata "kita rugi". Bagaimana menjadikannya proyek prediksi?
  a: Cari satu metrik yang bisa diukur per record dan bisa dipengaruhi orang, seperti diskon per deal atau jumlah hari sampai close. Lalu putuskan apakah akan dimaksimalkan atau diminimalkan.
links:
- title: 'Trailhead: kenali Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Pertama lihat hal yang ingin diprediksi. Tipenya menentukan metodenya.

**Angka.** Berapa pendapatan dari deal ini? Berapa hari sampai close? Einstein Discovery memakai regresi linear di sini.

**Satu dari dua hasil.** Apakah pelanggan ini akan pergi? Apakah lead ini akan convert? Di sini ia memakai regresi logistik. Anda tidak memilih metodenya sendiri; alatnya memeriksa kolom outcome dan memilih.

Sejak video ini dibuat, Salesforce menambah tipe ketiga: outcome teks dengan lebih dari dua nilai yang mungkin.

Proyek nyata tidak dimulai dengan kolom yang rapi. Mereka dimulai dengan keluhan, seperti "kita terlalu lambat" atau "pelanggan pergi". Tugas Anda mengubahnya menjadi satu metrik yang bisa naik atau turun:

1. Tuliskan keluhannya.
2. Tanyakan bagaimana bisnis akan mengukur perbaikan.
3. Periksa bahwa nilai ini ada untuk tiap record.

Kesalahan yang biasa adalah membiarkan tujuannya kabur.
