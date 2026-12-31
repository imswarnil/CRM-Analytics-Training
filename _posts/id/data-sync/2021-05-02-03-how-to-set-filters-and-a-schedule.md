---
title: 'Atur data sync: field, filter, dan jadwal'
nav: Field, filter, jadwal
description: Buka Connect di Data Manager untuk melihat objek hasil sync, filter objek besar di sumbernya, dan beri tiap koneksi jadwalnya sendiri.
lang: id
section: data-sync
number: 3
slug: how-to-set-filters-and-a-schedule
icon: calendar-clock
permalink: "/id/data-sync/how-to-set-filters-and-a-schedule/"
video: Dll-NX8n5ys
start: 196.1
end: 388.8
moments:
- at: 196
  label: Temukan Connect di Data Manager
- at: 246
  label: Field mana yang di-sync
- at: 273
  label: Filter baris di sumber
- at: 320
  label: Jalankan sekarang atau ubah mode
- at: 339
  label: Jadwalkan tiap koneksi
questions:
- q: Sebuah objek punya 50 juta baris dan dashboard butuh dua tahun. Di mana Anda memfilter?
  a: Di pengaturan sync objek itu, supaya hanya baris tersebut yang disalin. Semua dataset dari salinan itu terkena filter, jadi pastikan tidak ada yang butuh data lebih lama.
- q: Field Salesforce baru tidak muncul di recipe Anda. Apa yang diperiksa?
  a: Periksa apakah field dipilih di objek hasil sync dan sync sudah berjalan sesudahnya. Lalu periksa apakah Integration User punya akses baca ke field itu.
---
Semua soal sync ada di **Connect** di Data Manager. Koneksi pertama adalah org Salesforce Anda sendiri. Konektor untuk sumber lain, seperti Redshift atau org lain, ditambahkan di sini juga.

**Field.** Klik sebuah objek untuk melihat field yang disalin. CRM Analytics hanya menyalin yang diminta seseorang, bukan seluruh objek.

**Filter.** Anda bisa menambah filter ke sebuah objek. Dengan 50 juta opportunity dan hanya butuh tahun ini serta tahun lalu, filter bisa menurunkannya menjadi 10 juta. Setiap job sesudahnya jadi lebih cepat.

**Mode.** Untuk tiap objek Anda bisa memilih full atau incremental.

**Jadwal.** Tiap koneksi punya jadwal sendiri, jadi data Salesforce bisa di-sync tiap jam dan warehouse sekali semalam.

Hati-hati dengan filter. Filter berlaku untuk semua dataset yang memakai objek ini. Kalau nanti rekan butuh riwayat lima tahun, dataset mereka menampilkan dua tahun tanpa peringatan. Catat filter yang Anda pasang dan alasannya.
