---
title: cell, column, dan row di binding
description: Lihat apa yang dikembalikan cell, column, dan row di binding CRM Analytics lewat tabel dengan tiga baris terpilih, serta baris dan field yang diambilnya.
lang: id
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell, column, dan row
icon: table-properties
permalink: "/id/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: Tabel dengan tiga baris terpilih
- at: 1538
  label: Apa yang dikembalikan cell
- at: 1570
  label: Apa yang dikembalikan column
- at: 1597
  label: Apa yang dikembalikan row
- at: 1648
  label: cell dengan asObject
questions:
- q: Apa yang dikembalikan row(Table_1.selection, [], [])?
  a: Semua baris terpilih dengan semua kolomnya, sebagai list berisi list. List indeks kosong berarti setiap baris.
- q: Dalam cell(Table_1.selection, 0, "AccountId"), apa arti 0?
  a: Baris terpilih pertama. Hitungan mulai dari nol, jadi 2 adalah baris terpilih ketiga.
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
Fungsi pemilihan menentukan apa yang Anda ambil dari sebuah query. Bayangkan tabel dengan tiga baris terpilih.

- `cell` mengembalikan satu nilai. Anda memberi nomor baris dan field. Nomor baris mulai dari 0.
- `column` mengembalikan nilai satu field dari semua baris terpilih, sebagai list.
- `row` mengembalikan baris utuh. Anda bisa menyebut nomor baris dan field. List kosong berarti semuanya.

`row` mengembalikan list yang berisi list, walaupun Anda hanya mengambil satu field. Beberapa tempat di JSON tidak menerima bentuk itu, dan widget menampilkan error.

Di akhir Anda menambahkan fungsi untuk bentuknya, seperti `asString()` untuk cell atau `asObject()` untuk list. Di jawaban lama Anda mungkin melihat `cell` dengan `asObject()`. Di sini hasilnya sama dengan `cell` dengan `asString()`.

Cara belajar yang bagus adalah memilih beberapa baris di tabel dan membandingkan output ketiga fungsi.
