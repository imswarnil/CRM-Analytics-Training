---
title: 'Use case penjualan harian: apa tugas prediksi?'
nav: Use case penjualan harian
description: 'Lihat hasil akhirnya dulu: manajer toko memasukkan rencana penjualan dan mendapat prediksi jumlah, alasannya, dan perubahan yang akan menjual lebih banyak.'
lang: id
section: stories
number: 2
slug: what-should-a-prediction-do
icon: shopping-cart
permalink: "/id/stories/what-should-a-prediction-do/"
video: yys0c9zPyj4
start: 184.1
end: 450.1
moments:
- at: 184
  label: Objek Daily Sales
- at: 212
  label: Isi satu record
- at: 239
  label: Seorang manajer merencanakan Mei
- at: 293
  label: Prediksi jumlah dan alasannya
- at: 333
  label: Ubah diskon dan simpan
- at: 396
  label: Goal dan measure
questions:
- q: Mengapa merancang layar pengguna akhir sebelum melatih model?
  a: Itu memberi tahu apa yang diprediksi, untuk record mana, dan kapan. Itu juga menunjukkan field mana yang benar-benar bisa diubah pengguna, dan field itu harus ada di data latih.
- q: Apa beda record untuk melatih dan record yang diberi skor?
  a: Record latih sudah selesai, jadi hasilnya diketahui. Record yang diberi skor masih terbuka, dan model memperkirakan hasilnya dari field yang sudah terisi.
links:
- title: 'Trailhead: kenali Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Contohnya memakai custom object bernama Daily Sales. Tiap record berisi bulan, kota, produk, promosi, diskon, dan jumlah terjual. Ini penjualan yang sudah selesai, jadi hasilnya diketahui.

Sekarang bayangkan manajer toko di Boston yang merencanakan topi untuk Mei. Ia membuat record tanpa jumlah, karena belum ada yang tahu. Sebuah kartu di halaman menampilkan tiga hal:

- jumlah yang diperkirakan model
- alasan utama angka itu
- perubahan yang seharusnya menaikkannya, seperti diskon 5%

Ia mengubah diskon, menyimpan, dan punya rencana.

Untuk sampai ke sana Anda butuh satu goal yang jelas. Di sini menjual lebih banyak barang, jadi measure-nya jumlah harian dan Anda ingin setinggi mungkin. Uang dan profit sengaja tidak dimasukkan.

Tuliskan ini sebelum menyentuh data apa pun. Banyak proyek gagal karena tim melatih model dulu dan baru kemudian bertanya siapa yang akan memakainya.
