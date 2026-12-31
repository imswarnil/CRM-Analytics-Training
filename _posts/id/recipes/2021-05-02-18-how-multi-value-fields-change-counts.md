---
title: 'Field multinilai di recipe: bagaimana hitungan berubah'
nav: Field multinilai
description: Picklist multi-pilih bisa dihitung sebagai satu teks panjang atau nilai terpisah. Lihat beda angkanya dan mengapa picklist Salesforce hasil sync tak perlu diatur.
lang: id
section: recipes
number: 18
slug: how-multi-value-fields-change-counts
icon: list-checks
permalink: "/id/recipes/how-multi-value-fields-change-counts/"
video: r3jIhCy0wcw
start: 446.5
end: 556.6
moments:
- at: 446
  label: Dua arti multinilai
- at: 471
  label: Tiga record dengan warna
- at: 498
  label: Dihitung sebagai nilai terpisah
- at: 511
  label: Dihitung sebagai satu teks
- at: 535
  label: Dikenali oleh data sync
questions:
- q: Tiga record berisi Black, Black;White, dan Black;White;Red. Apa yang ditampilkan hitungan per warna untuk field multinilai?
  a: Black 3, White 2, dan Red 1. Totalnya enam padahal hanya tiga record, karena tiap record dihitung sekali untuk tiap nilai yang dimilikinya.
- q: Bisakah field multinilai dipakai di formula recipe?
  a: Hanya dengan fungsi multinilai, seperti size untuk menghitung nilai atau array_join untuk mengubahnya menjadi teks. Sebagian besar transformasi lain tidak mendukung field ini.
---
"Multinilai" berarti dua hal berbeda di recipe.

Yang pertama adalah **field** yang menampung beberapa nilai, seperti picklist multi-pilih. Yang kedua adalah **lookup** yang mengembalikan beberapa kecocokan. Bagian ini tentang field.

Ambil tiga produk: satu hitam, satu hitam dan putih, satu hitam, putih, dan merah.

- Dibaca sebagai field multinilai, hitam muncul tiga kali, putih dua kali, dan merah sekali. CRM Analytics tahu bahwa ini warna-warna terpisah.
- Dibaca sebagai teks biasa, Anda mendapat tiga grup dengan masing-masing satu record, karena tiap kombinasi adalah nilai tersendiri.

Hasil pertama menjawab "berapa produk yang tersedia dalam warna hitam?". Hasil kedua hampir tidak pernah membantu.

Untuk picklist multi-pilih pada objek Salesforce hasil sync, sync seharusnya mengenali tipenya, dan Anda tidak perlu mengatur apa pun. Di dataflow Anda bisa mengaturnya di node digest.

Beri tahu pengguna bahwa bar di chart seperti itu jumlahnya melebihi jumlah record. Itu benar, tetapi awalnya terlihat salah.
