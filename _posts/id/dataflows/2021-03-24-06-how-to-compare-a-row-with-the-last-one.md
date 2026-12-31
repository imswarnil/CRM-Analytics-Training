---
title: 'computeRelative: bandingkan baris dengan sebelumnya'
description: computeRelative membaca baris sebelumnya, berikutnya, atau pertama dalam grup. Pakai untuk menyimpan stage dan amount terakhir serta selisih antar snapshot.
lang: id
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: Fungsi computeRelative
icon: arrow-up-down
permalink: "/id/dataflows/how-to-compare-a-row-with-the-last-one/"
video: fiVVRLc58Yw
start: 1114.1
end: 1309.1
moments:
- at: 1114
  label: Baris yang sama atau lintas baris
- at: 1141
  label: First, previous, current, dan next
- at: 1170
  label: Pemakaian umum
- at: 1206
  label: Field yang akan dibuat
- at: 1239
  label: Unggah file snapshot
questions:
- q: Apa perbedaan computeExpression dan computeRelative?
  a: computeExpression memakai field di baris yang sama. computeRelative membaca field yang sama di baris lain dalam grup yang terurut, seperti baris sebelumnya atau pertama.
- q: Berikan kasus bisnis untuk computeRelative.
  a: Menunjukkan deal yang mundur. Dengan satu baris per deal per bulan, ia bisa menyimpan stage dan amount sebelumnya di samping yang sekarang, jadi Anda bisa memfilter perubahannya.
links:
- title: 'Salesforce Ben: gambaran transformasi dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Sebagian pertanyaan butuh dua baris. Apakah deal ini tumbuh sejak bulan lalu? Sebelumnya ada di stage apa? Node computeExpression hanya melihat satu baris. Node computeRelative bisa melihat ke atas dan ke bawah.

Ada empat posisi: baris saat ini, sebelumnya, berikutnya, dan pertama dalam grup. Tidak ada "last", tetapi Anda bisa mendapatkannya dengan mengurutkan secara terbalik.

Hal serupa bisa dilakukan di dashboard dengan window function. Bedanya, dataflow menyimpan jawabannya sebagai kolom biasa. Lalu Anda bisa memfilter dan mengelompokkan berdasarkan kolom itu.

Latihannya memakai file CSV kecil. Isinya opportunity yang sama, disimpan sekali sebulan selama beberapa bulan, dengan stage dan amount saat itu. Dari situ kita membuat tiga field:

1. Stage sebelumnya.
2. Apakah amount naik, turun, atau tetap.
3. Perubahan dalam persen.

Unggah file sebagai dataset dulu dan tunggu sampai selesai dibuat.
