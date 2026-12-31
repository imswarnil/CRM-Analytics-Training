---
title: coalesce dan flatten di binding
description: Pakai coalesce untuk kembali ke hasil query saat tidak ada pilihan, dan flatten untuk mengubah list berisi list dari row menjadi list sederhana untuk filter.
lang: id
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce dan flatten
icon: combine
permalink: "/id/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: coalesce dengan result sebagai cadangan
- at: 1077
  label: Cara bagian yang kosong diganti
- at: 1096
  label: flatten dan row bersama
- at: 1133
  label: Hasil yang sama dengan column
questions:
- q: Bisakah coalesce memakai hasil query sebagai default-nya?
  a: Bisa. Taruh selection lebih dulu dan nilai dari .result di urutan kedua. Dashboard lalu menampilkan record yang masuk akal sebelum ada yang mengklik.
- q: Apa yang terjadi kalau flatten dipakai pada list sederhana?
  a: Anda mendapat error. Fungsi ini hanya menerima list berisi list.
snippets:
- title: Pilihan, kalau tidak ada maka baris pertama result
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: Hilangkan satu tingkat kurung
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: Fungsi manipulasi data
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Dua fungsi pembantu memperbaiki nilai sebelum sampai ke query.

**coalesce** mengembalikan nilai pertama yang tidak kosong. Nilai keduanya tidak harus teks tetap. Di contoh, ia berasal dari query yang sama, tetapi dari `.result`, bukan `.selection`. Sebelum klik, chart menampilkan baris ketiga tabel. Setelah klik, menampilkan baris yang dipilih pengguna. Ide yang sama bisa dipakai untuk menampilkan akun terbesar saat halaman dibuka.

**flatten** menghilangkan satu tingkat kurung. `row` mengembalikan list berisi list, yang tidak diterima filter. Setelah `flatten` menjadi list sederhana dan filter berfungsi.

Untuk satu field, `column` langsung memberi list sederhana itu dan lebih mudah dibaca. Simpan `flatten` untuk kasus saat Anda benar-benar butuh nilai dari beberapa baris dan kolom dalam satu list.

Urutannya penting: pilih datanya, perbaiki, lalu format dengan `asObject` atau `asString`.
