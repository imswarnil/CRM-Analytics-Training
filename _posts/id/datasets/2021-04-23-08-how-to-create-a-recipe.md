---
title: Buat recipe dari objek Salesforce
nav: Mulai sebuah recipe
description: Mulai recipe, pilih Opportunity, Account, dan User sebagai input, lalu pilih hanya field yang perlu agar dataset hasilnya tetap mudah dipakai.
lang: id
section: datasets
number: 8
slug: how-to-create-a-recipe
icon: chef-hat
permalink: "/id/datasets/how-to-create-a-recipe/"
video: "-0mp2mUjyVI"
start: 1697.9
end: 1884.1
moments:
- at: 1697
  label: Dataset yang sama, cara kedua
- at: 1740
  label: Buka recipe baru
- at: 1785
  label: Objek hasil sync dan dataset
- at: 1826
  label: Pilih field
- at: 1855
  label: Input belum terhubung
questions:
- q: Apa saja yang bisa jadi input recipe?
  a: Objek Salesforce hasil sync, tabel hasil sync dari koneksi lain, dan dataset yang sudah ada, termasuk dari unggahan CSV. Satu recipe bisa mencampurnya.
- q: Mengapa tidak memasukkan semua field ke recipe?
  a: Dataset yang lebar lebih sulit dijelajahi, lebih lama diproses, dan bisa memuat field yang tidak boleh dilihat orang. Field bisa ditambahkan nanti saat ada yang membutuhkannya.
links:
- title: 'Trailhead: persiapan data dan recipe'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Sekarang buat dataset opportunity yang sama dengan recipe.

1. Di Data Manager, buka daftar recipe dan buat recipe baru. Memilih membuat dataset dari data yang sudah ada di Analytics Studio akan membawa Anda ke tempat yang sama.
2. Tambahkan input data. Daftarnya mencampur objek hasil sync dengan dataset, jadi lihat tipe atau sumber tiap entri sebelum mencentangnya.
3. Pilih Opportunity, Account, dan User.
4. Pilih field untuk tiap objek, lalu lanjutkan.

Anda bisa mengambil semua field dengan satu klik, hal yang tidak ditawarkan dataset builder. Itu boleh untuk uji cepat. Untuk pekerjaan sungguhan, pilihlah. Objek dengan 300 field menghasilkan dataset yang tidak ada orang mau scroll.

Setelah langkah ini Anda melihat tiga node terpisah di kanvas. Belum ada yang menghubungkannya. Di recipe, menghubungkannya adalah tugas Anda, dan itu juga memberi Anda kontrol lebih besar.

Kalau sebuah objek tidak ada di daftar, objek itu belum di-sync. Tambahkan dulu ke koneksi.
