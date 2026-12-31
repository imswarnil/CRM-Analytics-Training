---
title: Buat query dan tambahkan ke widget chart
nav: Query dulu, lalu chart
description: 'Buat chart dashboard dengan cara lambat sekali saja: buat query, beri nama, urutkan, lalu taruh di widget chart. Cara ini menunjukkan hubungan keduanya.'
lang: id
section: dashboards
number: 5
slug: how-to-add-your-first-chart
icon: chart-bar
permalink: "/id/dashboards/how-to-add-your-first-chart/"
video: pBkGxhKw5p4
start: 832.3
end: 1006.5
moments:
- at: 832
  label: Mengapa pakai cara lambat sekali
- at: 858
  label: Buat dan beri nama query
- at: 890
  label: Measure, group, dan urutan
- at: 929
  label: Seret widget chart
- at: 942
  label: Jatuhkan query ke widget
- at: 981
  label: Cara bereaksi terhadap widget lain
questions:
- q: Dua chart harus menampilkan angka yang sama dalam bentuk berbeda. Apakah Anda membuat dua query?
  a: Tidak. Buat satu query dan pakai di kedua widget. Yang dimuat lebih sedikit dan hanya satu tempat yang perlu diubah.
- q: Mengapa sebaiknya Anda memberi nama tiap query sendiri?
  a: Dashboard sungguhan punya puluhan query. Nama yang jelas memberi tahu fungsi query saat Anda mengedit, menghubungkan, atau menulis binding.
snippets:
- title: Amount per opportunity, tertinggi dulu
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
---
Ada cara yang lebih cepat untuk menambah chart, tetapi kerjakan dalam dua bagian sekali saja. Setelah itu Anda akan lebih paham setiap dashboard.

**Query**

1. Klik kanvas dan buat query pada dataset Anda.
2. Beri nama yang menjelaskan fungsinya, misalnya "Amount by opportunity".
3. Pilih jumlah amount sebagai measure dan nama opportunity sebagai group.
4. Urutkan dari tinggi ke rendah lalu tekan Done.

**Widget**

1. Seret widget chart ke kanvas. Masih kosong.
2. Seret query ke widget itu. Bar-nya muncul.

Sekarang pilih widget dan lihat pengaturan query-nya. Pengaturan itu menentukan tiga hal: apakah global filter berlaku padanya, apakah ia bertukar pilihan dengan widget lain, dan apakah pengguna bisa memilih satu bar atau beberapa.

Kalau chart tidak bereaksi seperti yang diharapkan, periksa ini dulu.
