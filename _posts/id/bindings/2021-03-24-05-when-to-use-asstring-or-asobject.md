---
title: asString vs asObject di binding CRM Analytics
description: Pelajari fungsi asString dan asObject di akhir binding, bentuk yang dibutuhkan cell, column, dan row, serta cara memeriksa JSON yang akan Anda ganti.
lang: id
section: bindings
number: 5
slug: when-to-use-asstring-or-asobject
nav: asString atau asObject
icon: table-properties
permalink: "/id/bindings/when-to-use-asstring-or-asobject/"
video: vVw8j_tw7KQ
start: 1258.3
end: 1488.2
moments:
- at: 1258
  label: Bagian terakhir sebuah binding
- at: 1317
  label: Apa yang dikembalikan masing-masing
- at: 1379
  label: Row adalah list berisi list
- at: 1403
  label: Samakan bentuk yang Anda ganti
- at: 1452
  label: Warna adalah string
questions:
- q: Kapan memakai asObject dan kapan asString?
  a: Pakai asObject di tempat query mengharapkan list atau objek, seperti nilai filter atau measure di compact form. Pakai asString di tempat yang mengharapkan teks, seperti warna atau label.
- q: Apakah Anda butuh fungsi serialisasi di akhir binding?
  a: Ya. Fungsi pemilihan mengambil data, dan fungsi terakhir memberinya bentuk yang diharapkan query atau properti widget.
---
Bagian terakhir sebuah binding menentukan bentuk datanya.

- `asString()` mengubah data menjadi teks dalam tanda kutip ganda. Pakai di tempat file berisi teks, seperti warna.
- `asObject()` meneruskan data tanpa mengubahnya. Pakai di tempat file berisi list, seperti group atau nilai filter.

Keduanya paling sering dipakai di query compact form. Query SAQL punya kumpulannya sendiri, misalnya `asRange`, `asProjection`, dan `asGrouping`.

Bentuknya juga tergantung pada fungsi pemilihan:

- `cell` memberi satu nilai.
- `column` memberi list.
- `row` memberi list yang berisi list.

Sebelum mengganti bagian JSON, lihat apa yang ada di sana sekarang dan hitung kurung sikunya. Measure di compact form punya list di dalam list. Warna latar hanyalah teks. Kalau binding Anda mengembalikan bentuk yang berbeda, widget bisa menampilkan error.
