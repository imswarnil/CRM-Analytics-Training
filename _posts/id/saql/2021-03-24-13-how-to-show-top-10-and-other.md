---
title: Top 10 plus Other di SAQL dengan offset dan union
description: Tampilkan sepuluh akun terbesar dan kumpulkan sisanya di satu bar Other. Pakai limit untuk bagian pertama, offset untuk sisanya, dan union.
lang: id
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: Top 10 plus Other
icon: trophy
permalink: "/id/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 'Pertanyaannya: sepuluh teratas dan sisanya'
- at: 743
  label: 'Bagian pertama: limit 10'
- at: 768
  label: Muat dataset sekali saja
- at: 809
  label: 'Bagian kedua: offset 10'
- at: 862
  label: Masukkan sisanya ke Other
- at: 911
  label: Gabungkan dan buat chart
questions:
- q: Dalam urutan apa order, offset, dan limit ditulis?
  a: Order dulu, lalu offset, lalu limit. Offset tanpa urutan sortir tidak masuk akal, karena baris yang dilewati bisa baris apa saja.
- q: Mengapa chart Top 10 tanpa "Other" kadang menyesatkan?
  a: Pengguna tidak bisa melihat seberapa banyak yang hilang. Sepuluh akun bisa jadi sebagian besar bisnis atau hanya sebagian kecilnya.
- q: Apa fungsi group by all?
  a: Menaruh semua baris dalam satu grup, sehingga agregat mengembalikan satu baris untuk total.
snippets:
- title: Sepuluh akun terbesar dan Other
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: 'Panduan SAQL: offset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
Chart sepuluh teratas menyembunyikan sisa bisnis. Satu bar lagi, "Other", menunjukkan seberapa besar sisa itu.

1. Muat dataset sekali dan beri stream itu nama sendiri.
2. **Bagian pertama.** Kelompokkan per akun, jumlahkan amount, urutkan dari tinggi ke rendah, dan ambil sepuluh baris dengan `limit`.
3. **Bagian kedua.** Lakukan pengelompokan dan sortir yang sama, tetapi lewati sepuluh baris pertama dengan `offset`.
4. Masukkan sisanya ke satu grup dan beri nama "Other".
5. Gabungkan kedua bagian dengan `union`.

Kedua bagian harus memakai urutan sortir yang sama. Kalau tidak, sebuah akun bisa muncul di sepuluh teratas dan di "Other", atau tidak di keduanya.

Nama field-nya juga harus sama, atau `union` tidak bisa menyejajarkannya.

Anda bisa menguji offset dengan mudah: atur ke 9 dan akun kesepuluh seharusnya muncul sebagai yang pertama dari sisanya. Kembalikan ke 10 dan ia hilang.
