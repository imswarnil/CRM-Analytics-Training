---
title: Buat trend micro chart dengan garis prediktif
nav: Tren dengan proyeksi
description: Buat timeline kecil deal yang menang per bulan, sederhanakan jadi garis saja, dan pakai garis prediktif untuk memisahkan hasil lampau dari tanggal ke depan.
lang: id
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/id/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: Chart kecil di bagian atas
- at: 924
  label: Shift menggeser widget lain
- at: 949
  label: Kelompokkan per tahun dan bulan
- at: 974
  label: Simpan hanya opportunity yang menang
- at: 989
  label: Pilih chart timeline
- at: 1018
  label: Hapus sumbu dan judul
- at: 1042
  label: Tambahkan garis prediktif
questions:
- q: Apakah garis prediktif di chart timeline menghitung forecast?
  a: Tidak. Ia hanya menandai tanggal mulai dari mana nilai digambar sebagai masa depan. Untuk menghitung forecast, pakai statement timeseries di SAQL.
- q: Apa yang pantas ada di micro chart?
  a: Satu measure dan arahnya. Tinggalkan sumbu, legenda, dan garis grid, dan tautkan ke dashboard berisi detail.
snippets:
- title: Opportunity yang menang per bulan
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: 'Salesforce Developers: timeseries di SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
Micro chart adalah gambar kecil tentang sebuah arah.

1. Seret chart ke bagian atas halaman. Kalau tempatnya terisi, tahan **Shift** saat menyeret dan widget lain akan menyingkir.
2. Hitung barisnya dan kelompokkan per close date, menurut tahun dan bulan.
3. Filter ke opportunity yang menang.
4. Pilih chart timeline. Ia memperlakukan group sebagai tanggal sungguhan, jadi bulan ditampilkan dengan benar.
5. Tekan Done. Lalu hapus judul sumbu dan semua yang ada di sumbu y.

**Garis prediktif** ada di pengaturan sumbu x. Ia menerima sebuah tanggal, bawaannya hari ini, dan menggambar nilai sesudahnya dengan cara berbeda. Tidak ada yang dihitung di sini. Chart hanya menunjukkan bahwa titik-titik selanjutnya belum final, misalnya deal dengan close date di masa depan.

Kalau Anda menyalakannya dan tidak melihat perubahan, tanggalnya berada di luar data Anda. Di video datanya lama, jadi tanggalnya dimundurkan.
