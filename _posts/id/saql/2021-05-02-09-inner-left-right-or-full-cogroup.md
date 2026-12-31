---
title: 'SAQL cogroup: inner, left, right, atau full?'
description: Sebagian bulan punya deal tanpa case, lainnya hanya case. Pilih tipe cogroup yang tepat, dan pakai coalesce agar bulan tak kehilangan nama atau nilai.
lang: id
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: Left, right, atau full
icon: git-compare
permalink: "/id/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: Cocokkan per tahun dan bulan
- at: 1754
  label: Contoh dengan bulan yang hilang
- at: 1793
  label: full mempertahankan semua bulan
- at: 1824
  label: Tanggal yang diproyeksikan menentukan
- at: 1884
  label: Jalankan dan pakai combo chart
- at: 1946
  label: Dua chart bisa jadi cukup
questions:
- q: Apa yang Anda dapat dari cogroup tanpa left, right, atau full?
  a: Inner cogroup. Hanya grup yang ada di kedua stream yang bertahan, dan yang lain dibuang.
- q: Setelah full cogroup, sebagian baris tidak punya bulan. Mengapa?
  a: Anda memproyeksikan bulan dari satu stream, dan grup itu hanya ada di stream lain. Pakai coalesce untuk mengambil bulan dari stream mana pun yang punya.
snippets:
- title: Pertahankan setiap bulan dari kedua sisi
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: 'Panduan SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Kedua dataset jarang punya bulan yang sama. Bayangkan deal pada Januari sampai April dan case pada Maret sampai Juni. Kata setelah field pertama menentukan apa yang dipertahankan:

- tanpa kata: hanya Maret dan April, bulan yang dimiliki keduanya
- **left**: semua bulan dataset pertama
- **right**: semua bulan dataset kedua
- **full**: keenam bulan

Lalu ada pilihan kedua yang sering terlupa: tanggal mana yang ditampilkan. Contohnya memakai `full` tetapi mengambil bulan hanya dari opportunity. Bulan yang hanya berisi case lalu tidak punya tanggal sendiri. Kalau Anda ingin keenamnya di sumbu, ambil bulan dari salah satu sisi dengan `coalesce`.

Jumlah yang hilang adalah null. Kalau nol jawaban yang jujur, pakai `coalesce` di sana juga.

Apakah Anda benar-benar butuh satu chart? Dua chart, satu di atas yang lain, menceritakan hal yang sama, tidak butuh SAQL, dan masing-masing bisa punya filternya sendiri.
