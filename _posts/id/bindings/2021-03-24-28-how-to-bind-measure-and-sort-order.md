---
title: Bind measure dan urutan sortir sebuah chart
description: Query kustom menyimpan measure dalam dua kolom, fungsi dan field. Bind keduanya dengan row, lalu bind nama sortir sebagai teks, supaya seluruh chart berubah.
lang: id
section: bindings
number: 28
slug: how-to-bind-measure-and-sort-order
nav: Measure dan sortir
icon: arrow-down-narrow-wide
permalink: "/id/bindings/how-to-bind-measure-and-sort-order/"
video: "-PB3oVmmQy8"
start: 1187.8
end: 1509.0
moments:
- at: 1187
  label: Measure masih tetap
- at: 1208
  label: Pakai row untuk measure
- at: 1252
  label: Fungsi dan field
- at: 1310
  label: Selection, object, salin
- at: 1353
  label: Bind sortir sebagai teks
- at: 1469
  label: Uji toggle penuh
questions:
- q: Mengapa row cocok untuk measure tetapi tidak untuk filter?
  a: Properti measures adalah list berisi list, dan row mengembalikan persis itu. Filter meminta satu list sederhana.
- q: Setelah mem-bind measure, chart gagal hanya untuk satu pilihan. Di mana Anda melihat?
  a: Lihat sortirnya. Mungkin masih menyebut measure pilihan lain, yang sekarang tidak ada di query.
snippets:
- title: Measure butuh fungsi dan field
  lang: json
  code: '"measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"

    '
- title: Sortir butuh satu nama
  lang: js
  code: '{{cell(Static_1.selection, 0, "sort_by").asString()}}

    '
links:
- title: Interaction untuk measure
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
Dua bagian chart masih tetap: measure dan sortir.

**Measure.** Query kustom menyimpan measure dalam dua kolom, fungsi dan field. Anda butuh keduanya, jadi pilih **row**, lalu kolom fungsi dan sesudahnya kolom field. Urutannya penting, karena query mengharapkan fungsi lebih dulu. Hasilnya list berisi list, yang memang isi `measures`. Pilih selection dan object, salin, dan ganti seluruh nilainya, termasuk kurung.

**Sortir.** Di sini Anda hanya mengganti sebuah nama di dalam tanda kutip yang sudah ada, seperti `sum_Amount`. Satu nilai sebagai teks cukup: `cell`, baris 0, kolom `sort_by`, sebagai string. Biarkan kurung dan tanda kutip apa adanya.

Ini sekali lagi menunjukkan aturan utama binding. Lihat apa yang Anda ganti, dan pilih fungsi yang mengembalikan bentuk sama.

Setelah disimpan, satu klik mengubah pengelompokan, measure, dan urutan. Pola yang sama bisa berpindah antara lima teratas dan lima terbawah, atau mengubah kolom tabel.
