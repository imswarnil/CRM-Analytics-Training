---
title: Ubah AND menjadi OR di filter SAQL
description: Filter yang ditambahkan di designer harus semuanya benar. Beralih ke SAQL, taruh dua kondisi dalam kurung, tulis or di antaranya, lalu kembali ke chart.
lang: id
section: saql
number: 4
slug: how-to-filter-with-or
nav: Filter dengan OR
icon: split
permalink: "/id/saql/how-to-filter-with-or/"
video: jBpda8PQX58
start: 671.1
end: 775.3
moments:
- at: 671
  label: Filter digabung dengan and
- at: 694
  label: Buka mode SAQL
- at: 733
  label: Tambahkan kurung dan or
- at: 761
  label: Kembali ke chart
questions:
- q: Apa simbol SAQL untuk or?
  a: Dua garis vertikal. Anda juga bisa menulis kata or. Untuk and, pakai dua ampersand atau kata and.
- q: Mengapa menaruh kurung di sekitar dua sisi or?
  a: Tanpanya, kondisi yang digabung dengan and bisa hanya berlaku untuk satu sisi. Kurung memastikan filter tanggal, misalnya, berlaku untuk keduanya.
snippets:
- title: Pelanggan atau bisnis baru, tahun ini
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current year"];
    q = filter q by ('Account.Type' == "Customer" || 'Type' == "New Business");
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
Di designer, semua filter query digabung dengan "and". Pengguna mungkin minta yang lain: akun yang pelanggan, **atau** deal yang bisnis baru.

Ini salah satu perubahan SAQL kecil yang paling berguna:

1. Buat chart dengan semua filternya lewat klik.
2. Beralih ke mode SAQL.
3. Cari baris filter. Taruh dua kondisi dalam kurung.
4. Ubah kata di antaranya menjadi `or`, atau pakai `||`.
5. Jalankan query dan kembali ke chart.

Kalau query punya dua kolom dengan filternya sendiri, ubah keduanya. Kalau satu terlupa, kolom-kolom itu menghitung hal berbeda dan tidak ada yang menyadari.

Biarkan filter tanggal di luar kurung. Ia harus benar di semua kasus.

Kalau kedua kondisi soal field yang sama, Anda tidak butuh semua ini. Filter biasa dengan beberapa nilai sudah berarti "salah satu dari ini".
