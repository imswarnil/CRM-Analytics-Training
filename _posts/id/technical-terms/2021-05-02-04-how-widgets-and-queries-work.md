---
title: Cara kerja widget dan query di dashboard
nav: Widget dan query
description: Widget adalah yang Anda lihat, step adalah query di baliknya. Ikuti satu chart dari layar ke dataset, lewat XMD-nya, dan kembali.
lang: id
section: technical-terms
number: 4
slug: how-widgets-and-queries-work
icon: layers
permalink: "/id/technical-terms/how-widgets-and-queries-work/"
video: gIba679YfL0
start: 323.5
end: 437.7
moments:
- at: 323
  label: Apa yang ada di balik chart
- at: 341
  label: Widget dan step
- at: 374
  label: Jalan ke dataset dan kembali
- at: 402
  label: XMD dashboard yang tersembunyi
questions:
- q: Apa perbedaan widget dan step?
  a: Step adalah query yang mengambil data. Widget adalah chart, tabel, atau filter yang menampilkan hasilnya, dan beberapa widget bisa memakai satu step.
- q: Anda menyalin dashboard JSON ke dashboard lain dan conditional formatting-nya hilang. Mengapa?
  a: Conditional formatting disimpan di XMD dashboard, file terpisah, bukan di dashboard JSON. Salin juga file itu, lewat REST API.
---
Setiap chart di dashboard terdiri dari dua hal. **Widget** adalah gambarnya. **Step** adalah query yang memasoknya. Sekarang layar menulis "query" di tempat yang dulu menulis "step", tetapi JSON masih memakai "steps", jadi Anda akan menemukan kedua kata.

Inilah yang terjadi saat dashboard dibuka:

1. Step mengirim query-nya ke dataset.
2. Dataset mengembalikan baris yang boleh dilihat pengguna.
3. XMD dataset menambahkan label, format angka, dan warna.
4. Widget menggambar hasilnya.

Satu dashboard bisa memakai banyak dataset, dan tiap dataset membawa XMD-nya sendiri. Karena itu label yang Anda ubah di dataset berubah di setiap dashboard yang memakainya.

Satu detail sering mengejutkan orang. Conditional formatting, seperti merah di bawah target, tidak ada di dashboard JSON. Ia berada di file kedua, XMD dashboard, yang dijangkau lewat API dan bukan di layar. Ingat ini saat menyalin atau memindahkan dashboard secara manual.
