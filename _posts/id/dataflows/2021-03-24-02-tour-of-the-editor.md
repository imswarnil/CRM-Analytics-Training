---
title: 'Editor dataflow: tur singkat'
description: Buka editor dataflow dari Data Manager, cari node di kanvas yang penuh, dan pelajari dataflow apa yang sudah ada di org Anda serta siapa pembuatnya.
lang: id
section: dataflows
number: 2
slug: tour-of-the-editor
nav: Tur editor
icon: scan-search
permalink: "/id/dataflows/tour-of-the-editor/"
video: fiVVRLc58Yw
start: 205.1
end: 423.4
moments:
- at: 205
  label: Temukan dataflow di Data Manager
- at: 231
  label: Tombol transformasi
- at: 261
  label: Bekerja dengan lebih dari satu dataflow
- at: 301
  label: Tiga field yang akan ditambahkan
- at: 392
  label: Cari node di kanvas
questions:
- q: Anda membuka dataflow berisi 150 node. Bagaimana mencari bagian yang membangun satu dataset?
  a: Cari node register berdasarkan nama dataset, lalu telusuri sumbernya node demi node ke belakang. Terlihat semua langkah yang memasok dataset itu.
- q: Mengapa sebuah org punya dataflow yang tidak dibuat siapa pun di tim?
  a: Tiap org mulai dengan default Salesforce dataflow, dan app yang dibuat dari template, seperti Sales Analytics, membawa dataflow sendiri.
links:
- title: 'Trailhead: mengekstrak data Salesforce ke CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Dataflow berada di Data Manager, di sebelah recipe. Di kebanyakan org Anda melihat tiga jenis: default Salesforce dataflow, satu untuk tiap template app yang terpasang, dan yang dibuat tim Anda. Dengan data sync menyala, Anda bisa punya beberapa, dan Anda memilih dataset baru masuk ke yang mana.

Klik sebuah dataflow dan Anda mendapat kanvas. Tiap kotak adalah node yang mengerjakan satu hal, dan panah menunjukkan urutannya. Tombol di bagian atas menambah node baru.

Dataflow sungguhan bisa sangat lebar. Jangan seret-seret mencari sesuatu. Ketik sebagian nama node di kotak pencarian dan kanvas berpindah ke sana.

Latihan berikutnya menambahkan tiga field ke dataset opportunity:

1. Nama stage dengan angka di depan, supaya stage terurut sesuai urutan penjualan.
2. Umur tiap opportunity dalam hari.
3. Tanggal dan waktu run, supaya dashboard bisa menunjukkan seberapa baru datanya.
