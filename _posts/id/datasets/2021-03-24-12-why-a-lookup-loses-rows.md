---
title: Mengapa lookup kehilangan baris
nav: Arah lookup yang salah
description: Lookup hanya mengembalikan satu kecocokan. Lihat mengapa dari akun ke opportunity ada record yang hilang, dan opsi lain yang membawa semuanya.
lang: id
section: datasets
number: 12
slug: why-a-lookup-loses-rows
icon: arrow-up-right
permalink: "/id/datasets/why-a-lookup-loses-rows/"
video: y75FIZalPHU
start: 423.3
end: 659.8
moments:
- at: 423
  label: Akun yang butuh opportunity
- at: 473
  label: Hasil yang Anda harapkan
- at: 517
  label: Yang dikembalikan lookup
- at: 570
  label: Aturan yang harus diikuti
- at: 615
  label: Cara lain menyelesaikannya
questions:
- q: Anda lookup dari Account ke Opportunity dan total jumlahnya terlalu kecil. Mengapa?
  a: Lookup hanya membawa satu opportunity untuk tiap akun dan membuang sisanya. Mulai dari Opportunity, atau kelompokkan opportunity per akun sebelum join.
- q: Bagaimana menampilkan total jumlah opportunity di dataset akun?
  a: Di recipe, agregasikan dulu opportunity per AccountId. Hasilnya satu baris per akun, jadi lookup dari Account menemukan tepat satu kecocokan.
---
Misalkan Anda punya daftar akun dan seseorang ingin opportunity-nya ada di sebelahnya. Lookup dari akun ke opportunity terlihat benar, dan berjalan tanpa error. Hasilnya salah.

Lookup mengembalikan satu record yang cocok saja. Akun dengan satu opportunity aman. Akun dengan tiga opportunity mendapat salah satunya, dan dua lainnya lenyap tanpa pesan. Akun tanpa opportunity tetap ada di daftar dengan field kosong.

Jadi ikuti aturan ini: lookup dari objek yang rinci ke induknya. Opportunity ke akun berhasil, karena hanya ada satu akun yang dicari. Akun ke opportunity tidak.

Kalau memang butuh arah sebaliknya, ada beberapa pilihan:

- Agregasikan opportunity per akun, lalu lookup totalnya.
- Pakai lookup multinilai kalau Anda butuh daftar nilai.
- Simpan dua dataset dan hubungkan di dashboard, atau blend di query SAQL.

Bandingkan total sebelum dan sesudah lookup. Satu pemeriksaan itu menangkap kesalahan ini.
