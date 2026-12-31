---
title: Berapa nilai R squared yang bagus di data bisnis?
nav: R² yang bagus?
description: Kolom teks seperti city juga punya R², dan 19% bisa berguna. Pelajari mengapa batas buku teks tak cocok untuk data bisnis dan mengapa bar urut jumlah.
lang: id
section: statistics
number: 4
slug: what-is-a-good-r-squared
icon: gauge
permalink: "/id/statistics/what-is-a-good-r-squared/"
video: HqbInfF2-18
start: 537.2
end: 647.1
moments:
- at: 537
  label: Ubah city menjadi true dan false
- at: 561
  label: Lupakan batas buku teks
- at: 586
  label: Seperti apa berbagai nilai
- at: 611
  label: Mengapa 19% masih membantu
questions:
- q: Bagaimana kolom teks dipakai dalam regresi?
  a: Diubah menjadi flag, satu per nilai, dengan 1 untuk true dan 0 untuk false. Ini disebut one-hot atau dummy encoding.
- q: Apakah model dengan R² 0,25 layak di-deploy?
  a: Bisa. Bandingkan dengan cara keputusan dibuat hari ini. Kalau orang sekarang menebak, model yang menghilangkan seperempat error kuadrat adalah keuntungan nyata.
links:
- title: 'Einstein Discovery: seberapa bagus model saya?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
City adalah teks, jadi bagaimana bisa punya R²? Einstein Discovery mengubah tiap kota menjadi flag true atau false, disimpan sebagai 1 atau 0. Setelah itu perhitungannya sama dengan angka.

Banyak kursus mengajarkan batas tetap: di atas 60% bagus, di bawah 30% buruk. Lupakan itu untuk data bisnis. Laboratorium bisa mengendalikan kondisinya. Toko tidak bisa mengendalikan cuaca, berita, atau suasana hati pelanggan.

Video menampilkan chart dengan nilai menurun. Pada 80% titik dekat garis. Pada 19% Anda nyaris tidak melihat garis kalau tidak ada yang menggambarnya. Tetap saja, pada 19% kolom itu menghilangkan 19% error kuadrat, dan itu bisa cukup untuk keputusan lebih baik.

Saat manusia yang memilih, nilai rendah itu normal. City dengan 35,3% adalah hasil kuat di sini.

Lebih hati-hati di ujung lain. Kalau satu kolom menjelaskan 95% atau lebih, periksa bahwa ia bukan bentuk lain dari hasil, seperti pendapatan saat Anda memprediksi jumlah.
