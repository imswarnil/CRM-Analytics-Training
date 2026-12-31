---
title: Hitung umur opportunity di recipe
nav: Umur opportunity
description: Hitung hari antara dua tanggal dengan opsi Date Difference di recipe, tanpa kode, dan perbaiki umur yang hasilnya negatif.
lang: id
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/id/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1117.5
end: 1241.8
moments:
- at: 1117
  label: Berapa lama deal itu terbuka
- at: 1146
  label: Pakai Date Difference tanpa kode
- at: 1197
  label: Perbaiki hasil negatif
questions:
- q: Date Difference memberi jumlah hari negatif. Apa yang salah?
  a: Kedua tanggalnya terbalik. Untuk umur opportunity, mulai dari created date dan pakai close date sebagai tanggal akhir.
- q: Bagaimana menghitung hari antara dua tanggal tanpa menulis formula?
  a: Tambahkan transformasi pada field tanggal dan pilih Date Difference. Anda tinggal memilih kedua tanggal, jadi tidak perlu tahu sintaksnya.
links:
- title: 'Salesforce Blogger: mengurai soal tanggal di recipe'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
Umur adalah jumlah hari dari created date sampai close date. Ia memberi tahu berapa lama deal terbuka.

1. Di recipe, pilih created date dan buka menu formula.
2. Pilih **Date Difference**.
3. Pilih close date sebagai tanggal akhir.
4. Beri nama field, misalnya "Opportunity Age", lalu klik Apply.
5. Periksa kolom baru di pratinjau.

**Yang bisa salah.** Kalau angkanya negatif, Anda mulai dari tanggal yang salah. Hapus transformasinya, atau edit, dan mulai dari created date.

Anda tidak perlu tahu sintaks formula untuk ini. Pakai custom formula hanya kalau aturannya punya syarat, seperti menghitung sampai hari ini untuk deal yang masih terbuka.

Kerjakan ini di recipe, dan semua dashboard menampilkan umur yang sama.
