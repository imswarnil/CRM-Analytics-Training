---
title: Dua dataset di satu chart dengan SAQL cogroup
description: Taruh amount dari opportunity dan jumlah case di satu chart. Muat kedua dataset dan cocokkan per tahun dan bulan dengan cogroup.
lang: id
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: Dua dataset, satu chart
icon: blend
permalink: "/id/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: Mengapa satu query butuh dua dataset
- at: 1480
  label: Apa yang dilakukan cogroup
- at: 1537
  label: Kedua dataset di dashboard
- at: 1578
  label: Opportunity per bulan close
- at: 1628
  label: Case per bulan closed
- at: 1669
  label: Ganti teks dengan query baru
questions:
- q: Apa fungsi cogroup di SAQL?
  a: Ia mengelompokkan dua stream atau lebih berdasarkan field bersama lalu mencocokkan grupnya. Anda bisa memakai measure dari semuanya dalam satu hasil.
- q: Apa beda cogroup dengan join database?
  a: Join mencocokkan baris dengan baris. Cogroup mengelompokkan tiap stream dulu lalu mencocokkan grupnya, jadi Anda hanya bisa memproyeksikan field yang dikelompokkan, plus agregat.
- q: Haruskah field di cogroup bernama sama?
  a: Tidak. Tipe datanya harus sama dan jumlah field-nya sama, tetapi namanya boleh berbeda.
snippets:
- title: Amount dan case per bulan
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: 'Panduan SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Dua chart di satu dashboard bisa memakai dua dataset tanpa kode. Satu chart dengan measure dari keduanya butuh SAQL.

Contohnya menampilkan jumlah amount opportunity dan jumlah case per bulan.

1. Buat query pada opportunity, dikelompokkan per close date, tahun dan bulan.
2. Buat query pada case, dikelompokkan dengan cara sama. Kedua dataset harus ada di dashboard sebelum sebuah query bisa memakainya bersama.
3. Buka SAQL salah satu query dan ganti teksnya dengan versi gabungan.
4. Jalankan dan pilih combo chart.

`cogroup` mengelompokkan tiap dataset dulu lalu mencocokkan grupnya. Anda bisa menampilkan field yang dikelompokkan dan jumlah atau hitungan apa pun. Field yang tidak ada di pengelompokan tidak lagi tersedia.

Periksa namanya. Tanggal di opportunity adalah `CloseDate`, dan di case `ClosedDate`. Satu huruf menentukan apakah query berjalan. Nama dataset di `load` adalah API name, bukan label.
