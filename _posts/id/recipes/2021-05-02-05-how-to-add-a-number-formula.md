---
title: Tambahkan formula angka dan sembunyikan kolom
nav: Formula angka
description: Kurangkan satu jumlah dengan lainnya lewat custom formula, atur precision dan scale, dan pakai tab Columns untuk menyembunyikan field yang tidak perlu.
lang: id
section: recipes
number: 5
slug: how-to-add-a-number-formula
icon: calculator
permalink: "/id/recipes/how-to-add-a-number-formula/"
video: RwAjt3m4uBU
start: 935.3
end: 1117.7
moments:
- at: 935
  label: Dua jumlah yang dibandingkan
- at: 953
  label: Tulis custom formula
- at: 989
  label: Pilih precision
- at: 1030
  label: Scale dan nilai default
- at: 1068
  label: Sembunyikan dan tampilkan field di Columns
questions:
- q: Amount dikurangi InvoiceAmount kosong di sebagian baris. Apa sebabnya?
  a: Salah satu field-nya null, misalnya karena lookup tidak menemukan kecocokan. Perhitungan dengan null menghasilkan null, jadi ganti null dulu kalau nol memang nilai yang benar.
- q: Bagaimana mencari asal sebuah field di recipe?
  a: Buka tab Columns pada node. Isinya daftar setiap field beserta sumbernya, yang membantu saat dua input punya nama mirip.
links:
- title: 'Salesforce Blogger: praktik terbaik platform data CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
Lookup menaruh dua jumlah di tiap baris: yang dari Salesforce dan yang dari file tagihan. Sekarang Anda ingin selisihnya.

1. Pilih kolom amount dan buka **Custom Formula**.
2. Mulai ketik nama field dan pilih dari saran. Kurangkan jumlah eksternal.
3. Atur tipe output ke angka.
4. Atur **precision**, total jumlah digit, dan **scale**, digit setelah koma desimal.
5. Beri nama field dan klik Apply.

Pilih precision yang masuk akal. Pada ratusan juta baris, digit berlebih memakan ruang. Terlalu sedikit lebih buruk, karena angka besar tidak muat lagi. Pikirkan nilai terbesar yang mungkin muncul, lalu beri sedikit ruang.

Tab **Columns** berisi daftar semua field dan asalnya. Sembunyikan yang tidak akan dipakai dashboard mana pun. Field itu keluar dari dataset akhir, tetapi bisa ditampilkan lagi kapan saja.
