---
title: 'Perbaiki error filter binding: column, row, asObject, asString'
description: Filter ringkas butuh satu list sederhana. Lihat mengapa column dengan asObject berhasil, row memberi error, dan asString diam-diam tak memberi hasil.
lang: id
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: Error column dan row
icon: triangle-alert
permalink: "/id/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: column dengan asObject berhasil
- at: 634
  label: Apa yang diharapkan filter
- at: 663
  label: row dengan asObject memberi error
- at: 707
  label: column dengan asString tidak menemukan apa pun
- at: 796
  label: row dengan asString tidak menemukan apa pun
questions:
- q: Binding apa yang dipakai untuk filter dengan beberapa nilai terpilih di query ringkas?
  a: Pakai column dengan asObject. Ia mengembalikan list sederhana, yang diharapkan operator in.
- q: Sebuah binding tidak memberi error, tetapi chart selalu kosong. Apa yang mungkin salah?
  a: Kemungkinan list diubah menjadi teks dengan asString. Filter lalu mencari teks itu, lengkap dengan kurung dan tanda kutip, dan tidak menemukan apa pun.
- q: Apa dua jenis error binding?
  a: Validation error berasal dari sintaks yang salah, seperti tanda kutip yang tidak di-escape. Execution error muncul saat berjalan, ketika kolom tidak ada atau bentuk data salah.
snippets:
- title: Yang baik dan buruk untuk filter ringkas
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: Error interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
Filter di query ringkas menerima satu list nilai. Dashboard latihan mencoba empat kombinasi padanya.

- **column + asObject** berhasil. Tiga baris terpilih memberi list berisi tiga ID.
- **row + asObject** memberi error begitu Anda mengklik. Hasilnya list di dalam list, kelebihan satu kurung.
- **column + asString** tidak memberi error dan tidak memberi baris. List menjadi satu potong teks, lengkap dengan kurung dan tanda kutip, dan tidak ada record dengan ID itu.
- **row + asString** berakhir sama.

Kasus yang diam paling memakan waktu, karena dashboard terlihat sehat. Saat chart kosong, buka Show Details dan lihat nilai di query final. Kalau ada backslash sebelum tanda kutip, sebuah list sudah diubah menjadi teks.

Aturan untuk filter ringkas pendek: `column` untuk nilainya, `asObject` untuk bentuknya.
