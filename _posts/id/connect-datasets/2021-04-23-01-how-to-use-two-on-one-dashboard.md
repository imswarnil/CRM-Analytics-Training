---
title: Pakai dua dataset di satu dashboard
description: Tambahkan chart dari dataset lain ke dashboard, dan lihat mengapa chart itu tidak bereaksi saat chart lain diklik. Dataset berbeda tidak saling memfilter.
lang: id
section: connect-datasets
number: 1
slug: how-to-use-two-on-one-dashboard
nav: Tambah dataset kedua
icon: database
permalink: "/id/connect-datasets/how-to-use-two-on-one-dashboard/"
video: ohWr_sTvH3c
start: 4.3
end: 231.0
moments:
- at: 4
  label: Satu dataset paling baik, dua bisa terjadi
- at: 28
  label: Field bersama membuatnya mungkin
- at: 54
  label: 'Permintaan baru: product family'
- at: 96
  label: Tambah chart dari dataset lain
- at: 164
  label: Dua dataset di satu dashboard
- at: 193
  label: Mengapa chart baru tidak berubah
questions:
- q: Apa itu faceting di dashboard CRM Analytics?
  a: Klik di satu chart memfilter chart lain. Ini bekerja sendiri hanya antarquery pada dataset yang sama.
- q: Pengguna meminta field yang tidak ada di dataset Anda. Apa pilihan Anda?
  a: Tambahkan ke dataset lewat recipe kalau tingkat detailnya sama. Kalau lebih rinci, misalnya produk dari sebuah opportunity, tambahkan chart dari dataset kedua dan hubungkan keduanya.
---
Satu dataset per dashboard adalah desain paling sederhana, tetapi permintaan berubah. Di sini pengguna menyukai dashboard opportunity dan minta melihat **product family** juga. Dataset opportunity tidak punya field itu, karena satu opportunity bisa berisi banyak produk.

Anda bisa membangun ulang datanya. Kalau dataset tentang produk opportunity sudah ada, lebih cepat memakainya:

1. Edit dashboard dan seret sebuah chart.
2. Kalau wizard terbuka pada dataset saat ini, mundur dan pilih yang lain.
3. Beri nama query, tambahkan measure, dan kelompokkan per product family.
4. Taruh di kanvas.

Sekarang uji. Klik sebuah industri dan semua chart berubah kecuali yang baru. Tidak ada yang rusak: CRM Analytics memfilter chart bersama hanya kalau memakai dataset yang sama.

Anda bisa menghubungkannya, tetapi hanya kalau kedua dataset memuat field yang sama. Jadi rencanakan dari awal. Saat membangun dataset produk, sertakan juga field akun dan opportunity.
