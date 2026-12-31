---
title: 'Debug binding: kurung hilang dan kesalahan lain'
description: 'Result binding baru menampilkan error. Ikuti cara tenang memeriksa binding: ID query, nama field, tanda kutip yang di-escape, dan setiap kurung.'
lang: id
section: bindings
number: 22
slug: how-to-find-the-mistake
nav: Temukan kesalahannya
icon: search
permalink: "/id/bindings/how-to-find-the-mistake/"
video: _PUHjhqmH9I
start: 495.1
end: 710.0
moments:
- at: 495
  label: Uji pertama gagal
- at: 511
  label: Periksa namanya
- at: 568
  label: Cari kurung yang hilang
- at: 601
  label: Filternya berfungsi
- at: 629
  label: Tambahkan ke setiap chart
- at: 655
  label: Perhatikan jumlah baris dan kecepatan
questions:
- q: Sebuah binding menampilkan error. Dalam urutan apa Anda memeriksanya?
  a: Pertama ID query, lalu nama field, lalu tanda kutip dan kurung, terakhir apakah bentuknya cocok dengan properti. Membandingkannya dengan binding yang berfungsi adalah uji tercepat.
- q: Anda menambah result binding ke satu chart. Mengapa yang lain tidak bereaksi?
  a: Binding adalah filter di dalam satu query. Setiap query yang harus mengikuti klik butuh salinannya sendiri.
snippets:
- title: Kesalahan dan perbaikannya
  lang: js
  code: |
    // the square bracket after the field is not closed
    column(Result_Step_1.result, ["Opportunity.Name").asObject()

    // correct
    column(Result_Step_1.result, ["Opportunity.Name"]).asObject()
links:
- title: Error interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
Binding diketik manual dan widget menampilkan error. Ini terjadi pada semua orang. Periksa dalam urutan tetap, jangan mengubah hal secara acak:

1. **ID query.** Cari di file. Kalau satu-satunya yang cocok adalah binding Anda, ID-nya salah.
2. **Nama field.** Bandingkan dengan query sumber, termasuk huruf kapital dan titik.
3. **Tanda kutip.** Di dalam JSON tiap kutip butuh backslash.
4. **Kurung.** Fungsi `column` butuh kurung siku dan kurung bulat di akhir, sebelum `.asObject()`. Salah satunya hilang di sini.

Setelah diperbaiki, klik pada "Accessories" hanya menampilkan industri yang punya deal dengan aksesori.

Ini berfungsi untuk satu chart saja. Salin filter ke setiap query opportunity yang harus mengikuti klik.

Jangan menambah terlalu banyak. Setiap klik menjalankan query tersembunyi dulu dan chart sesudahnya, dan pengguna merasakan jeda itu. Satu query tersembunyi bisa melayani beberapa chart.
