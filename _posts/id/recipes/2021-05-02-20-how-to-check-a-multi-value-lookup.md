---
title: Periksa hasil lookup multinilai
nav: Periksa hasilnya
description: 'Buka dataset baru di lens: satu baris per akun, jumlah untuk hitungan case, dan filter per nomor case. Jangan kelompokkan berdasarkan field multinilai.'
lang: id
section: recipes
number: 20
slug: how-to-check-a-multi-value-lookup
icon: scan-search
permalink: "/id/recipes/how-to-check-a-multi-value-lookup/"
video: r3jIhCy0wcw
start: 799.2
end: 1017.3
moments:
- at: 799
  label: Perbandingan join, lookup, dan multinilai
- at: 838
  label: Teks didaftar, angka dijumlahkan
- at: 865
  label: Satu baris per akun
- at: 892
  label: Jumlahkan penghitung
- at: 917
  label: Kelompokkan per nomor case hanya untuk uji
- at: 966
  label: Pemakaian baik dan buruk di dashboard
questions:
- q: Bagaimana membuktikan lookup multinilai tidak mengubah grain?
  a: Bandingkan jumlah baris sebelum dan sesudah. Lalu kelompokkan per ID akun dan periksa bahwa tiap akun masih satu baris.
- q: 'Di dashboard, apa yang sebaiknya dilakukan dengan field multinilai: group atau filter?'
  a: Filter. Memilih satu nomor case cepat menemukan akunnya. Mengelompokkan berdasarkan field itu di dashboard live lambat.
---
Buka dataset di lens dan lakukan tiga pemeriksaan.

1. **Baris.** Hitung. Jumlahnya harus sama dengan jumlah akun, di sini 1.001. Baris lebih banyak berarti join mengulang sesuatu.
2. **Penghitung.** Jumlahkan case counter per akun. Akan tampil lima case untuk akun yang tetap punya satu baris.
3. **Daftar.** Kelompokkan per nomor case sekali, sebagai uji. Anda melihat lima nomor milik akun itu.

Apa yang dilakukan lookup tergantung tipe field. Angka dijumlahkan. Teks menjadi daftar nilai. Jangan sertakan tanggal.

Di dashboard sungguhan, pakai bagian yang ringan: hitung akun, jumlahkan penghitung, atau filter satu nomor case untuk menemukan akunnya. Jangan kelompokkan chart berdasarkan daftar itu. Lambat, dan tiap akun muncul di bawah setiap case-nya.

Pemakaian yang umum adalah field tim, saat beberapa orang mengerjakan satu record.
