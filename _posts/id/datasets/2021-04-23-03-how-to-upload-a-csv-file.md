---
title: Cara mengunggah file CSV
nav: Unggah file CSV
description: Ubah file CSV menjadi dataset dalam beberapa klik, perbaiki angka yang seharusnya teks, dan pelajari cara mengotomatiskan unggahan berulang.
lang: id
section: datasets
number: 3
slug: how-to-upload-a-csv-file
icon: file-up
permalink: "/id/datasets/how-to-upload-a-csv-file/"
video: "-0mp2mUjyVI"
start: 398.4
end: 702.2
moments:
- at: 398
  label: File contoh
- at: 454
  label: Mulai mengunggah
- at: 496
  label: File skema
- at: 523
  label: Ubah measure menjadi dimension
- at: 625
  label: Otomatiskan unggahan berulang
questions:
- q: Anda mengunggah CSV dan kode pos menjadi measure. Apa yang Anda lakukan?
  a: Ubah field itu menjadi dimension di layar pratinjau sebelum unggahan selesai. Sebagai angka, nol di depan bisa hilang, dan menjumlahkan kode pos tidak ada artinya.
- q: Untuk apa file metadata pada unggahan CSV?
  a: 'Ini file JSON yang menjelaskan tiap kolom: nama, tipe, format tanggal, dan opsi seperti beberapa nilai dalam satu field. Edit file ini kalau layar unggah tidak menyediakan pengaturan yang Anda butuhkan.'
- q: Bagaimana mengotomatiskan pemuatan CSV harian?
  a: Pakai alat ETL atau skrip yang memanggil External Data API. Dataset Utils, alat open source di GitHub, juga bisa memuat file tetapi tidak didukung secara resmi.
snippets:
- title: Tandai kolom sebagai multinilai di file metadata
  lang: json
  code: |
    {
      "fullyQualifiedName": "Partners.Regions",
      "name": "Regions",
      "label": "Regions",
      "type": "Text",
      "isMultiValue": true,
      "multiValueSeparator": ";"
    }
links:
- title: 'GitHub: Analytics Cloud Dataset Utils'
  url: https://github.com/forcedotcom/Analytics-Cloud-Dataset-Utils
---
Unggah CSV adalah cara tercepat untuk memasukkan data dari luar, misalnya jumlah tagihan yang diekspor dari sistem keuangan.

1. Di Analytics Studio, pilih **Create**, lalu **Dataset**, lalu **CSV File**.
2. Pilih file, beri nama dataset, dan pilih app tempatnya disimpan.
3. Periksa pratinjaunya. Tiap kolom berupa dimension, measure, atau tanggal.
4. Perbaiki tebakan yang salah, lalu unggah.

Langkah 3 sering dikerjakan terburu-buru. Kode pos terlihat seperti angka, jadi bisa masuk sebagai measure. Padahal Anda ingin mengelompokkan berdasarkan kode pos, bukan menjumlahkannya, jadi ubah menjadi dimension.

Ada pengaturan yang tidak tampil di layar, misalnya kolom yang menampung beberapa nilai. Untuk itu, unduh file skema, edit, lalu unggah lagi bersama datanya.

Unggahan hanya terjadi sekali. Tidak ada recipe atau dataflow di belakangnya, jadi tidak ada yang memperbaruinya. Kalau file-nya datang setiap hari, otomatiskan pemuatannya. Dataset Utils bisa melakukannya, tetapi tidak punya dukungan resmi.
