---
title: Beri tahu model outcome tak bisa negatif
nav: Goal di atas nol
description: Saat membuat model untuk jumlah barang, nyatakan angkanya nol atau lebih. Lihat pilihan lain di layar setup dan kapan tiap pilihan penting.
lang: id
section: stories
number: 5
slug: how-to-keep-an-outcome-above-zero
icon: goal
permalink: "/id/stories/how-to-keep-an-outcome-above-zero/"
video: yys0c9zPyj4
start: 1009.5
end: 1129.4
moments:
- at: 1009
  label: Pilih outcome dan arahnya
- at: 1023
  label: Apakah angkanya nol atau lebih?
- at: 1068
  label: Tolak prediksi negatif
- at: 1082
  label: Insight saja atau semuanya
- at: 1096
  label: Biarkan alat memilih kolom
questions:
- q: Mengapa memberi tahu model bahwa outcome tidak pernah negatif?
  a: Tanpa itu model bisa memprediksi nilai seperti minus 20 barang, yang tidak masuk akal. Pengaturan ini membuatnya memakai bentuk regresi yang cocok untuk hitungan.
- q: Kapan prediksi negatif benar?
  a: Saat nilai nyata bisa di bawah nol, misalnya profit, margin, atau perubahan bersih jumlah pelanggan. Maka Anda tidak boleh membatasi outcome ke nol atau lebih.
links:
- title: 'Trailhead: buat sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Layar setup pertama bertanya apa yang ingin diperbaiki dan ke arah mana. Di sini jumlah harian, setinggi mungkin.

Berikutnya pertanyaan kecil dengan efek nyata: bisakah nilainya di bawah nol? Toko tidak bisa menjual minus 40 topi, dan data ini tidak punya retur. Jadi pilih opsi angka nol atau lebih. Model lalu tidak pernah menyarankan hasil yang mustahil.

Dua pilihan lagi menyusul:

- **Insights only, atau insights and predictions.** Dengan jutaan baris, run cepat pertama tanpa prediksi menghemat waktu tunggu. Dataset ini punya enam kolom, jadi jalankan semuanya.
- **Kolom otomatis atau manual.** Otomatis awal yang bagus, dan pilihannya bisa diubah sesudahnya.

Salesforce sekarang memakai kata model, bukan story, jadi hari ini Anda mengklik **Create Model** pada dataset. Beberapa layar berbeda dari video, tetapi pilihan goal dan kolom masih ada.
