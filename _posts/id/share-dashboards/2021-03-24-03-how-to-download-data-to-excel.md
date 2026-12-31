---
title: Unduh data ke Excel atau CSV
description: Unduh widget sebagai gambar, Excel, atau CSV, ambil semua kolom lewat values table, dan naikkan batas 100 barisnya tanpa memperlambat dashboard.
lang: id
section: share-dashboards
number: 3
slug: how-to-download-data-to-excel
nav: Unduh data
icon: download
permalink: "/id/share-dashboards/how-to-download-data-to-excel/"
video: O3VOuWrCsIY
start: 330.3
end: 596.4
moments:
- at: 330
  label: Gambar, Excel, atau CSV dari satu widget
- at: 363
  label: Mengapa chart hanya memberi dua kolom
- at: 400
  label: Batas 100 baris, dan cara menaikkannya
- at: 455
  label: Taruh unduhan besar di dashboard sendiri
- at: 507
  label: Melewati 10.000 baris
- at: 588
  label: Izin yang Anda perlukan
questions:
- q: Pengguna mengekspor chart dan hanya mendapat dua kolom. Apa yang Anda jelaskan?
  a: Ekspor berisi apa yang dikembalikan query, jadi chart yang dikelompokkan per nama dengan satu amount memberi dua kolom. Pakai values table untuk mendapat data tingkat baris dengan semua field.
- q: Pengguna tidak melihat opsi mengunduh data. Apa yang diperiksa?
  a: Periksa apakah permission set mereka memuat izin Download CRM Analytics Data. Lalu periksa apakah widget actions tidak disembunyikan pada widget itu.
- q: Mengapa tidak menaikkan batas baris pada tabel di dashboard utama?
  a: Query yang lebih besar berjalan untuk semua orang yang membuka dashboard. Taruh tabel ekspor di dashboard sendiri, jadi hanya yang butuh file yang menunggunya.
snippets:
- title: Query tingkat baris dengan batas lebih tinggi
  lang: saql
  code: |
    q = load "Opportunities";
    q = foreach q generate 'Name' as 'Name', 'StageName' as 'StageName', 'Amount' as 'Amount';
    q = order q by 'Amount' desc;
    q = limit q 10000;
---
Buka menu pada widget dan pilih **Share** untuk mengunduh widget itu saja, sebagai gambar, file Excel, atau CSV.

File itu berisi apa yang dikembalikan query widget. Chart yang dikelompokkan per nama opportunity memberi nama dan amount, tidak lebih. Untuk detail lengkap, unduh dari **values table**, yang menampilkan baris tanpa pengelompokan.

Values table mengembalikan 100 baris secara default, karena tidak ada yang scroll lebih jauh di dashboard. Anda bisa menaikkan query limit sampai 10.000 di editor. Batas lebih tinggi bisa diatur di query-nya sendiri, tetapi browser Anda lalu harus menyusun filenya. Dengan tabel yang lebar, prosesnya bisa berjalan bermenit-menit lalu gagal. Uji dulu, atau pecah ekspor per divisi atau tahun.

Jangan taruh tabel ekspor besar di dashboard yang dipakai semua orang, karena memperlambat setiap kunjungan. Buat dashboard terpisah dengan nama seperti Download Data.

Pengguna juga butuh izin mengunduh data, yang diberikan lewat permission set.
