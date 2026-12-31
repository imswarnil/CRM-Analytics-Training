---
title: Tambahkan peta negara bagian AS ke dashboard
nav: Peta negara bagian AS
description: Buat query dan chart sekaligus, ganti dari bar ke peta, ubah World Countries menjadi US States, dan nyalakan auto zoom untuk klik.
lang: id
section: dashboards
number: 7
slug: how-to-add-a-us-state-map
icon: map-pinned
permalink: "/id/dashboards/how-to-add-a-us-state-map/"
video: pBkGxhKw5p4
start: 1150.0
end: 1318.2
moments:
- at: 1150
  label: Cara biasa menambah chart
- at: 1184
  label: Dua langkah dalam satu klik
- at: 1196
  label: Jumlah amount per billing state
- at: 1224
  label: Cari chart peta
- at: 1250
  label: Ubah peta ke negara bagian AS
- at: 1291
  label: Tema, latar, dan legenda
questions:
- q: Anda memilih chart peta untuk negara bagian AS dan hasilnya kosong. Apa yang diperiksa?
  a: Tipe petanya. Bawaannya negara-negara dunia, jadi ubah ke US states. Lalu periksa nilai di field state.
- q: Apa cara cepat menambah chart baru ke dashboard?
  a: Seret widget chart ke kanvas dan klik tombol di tengahnya. Anda membuat query di sana, dan query terhubung ke widget saat Anda menekan Done.
---
Biasanya Anda tidak akan membuat query lebih dulu. Seret widget chart ke kanvas dan klik tombol di tengahnya. Editor query terbuka.

Untuk peta amount per negara bagian:

1. Beri nama query "Amount by state".
2. Pakai jumlah amount, dikelompokkan per billing state.
3. Buka daftar chart. Saran yang muncul mungkin sudah menawarkan peta, karena nilainya terlihat seperti negara bagian. Kalau belum, gulir ke bagian peta.
4. Buka opsi format dan cari pengaturan peta. Ubah tipenya dari world countries ke **US states**.
5. Nyalakan **Auto Zoom** dan tekan Done.

Lalu atur gaya widget seperti yang lain: judul, tema gelap dengan latar gelap, dan tanpa legenda.

Langkah 4 sering terlupa. Peta dunia adalah bawaan, jadi negara bagian tidak mendapat tempat di situ dan peta terlihat rusak padahal query-nya benar.
