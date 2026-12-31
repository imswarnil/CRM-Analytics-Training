---
title: 'columnMap: mengapa chart dinamis rusak'
description: Chart mengingat field-nya di columnMap. Kosongkan di widget dan di query sebelum mem-bind pengelompokan, atau chart mencari field lama.
lang: id
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: Kosongkan column map
icon: table-2
permalink: "/id/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: Query mana yang perlu diubah
- at: 422
  label: Column map di query
- at: 460
  label: Cari widget yang memakai query
- at: 496
  label: Column map di widget
- at: 508
  label: Mengapa ada di dua tempat
questions:
- q: Apa itu columnMap di dashboard JSON?
  a: Ia memberi tahu chart field mana masuk ke bagian mana, seperti bar, sumbu, atau trellis. Designer menuliskannya saat Anda membuat chart.
- q: Bisakah Anda menaruh binding di columnMap?
  a: Tidak, binding tidak didukung di sana. Hapus map-nya, supaya chart menentukan kolomnya sendiri dari hasil query yang baru.
snippets:
- title: 'Di video: tanpa map'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: 'Di panduan Salesforce: list columns kosong'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: Interaction untuk group
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
Chart menyimpan peta kecil field-nya: yang ini di sumbu, yang itu sebagai bar. Namanya `columnMap`. Kalau binding mengubah pengelompokan, peta itu masih menyebut field lama, dan chart tidak berfungsi.

Peta itu tidak bisa di-bind, jadi Anda mengosongkannya, hanya untuk chart yang akan berubah:

1. Buka JSON dan cari query Anda di bawah steps.
2. Gulir ke `columnMap`-nya, lipat, hapus isinya, dan ketik `null`.
3. Cari ID query untuk menemukan widget yang memakainya.
4. Lakukan hal yang sama di sana.

Widget adalah tempat yang menentukan. Query punya salinan karena designer memakainya saat query diseret ke halaman lagi. Kosongkan keduanya dan masalahnya tidak bisa kembali.

Panduan Salesforce menunjukkan cara kedua untuk widget: ganti `columnMap` dengan list `columns` kosong. Di kedua kasus chart memetakan field sendiri lagi.
