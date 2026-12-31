---
title: Cara lookup multinilai menambahkan data anak
nav: Cara kerjanya
description: 'Lookup multinilai membawa record anak naik ke induk: angka dijumlahkan dan teks menjadi daftar. Lihat field mana yang layak diambil.'
lang: id
section: multi-value-fields
number: 2
slug: how-a-multi-value-lookup-works
icon: combine
permalink: "/id/multi-value-fields/how-a-multi-value-lookup-works/"
video: pjW57Q8pi70
start: 103.5
end: 278.8
moments:
- at: 103
  label: Bawa detail ke tingkat lebih tinggi
- at: 148
  label: Banyak baris jadi satu
- at: 164
  label: Teks didaftar, angka dijumlahkan
- at: 222
  label: Field yang menyesatkan
- at: 250
  label: Kapan memakainya
questions:
- q: Apa yang terjadi pada angka dan teks dalam lookup multinilai?
  a: Angka dari baris yang cocok dijumlahkan menjadi satu nilai. Nilai teks dikumpulkan sebagai field multinilai.
- q: Mengapa sebaiknya tidak membawa harga satuan naik dengan lookup multinilai?
  a: Harga semua produk akan dijumlahkan, dan jumlah itu tidak ada artinya. Ambil hanya angka yang bisa dijumlahkan, seperti amount atau quantity.
links:
- title: 'Salesforce Developers: batasan field multinilai'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-performance-multivalue-fields.html
---
Lookup biasa berjalan ke atas. Anda mulai dari produk, detailnya, dan menambahkan field opportunity, induknya. Lookup multinilai berjalan sebaliknya: Anda mulai dari opportunity dan menambahkan sesuatu dari produknya.

Satu opportunity bisa punya banyak produk, jadi banyak baris harus menjadi satu. Inilah yang terjadi:

- **Angka dijumlahkan.** Tiga amount produk menjadi satu total.
- **Teks dikumpulkan.** Tiga nama produk menjadi satu field dengan tiga nilai.
- **Tanggal** tidak punya hasil yang berguna, jadi jangan sertakan.

Anda tetap satu baris per opportunity dan mendapat total dari bawah. Itu sering menghemat dataset kedua di dashboard.

Pilih angka dengan cermat. Total amount masuk akal. Harga satuan tidak, karena tiga harga yang dijumlahkan tidak menggambarkan apa pun, tetapi tetap terlihat seperti angka sungguhan di dataset.

Pakai teks yang dikumpulkan hanya untuk filter. Saran Salesforce sendiri adalah jangan mengelompokkan berdasarkan field multinilai, karena lambat dan hasilnya tidak terdefinisi.
