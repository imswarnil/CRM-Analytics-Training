---
title: Persentase dari total akun dengan node Aggregate
nav: Persen dari total
description: Jumlahkan opportunity per akun dengan node Aggregate, lookup totalnya ke tiap baris, dan hitung porsi tiap deal terhadap akunnya.
lang: id
section: recipes
number: 10
slug: how-to-calculate-percent-of-total
icon: percent
permalink: "/id/recipes/how-to-calculate-percent-of-total/"
video: spvKiA4n-w4
start: 174.3
end: 546.0
moments:
- at: 174
  label: Total yang Anda mau di tiap baris
- at: 213
  label: Agregasikan amount per akun
- at: 251
  label: Muat dataset untuk kedua kalinya
- at: 289
  label: Lookup totalnya
- at: 369
  label: Hitung persennya
- at: 496
  label: Kegunaan lain data agregat
questions:
- q: Mengapa lookup aman setelah node Aggregate?
  a: Hasil agregat punya tepat satu baris per grup. Lookup menemukan satu kecocokan, jadi tidak ada baris yang hilang atau berulang.
- q: Kapan Anda memberi dashboard dataset yang sudah diagregasi?
  a: Saat pengguna boleh melihat total tim tetapi tidak deal di baliknya, atau saat detail tidak diperlukan dan baris yang lebih sedikit membuat query lebih cepat.
---
Sebuah akun punya tiga deal senilai 50, 100, dan 50. Di sebelah tiap deal Anda ingin total akun 200, supaya bisa menampilkan 25, 50, dan 25 persen.

1. Muat dataset opportunity dan tambahkan node **Aggregate**. Jumlahkan amount dan kelompokkan baris per ID akun.
2. Muat dataset yang sama lagi sebagai input kedua. Yang ini menyimpan semua deal.
3. Join keduanya dengan deal di kiri. Pakai lookup pada ID akun dan prefiks untuk totalnya.
4. Tambahkan formula: amount dibagi total, dikali 100.
5. Tambahkan node output dan jalankan recipe.

Kelompokkan berdasarkan ID, bukan nama. Dua akun bernama "Acme" akan berbagi satu total.

Ganti nama total sesegera mungkin. "Sum of Amount" tidak menjelaskan tingkatnya.

Total akun sekarang berulang di setiap deal, jadi menjumlahkan kolom itu memberi angka yang jauh terlalu besar. Sembunyikan dari dataset kalau hanya persennya yang diperlukan.
