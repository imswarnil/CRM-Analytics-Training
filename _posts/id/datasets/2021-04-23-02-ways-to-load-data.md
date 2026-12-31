---
title: Cara memuat data
nav: Cara memuat data
description: Bandingkan data sync, tren laporan Salesforce, unggah CSV, alat ETL, dan koneksi output, lalu lihat jalur mana yang cocok untuk jenis data Anda.
lang: id
section: datasets
number: 2
slug: ways-to-load-data
icon: waypoints
permalink: "/id/datasets/ways-to-load-data/"
video: "-0mp2mUjyVI"
start: 114.4
end: 397.6
moments:
- at: 114
  label: Gambaran data secara utuh
- at: 164
  label: Membuat tren dari laporan Salesforce
- at: 239
  label: Data sync sebagai area sementara
- at: 278
  label: Dataset builder dan recipe
- at: 307
  label: Alat ETL dan API
- at: 338
  label: Mengirim data keluar lagi
questions:
- q: Apa manfaat incremental sync?
  a: Hanya record yang berubah sejak sync terakhir yang diambil, jadi job selesai lebih cepat dan bisa dijalankan lebih sering daripada muat ulang penuh.
- q: Bagaimana pengguna menyimpan riwayat laporan Salesforce tanpa membuat recipe?
  a: Dengan opsi trend a report di Analytics. Laporan dijalankan sesuai jadwal dan setiap hasilnya ditambahkan ke dataset. Cara ini sederhana, tetapi kontrol atas datanya sedikit.
- q: Bisakah CRM Analytics mengirim data ke sistem lain?
  a: Bisa. Recipe dapat menulis hasilnya ke koneksi output seperti Snowflake atau Amazon S3, tidak hanya ke dataset.
links:
- title: 'Trailhead: mengekstrak data eksternal ke CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_external_data
---
Data bisa sampai ke dataset lewat beberapa jalur:

- **Data sync** menyalin objek Salesforce, atau tabel dari cloud lain, ke area sementara. Di sana setiap objek tetap terpisah. Setelah itu recipe atau dataflow menggabungkannya menjadi dataset.
- **Membuat tren dari laporan** menjalankan laporan Salesforce yang sudah ada secara harian, mingguan, atau bulanan, lalu menyimpan setiap hasilnya. Fitur ini butuh izin tersendiri.
- **Unggah CSV** adalah pemuatan manual, sekali saja.
- **Alat ETL dan API** mengirim data langsung ke dataset dari sistem yang Anda kelola di tempat lain.

Arah sebaliknya juga bisa. Koneksi output memungkinkan Anda mengirim data yang sudah siap ke tempat seperti Snowflake atau Amazon S3.

Sync adalah jalur yang paling sering Anda pakai. Sync bisa sering dijalankan, dan incremental sync hanya mengambil yang berubah. Tren laporan praktis kalau Anda sudah terbiasa bekerja dengan laporan, tetapi kontrolnya sedikit.

Ingat urutannya: sync dulu, baru recipe atau dataflow. Kalau recipe berjalan sebelum sync selesai, dataset baru Anda dibangun dari record lama.
