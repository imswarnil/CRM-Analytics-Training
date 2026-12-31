---
title: Kapan memakai join
nav: Kapan join masuk akal
description: Jaga dataset dasar tetap bersih untuk yang menjelajah, dan pakai join untuk dashboard tetap atau langkah antara. Ini cara memilih dan apa yang dicatat.
lang: id
section: datasets
number: 18
slug: when-to-use-a-join
icon: scale
permalink: "/id/datasets/when-to-use-a-join/"
video: y75FIZalPHU
start: 1951.1
end: 2213.7
moments:
- at: 1951
  label: Dua subjek di satu dashboard
- at: 1973
  label: Dataset dasar untuk penjelajah
- at: 2028
  label: Satu baris per hasil untuk prediksi
- at: 2058
  label: Di mana dataset hasil join cocok
- at: 2126
  label: Dataset yang sangat besar
- at: 2183
  label: Catat apa yang berulang
questions:
- q: Bagaimana menampilkan opportunity dan case di satu dashboard tanpa join?
  a: Simpan dua dataset dan pakai connected data sources supaya filter di satu juga memfilter yang lain. Bisa juga menautkan ke dashboard case terpisah, atau blend keduanya di SAQL.
- q: Mengapa Einstein Discovery butuh satu baris per hasil?
  a: Model belajar dari tiap baris sebagai satu contoh. Kalau satu opportunity muncul beberapa kali, bobotnya lebih besar dari yang lain dan hasilnya bias.
---
Tanyakan dulu siapa yang akan memakai hasilnya.

**Pertahankan satu baris per record** kalau orang menjelajahi data sendiri atau beberapa tim memakai dataset yang sama. Kalau dashboard butuh subjek kedua, hubungkan kedua dataset di sana, tautkan ke dashboard lain, atau blend di SAQL.

Einstein Discovery butuh hal yang sama. Untuk memprediksi apakah sebuah deal akan closed, tiap deal harus satu baris.

**Pakai dataset hasil join** kalau:

- ia hanya langkah antara, yang setelahnya Anda agregasikan
- ia menjawab satu pertanyaan khusus, misalnya semua akun dan semua opportunity sekaligus
- dashboard-nya tetap, dan pembuatnya tahu measure mana yang berulang
- satu dataset besar membuat query lebih sederhana daripada beberapa dataset

Dalam kasus ini, pertimbangkan untuk mematikan eksplorasi bagi viewer, supaya tidak ada yang tanpa sengaja menjumlahkan amount yang berulang.

Selalu jelaskan dataset hasil join: apa yang digabungkan, apa arti satu baris, dan measure mana yang perlu dirata-rata.
