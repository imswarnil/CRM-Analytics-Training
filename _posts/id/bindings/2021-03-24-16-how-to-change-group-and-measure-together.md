---
title: Ubah group dan measure dengan satu toggle
description: Tulis binding untuk group sebuah chart, lalu tambahkan nilai kedua di query kustom supaya satu klik juga mengubah measure dari count ke sum.
lang: id
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: Bind group dan measure
icon: chart-column
permalink: "/id/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: Tulis binding group
- at: 634
  label: Tutup kurung dan uji
- at: 672
  label: Lebih dari satu nilai per pilihan
- at: 698
  label: Measure sebagai nilai
- at: 754
  label: Bind measure
questions:
- q: Bagaimana satu toggle mengubah pengelompokan dan measure sekaligus?
  a: Beri tiap pilihan di query kustom dua nilai, satu berisi field dan satu berisi measure. Bind groups ke yang pertama dan measures ke yang kedua.
- q: Bagaimana menulis count baris di measure ringkas?
  a: Sebagai pasangan count dan bintang. Sum adalah pasangan sum dan API name field.
snippets:
- title: Tiap pilihan membawa field dan measure
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: Query chart dengan kedua binding
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: Interaction untuk measure
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
Toggle sudah siap dan column map sudah dikosongkan. Sekarang hubungkan.

**Pengelompokan.** Di query chart, ganti isi `groups` dengan binding yang mengambil kolom value dari query kustom. `column` dengan `asObject` mengembalikan list, jadi ia menggantikan kurung sikunya juga.

**Measure.** Satu pilihan bisa membawa lebih dari satu nilai. Tambahkan key kedua ke tiap pilihan di JSON, misalnya `measure`, dan simpan pasangan fungsi dan field di dalamnya. Lalu bind `measures` ke key itu. Sekarang "Type" menampilkan count baris dan "Industry" menampilkan jumlah amount.

Uji setelah binding pertama, sebelum menulis yang kedua. Kalau menambah keduanya sekaligus dan chart gagal, Anda tidak tahu mana yang salah.

Di dalam JSON, setiap tanda kutip ganda di binding butuh backslash di depannya. Ini kesalahan yang paling sering akan Anda buat. Salin binding yang berfungsi dan ubah namanya.
