---
title: Format mata uang dan cari API name di lens
nav: Mata uang dan API name
description: Beri measure simbol mata uang lewat format kustom, terapkan ke seluruh dataset, dan lihat mengapa SAQL tetap memakai API name asli.
lang: id
section: explore-data
number: 5
slug: how-to-format-currency
icon: euro
permalink: "/id/explore-data/how-to-format-currency/"
video: G3NLtd5A1VM
start: 736.6
end: 889.7
moments:
- at: 736
  label: Buka format angka
- at: 755
  label: Ketik simbol sendiri
- at: 804
  label: Simpan untuk semua orang
- at: 833
  label: Periksa hasilnya
- at: 861
  label: SAQL tetap memakai API name
questions:
- q: Anda mengganti nama field, tetapi query SAQL dengan nama baru gagal. Mengapa?
  a: Yang berubah labelnya, bukan API name. SAQL memakai API name, misalnya 'AccountId.Name', apa pun labelnya.
- q: Apakah format euro mengonversi jumlahnya ke euro?
  a: Tidak. Hanya cara angka ditampilkan yang berubah. Untuk mengonversi, hitung nilainya di recipe atau pakai field converted currency dari Salesforce.
snippets:
- title: Pakai API name, bukan label
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'sum_Amount';
---
Jumlah tanpa simbol mata uang membuat orang menebak-nebak. Perbaiki sekali saja untuk dataset:

1. Buka **Fields** di lens dan pilih measure-nya, di sini Amount.
2. Pilih format angka. Beberapa gaya mata uang sudah siap dipakai.
3. Kalau yang Anda cari tidak ada, mulai format kustom dan tempel simbol yang dibutuhkan, misalnya €.
4. Simpan, dan konfirmasi bahwa perubahan berlaku di mana saja.

Muat ulang halaman dan lihat jumlah amount. Kalau lens-nya belum disimpan, buka lagi dataset-nya. Format tetap ada karena milik dataset.

Format hanya pengaturan tampilan. Ia menaruh tanda euro di depan angka, tetapi tidak mengonversi apa pun. Kalau datanya dalam dolar, chart-nya sekarang salah.

Label baru tidak mengubah nama field. Di SAQL, nama akun tetap `AccountId.Name`, meskipun semua chart menyebut "Account Name". Kalau query tidak menemukan field, periksa apakah Anda memakai API name.
