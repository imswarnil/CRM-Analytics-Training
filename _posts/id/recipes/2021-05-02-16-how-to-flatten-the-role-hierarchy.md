---
title: Flatten hierarki role di recipe
nav: Flatten role
description: Pakai transformasi Flatten pada UserRole untuk mendaftar semua role di atas sebuah role. Pelajari isi dua kolom baru dan efek menyertakan record itu sendiri.
lang: id
section: recipes
number: 16
slug: how-to-flatten-the-role-hierarchy
icon: network
permalink: "/id/recipes/how-to-flatten-the-role-hierarchy/"
video: r3jIhCy0wcw
start: 32.6
end: 280.9
moments:
- at: 32
  label: Dari induk ke jalur lengkap
- at: 88
  label: Muat objek User Role
- at: 127
  label: Pilih Flatten
- at: 153
  label: Sertakan ID record atau tidak
- at: 178
  label: Beri nama dua kolom baru
- at: 240
  label: Apa yang ditampilkan pratinjau
questions:
- q: Flatten memberi dua kolom. Apa bedanya?
  a: Hierarchy Nodes adalah field multinilai dengan satu ID per leluhur, dan security predicate memakai yang ini. Hierarchy Path adalah teks biasa dengan garis miring, untuk dibaca orang.
- q: Apa yang berubah kalau Anda menyertakan ID record di hierarki role yang di-flatten?
  a: Tiap role lalu menjadi bagian dari daftarnya sendiri. Dengan predicate pada daftar itu, orang di role yang sama bisa melihat record satu sama lain.
links:
- title: 'Salesforce Blogger: flatten hierarki akun dengan recipe'
  url: https://www.salesforceblogger.com/2022/07/13/multi-level-account-hierarchy-flatten-aggregate-join-transform-and-report/
---
Role C melapor ke B, dan B ke A. Salesforce hanya menyimpan induk langsung. Keamanan butuh rantai lengkap, supaya A dan B sama-sama bisa melihat milik C.

1. Buat recipe dan muat objek **User Role**. Anda butuh tiga field: ID, nama, dan ID role induk. Kalau tidak ada di daftar, tambahkan dulu ke data sync.
2. Tambahkan node Transform dan pilih kolom **ID** role.
3. Klik **Flatten** dan pilih ID role induk sebagai kolom induk.
4. Tentukan apakah ID role itu sendiri ikut di daftar.
5. Beri nama dua kolom baru dan klik Apply.

Satu kolom adalah daftar multinilai. Yang lain adalah rantai yang sama sebagai teks, dengan garis miring. Pratinjau mungkin hanya menampilkan satu ID di daftar. Baca jalurnya untuk memeriksa.

Kolom berisi ID membingungkan pengguna, jadi tandai sebagai system field untuk menyembunyikannya.

Langkah yang sama berlaku untuk akun induk atau objek apa pun yang menunjuk ke induknya sendiri.
