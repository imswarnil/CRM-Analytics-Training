---
title: Data Snowflake live dan koneksi output
nav: Data live dan output
description: Query tabel Snowflake secara live dari dashboard tanpa menyalinnya, dan kirim data yang sudah siap ke S3 atau Snowflake dengan koneksi output.
lang: id
section: data-sync
number: 4
slug: how-to-use-live-snowflake-data
icon: snowflake
permalink: "/id/data-sync/how-to-use-live-snowflake-data/"
video: Dll-NX8n5ys
start: 388.6
end: 548.2
moments:
- at: 388
  label: Terhubung lewat MuleSoft
- at: 402
  label: Salin tabel atau query live
- at: 441
  label: Buat live dataset
- at: 465
  label: Kirim data keluar ke S3 atau Snowflake
- at: 516
  label: Temukan di bagian live dataset
questions:
- q: Apa perbedaan tabel Snowflake yang di-sync dan yang live?
  a: Tabel yang di-sync disalin ke CRM Analytics sesuai jadwal. Yang live tetap di Snowflake, dan tiap query dashboard berjalan di sana, jadi data terkini tetapi kecepatannya bergantung pada Snowflake.
- q: Bagaimana mengirim data dari CRM Analytics ke sistem lain?
  a: Buat koneksi output, misalnya ke S3 atau Snowflake, dan tulis ke sana dari recipe dengan node output.
---
Tidak semua data harus disalin. Ada tiga cara bekerja dengan sumber luar.

**Koneksi input.** Tabel disalin oleh data sync sesuai jadwal. Recipe lalu bisa menggabungkannya dengan data Salesforce.

**Koneksi live.** Tabel tetap di Snowflake. Anda memilihnya, memilih app untuk menyimpannya, dan ia muncul di Analytics Studio sebagai live dataset. Anda menjelajahinya seperti dataset lain, tetapi tiap klik mengirim query ke Snowflake dan membawa jawabannya kembali.

**Koneksi output.** Data berjalan ke arah sebaliknya. Recipe menulis hasilnya ke S3 atau Snowflake, tempat tim lain bisa memakainya.

Pilih live kalau tabelnya sangat besar atau harus terkini. Pilih salinan kalau Anda perlu menggabungkannya dengan record Salesforce atau kecepatan bagi banyak pengguna penting. Dengan data live, setiap klik viewer adalah kerja bagi warehouse, dan ada yang membayarnya.

Nama Salesforce saat ini untuk opsi live adalah direct data.
