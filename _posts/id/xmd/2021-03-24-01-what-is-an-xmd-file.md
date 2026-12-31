---
title: Apa itu file XMD?
nav: Apa yang disimpan XMD
description: File XMD menyimpan label, warna, format angka, dan kolom default satu dataset. Lihat cara panel Fields di lens mengubahnya untuk Anda.
lang: id
section: xmd
number: 1
slug: what-is-an-xmd-file
icon: file-json
permalink: "/id/xmd/what-is-an-xmd-file/"
video: JVyC97f0FKE
start: 3.3
end: 62.1
moments:
- at: 3
  label: Satu XMD untuk tiap dataset
- at: 16
  label: Edit lewat panel Fields
- at: 28
  label: Izin yang Anda perlukan
- at: 42
  label: Label, warna, dan format
questions:
- q: Apakah Anda harus menulis JSON untuk mengubah XMD sebuah dataset?
  a: Jarang. Panel Fields di lens mencakup sebagian besarnya. Anda mengedit filenya untuk sisanya, misalnya menyembunyikan field dari daftar field.
- q: Anda mengunggah file XMD yang hanya berisi satu label baru. Apa yang terjadi pada pengaturan lain?
  a: Hilang. Unggahan mengganti semua kustomisasi dataset, jadi unduh file yang sekarang, ubah, dan unggah seluruh filenya.
- q: Apakah menyembunyikan field di XMD cara untuk melindunginya?
  a: Tidak. Field hanya hilang dari daftar field. Orang tetap bisa memakainya di SAQL, dashboard JSON, atau lewat API.
snippets:
- title: Label dan format mata uang untuk satu measure
  lang: json
  code: |
    "measures": [
      {
        "field": "Amount",
        "label": "Amount (USD)",
        "format": {
          "customFormat": "[\"$#,###,###.##\",1]"
        },
        "showInExplorer": true
      }
    ]
links:
- title: 'Salesforce Developers: mengonfigurasi XMD dataset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-edit.html
- title: 'Salesforce Developers: format field dan nilai'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
---
XMD berarti extended metadata. Tiap dataset punya file XMD sendiri, file JSON yang menyatakan tampilan field-nya. Datanya sendiri tidak berubah.

Isinya:

- label untuk field dan nilai
- warna untuk nilai, seperti hijau untuk Closed Won
- format angka, juga untuk measure yang Anda hitung di query
- kolom default sebuah values table

Anda tidak perlu membuka filenya untuk ini. Jelajahi dataset di lens, buka **Fields**, dan lakukan perubahan. CRM Analytics menuliskannya ke XMD. Editor query di dalam dashboard tidak menyediakan ini, jadi buka lens.

Untuk hal lain, buka halaman edit dataset, unduh XMD, ubah di editor teks, dan unggah. Anda butuh izin untuk mengedit dataflow atau mengunggah data eksternal.

Unggahan mengganti seluruh file. Kalau versi Anda tidak valid, format kembali ke default. Simpan salinan versi terakhir yang baik.
