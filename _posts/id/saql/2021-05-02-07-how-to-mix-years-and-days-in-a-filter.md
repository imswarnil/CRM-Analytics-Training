---
title: Campur tahun dan hari dalam filter tanggal
description: Filter relative date memakai satu satuan untuk kedua ujung. Edit di dashboard JSON untuk rentang dari awal tahun sampai sekian hari dari hari ini.
lang: id
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: Campur satuan tanggal
icon: calendar-cog
permalink: "/id/saql/how-to-mix-years-and-days-in-a-filter/"
video: jBpda8PQX58
start: 1270.0
end: 1430.6
moments:
- at: 1270
  label: Apa yang ditawarkan filter tanggal
- at: 1310
  label: Rentang yang tidak bisa dibuatnya
- at: 1340
  label: Buat filter yang mirip
- at: 1356
  label: Ubah angka di JSON
- at: 1398
  label: Uji dengan tanggal Anda
questions:
- q: Di filter relative date, apa arti ["year", 0] dan ["day", -30]?
  a: Yang pertama tahun berjalan dan yang kedua hari 30 hari lalu. Nol adalah periode berjalan, tanda minus mundur, dan plus maju.
- q: Apakah mengedit JSON satu-satunya cara mencampur satuan tanggal?
  a: Tidak. Di SAQL Anda bisa menulis rentang dari "current year" sampai "30 days ago". Perubahan JSON mempertahankan query dalam compact form.
snippets:
- title: Dua pasangan di filter JSON
  lang: text
  code: |
    ["year", 0], ["day", 0]      start of this year until today
    ["year", 0], ["day", -30]    start of this year until 30 days ago
    ["quarter", -1], ["day", 0]  start of last quarter until today
- title: Rentang yang sama di SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
- title: 'Panduan SAQL: filter berbasis waktu'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
Dengan relative date di jendela filter, kedua ujung biasanya memakai satuan sama: tahun ke tahun, kuartal ke kuartal. Satu pengecualian adalah rentang yang berakhir hari ini. Anda tidak bisa memilih "dari awal tahun ini sampai 30 hari lalu".

Tetap bisa didapat tanpa menulis ulang query:

1. Buat query dan pilih filter terdekat, tahun berjalan sampai hari ini.
2. Beri query nama yang bisa Anda temukan lagi.
3. Buka dashboard JSON dan cari namanya.
4. Di filter Anda melihat dua pasangan, masing-masing berisi satuan dan angka. Nol berarti yang berjalan.
5. Ubah angka kedua menjadi -30, atau ubah satuannya ke quarter atau month.
6. Pilih Done dan periksa chart.

Chart kosong tidak selalu berarti kesalahan. Data di org latihan bisa lama, sehingga tidak ada record yang masuk rentang. Coba rentang lebih lebar sebelum mencari error.
