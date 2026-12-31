---
title: Mengapa dataset hasil join menampilkan total yang salah
nav: Total salah setelah join
description: Baris hasil join mengulang jumlah, jadi penjumlahan biasa menggandakannya. Lihat kesalahannya di lens dan cara mendapat total yang benar lagi.
lang: id
section: datasets
number: 17
slug: why-totals-are-wrong-after-a-join
icon: copy-x
permalink: "/id/datasets/why-totals-are-wrong-after-a-join/"
video: y75FIZalPHU
start: 1630.2
end: 1951.4
moments:
- at: 1630
  label: Alasan memakai lookup
- at: 1717
  label: Frank menjelajahi dataset yang bersih
- at: 1756
  label: Pertanyaan sama, angka salah
- at: 1793
  label: Dua dataset berdampingan
- at: 1866
  label: Kelompokkan per opportunity, pakai rata-rata
- at: 1905
  label: Compare table sebagai gantinya
questions:
- q: Pendapatan di dashboard lebih tinggi daripada di Salesforce. Apa kemungkinan penyebabnya?
  a: Baris berulang setelah join. Bandingkan jumlah baris dengan jumlah unik ID opportunity, lalu perbaiki grain di recipe atau buang duplikatnya di query.
- q: Bagaimana menjumlahkan amount dengan benar saat baris berulang?
  a: Ringkas dulu data menjadi satu baris per opportunity, ambil rata-rata atau maksimum amount, lalu jumlahkan. Lebih baik lagi, pakai dataset dengan satu baris per opportunity.
snippets:
- title: Hitung amount tiap opportunity sekali saja
  lang: saql
  code: |
    q = load "Opps_With_Cases";
    q = group q by ('AccountId', 'OppId');
    q = foreach q generate 'AccountId' as 'AccountId', 'OppId' as 'OppId', avg('Amount') as 'Amount';
    q = group q by 'AccountId';
    q = foreach q generate 'AccountId' as 'AccountId', sum('Amount') as 'Amount';
---
Bayangkan Frank, pengguna dari tim sales yang menjelajahi data sendiri. Di dataset dengan satu baris per opportunity, ia mengelompokkan per akun, menjumlahkan amount, dan membaca 1.500 untuk akun 1. Itu benar: 500 ditambah 1.000.

Beri dia dataset yang menggabungkan opportunity dengan case, dan klik yang sama menampilkan 3.000. Setiap opportunity tersimpan dua kali karena akun itu punya dua case. Tidak ada peringatan, dan Frank tidak punya alasan untuk meragukan angkanya.

Untuk memperbaikinya di lens, ia harus mengelompokkan per akun dan per opportunity, lalu memakai rata-rata amount, bukan jumlah. Setiap opportunity jadi benar, tetapi ia masih harus menjumlahkannya. Compare table atau SAQL bisa menyelesaikan pekerjaan itu. Kebanyakan pengguna tidak akan sampai sejauh itu.

Karena itulah dataset dasar sebaiknya memakai lookup. Pertanyaan sederhana jadi punya jawaban sederhana dan benar.

Uji dataset baru seperti cara Frank: satu penjumlahan, satu pengelompokan, lalu bandingkan dengan laporan Salesforce. Kalau berbeda, cari baris yang berulang.
