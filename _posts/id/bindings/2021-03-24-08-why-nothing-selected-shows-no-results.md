---
title: Mengapa binding tanpa pilihan tidak menampilkan hasil
description: Dengan asString, pilihan kosong menjadi kata null dan chart kosong. Dengan asObject, filternya dilewati. Periksa sendiri di Show Details.
lang: id
section: bindings
number: 8
slug: why-nothing-selected-shows-no-results
nav: Tidak ada pilihan
icon: circle-dot
permalink: "/id/bindings/why-nothing-selected-shows-no-results/"
video: cTMxqvR6Txc
start: 315.0
end: 614.8
moments:
- at: 315
  label: Cari binding di dashboard
- at: 362
  label: Show Details pada widget
- at: 443
  label: cell dengan asString tanpa pilihan
- at: 501
  label: cell dengan asObject tanpa pilihan
- at: 552
  label: Dua baris dipilih, satu nilai dipakai
questions:
- q: Bagaimana men-debug binding tanpa membuka JSON?
  a: Buka menu widget dan pilih Show Details. Anda melihat query asli beserta binding dan query setelah nilainya diisi.
- q: Dua bar dipilih tetapi chart hanya menampilkan satu. Mengapa?
  a: Binding memakai cell, yang mengembalikan satu nilai. Pakai column untuk meneruskan semua nilai terpilih.
- q: Indeks 0 memberi Anda baris terpilih yang mana?
  a: Yang pertama sesuai urutan query, bukan yang pertama diklik pengguna.
snippets:
- title: Filter yang dilewati saat tidak ada pilihan
  lang: json
  code: |
    "filters": [
      [
        "OpportunityId",
        "{{column(Table_1.selection, [\"OpportunityId\"]).asObject()}}",
        "in"
      ]
    ]
---
Dua binding terlihat hampir sama, tetapi berperilaku berbeda sebelum klik pertama.

Dengan `cell(...).asString()` tanpa pilihan, query mencari record yang ID-nya kata "null". Tidak ada, jadi widget menyatakan tidak menemukan hasil.

Dengan `cell(...).asObject()`, filter menerima nilai kosong yang sebenarnya. Filter tidak diterapkan dan semua baris tetap terlihat. Untuk kebanyakan dashboard inilah yang Anda mau.

Anda tidak perlu menebak. Buka menu widget, pilih **Show Details**, lalu tampilan yang lebih panjang. Ia menampilkan dua versi query:

- yang asli, dengan binding Anda di dalamnya
- yang final, dengan nilai yang sudah diisi

Bandingkan setelah tiap klik.

Kalau dua baris dipilih, indeks 0 hanya mengembalikan satu. Ia mengikuti urutan sortir query, jadi urutan klik Anda tidak berpengaruh.

Uji setiap binding tiga kali: tanpa pilihan, dengan satu, dan dengan dua.
