---
title: Deploy model ke objek Salesforce dan petakan field
nav: Objek dan field mapping
description: Mulai deployment, pilih objek, dan hubungkan tiap kolom model ke field. Kalau sebuah nilai tidak ada di objek, baca dari dataset lain.
lang: id
section: deploy-predictions
number: 8
slug: how-to-map-fields-to-an-object
icon: cable
permalink: "/id/deploy-predictions/how-to-map-fields-to-an-object/"
video: yS1hQtdjGr4
start: 1544.3
end: 1702.3
moments:
- at: 1544
  label: Beri nama prediksi baru
- at: 1595
  label: Cocokkan kolom ke field
- at: 1621
  label: Nilai yang tidak dimiliki objek
- at: 1659
  label: Apa yang hilang saat scoring
- at: 1672
  label: Baca dari dataset kedua
- at: 1696
  label: Contoh dari sales dan service
questions:
- q: Model memakai jumlah case terbuka, tetapi opportunity tidak punya field itu. Bagaimana tetap bisa memberi skor?
  a: Simpan dataset kecil berisi jumlah case per akun dan hubungkan saat field mapping dengan key bersama. Cara lain menyimpan angkanya di field pada objek.
- q: Mengapa field mapping kadang terisi sendiri?
  a: Nama kolom model cocok dengan nama field di objek. Tetap periksa tiap pasangan, karena nama yang mirip bisa berisi data berbeda.
links:
- title: 'Trailhead: Deploy a Model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Klik **Deploy Model** dan ikuti wizard-nya.

1. **Beri nama prediksi.** Nanti Anda memilihnya dari daftar, jadi buat namanya jelas.
2. **Pilih objek.** Di sini Daily Sales. Ada juga opsi tanpa objek, untuk dataset dan API.
3. **Petakan field.** Setiap kolom di model butuh field di objek. Kalau namanya cocok, wizard melakukannya untuk Anda.

Langkah 3 bisa memberi kejutan. Misalkan Anda melatih dengan suhu tiap hari, diambil dari file cuaca. Objek Daily Sales tidak punya suhu. Saat record baru diberi skor, model tidak mendapat apa pun untuk kolom itu, dan hasilnya lebih buruk.

Solusinya dataset kedua berisi nilai yang hilang. Anda memberi tahu wizard field mana yang menghubungkan keduanya, misalnya ID bersama, dan ia membaca suhu dari sana. Refresh dataset itu sering-sering.

Kasus tipikal adalah jumlah aktivitas sebuah opportunity, atau jumlah support case seorang pelanggan.
