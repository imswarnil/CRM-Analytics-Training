---
title: 'Siapkan story: goal, tanggal, dan kategori'
nav: Pengaturan story
description: Pilih yang dimaksimalkan, pilih pengelompokan tanggal yang tepat, keluarkan sebuah periode, dan tentukan nasib kategori langka sebelum membuat story.
lang: id
section: statistics
number: 2
slug: how-to-set-up-a-story
icon: sliders-horizontal
permalink: "/id/statistics/how-to-set-up-a-story/"
video: HqbInfF2-18
start: 128.1
end: 355.3
moments:
- at: 128
  label: Contoh penjualan ritel
- at: 173
  label: Buat story dan atur goal
- at: 219
  label: Pilih cara mengelompokkan tanggal
- at: 274
  label: Keluarkan sebagian tahun
- at: 301
  label: Nilai langka dan grup Other
- at: 338
  label: Urutan bar
questions:
- q: Kapan memakai month of year, bukan month?
  a: Saat Anda punya beberapa tahun dan ingin menguji musim. Month of year menyatukan semua November, sedangkan month memisahkan November 2017 dan November 2018.
- q: Berapa banyak nilai berbeda yang boleh dimiliki satu kolom teks di story?
  a: Batasnya 100 kategori per kolom. Masukkan nilai langka ke Other, atau pakai tingkat lebih tinggi, supaya tetap di bawahnya.
links:
- title: 'Trailhead: buat sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Contohnya punya satu tahun penjualan harian per kota, produk, promosi, dan diskon. Goal-nya memaksimalkan jumlah harian.

1. Di Analytics Studio, buka menu dataset dan buat story.
2. Pilih kolom dan arahnya, di sini maximize.
3. Beri nama yang jelas. Anda akan membuat beberapa versi, dan "Story 3" tidak memberi tahu apa-apa nanti.

Lalu lihat kolomnya.

**Tanggal** awalnya dikelompokkan per bulan. Per hari memberi 365 nilai, melebihi batas 100. Per tahun di sini hanya memberi satu bar. Dengan beberapa tahun data, coba month of year atau day of week untuk menguji musim.

Anda juga bisa mengatur tanggal awal dan akhir. Itu menghindarkan membuat dataset kedua hanya untuk mengeluarkan Desember.

**Kolom teks** mendaftar nilainya dengan jumlah baris. Hapus centang yang tidak diinginkan, lalu pilih nasibnya: satukan di Other, atau buang barisnya. Ini pilihan berbeda. Membuang baris mengubah setiap rata-rata di story.

Sekarang tombolnya bertuliskan Create Model, tetapi pilihannya serupa.
