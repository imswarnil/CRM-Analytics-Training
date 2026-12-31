---
title: Gabungkan dua dataset di recipe dengan lookup
nav: Lookup dua dataset
description: Muat dua dataset sebagai node input, seret satu ke yang lain, dan pilih Lookup. Pelajari sisi mana di kiri, key mana yang dicocokkan, dan fungsi prefiks.
lang: id
section: recipes
number: 2
slug: how-to-join-two-datasets
icon: combine
permalink: "/id/recipes/how-to-join-two-datasets/"
video: RwAjt3m4uBU
start: 139.5
end: 341.9
moments:
- at: 139
  label: Dua cara membuka recipe baru
- at: 190
  label: Pilih dua dataset
- at: 243
  label: Tentukan sisi mana di kiri
- at: 292
  label: Cocokkan field key
- at: 304
  label: Prefiks dan lookup tunggal
questions:
- q: Pada lookup di recipe, input mana yang sebaiknya di kiri?
  a: Yang barisnya ingin Anda pertahankan, karena lookup menambahkan kolom ke sana. Setiap baris kiri tetap ada, meskipun tidak ada yang cocok.
- q: Mengapa mencocokkan berdasarkan nama saat join berisiko?
  a: Nama bisa berulang, berubah, dan beda ejaan. ID record unik dan stabil, jadi pakai ID kalau kedua sisi memilikinya.
links:
- title: 'Trailhead: menyiapkan data Anda'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Anda punya opportunity beserta pemilik dan akun di satu dataset, dan jumlah dari file CSV di dataset lain. Recipe bisa menyatukannya dalam satu baris.

1. Di Data Manager, buat recipe baru dan tambahkan kedua dataset sebagai input data. Kalau beberapa bernama mirip, periksa tanggalnya sebelum memilih.
2. Taruh dataset utama di kiri. Di sini opportunity.
3. Seret dari input kedua ke input pertama dan jatuhkan di **Join**.
4. Biarkan tipenya **Lookup**.
5. Pilih field yang dicocokkan di tiap sisi.
6. Ketik prefiks, misalnya "External", untuk field yang datang dari kanan. Klik Apply.

Latihan ini mencocokkan nama opportunity karena filenya tidak punya ID. Di proyek sungguhan, mintalah ID record disertakan di file. Dua deal bernama sama akan mendapat jumlah eksternal yang sama.

Nama dataset yang bagus menghemat waktu di sini. "Opportunities v2 final" tidak memberi tahu apa pun ke orang berikutnya.
