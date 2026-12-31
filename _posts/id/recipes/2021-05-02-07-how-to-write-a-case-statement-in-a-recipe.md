---
title: 'Statement case di recipe: date difference dengan tanggal kosong'
nav: Formula statement case
description: Tulis datediff sebagai custom formula, tambahkan statement case agar record tanpa close date dihitung sampai hari ini, lalu atur tipe output dan default.
lang: id
section: recipes
number: 7
slug: how-to-write-a-case-statement-in-a-recipe
icon: split
permalink: "/id/recipes/how-to-write-a-case-statement-in-a-recipe/"
video: RwAjt3m4uBU
start: 1241.6
end: 1427.8
moments:
- at: 1241
  label: Tulis datediff sebagai formula
- at: 1274
  label: Case untuk close date kosong
- at: 1341
  label: Cabang else
- at: 1371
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
---
Custom formula memungkinkan Anda menambah syarat yang tidak ada di opsi Date Difference.

`datediff` menerima tanggal akhir lebih dulu dan tanggal awal kedua. `now()` adalah hari ini. Statement `case` memilih tanggal akhir mana yang dipakai:

1. Buka **Custom Formula** di sebuah transformasi.
2. Tulis `case when` close date null, maka hari dari created date sampai `now()`.
3. Di `else`, ambil hari dari created date sampai close date.
4. Atur tipe output ke angka. Anda tidak butuh desimal.
5. Beri nama field dan klik Apply.

**Nilai default.** Biarkan kosong kalau nilai yang hilang ingin tetap terlihat. Nol terlihat seperti deal yang closed di hari pertama.

**Yang bisa salah.** Pada opportunity standar close date tidak pernah kosong, karena berisi tanggal perkiraan. Sebagai gantinya, periksa flag closed, seperti di snippet.
