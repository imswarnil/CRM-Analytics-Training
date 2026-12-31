---
title: 'Output recipe: dataset, CSV, atau sistem lain'
nav: Opsi output
description: Node output bisa menulis dataset, file CSV, atau baris untuk sistem lain. Lihat fungsi masing-masing dan mengapa CSV tidak langsung terunduh.
lang: id
section: recipes
number: 14
slug: where-a-recipe-can-send-data
icon: share
permalink: "/id/recipes/where-a-recipe-can-send-data/"
video: ZjndHJc6UHs
start: 216.7
end: 317.4
moments:
- at: 216
  label: Tiga jenis output
- at: 233
  label: Kapan mengirim data ke luar
- at: 257
  label: Apa yang terjadi pada output CSV
- at: 289
  label: Pengguna yang boleh mengunduhnya
questions:
- q: Bagaimana orang mendapat file setelah recipe menulis ke CSV?
  a: File disimpan di Salesforce. Pengguna yang Anda sebut di node output mengunduhnya lewat API publik, misalnya dengan alat developer.
- q: Bisakah satu recipe menulis lebih dari satu hasil?
  a: Bisa. Buat cabang di recipe dan beri tiap cabang node output sendiri. Sumber hanya dimuat sekali, lebih hemat daripada dua recipe yang membaca data sama.
---
Node Output menentukan ke mana hasilnya pergi.

- **Dataset.** Pilihan normal, untuk dashboard dan lens.
- **Koneksi output.** Mengirim baris ke sistem lain. Video menyebut Snowflake dan Amazon S3. Sekarang ada lebih banyak, seperti Azure Data Lake dan Salesforce sendiri.
- **CSV.** Menulis baris ke satu file atau lebih.

Opsi CSV sering mengejutkan orang, karena tidak ada file yang masuk ke komputer Anda. Salesforce menyimpan hasilnya, dan Anda mengambilnya lewat API. Di node Anda memilih:

1. Pengguna yang boleh mengunduh file.
2. Apakah file punya baris header.
3. Cara memecah hasil besar menjadi beberapa file.

Kalau dipecah, Anda mengunduh tiap bagian dan menggabungkannya sendiri.

Jadi output CSV cocok untuk developer atau skrip terjadwal. Untuk file kecil sesekali, ekspor dari lens lebih mudah. Kalau data pergi ke sistem yang sama tiap malam, pakai koneksi output dan tidak perlu file.
