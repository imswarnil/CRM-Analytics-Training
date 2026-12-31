---
title: 'asDateRange: bind rentang tanggal di SAQL'
description: Beri pengguna pilihan tanggal sendiri di toggle dan teruskan awal serta akhir ke query SAQL dengan asDateRange, untuk rentang yang tidak ada di widget tanggal.
lang: id
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: Rentang tanggal
icon: calendar-clock
permalink: "/id/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: Campur bagian tanggal di filter
- at: 1049
  label: Tampilkan tanggal di widget teks
- at: 1079
  label: Query kustom dengan rentang tanggal
- at: 1107
  label: Contoh lain untuk dipelajari
questions:
- q: Apa yang dibutuhkan asDateRange sebagai input?
  a: Awal dan akhir, dalam sebuah list. Bisa relative date seperti current year dan current day, atau tanggal tetap. Kalau salah satunya null, rentang terbuka di sisi itu.
- q: Apa yang terjadi pada asDateRange saat input-nya null?
  a: Ia menulis kondisi yang menerima semua tanggal, jadi query tidak difilter.
snippets:
- title: Pilihan dengan awal dan akhir
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: Filter di query SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: Filter rentang tanggal
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
Widget tanggal mencakup sebagian besar kebutuhan. Kadang pengguna ingin beberapa tombol dengan rentang sendiri, seperti "This year so far" dan "Next 30 days".

Buat dengan query kustom dan query SAQL:

1. Di query kustom, beri tiap pilihan label dan sepasang nilai: awal dan akhir.
2. Tampilkan sebagai toggle.
3. Di query SAQL, bind filter dengan `asDateRange`. Argumennya adalah tanggal, ditulis dengan field tahun, bulan, dan hari.

Rentang mencakup hari pertama dan terakhirnya. Biarkan satu sisi kosong (`null`) untuk "semuanya sampai hari ini".

Periksa dulu apakah pekerjaan ini milik data. Kalau bucket yang sama dibutuhkan di beberapa dashboard, buat field di recipe. Filter biasa lalu mengerjakan sisanya, dan tidak ada binding yang harus dirawat.

Untuk menampilkan date group di widget teks, pakai `cell` dengan nama field lengkap, termasuk tilde, dan `asString`.
