---
title: Tempel binding ke query chart lalu uji
description: Salin binding jadi ke groups milik chart, tambahkan tanda kutip ganda, kosongkan column map di query dan widget, lalu uji toggle-nya.
lang: id
section: bindings
number: 27
slug: how-to-paste-and-test-a-binding
nav: Tempel dan uji
icon: clipboard-check
permalink: "/id/bindings/how-to-paste-and-test-a-binding/"
video: "-PB3oVmmQy8"
start: 999.6
end: 1187.9
moments:
- at: 999
  label: Salin binding
- at: 1013
  label: Ganti group dan tambahkan kutip
- at: 1036
  label: Column map di query
- at: 1072
  label: Column map di widget
- at: 1119
  label: Mengapa di dua tempat
- at: 1171
  label: Uji toggle
questions:
- q: Anda menempel binding dan editor melaporkan JSON tidak valid. Apa yang terlupa?
  a: Biasanya tanda kutip ganda yang mengapitnya. Seluruh binding harus berupa nilai teks di JSON.
- q: Kapan column map di query, bukan di widget, jadi penting?
  a: Saat ada yang menghapus chart dan menyeret query ke halaman lagi. Widget baru menyalin map milik query.
snippets:
- title: Sebelum dan sesudah
  lang: json
  code: |
    "groups": ["Name"]

    "groups": "{{column(Static_1.selection, [\"group_by\"]).asObject()}}"
links:
- title: Interaction untuk group
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
Editor menuliskan binding, tetapi Anda masih harus menaruhnya di tempat yang benar.

1. Salin binding.
2. Di query, cari `groups` dan hapus seluruh nilainya, termasuk kurung siku. Binding sudah mengembalikan list.
3. Ketik sepasang tanda kutip ganda dan tempel binding di antaranya. Editor tidak menambahkannya untuk Anda.
4. Gulir ke `columnMap` di query dan ganti isinya dengan `null`.
5. Buka bagian widget dan lakukan hal yang sama.
6. Simpan, buka pratinjau, dan klik kedua pilihan.

Untuk sekarang hanya pengelompokan yang berubah, dan measure masih jumlah amount. Itulah yang Anda mau di tahap ini: satu perubahan, satu uji.

Kalau chart menampilkan error, lihat column map di widget dulu. Mudah mengosongkan yang di query dan melupakan yang lain. Map lama masih menyebut field yang tidak lagi ada di hasil.
