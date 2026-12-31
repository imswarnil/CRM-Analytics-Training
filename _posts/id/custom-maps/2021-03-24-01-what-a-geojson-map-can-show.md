---
title: Apa yang bisa ditampilkan peta GeoJSON
nav: Apa yang bisa dipetakan
description: 'File GeoJSON menambahkan bentuk Anda sendiri ke map chart CRM Analytics: wilayah penjualan, denah lantai, bahkan kursi stadion, dan bisa memfilter chart lain.'
lang: id
section: custom-maps
number: 1
slug: what-a-geojson-map-can-show
icon: map
permalink: "/id/custom-maps/what-a-geojson-map-can-show/"
video: vE_KkxSHG7I
start: 13.1
end: 135.6
moments:
- at: 13
  label: Kota dengan gedung-gedungnya
- at: 39
  label: Bagian stadion yang bisa diklik
- at: 69
  label: Dari mana file GeoJSON berasal
- at: 97
  label: Ubah gambar menjadi GeoJSON
questions:
- q: Apa itu file GeoJSON, dan mengapa dashboard membutuhkannya?
  a: File teks JSON yang menggambarkan bentuk lewat koordinatnya. Anda membutuhkannya saat peta bawaan tidak punya area Anda, seperti wilayah penjualan, kode pos, atau lantai gedung.
- q: Bisakah peta kustom memfilter chart lain di dashboard?
  a: Bisa. Ini map chart biasa, jadi klik pada sebuah bentuk bisa memfilter chart yang ikut faceting.
links:
- title: 'Blog Salesforce Developers: membuat peta kustom'
  url: https://developer.salesforce.com/blogs/2016/08/art-possible-building-custom-maps-wave
- title: 'geojson.io: gambar dan periksa file GeoJSON'
  url: https://geojson.io/
---
CRM Analytics punya peta siap pakai untuk negara dan beberapa wilayah. Kalau area Anda tidak ada di daftar itu, Anda bisa membawa bentuk sendiri dalam file GeoJSON.

GeoJSON adalah format teks yang menggambarkan bentuk sebagai daftar titik. Bentuknya tidak harus daratan. Contoh di sini gedung-gedung kota dan bagian-bagian stadion. Apa pun yang bisa digambar sebagai bentuk tertutup bisa menjadi peta.

Peta kustom berperilaku seperti chart lain. Klik satu bagian stadion dan chart di sebelahnya terfilter ke bagian itu.

Banyak file untuk negara, wilayah, dan kode pos tersedia gratis di web. Untuk denah pribadi, seperti lantai kantor, Anda menjiplak gambarnya di alat gambar lalu mengekspornya. Itu keterampilan tersendiri, dan wajar butuh latihan sehari dua hari.

Sebelum menghabiskan waktu itu, tanyakan apakah tempat benar-benar membantu pembaca. Kalau tidak ada yang bertanya "di mana", bar chart lebih mudah dibaca.
