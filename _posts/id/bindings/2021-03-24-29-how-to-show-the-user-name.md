---
title: Tampilkan nama pengguna yang login di dashboard
description: Query objek User untuk orang yang sedang melihat dashboard, lalu tampilkan namanya di widget teks dengan result binding. Tidak perlu klik.
lang: id
section: bindings
number: 29
slug: how-to-show-the-user-name
nav: Sapa pengguna
icon: user-check
permalink: "/id/bindings/how-to-show-the-user-name/"
video: "-PB3oVmmQy8"
start: 1555.0
end: 1974.7
moments:
- at: 1555
  label: 'Rencananya: satu pengguna, satu teks'
- at: 1625
  label: Tambahkan widget teks
- at: 1653
  label: Buat query Salesforce Direct
- at: 1739
  label: Filter ke pengguna yang login
- at: 1855
  label: Buka teks di editor
- at: 1893
  label: Bind namanya
questions:
- q: Dengan akses siapa query langsung pada objek User berjalan?
  a: Dengan akses orang yang sedang melihat dashboard, bukan Integration User. Orang tanpa akses ke sebuah field tidak akan melihat nilainya.
- q: Mengapa sapaan memakai .result, bukan .selection?
  a: Tidak ada yang mengklik query pengguna. Ia berjalan saat dashboard dibuka dan mengembalikan satu baris, jadi binding mengambil nama dari result.
- q: Mengapa tidak menambah kutip ekstra di sekitar binding di widget teks?
  a: Ia ditaruh di dalam teks yang sudah punya tanda kutip. Kutip tambahan akan merusak JSON atau tampil di halaman.
snippets:
- title: Query langsung untuk satu pengguna
  lang: text
  code: |
    SELECT Id, Name, Username
    FROM User
    WHERE Id = '!{User.Id}'
- title: Widget teks
  lang: json
  code: '"text": "Hi {{cell(User_Details_1.result, 0, \"Name\").asString()}}, here are your KPIs"

    '
---
"Hi Maria, here are your KPIs" adalah detail kecil yang disukai orang, dan result binding pertama yang bagus.

1. Buat query dan pilih **Salesforce Direct** dengan objek User. Ini query live, bukan dataset.
2. Beralih ke values table dan simpan hanya ID, nama, dan username.
3. Buka query mode dan tambahkan kondisi pada ID. Placeholder dengan tanda seru mewakili pengguna yang login.
4. Jalankan. Anda seharusnya mendapat satu baris, diri Anda sendiri.
5. Tambahkan widget teks, pilih, dan buka advanced editor.
6. Buat interaction pada query pengguna: cell, baris 0, field nama, result, string.
7. Tempel ke teks, di antara kata-katanya.

Uji dengan pengguna kedua sebelum membagikannya. Anda akan melihat apakah namanya berubah dan apakah mereka punya akses ke field itu.

Query yang sama bisa dipakai di filter, misalnya untuk membuka dashboard dengan negara milik pengguna.
