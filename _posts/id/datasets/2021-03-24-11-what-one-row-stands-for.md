---
title: 'Grain dataset: apa yang diwakili satu baris'
nav: Apa itu grain?
description: Grain adalah apa yang diwakili satu baris di dataset Anda. Pelajari cara memilihnya, menjaganya dengan lookup, dan mengujinya dengan membandingkan dua hitungan.
lang: id
section: datasets
number: 11
slug: what-one-row-stands-for
icon: scan-search
permalink: "/id/datasets/what-one-row-stands-for/"
video: y75FIZalPHU
start: 97.7
end: 419.8
moments:
- at: 97
  label: Apa pokok dataset ini
- at: 164
  label: Satu baris, satu opportunity
- at: 204
  label: 1.000 baris masuk, 1.000 baris keluar
- at: 286
  label: Cari grain dataset yang tidak dikenal
- at: 350
  label: Periksa di lens
questions:
- q: Apa itu grain sebuah dataset?
  a: Grain adalah apa yang diwakili satu baris, misalnya satu opportunity atau satu produk opportunity. Grain menentukan hitungan dan jumlah mana yang bisa dipercaya.
- q: Anda menerima dataset tanpa dokumentasi. Bagaimana mencari grain-nya?
  a: Bandingkan jumlah baris dengan jumlah unik dari ID yang Anda duga. Kalau keduanya sama dan tidak ada ID kosong, ID itulah grain-nya. Kalau baris lebih banyak dari ID, ada baris berulang.
snippets:
- title: Bandingkan jumlah baris dengan ID opportunity unik
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by all;
    q = foreach q generate count() as 'Rows', unique('Id') as 'Unique_Ids';
---
Grain menjawab satu pertanyaan: apa arti satu baris di sini? Di dataset opportunity, satu baris adalah satu opportunity. Di dataset case, satu case.

Grain ditentukan saat Anda memilih objek utama. Lookup mempertahankannya. Kalau 1.000 opportunity masuk dan Anda lookup akun serta pemiliknya, keluar 1.000 baris, hanya lebih lebar. Tambahkan field induk yang nanti Anda perlukan untuk menghubungkan dataset.

Kalau orang memberi Anda dataset tanpa catatan, uji dulu:

1. Buka di lens dan baca jumlah barisnya.
2. Ubah measure menjadi jumlah unik dari ID yang Anda duga.
3. Bandingkan kedua angka.

Kalau keduanya menunjukkan 674, setiap baris adalah opportunity yang berbeda dan total jumlahnya aman dilaporkan. Kalau baris lebih banyak dari ID, sebagian opportunity muncul lebih dari sekali dan totalnya terlalu besar.

Tulis grain di deskripsi dataset. Itu hal pertama yang akan ditanyakan orang berikutnya.
