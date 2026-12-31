---
title: Apa itu multicollinearity? Contoh dengan data sales
nav: Multicollinearity
description: Tiap account executive bekerja di satu wilayah, jadi kedua kolom bercerita sama. Lihat cara lens menunjukkannya dan mengapa efek model jadi tak andal.
lang: id
section: advanced-models
number: 6
slug: what-is-multicollinearity
icon: copy
permalink: "/id/advanced-models/what-is-multicollinearity/"
video: OIrIw3kVJ9c
start: 719.9
end: 884.2
moments:
- at: 719
  label: Insight baru yang kuat
- at: 763
  label: Mengapa satu executive sangat bagus
- at: 811
  label: Petunjuk 100%
- at: 824
  label: Periksa dengan lens
- at: 849
  label: Masalahnya punya nama
questions:
- q: Apa itu multicollinearity?
  a: Dua atau lebih kolom input membawa informasi yang hampir sama. Model tidak bisa tahu mana yang layak mendapat efeknya, sehingga koefisien satuan jadi tidak stabil meskipun prediksinya tetap bagus.
- q: Bagaimana menemukannya sebelum melatih model?
  a: Kelompokkan lens per kedua kolom. Kalau tiap nilai satu kolom hanya muncul dengan satu nilai kolom lain, keduanya tumpang tindih. Untuk angka, periksa korelasinya.
snippets:
- title: Apakah tiap executive berjualan di satu wilayah saja?
  lang: saql
  code: |
    q = load "Opportunities_Appended";
    q = group q by ('Account_Executive', 'Region');
    q = foreach q generate 'Account_Executive' as 'Account_Executive', 'Region' as 'Region', count() as 'Deals';
    q = order q by ('Account_Executive' asc, 'Deals' desc);
    q = limit q 2000;
---
Story baru punya chart bagus untuk account executive. Orang dengan deal terbanyak juga di atas rata-rata, dan salah satunya, McKenzie, 12% lebih baik daripada yang lain. Chart why-nya menyatakan sebagian besar memang dirinya.

Lalu muncul petunjuk. Germany 18% dari semua baris, tetapi 100% dari baris McKenzie. Ia hanya berjualan di sana.

Untuk melihat apakah itu berlaku untuk semua, buat lens:

1. Buka dataset di Analytics Studio.
2. Buat bar chart dikelompokkan per account executive.
3. Tambahkan region sebagai group kedua.

Tiap orang punya satu wilayah. Satu wilayah punya beberapa orang. Jadi orangnya sudah memberi tahu wilayahnya, dan kedua kolom berebut menjelaskan kemenangan yang sama. Itu sebabnya efek Germany berubah begitu banyak.

Simpan satu. Region lebih baik untuk rencana per pasar. Account executive lebih baik untuk coaching, tetapi akan cepat usang saat orang pindah pekerjaan.
