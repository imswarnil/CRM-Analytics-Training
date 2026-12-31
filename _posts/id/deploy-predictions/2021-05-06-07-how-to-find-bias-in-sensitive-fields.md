---
title: Tandai field sensitif untuk menemukan bias di model
nav: Periksa bias
description: Kode pos bisa menggantikan sesuatu yang tak boleh dipakai, seperti etnis. Tandai field sebagai sensitif dan lihat field mana yang menjadi proxy-nya.
lang: id
section: deploy-predictions
number: 7
slug: how-to-find-bias-in-sensitive-fields
icon: shield-alert
permalink: "/id/deploy-predictions/how-to-find-bias-in-sensitive-fields/"
video: yS1hQtdjGr4
start: 1443.8
end: 1544.6
moments:
- at: 1443
  label: Bias butuh keputusan
- at: 1454
  label: Tandai field sebagai sensitif
- at: 1467
  label: Perisai di sebelah insight
- at: 1480
  label: Field yang bertindak sebagai pengganti
- at: 1504
  label: Bersihkan versi lama
questions:
- q: Apa itu proxy variable?
  a: Field yang tampak tidak berbahaya tetapi membawa informasi hampir sama dengan field sensitif. Kode pos, misalnya, bisa mengungkap banyak soal pendapatan atau etnis.
- q: Alat menandai field sebagai proxy dari field sensitif. Haruskah Anda membuangnya?
  a: Tidak otomatis. Periksa seberapa kuat kaitannya, apakah field itu dibutuhkan, dan apa kata tim hukum atau etika Anda. Untuk keputusan tentang orang, seperti pinjaman, buang kalau ragu.
---
Sebagian field tidak boleh menentukan apa yang terjadi pada seseorang: usia, gender, etnis. Mengeluarkannya adalah langkah pertama, tetapi tidak selalu cukup.

Bayangkan bank yang menyetujui pinjaman. Modelnya tidak punya field etnis, tetapi punya kode pos. Di sebagian kota kode pos menyatakan hal hampir sama. Model bisa memperlakukan orang secara tidak adil tanpa ada yang menyadari. Field seperti itu disebut proxy.

Einstein Discovery bisa membantu mencarinya:

1. Buka pengaturan dan klik field sensitif.
2. Nyalakan pemeriksaan bias.
3. Jalankan model lagi.

Sebuah perisai sekarang menandai insight yang memakai field itu. Alat juga memperingatkan tentang field lain yang berperilaku seperti itu.

Alat hanya menunjukkan risikonya. Manusia yang harus memutuskan apakah field itu tetap, dan baik untuk mencatat alasannya.

Setelah pemeriksaan ini, hapus versi yang tidak diperlukan. Lalu deploy yang benar.
