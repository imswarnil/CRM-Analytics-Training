---
title: Praktik terbaik dan masalah umum dataflow
description: Cara menangani tingkat detail berbeda, mengisi tanggal kosong dengan dataset kalender, dan menentukan apa yang masuk dataflow, bukan dashboard.
lang: id
section: dataflows
number: 16
slug: best-practices-and-common-problems
nav: Praktik terbaik
icon: badge-check
permalink: "/id/dataflows/best-practices-and-common-problems/"
video: RMf50gmKnng
start: 1561.4
end: 1738.2
moments:
- at: 1561
  label: Data pada tingkat detail berbeda
- at: 1600
  label: Isi tanggal kosong dengan kalender
- at: 1640
  label: Pilih node yang tepat
- at: 1670
  label: Gabungkan data sebelum dashboard
- at: 1700
  label: Tambahkan field bersama ke tiap dataset
- at: 1710
  label: Tempat membaca lebih lanjut
questions:
- q: Kuota bersifat bulanan dan opportunity adalah deal satuan. Bagaimana menggabungkannya?
  a: Bawa keduanya ke tingkat yang sama dulu, misalnya jumlahkan opportunity per pemilik dan bulan. Join langsung mengulang kuota di setiap deal dan membuat totalnya terlalu besar.
- q: Line chart melompati bulan tanpa penjualan. Bagaimana memperbaikinya?
  a: Pakai fill() di SAQL untuk menambah tanggal yang hilang, atau simpan dataset kalender berisi setiap tanggal dan join data Anda ke situ.
- q: Mengapa menambahkan field seperti wilayah dan pemilik ke setiap dataset?
  a: Connected data sources butuh field yang ada di kedua dataset. Dengan field bersama, satu filter bisa bekerja di semua chart tanpa binding.
links:
- title: 'Trailhead: pelajari lapisan data'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Tingkat detail berbeda.** Target per bulan, deal per deal. Kalau di-join langsung, target berulang di setiap deal. Bawa keduanya ke tingkat yang sama dulu. Recipe punya langkah aggregate yang membuat ini lebih mudah daripada di dataflow.

**Tanggal kosong.** Bulan tanpa penjualan tidak ada di data, jadi chart melompatinya. Salah satu solusinya file CSV berisi setiap tanggal untuk tahun-tahun lalu dan mendatang. Pakai sebagai sumber kiri dan join data Anda ke situ. SAQL juga punya fungsi `fill` yang melakukannya di chart.

Tiga kebiasaan baik:

1. Gabungkan data sebelum dashboard. SAQL yang dibutuhkan jadi lebih sedikit.
2. Buat field di dataflow atau recipe, supaya setiap chart memakai aturan yang sama.
3. Taruh field lookup yang sama, seperti wilayah dan pemilik, di semua dataset. Lalu Anda bisa menghubungkannya di dashboard dengan beberapa klik.

Simpan panduan integrasi data resmi di dekat Anda. Panduan itu mendaftar setiap node dan pengaturan.
