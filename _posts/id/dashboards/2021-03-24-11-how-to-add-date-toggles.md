---
title: Tambahkan toggle untuk kuartal ini dan tahun lalu
nav: Toggle kuartal dan tahun
description: Biarkan viewer berpindah antara kuartal ini dan kuartal yang sama tahun lalu. Buat query toggle, kloning, dan cegah tombolnya menghilang.
lang: id
section: dashboards
number: 11
slug: how-to-add-date-toggles
icon: toggle-left
permalink: "/id/dashboards/how-to-add-date-toggles/"
video: 947dd51bXE4
start: 105.9
end: 369.4
moments:
- at: 105
  label: Toggle untuk periode tanggal
- at: 132
  label: Buat query lebih dulu
- at: 186
  label: Sembunyikan nilai yang tidak perlu
- at: 213
  label: Taruh di widget toggle
- at: 237
  label: Kloning query untuk tahun
- at: 320
  label: Cegah tombol menghilang
- at: 345
  label: Hilangkan jarak antar sel
questions:
- q: Sebuah toggle kehilangan sebagian tombolnya saat Anda memilih sesuatu. Bagaimana memperbaikinya?
  a: Query di balik toggle sedang difilter oleh widget lain. Matikan penerapan filter dari faceting pada query itu, dan semua tombol tetap ada.
- q: Di mana nilai seperti "kuartal sama tahun lalu" sebaiknya dihitung?
  a: Di recipe, sebagai field di dataset. Lalu toggle bisa memakainya langsung, dan semua dashboard berbagi definisi yang sama.
snippets:
- title: Baris di balik toggle kuartal
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'Custom_Quarter' in ["Current Quarter", "Last Year Same Quarter"];
    q = group q by 'Custom_Quarter';
    q = foreach q generate 'Custom_Quarter' as 'Custom_Quarter', count() as 'count';
links:
- title: 'Trailhead: menambahkan selector yang memfilter dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
Recipe sudah menandai tiap baris sebagai kuartal berjalan, kuartal sama tahun lalu, atau lainnya. Sekarang beri pengguna tombol untuk itu.

1. Buat query bernama "Quarter selection" dan kelompokkan per field tersebut.
2. Filter field yang sama supaya "other quarters" tidak ikut. Tidak ada yang butuh tombol untuk itu.
3. Seret widget toggle ke kanvas dan jatuhkan query ke situ.
4. Kloning query untuk toggle tahun. Ubah nama, group, dan filternya. Filternya masih menunjuk ke field kuartal, jadi hapus dan tambahkan yang baru.

Coba di pratinjau. Anda akan melihat masalah: pilih satu kuartal dan sebagian tombol tahun lenyap. Kedua toggle saling memfilter.

Untuk menghentikannya, buka query tiap toggle dan matikan penerapan filter dari faceting. Toggle tetap memfilter chart, tetapi tidak ada yang memfilter toggle.

Satu tips tampilan: kalau pengguna tidak suka celah antarwidget, atur cell spacing layout menjadi nol.
