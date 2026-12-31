---
title: 'toArray: susun measure atau filter di dalam binding'
description: Pakai toArray untuk menyatukan nilai terpisah dalam satu list, misalnya fungsi dan field untuk measure, atau nama field dan nilai untuk filter lengkap.
lang: id
section: bindings
number: 13
slug: how-toarray-builds-a-measure
nav: Susun list dengan toArray
icon: list-plus
permalink: "/id/bindings/how-toarray-builds-a-measure/"
video: cTMxqvR6Txc
start: 1325.0
end: 1460.6
moments:
- at: 1325
  label: Sum atau count dari toggle
- at: 1345
  label: Measure dari dua bagian
- at: 1358
  label: Filter lengkap dalam satu binding
- at: 1408
  label: Baca hasilnya langkah demi langkah
questions:
- q: Apa fungsi toArray di binding?
  a: Mengubah nilai tunggal menjadi list, dan list menjadi list berisi list. Anda butuh saat cell mengembalikan satu nilai tetapi properti query mengharapkan list.
- q: Bagaimana measure disimpan di query ringkas?
  a: Sebagai list kecil berisi fungsi dan field, misalnya sum dan Amount. Semua measure bersama membentuk list berisi list tersebut.
snippets:
- title: Fungsi dari toggle, field tetap
  lang: json
  code: |
    "measures": [
      "{{toArray(cell(Function_1.selection, 0, \"value\"), \"Amount\").asObject()}}"
    ]
- title: Apa yang dikembalikan toArray
  lang: js
  code: |
    toArray("sum", "Amount")
    // ["sum", "Amount"]
---
Di query ringkas, measure adalah list kecil dengan dua bagian: fungsi dan field. Toggle mungkin hanya memberi Anda fungsinya, misalnya "sum" atau "count". `toArray` menaruh bagian yang kurang di sebelahnya.

Dashboard latihan memakai trik yang sama untuk filter. Item pertama adalah nama field, ditulis sebagai teks tetap. Yang kedua adalah nilai terpilih, yang juga harus berupa list, jadi ada `toArray` di dalam yang pertama.

Untuk membaca binding seperti itu, mulai dari kurung paling dalam:

1. Apa yang dikembalikan `cell`?
2. Seperti apa list setelah `toArray` pertama?
3. Apakah bentuk akhirnya cocok dengan JSON yang Anda ganti?

Sering ada cara yang lebih sederhana. Kalau nilai di query kustom sudah berisi fungsi dan field sebagai pasangan, satu `cell` dengan `asObject` sudah cukup. Pilih versi yang bisa dibaca orang berikutnya.
