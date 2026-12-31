---
title: Mengapa kolom berkode membuat insight sulit dibaca
nav: Hindari kolom berkode
description: Kode seperti CP atau PSEC membuat insight tak terbaca, dan kode di sebelah labelnya menghitung satu hal dua kali. Pelajari yang diperiksa sebelum melatih.
lang: id
section: advanced-models
number: 7
slug: why-coded-columns-are-hard-to-read
icon: tags
permalink: "/id/advanced-models/why-coded-columns-are-hard-to-read/"
video: OIrIw3kVJ9c
start: 887.6
end: 1010.3
moments:
- at: 887
  label: Terlalu banyak bar untuk dibaca
- at: 911
  label: Insight yang tidak dimengerti
- at: 937
  label: VCode menjelaskan 0,6%
- at: 966
  label: Vertical juga menjelaskan 0,6%
questions:
- q: Sebuah dataset punya kode industri dan nama industri. Mana yang dipertahankan?
  a: Namanya. Keduanya berisi informasi sama, tetapi hanya nama yang dimengerti pembaca insight.
- q: Bagaimana menangani kolom teks dengan ratusan nilai?
  a: Kelompokkan nilai langka ke Other, atau pakai tingkat lebih tinggi seperti negara, bukan kota. Keluarkan kolomnya kalau sebenarnya ID.
links:
- title: 'Trailhead: buat sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Story sekarang bicara soal VCode. Satu insight menyatakan kode tertentu lebih buruk di bulan Maret. Anda mungkin bisa menebak arti kodenya, tetapi kebanyakan pembaca tidak bisa, dan mereka tidak akan bertindak atas sesuatu yang tidak dimengerti.

Lebih ke bawah, VCode menjelaskan 0,6% variasi. Sedikit kemudian, vertical juga menjelaskan 0,6%. Nilainya cocok juga: CP adalah consumer products, PSEC adalah public sector. Dataset menyimpan kode dan labelnya, yaitu fakta sama dua kali.

Ini pola yang bisa Anda pelajari untuk dikenali. Saat dua insight yang berdekatan punya persentase sama, bandingkan kolom di baliknya.

Sebelum melatih model:

- ganti kode dengan label di recipe
- simpan satu kolom untuk tiap fakta
- kelompokkan nilai yang hanya muncul beberapa kali

Poin terakhir juga menjaga chart tetap terbaca. Dengan hampir seratus bar, Anda nyaris tidak bisa mengarahkan mouse ke yang benar.
