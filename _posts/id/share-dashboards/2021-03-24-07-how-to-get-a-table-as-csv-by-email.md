---
title: Terima tabel sebagai CSV lewat email
description: Berlangganan tabel dashboard dan barisnya datang sebagai file CSV terlampir di email terjadwal. Perlu izin tambahan dan ada batasnya.
lang: id
section: share-dashboards
number: 7
slug: how-to-get-a-table-as-csv-by-email
nav: Tabel lewat email
icon: file-spreadsheet
permalink: "/id/share-dashboards/how-to-get-a-table-as-csv-by-email/"
video: O3VOuWrCsIY
start: 1000.4
end: 1143.8
moments:
- at: 1000
  label: Tabel bekerja berbeda
- at: 1037
  label: Izin tambahan
- at: 1076
  label: File CSV di email
- at: 1100
  label: Batas ukuran file dan tabel
questions:
- q: Pengguna bisa berlangganan chart tetapi tidak tabel. Apa yang kurang?
  a: Tabel mengirim data asli keluar org, jadi butuh lebih dari izin langganan. Tambahkan izin Download CRM Analytics Data lewat permission set.
- q: Risiko apa yang Anda sampaikan sebelum mengizinkan langganan tabel?
  a: CSV keluar dari Salesforce dan bisa diteruskan ke siapa saja, jadi pembagian app tidak lagi melindunginya. Beri izin hanya ke orang yang membutuhkan dan jangan masukkan field sensitif ke tabel.
---
Anda bisa berlangganan tabel seperti chart, tetapi hasilnya berbeda. Chart datang sebagai gambar. Tabel datang sebagai **file CSV** terlampir di email, berisi datanya.

Karena baris keluar dari org, izin langganan biasa tidak cukup. Kalau opsi subscribe tidak ada di tabel:

1. Di Setup, buat permission set kecil khusus untuk ini.
2. Nyalakan izin tambahannya.
3. Berikan ke pengguna yang membutuhkan file.
4. Minta mereka memuat ulang dan membuka menu tabel lagi.

Video menampilkan izin yang dinamai untuk langganan tabel. Trailhead sekarang mencantumkan **Download CRM Analytics Data** sebagai izin yang Anda perlukan.

Ada batas. Video menyebut sekitar 3 MB per file, ditambah batas jumlah tabel dalam satu langganan. Periksa angka terbaru di Salesforce Help sebelum menjanjikannya kepada tim.

Kalau ada yang ingin ekspor penuh setiap malam, pakai koneksi output atau integrasi lain.
