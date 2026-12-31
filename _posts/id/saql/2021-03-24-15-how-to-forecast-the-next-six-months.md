---
title: 'SAQL timeseries: ramalkan enam bulan ke depan'
description: Ramalkan measure dari riwayatnya. Pelajari arti length, seasonality, dan prediction interval, serta mengapa celah pada tanggal jadi masalah.
lang: id
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: Forecast
icon: chart-spline
permalink: "/id/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: Forecast di compare table atau SAQL
- at: 1150
  label: Apa yang dilakukan fungsinya
- at: 1178
  label: 'length: seberapa jauh ke depan'
- at: 1192
  label: 'seasonality: pola yang berulang'
- at: 1230
  label: Prediction interval
- at: 1267
  label: Sembunyikan sebagian riwayat
questions:
- q: Apa arti seasonality=12 untuk data bulanan?
  a: Polanya berulang tiap dua belas bulan, jadi siklus tahunan. Dengan kuartal Anda memakai 4. Nol berarti tanpa seasonality.
- q: Apa yang diberikan prediction interval 95?
  a: Dua kolom tambahan, batas atas dan batas bawah di sekitar forecast. Pita yang lebar menandakan forecast tidak pasti.
- q: Berapa banyak riwayat yang dibutuhkan forecast musiman?
  a: Minimal dua siklus penuh. Untuk data bulanan dengan pola tahunan, itu 24 bulan.
snippets:
- title: Enam bulan ke depan dengan pita 95%
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: 'Panduan SAQL: timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
`timeseries` mempelajari nilai masa lalu sebuah measure dan meneruskan garisnya. Anda bisa mengaturnya di compare table, jadi jarang perlu menulisnya manual. Tetap berguna mengetahui pengaturannya.

- **length**: berapa periode yang diramalkan. Dengan data bulanan, 6 berarti enam bulan.
- **seasonality**: berapa periode yang dibutuhkan pola untuk berulang. Data bulanan dengan pola tahunan memakai 12. Pakai 0 untuk tanpa pola, atau kosongkan dan biarkan fungsinya memilih.
- **predictionInterval**: 80 atau 95. Ia menambah batas atas dan bawah.

Tanggalnya tidak boleh bercelah. Kalau ada bulan yang hilang, tambahkan dulu dengan `fill`.

Kalau bulan berjalan belum selesai, atur `ignoreLast` ke true. Kalau tidak, setengah bulan terlihat seperti penurunan mendadak.

Fungsinya memakai seluruh riwayat. Untuk menampilkan hanya bulan terbaru, filter setelah forecast, bukan sebelumnya.

Forecast penuh butuh license CRM Analytics Growth atau Plus. Tanpanya Anda mendapat satu periode saja.
