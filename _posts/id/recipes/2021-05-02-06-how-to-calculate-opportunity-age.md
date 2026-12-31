---
title: Hitung umur opportunity di recipe
nav: Umur opportunity
description: Hitung hari antara dua tanggal dengan tombol Date Difference atau datediff, dan pakai statement case supaya deal terbuka diukur sampai hari ini.
lang: id
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/id/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1120
end: 1428
moments:
- at: 1120
  label: Berapa lama deal itu terbuka
- at: 1146
  label: Pakai Date Difference tanpa kode
- at: 1197
  label: Perbaiki hasil negatif
- at: 1246
  label: Tulis hal yang sama sebagai formula
- at: 1287
  label: Case untuk deal yang masih terbuka
- at: 1364
  label: Tipe output dan nilai default
questions:
- q: Dalam urutan apa tanggal diberikan ke datediff di recipe?
  a: Tanggal akhir dulu, baru tanggal awal. Kalau tertukar, hasilnya angka negatif.
- q: Mengapa memeriksa close date yang kosong tidak cukup untuk menemukan opportunity terbuka?
  a: Salesforce mewajibkan close date di setiap opportunity, jadi deal terbuka berisi tanggal perkiraan. Pakai IsClosed untuk tahu apakah deal sudah selesai.
snippets:
- title: Umur dalam hari, deal terbuka dihitung sampai sekarang
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
links:
- title: 'Salesforce Blogger: mengurai soal tanggal di recipe'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
Umur adalah jumlah hari dari created date sampai close date.

**Tanpa kode.** Pilih created date, buka menu formula, dan pilih **Date Difference**. Pilih close date sebagai tanggal akhir. Kalau hasilnya negatif, Anda mulai dari tanggal yang salah.

**Dengan formula.** `datediff` menerima tanggal akhir lebih dulu dan tanggal awal kedua. Anda butuh versi ini kalau aturannya punya syarat.

Deal terbuka butuh syarat: hitung sampai hari ini, dan pakai close date hanya untuk deal yang sudah selesai. Statement `case` melakukannya. Video memeriksa apakah close date kosong. Pada opportunity standar tidak pernah kosong, karena Salesforce mengisinya dengan tanggal perkiraan. Periksa flag closed, seperti di snippet.

Atur output ke angka tanpa desimal. Biarkan nilai default kosong kalau ingin tanggal yang hilang tetap terlihat. Nol terlihat seperti deal yang closed di hari pertama.

Kerjakan ini di recipe, dan semua dashboard menampilkan umur yang sama.
