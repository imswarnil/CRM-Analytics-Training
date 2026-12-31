---
title: Simpan, jalankan, dan jadwalkan recipe
nav: Jalankan dan jadwalkan
description: Recipe tidak membuat apa pun sampai punya node output dan dijalankan. Tambahkan output, pakai Save and Run, ikuti di Monitor, dan atur jadwal.
lang: id
section: recipes
number: 9
slug: how-to-save-run-and-schedule
icon: calendar-check
permalink: "/id/recipes/how-to-save-run-and-schedule/"
video: RwAjt3m4uBU
start: 1591.9
end: 1690.3
moments:
- at: 1591
  label: Tambahkan node output
- at: 1625
  label: Save and Run
- at: 1637
  label: Ikuti job di Monitor
- at: 1664
  label: Jadwalkan dari menu recipe
questions:
- q: Apa perbedaan Save dan Save and Run?
  a: Save hanya menyimpan langkah. Save and Run juga memulai job, dan job itu membuat atau mengganti dataset.
- q: Recipe diubah kemarin tetapi dashboard terlihat sama. Apa yang diperiksa?
  a: Periksa di Monitor apakah recipe berjalan setelah perubahan dan berhasil. Recipe yang disimpan tetapi belum dijalankan membiarkan dataset lama di tempatnya.
links:
- title: 'Trailhead: menyiapkan data Anda'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Semua langkah sejauh ini baru rencana. Pratinjau menampilkan sampel, dan belum ada dataset.

1. Klik tanda plus setelah node terakhir dan pilih **Output**.
2. Biarkan tipenya **Dataset** dan beri nama yang jelas. Klik Apply.
3. Klik **Save and Run** dan beri nama recipe. **Save** saja menyimpan pekerjaan tetapi tidak memulai apa pun.
4. Di Data Manager, buka **Monitor** untuk melihat apakah job sedang berjalan, selesai, atau gagal.
5. Buka daftar recipe, buka menu di sebelah recipe Anda, dan atur jadwal.

Pikirkan apa yang harus berjalan sebelumnya. Kalau recipe membaca objek hasil sync, mulai setelah data sync selesai. Kalau membaca dataset, mulai setelah job yang membangun dataset itu.

Nyalakan juga notifikasi, supaya Anda tahu soal kegagalan sebelum pengguna. Dataset menyimpan data dari run terakhir yang berhasil, dan angka lama terlihat persis seperti angka baru.
