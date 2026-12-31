---
title: cell, column, dan row di binding
description: Lihat apa yang dikembalikan cell, column, dan row di binding CRM Analytics, kapan memakai asString atau asObject, dan mengapa list bersarang merusak filter.
lang: id
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell, column, dan row
icon: table-properties
permalink: "/id/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString dan asObject
- at: 1375
  label: Row adalah list berisi list
- at: 1406
  label: Samakan bentuk yang Anda ganti
- at: 1489
  label: Tabel dengan tiga baris terpilih
- at: 1528
  label: Apa yang dikembalikan cell
- at: 1567
  label: Apa yang dikembalikan column dan row
questions:
- q: Kapan memakai asObject dan kapan asString?
  a: Pakai asObject di tempat query mengharapkan list atau objek, seperti nilai filter atau measure di compact form. Pakai asString di tempat yang mengharapkan teks, seperti warna atau label.
- q: Apa yang dikembalikan row(Table_1.selection, [], [])?
  a: Semua baris terpilih dengan semua kolomnya, sebagai list berisi list. List indeks kosong berarti setiap baris.
- q: Apakah Anda butuh fungsi serialisasi di akhir binding?
  a: Ya. Fungsi pemilihan mengambil data, dan fungsi terakhir memberinya bentuk yang diharapkan query atau properti widget.
snippets:
- title: Tiga baris dipilih di Table_1
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: Fungsi pemilihan data
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
Dua pilihan menentukan apakah binding berfungsi: apa yang diambil, dan bentuknya.

**Apa yang diambil**

- `cell` mengembalikan satu nilai.
- `column` mengembalikan nilai satu field sebagai list.
- `row` dengan beberapa baris mengembalikan list yang berisi list.

**Bentuknya**

- `asString()` mengubah data menjadi teks. Pakai di tempat file berisi teks, seperti warna.
- `asObject()` meneruskan data tanpa mengubahnya. Pakai di tempat file berisi list, seperti group atau nilai filter.

Query SAQL punya kumpulannya sendiri, misalnya `asEquality`, `asGrouping`, `asRange`, dan `asProjection`.

Sebelum mengganti bagian JSON, lihat apa yang ada di sana sekarang dan hitung kurung sikunya. Nilai filter punya satu pasang. Kalau binding Anda mengembalikan dua, widget menampilkan error.

Cara belajar yang bagus adalah memilih beberapa baris di tabel dan membandingkan output ketiga fungsi.
