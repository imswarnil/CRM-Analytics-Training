---
title: Buat filter result binding langkah demi langkah
description: Buat query tersembunyi, tambahkan filter ke chart target sebagai pola, lalu ganti nilainya dengan binding ke result dari query tersembunyi.
lang: id
section: bindings
number: 21
slug: how-to-build-a-result-binding-filter
nav: Tambahkan filternya
icon: list-tree
permalink: "/id/bindings/how-to-build-a-result-binding-filter/"
video: _PUHjhqmH9I
start: 189.6
end: 495.4
moments:
- at: 189
  label: Buat query tersembunyi
- at: 225
  label: Periksa bahwa klik belum berefek
- at: 266
  label: Tambahkan filter sebagai pola
- at: 311
  label: Salin filter lalu hapus
- at: 358
  label: Tempel ke query yang benar
- at: 399
  label: Tulis binding
questions:
- q: Di filter dengan result binding, nama field mana yang ditulis dulu?
  a: Field dari query yang Anda filter. Field di dalam fungsi column milik query tersembunyi, dan kedua nama bisa berbeda.
- q: Mengapa menambah filter biasa dulu sebelum menulis binding?
  a: Designer menuliskan JSON yang benar untuk Anda. Anda tinggal mengganti nilainya dan mempertahankan kurung serta operatornya.
snippets:
- title: Filter pada chart opportunity
  lang: json
  code: |
    "filters": [
      [
        "Name",
        "{{column(Result_Step_1.result, [\"Opportunity.Name\"]).asObject()}}",
        "in"
      ]
    ]
---
JSON untuk filter mudah salah, jadi biarkan designer menulis versi pertamanya.

1. Buat query pada dataset produk, dikelompokkan per nama opportunity. Beri nama seperti `Result_Step` dan jangan taruh di halaman.
2. Buka chart target, tambahkan filter pada nama opportunity, dan pilih nilai apa saja.
3. Buka JSON dan salin bagian `filters` query itu.
4. Batalkan, supaya filter uji tidak tersimpan.
5. Buka JSON lagi, cari query target, dan tempel filternya.
6. Ganti list nilai dengan binding.

Lihat kedua nama field. Di dataset opportunity field-nya `Name`. Di dataset produk informasi yang sama adalah `Opportunity.Name`. Yang pertama adalah field yang difilter, dan yang kedua adalah asal nilainya.

ID record opportunity akan jadi field yang lebih aman daripada nama kalau Anda punya, karena dua opportunity bisa bernama sama.
