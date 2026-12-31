---
title: 'SAQL union: ubah dua kolom menjadi baris'
description: Buat satu stream per tahun dengan nama field sama dan satukan dengan union. Hasilnya punya kolom tahun yang bisa dipakai di chart apa pun.
lang: id
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: Gabung baris dengan union
icon: rows-3
permalink: "/id/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: Cara query disusun
- at: 804
  label: Stream dan limit
- at: 846
  label: 'Stream pertama: tahun lalu'
- at: 915
  label: Jalankan setelah tiap perubahan
- at: 952
  label: 'Stream kedua: tahun ini'
- at: 993
  label: Satukan dengan union
- at: 1053
  label: Kembali ke chart
questions:
- q: Apa fungsi union di SAQL?
  a: Menaruh baris dua stream atau lebih di bawah satu sama lain. Stream harus punya nama field dan struktur yang sama.
- q: Stream mana yang ditampilkan query SAQL?
  a: Yang terakhir. Stream di atasnya hanya langkah antara, yang membantu saat Anda menguji query bagian demi bagian.
- q: Apa beda union dan cogroup?
  a: Union menambahkan baris di bawah satu sama lain. Cogroup mencocokkan grup dari dua stream pada field bersama dan menaruh nilainya berdampingan.
snippets:
- title: Dua stream, satu hasil
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: 'Panduan SAQL: union'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
Query sudah mengembalikan satu baris berisi tahun lalu dan tahun ini. Sekarang buat satu stream kecil per tahun.

1. Stream pertama mengambil tahun lalu. Ia membuat field teks untuk tahun dan field untuk amount.
2. Stream kedua melakukan hal sama untuk tahun ini, dengan dua nama field yang persis sama.
3. `union` menaruh satu di bawah yang lain.
4. Limit di akhir bekerja pada stream final.

Nilai teks ditulis dalam kutip ganda. Nama field dalam kutip tunggal. Mencampurnya memberi error.

Jalankan query setelah tiap baris baru. SAQL hanya menampilkan stream terakhir, jadi Anda melihat tiap bagian saat membangunnya. Di video, nama stream yang salah di baris limit mengembalikan hasil lama. Periksa ini dulu saat sebuah perubahan seperti tidak berefek.

Sebelum memilih Done, alihkan dari tabel kembali ke tipe chart. Perubahan filter sesudahnya harus dilakukan di teks SAQL.
