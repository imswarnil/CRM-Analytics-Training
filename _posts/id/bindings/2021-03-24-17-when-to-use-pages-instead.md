---
title: Ganti binding dengan dua halaman dashboard
description: 'Dapatkan efek seperti pengelompokan dinamis tanpa JSON: dua halaman, teks yang tampak terpilih, dan link ke halaman lain. Bahkan tipe chart bisa berubah.'
lang: id
section: bindings
number: 17
slug: when-to-use-pages-instead
nav: Pakai halaman saja
icon: files
permalink: "/id/bindings/when-to-use-pages-instead/"
video: gGfPFYeHgh8
start: 845.9
end: 1085.3
moments:
- at: 845
  label: Mengapa halaman bisa lebih mudah
- at: 880
  label: Buat halaman pertama
- at: 940
  label: Tambahkan chart pertama
- at: 975
  label: Buat halaman kedua
- at: 1033
  label: Tautkan halaman dan uji
- at: 1058
  label: Halaman atau binding?
questions:
- q: Sebutkan satu hal yang bisa dilakukan halaman dan tidak dilakukan group binding untuk Anda.
  a: Tiap halaman bisa punya tipe chart dan layout sendiri. Dengan binding Anda mengubah field dari satu chart.
- q: Kapan binding masih lebih baik daripada halaman?
  a: Saat ada banyak kombinasi pengelompokan dan measure. Anda harus membuat dan merawat satu halaman untuk masing-masing.
---
Dua halaman bisa terlihat seperti toggle, dan tidak ada yang perlu mengedit JSON.

1. Di halaman pertama, tambahkan teks "Type" dengan latar abu-abu, supaya tampak terpilih.
2. Di sebelahnya, tambahkan widget link dengan teks "Industry".
3. Tambahkan chart yang dikelompokkan per tipe akun.
4. Buat halaman kedua sebaliknya: "Industry" adalah teks, "Type" adalah link, dan chart dikelompokkan per industri.
5. Tautkan tiap widget link ke halaman lainnya.

Saat orang mengklik, halaman berganti dan terasa seperti saklar. Karena tiap halaman punya chart sendiri, satu bisa donut dan yang lain bar chart.

Harganya kerja dobel. Kalau Anda mengubah warna atau judul, ubah di kedua halaman.

Untuk dua atau tiga tampilan, pakai halaman. Untuk banyak kombinasi pengelompokan dan measure, binding lebih mudah dirawat, meskipun lebih lama dibuat.
