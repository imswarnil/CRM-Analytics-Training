---
title: Apa saja yang bisa dilakukan recipe
nav: Kemampuan recipe
description: Recipe membaca objek hasil sync dan dataset, menggabungkan dan membersihkannya, menambah field, dan menulis satu dataset. Lihat tugas yang bisa dikerjakannya.
lang: id
section: recipes
number: 1
slug: what-a-recipe-can-do
icon: cooking-pot
permalink: "/id/recipes/what-a-recipe-can-do/"
video: RwAjt3m4uBU
start: 19.2
end: 139.7
moments:
- at: 19
  label: Posisi recipe di lapisan data
- at: 45
  label: Sumber yang bisa memasok recipe
- at: 72
  label: Recipe atau dataset builder
- at: 99
  label: Daftar tugas yang bisa dikerjakan recipe
questions:
- q: Mengapa sebaiknya menyiapkan data di recipe, bukan di tiap dashboard?
  a: Pekerjaannya dilakukan sekali, saat recipe berjalan. Semua dashboard lalu memakai field yang sama dengan definisi yang sama, dan query lebih sedikit menghitung.
- q: Untuk job baru, apakah Anda memilih recipe atau dataflow?
  a: Recipe. Salesforce menyarankan recipe untuk pekerjaan baru, dan recipe punya tipe join serta transformasi machine learning yang tidak dimiliki dataflow.
links:
- title: 'Trailhead: menyiapkan data Anda'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Recipe berada di antara data mentah dan dashboard Anda. Ia membaca data yang sudah ada di CRM Analytics, mengubahnya, dan menyimpan hasilnya.

Input-nya bisa objek Salesforce hasil sync, tabel hasil sync dari sistem lain, atau dataset yang sudah ada. Output-nya biasanya dataset yang bisa dibaca dashboard, lens, dan Einstein Discovery.

Inilah tugas yang dibahas di bagian berikutnya:

- Join atau lookup data dari dua sumber.
- Menambah field hasil perhitungan, rentang tanggal, dan label.
- Mengelompokkan baris dan membawa totalnya kembali ke tiap baris.
- Membandingkan sebuah baris dengan baris sebelumnya.
- Menyimpan riwayat data Anda beserta tanggalnya.
- Meratakan hierarki (flatten) untuk row-level security.
- Lookup beberapa nilai sekaligus.
- Memberi skor baris dengan prediksi.

Sebagian bisa dikerjakan di dashboard. Pakai recipe saat beberapa dashboard butuh hasilnya. Aturannya lalu ada di satu tempat, dan perubahan sampai ke setiap chart setelah run berikutnya.
