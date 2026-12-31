---
title: Tambahkan widget angka dan KPI polar gauge
nav: Angka dan polar gauge
description: Lengkapi deretan KPI dengan polar gauge dan widget angka. Persingkat angka panjang dan warnai teksnya merah saat total di bawah batas.
lang: id
section: dashboards
number: 17
slug: how-to-add-a-kpi-gauge
icon: hash
permalink: "/id/dashboards/how-to-add-a-kpi-gauge/"
video: 947dd51bXE4
start: 1125.3
end: 1244.0
moments:
- at: 1125
  label: Tambahkan polar gauge
- at: 1157
  label: Tambahkan widget angka
- at: 1181
  label: Jumlah external amount
- at: 1193
  label: Judul dan angka ringkas
- at: 1206
  label: Warnai angka dengan aturan
questions:
- q: Widget angka menampilkan 1.2M tetapi bagian keuangan butuh angka persis. Apa yang bisa Anda lakukan?
  a: Matikan format ringkas, atau beri tahu mereka untuk mengarahkan mouse ke angka dalam mode lihat, yang menampilkan nilai persisnya.
- q: Berapa KPI yang Anda taruh di bagian atas dashboard?
  a: Hanya yang mengarah ke keputusan, biasanya tiga sampai lima. Lebih dari itu dan orang tidak membaca satu pun.
links:
- title: 'Trailhead: membuat dashboard andal dengan cepat'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_build_powerful_dashboards_quickly
---
Dua indikator lagi diletakkan di sebelah tren.

**Polar gauge**

1. Seret chart, perkecil, dan buka query-nya.
2. Pertahankan hitungan baris tanpa group.
3. Pilih polar gauge dari chart yang disarankan.

**Angka**

1. Seret widget angka dan klik tengahnya untuk membuat query.
2. Pakai jumlah external invoiced amount, measure yang berasal dari file CSV, bukan dari Salesforce. Jangan isi group.
3. Tulis judul pendek dan nyalakan format angka ringkas, supaya angka panjang menjadi seperti 1.2M.
4. Di conditional formatting, tambahkan aturan: kalau nilainya di bawah satu miliar, buat teksnya merah.

Aturan bisa mewarnai latar atau teks. Warna teks lebih kalem, dan di halaman gelap biasanya sudah cukup.

Periksa jumlah nolnya saat mengetik batas. Satu miliar punya sembilan nol, dan batas yang sepuluh kali terlalu kecil membuat semuanya tampak baik-baik saja.
