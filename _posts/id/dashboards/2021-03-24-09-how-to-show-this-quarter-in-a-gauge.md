---
title: Tampilkan amount kuartal ini dalam gauge chart
nav: Gauge kuartal berjalan
description: Filter satu query ke kuartal berjalan dengan relative date, tampilkan totalnya sebagai gauge, dan pelajari tiga cara membuka query untuk diedit.
lang: id
section: dashboards
number: 9
slug: how-to-show-this-quarter-in-a-gauge
icon: gauge
permalink: "/id/dashboards/how-to-show-this-quarter-in-a-gauge/"
video: pBkGxhKw5p4
start: 1406.0
end: 1549.1
moments:
- at: 1406
  label: Total untuk kuartal berjalan
- at: 1435
  label: Jumlah amount tanpa group
- at: 1447
  label: Opsi filter tanggal
- at: 1476
  label: Pilih kuartal berjalan
- at: 1489
  label: Tiga cara mengedit query
- at: 1520
  label: Ganti ke gauge
questions:
- q: Apa perbedaan filter tanggal absolute dan relative?
  a: Filter absolute punya tanggal tetap dan harus diubah manual. Filter relative, seperti current quarter, bergerak maju mengikuti kalender.
- q: Kapan gauge lebih baik daripada angka biasa?
  a: Saat ada target atau rentang untuk dibandingkan. Tanpa itu, widget angka menyampaikan hal yang sama dengan ruang lebih kecil.
snippets:
- title: Total amount untuk kuartal berjalan
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current quarter".."current quarter"];
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
Manajer sering meminta satu angka lebih dulu: berapa yang ada di kuartal ini?

1. Tambahkan widget chart dan buka query-nya. Beri nama "Current quarter amount".
2. Pakai jumlah amount dan hapus group, supaya tersisa satu total.
3. Tambahkan filter pada close date dan pilih **current quarter** dari daftar.
4. Tekan Done.

Filter tanggal punya beberapa jenis. Periode siap pakai dan relative date bergerak mengikuti kalender. Absolute date tetap di tempatnya.

Satu bar adalah cara yang buruk untuk menampilkan total. Buka query lagi, lihat chart yang disarankan, dan pilih gauge. Tambahkan judul dan tema gelap.

Ada tiga jalan kembali ke query: klik dua kali widget, pakai opsi edit-nya, atau cari query di daftar pada kanvas.

Kalau hasilnya kosong, lihat data Anda sebelum difilter. Dataset latihan sering berumur beberapa tahun dan tidak punya deal di kuartal berjalan.
