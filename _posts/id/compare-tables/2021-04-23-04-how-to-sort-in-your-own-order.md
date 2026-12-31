---
title: Urutkan berdasarkan urutan stage dengan case
description: Beri tiap stage penjualan nomor dengan statement case di compare table, urutkan kolom itu, lalu sembunyikan, supaya chart mengikuti proses penjualan.
lang: id
section: compare-tables
number: 4
slug: how-to-sort-in-your-own-order
nav: Urutan sortir kustom
icon: arrow-down-narrow-wide
permalink: "/id/compare-tables/how-to-sort-in-your-own-order/"
video: N9PnO2TVC1o
start: 500.7
end: 858.1
moments:
- at: 500
  label: Masalah urutan stage
- at: 531
  label: Kelompokkan per stage dan kloning hitungan
- at: 595
  label: Cara menulis statement case
- at: 634
  label: Beri tiap stage sebuah angka
- at: 702
  label: Tanda kutip untuk field dan nilai
- at: 727
  label: Urutkan kolom baru lalu sembunyikan
- at: 789
  label: Recipe, SAQL, atau compare table?
questions:
- q: Bagaimana mengurutkan chart berdasarkan stage penjualan, bukan nama atau amount?
  a: Buat kolom urutan berupa angka, dengan statement case di compare table atau di recipe. Urutkan berdasarkan kolom itu, lalu sembunyikan.
- q: Kapan urutan sortir sebaiknya dibuat di recipe?
  a: Saat lebih dari satu dashboard membutuhkannya. Daftarnya dirawat di satu tempat, dan stage baru cukup ditambahkan sekali. Compare table cukup untuk satu chart.
- q: Di SAQL, apa beda tanda kutip tunggal dan ganda?
  a: Kutip tunggal mengapit nama field dan kutip ganda mengapit nilai teks. Angka tidak memakai tanda kutip.
snippets:
- title: Kolom urutan tersembunyi
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then 1
      when 'StageName' == "Perception Analysis" then 2
      when 'StageName' == "Closed Won" then 3
      when 'StageName' == "Closed Lost" then 4
      else 5
    end
---
Chart bisa diurutkan berdasarkan measure atau abjad. Stage penjualan tidak butuh keduanya: urutannya harus mengikuti proses penjualan. Kalau urutan itu belum disiapkan di recipe, kolom tersembunyi di compare table bisa mengatasinya.

1. Buat query yang dikelompokkan per stage, dengan hitungan baris.
2. Hapus semua pengurutan, beralih ke **Compare Table**, dan kloning hitungannya.
3. Edit klonnya dan beri nama Hidden Order.
4. Tulis statement `case` yang memberi tiap stage sebuah angka.
5. Terapkan, lalu urutkan kolom ini secara menaik.
6. Sembunyikan kolomnya dan kembali ke bar chart. Urutannya tetap.

Apit nama field dengan kutip tunggal dan nilai teks dengan kutip ganda. Setiap `case` ditutup dengan `end`.

Stage yang terlupa jatuh ke `else`, jadi semua stage yang terlupa mendapat angka sama dan muncul tanpa urutan yang jelas. Kalau beberapa dashboard butuh urutan ini, buat di recipe.
