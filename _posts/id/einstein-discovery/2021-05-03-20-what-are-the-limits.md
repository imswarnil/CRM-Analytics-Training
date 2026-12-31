---
title: Batas Einstein Discovery dan setelah deployment
nav: Batas dan langkah lanjut
description: Ketahui batas baris dan kolom sebelum merencanakan, cari angka terkini di Salesforce Help, dan pantau tiap model setelah di-deploy.
lang: id
section: einstein-discovery
number: 20
slug: what-are-the-limits
icon: ruler
permalink: "/id/einstein-discovery/what-are-the-limits/"
video: ihmdSFf7-6Y
start: 1247.8
end: 1381.4
moments:
- at: 1247
  label: Deploy dan riwayat versi
- at: 1265
  label: Berlatih dengan data yang Anda kenal
- at: 1278
  label: Batas di org gratis
- at: 1296
  label: Di mana menemukan batasnya
- at: 1327
  label: Batas prediksi
- at: 1352
  label: Pantau yang Anda deploy
questions:
- q: Berapa baris dan kolom yang dibutuhkan model Einstein Discovery?
  a: 'Minimal 400 baris dengan outcome diketahui dan 3 kolom: outcome dan dua input. Maksimumnya 20 juta baris.'
- q: Batas mana yang penting saat ribuan pengguna akan melihat prediksi?
  a: Jumlah prediksi yang bisa dijalankan org Anda dalam satu periode. Hitung record yang diberi skor, seberapa sering berubah, dan scoring massal, lalu bandingkan dengan license Anda.
links:
- title: 'Salesforce Help: kapasitas dan syarat Einstein Discovery'
  url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
- title: 'Trailhead: Deploy a Model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Saat Anda puas dengan modelnya, Anda bisa deploy dari layar yang sama. Riwayat versi menyimpan run lama, jadi Anda bisa kembali.

Sebelum merencanakan proyek nyata, cari batasnya. Cari di Salesforce Help "Einstein Discovery Capacities and Requirements". Yang utama untuk membangun model:

- minimal 400 baris yang hasilnya diketahui
- maksimal 20 juta baris
- minimal 3 kolom: outcome dan dua lainnya

Org latihan gratis mengizinkan lebih sedikit daripada org berbayar. Angka di video dari ingatan dan dari 2021, jadi periksa halaman terkini.

Ada juga batas berapa prediksi yang bisa dijalankan. Kalikan jumlah record dengan seberapa sering berubah sebelum Anda menjanjikan skor ke seluruh perusahaan.

Setelah deployment, buka Model Manager dari waktu ke waktu. Cari peringatan dan akurasi yang turun.

Untuk berlatih, muat file tentang sesuatu yang Anda kenal baik, dari pekerjaan atau hobi. Anda akan jauh lebih cepat menyadari insight aneh daripada dengan data orang lain.
