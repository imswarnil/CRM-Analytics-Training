---
title: Ganti nama dan kloning halaman dashboard
nav: Ganti nama, kloning
description: Ganti nama halaman dashboard pertama, kloning dengan semua widget di tempatnya, hapus tabel dari satu salinan, dan tautkan Summary ke Details.
lang: id
section: dashboard-pages
number: 2
slug: how-to-rename-and-clone-a-page
icon: copy
permalink: "/id/dashboard-pages/how-to-rename-and-clone-a-page/"
video: eBN3EyA-wN8
start: 98.0
end: 224.3
moments:
- at: 98
  label: Dashboard sebelum diubah
- at: 120
  label: Ganti nama halaman jadi Summary
- at: 134
  label: Kloning sebagai Details
- at: 160
  label: Hapus tabel dan tambahkan link
- at: 187
  label: Taruh ikon di tombol
- at: 212
  label: Tautkan tombol ke Details
questions:
- q: Mengapa mengkloning halaman, bukan menambah halaman kosong?
  a: Klonnya menyimpan setiap widget di posisi yang sama. Saat pengguna berpindah antar dua halaman, hanya bagian yang Anda ubah yang tampak bergerak.
- q: Anda butuh filter yang sama di beberapa halaman dashboard. Apa yang Anda lakukan?
  a: Taruh widget filter di tiap halaman dan biarkan salinannya memakai query yang sama. Pilihannya tetap sama saat pengguna pindah halaman.
snippets:
- title: Widget link yang membuka halaman lain (dashboard JSON)
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
---
Awalnya satu halaman dengan dua widget di atas, values table di tengah, dan chart di bawahnya. Tujuannya halaman ringkasan tanpa tabel dan halaman detail dengan tabel.

1. Buka menu pada tab halaman, yang awalnya bernama Untitled, dan ganti namanya menjadi **Summary**.
2. Buka menu lagi dan pilih kloning halaman. Salinannya punya widget yang sama di tempat yang sama.
3. Ganti nama salinan menjadi **Details**.
4. Kembali ke **Summary**, pilih values table, dan hapus.
5. Seret widget **Link** dan naikkan widget lain untuk mengisi celah.
6. Tulis teks tombol, misalnya "Show Details". Emoji yang ditempel berfungsi sebagai ikon.
7. Atur tujuan link ke **Page in Layout** dan pilih **Details**.

Kloning sebelum mulai menghapus. Kalau halaman kedua dibuat dari nol, beda posisi sedikit saja membuat layar melompat saat orang berpindah halaman.

Periksa tab mana yang sedang Anda buka sebelum menghapus tabel. Saat itu kedua halaman terlihat sama.
