---
title: Dataset builder, langkah demi langkah
nav: Pakai dataset builder
description: 'Buat dataset opportunity berisi detail akun dan pemilik di dataset builder: pilih dataflow, tambahkan relasi, dan pilih field-nya.'
lang: id
section: datasets
number: 5
slug: how-to-use-the-dataset-builder
icon: list-plus
permalink: "/id/datasets/how-to-use-the-dataset-builder/"
video: "-0mp2mUjyVI"
start: 943.9
end: 1309.2
moments:
- at: 943
  label: Mulai dari data Salesforce
- at: 974
  label: Pilih dataflow
- at: 1044
  label: Awali dengan Opportunity
- at: 1075
  label: Tambahkan Account dan Owner
- at: 1113
  label: Kalau dimulai dari Account
- at: 1192
  label: Pilih field
questions:
- q: Setelah memakai dataset builder, di mana langkah-langkahnya disimpan?
  a: Di dataflow yang Anda pilih di awal, sebagai node yang mengekstrak tiap objek, menambahkan field terkait, dan mendaftarkan dataset.
- q: Mengapa Account tidak menawarkan Opportunity sebagai relasi di dataset builder?
  a: Builder mengikuti lookup dari anak ke induk. Opportunity menunjuk ke Account, jadi Anda bisa pergi dari Opportunity ke Account, tetapi tidak sebaliknya.
---
Berikut jalur untuk membuat dataset opportunity pertama:

1. Pilih **Create**, **Dataset**, lalu **Salesforce Data**.
2. Beri nama dan pilih dataflow. Dataflow bawaan cukup untuk latihan. Di org sungguhan, pakai yang jadwalnya Anda tahu.
3. Pilih **Opportunity** sebagai objek pertama.
4. Pakai tanda plus pada node-nya, buka relasinya, dan gabungkan **Account** serta pengguna **Owner**.
5. Pakai lagi tanda plus pada tiap node untuk menambahkan field: jumlah, stage, tanggal, dan nama dari opportunity, nama, tipe, dan industri dari akun, serta nama lengkap dan foto dari pengguna.
6. Pilih **Next**, tentukan app, dan buat dataset-nya.

Builder membaca key join dari Salesforce.

Setiap baris tetap satu opportunity, karena tiap opportunity punya satu akun dan satu pemilik. Coba hal yang sama dengan Account lebih dulu, dan Opportunity bahkan tidak muncul di daftar.

Periksa field Anda sebelum menekan Next. Anda tidak bisa kembali ke layar ini. Perubahan sesudahnya dilakukan di dataflow.
