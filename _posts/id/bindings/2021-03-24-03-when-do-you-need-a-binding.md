---
title: Apakah Anda butuh binding? Tiga pilihan
description: Faceting, connected data sources, dan pengaturan facet menyelesaikan sebagian besar interaksi dengan klik. Lihat kasus mana yang masih butuh binding di JSON.
lang: id
section: bindings
number: 3
slug: when-do-you-need-a-binding
nav: Kapan butuh binding
icon: git-compare
permalink: "/id/bindings/when-do-you-need-a-binding/"
video: vVw8j_tw7KQ
start: 769.0
end: 989.9
moments:
- at: 769
  label: Tiga cara menghubungkan widget
- at: 800
  label: Hubungkan dua dataset
- at: 852
  label: Satu koneksi per field bersama
- at: 881
  label: Pilih query mana yang mendengarkan
- at: 935
  label: Yang tersisa untuk binding
questions:
- q: Sebuah chart harus mengabaikan pilihan dari satu chart lain. Apakah Anda butuh binding?
  a: Tidak. Buka pengaturan faceting query dan sertakan atau kecualikan query yang Anda mau.
- q: Berikan dua contoh yang hanya bisa dengan binding.
  a: Mengubah pengelompokan atau measure chart dari toggle, dan memasukkan hasil satu query ke sebuah properti seperti label chart.
- q: Apa itu interaction di dokumentasi Salesforce?
  a: Nama yang lebih baru untuk binding. Salesforce mengganti istilahnya di Spring '20, tetapi kebanyakan orang masih menyebut binding.
links:
- title: 'Interaction: batasan'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-limitations.html
---
Binding dulu jawaban untuk hampir semua hal. Sekarang, periksa dulu alat yang lebih sederhana, karena lebih mudah dibuat dan diserahterimakan.

1. **Faceting.** Query pada dataset yang sama saling memfilter tanpa kerja apa pun.
2. **Connected data sources.** Dua dataset yang berbagi field, seperti industri, bisa dihubungkan di designer. Buat satu koneksi untuk tiap field yang diklik orang.
3. **Pengaturan facet query.** Pilih all, include, exclude, atau none untuk menentukan query lain mana yang ditanggapinya.

Yang tersisa untuk binding adalah perubahan pada query atau widget itu sendiri: pengelompokan lain, measure lain, label yang mengikuti pilihan, atau filter yang harus diteruskan dari dataset rinci ke tingkat lebih tinggi.

Ajukan satu pertanyaan sebelum mulai: apakah saya hanya memfilter, atau mengubah chart? Untuk memfilter biasa, tiga alat pertama biasanya cukup.

Dokumentasi Salesforce sekarang menyebut binding "interaction". Kedua kata artinya sama.
