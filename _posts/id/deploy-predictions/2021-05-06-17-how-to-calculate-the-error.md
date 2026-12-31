---
title: Hitung error prediksi dengan Compare Tables
nav: Buat chart error
description: Kurangkan prediksi dari nilai nyata di Compare Tables dan plot errornya. Bentuk kerucut itu normal, tetapi awan lebar perlu dilihat lebih dekat.
lang: id
section: deploy-predictions
number: 17
slug: how-to-calculate-the-error
icon: calculator
permalink: "/id/deploy-predictions/how-to-calculate-the-error/"
video: rrJG90wzjqw
start: 841.1
end: 962.0
moments:
- at: 841
  label: Buka Compare Tables
- at: 854
  label: 'Tambahkan formula: A minus B'
- at: 884
  label: Sembunyikan kolom prediksi
- at: 896
  label: Baca garis nol
- at: 922
  label: Mengapa kerucut tidak apa-apa
- at: 952
  label: Jumlah besar perlu dikerjakan
questions:
- q: Apa itu residual?
  a: Nilai nyata dikurangi nilai prediksi. Residual positif berarti model menebak terlalu rendah, yang negatif berarti terlalu tinggi.
- q: Hampir semua residual untuk satu kota positif. Apa artinya?
  a: Model selalu menebak terlalu rendah untuk kota itu, jadi ada yang terlewat tentangnya. Cari kolom yang hilang, atau pertimbangkan model terpisah.
snippets:
- title: Error per record di SAQL
  lang: saql
  code: |
    q = load "DailySales_Scored";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name',
        avg('Daily_Quantity') as 'Actual',
        avg('Daily_Quantity') - avg('Predicted_Quantity') as 'Error';
    q = order q by 'Error' desc;
    q = limit q 2000;
---
Scatter plot pertama membandingkan dua angka. Lebih mudah menilai satu angka, yaitu error.

1. Di lens, buka **Compare Tables**.
2. Klik tanda plus dan tambahkan kolom formula.
3. Masukkan A minus B, dengan A rata-rata nyata dan B prediksi. Namai Error.
4. Sembunyikan kolom prediksi, karena chart tidak membutuhkannya.
5. Kembali ke scatter plot.

Sekarang garis datar di nol adalah prediksi sempurna. Titik di atasnya terjual lebih dari prediksi, dan titik di bawahnya kurang.

Harapkan bentuk kerucut: sempit di kiri, lebih lebar di kanan. Error 20 pada penjualan 200 adalah 10%. 10% yang sama pada penjualan 400 adalah 40. Jadi penjualan lebih besar boleh punya error lebih besar dalam jumlah barang.

Jadi masalah saat awannya membuka jauh lebih cepat dari itu. Di contoh ini terjadi pada jumlah besar, jadi model butuh putaran lagi sebelum pengguna mengandalkannya.
