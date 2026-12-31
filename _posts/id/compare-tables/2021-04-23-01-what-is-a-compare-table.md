---
title: Apa itu compare table?
description: Compare table memungkinkan Anda membuat measure baru di dashboard, seperti formula di Excel. Beralih ke mode ini, kloning kolom, dan filter satu kolom saja.
lang: id
section: compare-tables
number: 1
slug: what-is-a-compare-table
nav: Mulai membuat tabel
icon: columns-3
permalink: "/id/compare-tables/what-is-a-compare-table/"
video: N9PnO2TVC1o
start: 4.1
end: 159.6
moments:
- at: 4
  label: Untuk apa compare table
- at: 41
  label: 'Contoh: perubahan dari bulan ke bulan'
- at: 69
  label: Mulai dengan amount per bulan
- at: 96
  label: Beralih ke mode compare table
- at: 121
  label: Kloning kolom atau filter satu saja
questions:
- q: Kapan Anda memakai compare table, bukan recipe?
  a: Pakai saat hasilnya bergantung pada pengelompokan atau pada pilihan pengguna, misalnya rasio atau perubahan per bulan. Nilai tingkat baris yang dibutuhkan banyak dashboard tempatnya di recipe.
- q: Bagaimana menampilkan penjualan tahun ini dan tahun lalu berdampingan?
  a: Di compare table, kloning kolom amount. Lalu tambahkan filter kolom untuk tahun ini pada yang pertama dan untuk tahun lalu pada yang kedua, dan kurangkan keduanya di kolom ketiga.
---
Kadang dashboard butuh angka yang tidak ada di dataset, dan Anda tidak bisa mengubah datanya. **Compare table** memungkinkan Anda menghitungnya di query, mirip formula di spreadsheet.

Contohnya perubahan amount yang closed dari bulan ke bulan. Mulai dari bagian yang sederhana:

1. Buat query pada dataset.
2. Pilih jumlah amount sebagai measure.
3. Kelompokkan per close date, tahun dan bulan.

Menu measure biasa hanya menawarkan jumlah, rata-rata, dan fungsi dasar lain. Buka table mode dan pilih **Compare Table**. Menu pada tiap kolom sekarang punya lebih banyak opsi.

Dua di antaranya paling penting. **Clone** menyalin kolom, jadi Anda bisa mengubah salinannya dan mempertahankan yang asli. **Add a filter** membatasi satu kolom itu saja, jadi tahun ini dan tahun lalu bisa berdampingan di tabel yang sama.

Kloning dulu, baru edit klonnya. Kalau Anda mengedit satu-satunya kolom yang ada, angka pembandingnya hilang.
