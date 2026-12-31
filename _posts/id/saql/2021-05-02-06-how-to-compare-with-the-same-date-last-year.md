---
title: Year to date vs tanggal sama tahun lalu di SAQL
description: Bandingkan tahun ini sampai sekarang dengan hari yang sama tahun lalu. Biarkan designer menulis kedua filter tanggal, lalu ubah satu tanggal akhir di SAQL.
lang: id
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: Tanggal sama tahun lalu
icon: calendar-check
permalink: "/id/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: Pertanyaan di balik filter
- at: 1136
  label: Dua kolom di compare table
- at: 1165
  label: Tahun ini sampai sekarang
- at: 1181
  label: Kloning untuk tahun lalu
- at: 1216
  label: Ubah tanggal akhir di SAQL
questions:
- q: Mengapa menyesatkan membandingkan year to date dengan seluruh tahun lalu?
  a: Tahun lalu punya dua belas bulan dan tahun ini baru sebagian. Penjualan terlihat turun padahal sedang naik.
- q: Bagaimana menulis tahun lalu sampai hari yang sama di SAQL?
  a: Pakai rentang dari "1 year ago" sampai "current day - 1 year". Bagian pertama berarti awal tahun kalender sebelumnya.
snippets:
- title: Tahun ini sampai sekarang dan hari yang sama tahun lalu
  lang: saql
  code: |
    q = load "opportunities";
    ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
    ty = group ty by all;
    ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
    ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
    ly = group ly by all;
    ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
    final = union ty, ly;
links:
- title: 'Panduan SAQL: filter berbasis waktu'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
"Apakah kita di depan tahun lalu?" hanya pertanyaan yang adil kalau kedua sisi mencakup jumlah hari yang sama. Filter tanggal bisa memberi Anda tahun ini sampai hari ini, tetapi bagian yang sama tahun lalu butuh satu perubahan kecil.

1. Mulai dengan jumlah amount di compare table.
2. Filter kolom pertama berdasarkan close date, dari tahun berjalan sampai hari ini.
3. Kloning dan atur filter salinannya ke tahun sebelumnya. Ini hanya pola.
4. Beri kedua kolom nama yang jelas.
5. Buka SAQL dan lihat rentang tanggal kedua. Ia berjalan dari "1 year ago" sampai "1 year ago", artinya seluruh tahun lalu.
6. Ubah akhirnya menjadi `current day - 1 year` dan jalankan query.

Relative date bergerak sendiri, jadi chart tetap benar besok.

Di rentang ini "1 year ago" berarti seluruh tahun kalender. Dengan `current day - 1 year` Anda mendapat hari yang persis.
