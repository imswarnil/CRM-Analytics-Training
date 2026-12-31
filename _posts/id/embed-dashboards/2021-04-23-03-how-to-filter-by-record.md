---
title: Filter dashboard tersemat berdasarkan record
description: Pakai Add Dashboard Filter untuk meneruskan akun saat ini ke tiap dataset, supaya dashboard tersemat hanya menampilkan akun itu. Ulangi untuk setiap dataset.
lang: id
section: embed-dashboards
number: 3
slug: how-to-filter-by-record
nav: Filter per record
icon: funnel
permalink: "/id/embed-dashboards/how-to-filter-by-record/"
video: keuwXKOcp1g
start: 261.2
end: 436.2
moments:
- at: 261
  label: Tampilkan hanya akun ini
- at: 276
  label: Tambahkan filter dashboard
- at: 325
  label: Ulangi untuk tiap dataset
- at: 352
  label: Pilih operator
- at: 370
  label: Kapan memakai filter string
- at: 409
  label: Tinggi, judul, dan pengaturan lain
questions:
- q: Dashboard tersemat punya tiga chart, tetapi satu masih menampilkan semua akun. Mengapa?
  a: Chart itu memakai dataset lain tanpa filter. Tambahkan filter dashboard untuk setiap dataset di dashboard.
- q: Sebaiknya memfilter dashboard tersemat berdasarkan nama akun atau ID akun?
  a: Berdasarkan ID. Dua akun bisa bernama sama, dan nama bisa berubah setelah pemuatan data terakhir. ID unik dan tidak pernah berubah.
- q: Apakah filter sematan melindungi data?
  a: Tidak. Ia hanya memilih apa yang ditampilkan di halaman itu. Pakai pembagian app dan row-level security untuk mengatur apa yang boleh dilihat pengguna.
links:
- title: 'Trailhead: memfilter dashboard tersemat'
  url: https://trailhead.salesforce.com/content/learn/projects/embed-an-einstein-analytics-dashboard-in-lightning-experience/filter-an-embedded-dashboard
---
Dashboard tersemat harus tahu record mana yang sedang terbuka. Filter builder meneruskan nilai itu.

1. Di Lightning App Builder, pilih dashboard di halaman.
2. Biarkan filter builder terpilih dan tekan **Add Dashboard Filter**.
3. Pilih dataset pertama, field di dalamnya, dan field yang sepadan di akun.
4. Biarkan operator Equals dan tekan OK.
5. Ulangi untuk tiap dataset lainnya.
6. Simpan dan buka sebuah akun untuk mengujinya.

Langkah yang sering terlewat adalah nomor lima. Dashboard ini punya tiga dataset, jadi butuh tiga filter. Tanpa itu, sebagian chart menampilkan satu pelanggan dan lainnya menampilkan seluruh perusahaan, dan tidak ada yang memperingatkan Anda.

Video memfilter berdasarkan nama akun karena mudah diikuti. ID akun lebih aman, karena nama bisa berulang.

Pilihan lainnya adalah **filter string**, yang Anda ketik manual. Ini berguna di halaman Visualforce atau dengan query langsung. Pengaturan sisanya mengatur tinggi, judul, dan apakah pengguna boleh menjelajah.
