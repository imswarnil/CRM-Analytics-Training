---
title: Inner join dan baris duplikat di recipe
nav: Duplikat dari inner join
description: Dua opportunity dan dua case di akun yang sama menjadi empat baris. Ikuti contoh kecil yang menunjukkan bagaimana inner join mengulang record.
lang: id
section: datasets
number: 14
slug: how-an-inner-join-works
icon: circle-dot
permalink: "/id/datasets/how-an-inner-join-works/"
video: y75FIZalPHU
start: 868.4
end: 1202.5
moments:
- at: 868
  label: Tiga tabel contoh kecil
- at: 934
  label: Akun dan case
- at: 1006
  label: Inner join opportunity dan case
- at: 1061
  label: Dua kali dua jadi empat
- at: 1131
  label: Baris uniknya hilang
questions:
- q: Apa yang dikembalikan inner join?
  a: Hanya baris yang key-nya ada di kedua sisi, dengan satu baris hasil untuk tiap pasangan yang cocok. Baris tanpa pasangan di salah satu sisi dibuang.
- q: Satu akun punya 3 opportunity dan 4 case. Berapa baris hasil inner join pada AccountId?
  a: Dua belas, karena setiap opportunity dipasangkan dengan setiap case. Jumlah tiap opportunity lalu terhitung empat kali dalam penjumlahan.
---
Tabel kecil membuat join mudah diikuti. Ambil empat opportunity: dua di akun 1, satu di akun 2, dan satu tanpa akun. Ambil tiga case: dua di akun 1 dan satu di akun 3.

Sekarang lakukan inner join opportunity dengan case berdasarkan akun. Hanya akun 1 yang ada di kedua sisi, jadi hanya record-nya yang bertahan. Tetapi hasilnya empat baris, bukan dua:

- opportunity 1 dengan case 1
- opportunity 1 dengan case 2
- opportunity 2 dengan case 1
- opportunity 2 dengan case 2

Setiap opportunity muncul dua kali, begitu juga setiap case. Jumlahkan amount-nya dan Anda mendapat dua kali nilai aslinya. Hitung barisnya dan hasilnya bukan jumlah opportunity, bukan juga jumlah case.

Join sudah melakukan tugasnya dengan benar. Ia membuat satu baris untuk tiap pasangan yang cocok, dan akun tidak unik di kedua sisi.

Sebelum join, tanyakan apakah key-nya berulang di kedua sisi. Kalau ya, bersiaplah barisnya berlipat.
