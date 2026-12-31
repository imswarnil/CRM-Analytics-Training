---
title: Ganti null dan buat chart dari compare table
description: Bungkus formula compare table dengan coalesce supaya muncul 0, bukan tanda hubung, lalu ubah tabelnya menjadi combo chart dua sumbu di dashboard.
lang: id
section: compare-tables
number: 3
slug: how-to-replace-nulls
nav: Atasi null, buat chart
icon: chart-column-big
permalink: "/id/compare-tables/how-to-replace-nulls/"
video: N9PnO2TVC1o
start: 311.1
end: 497.9
moments:
- at: 311
  label: Lihat formula di balik kolom
- at: 337
  label: Ganti tanda hubung dengan nol
- at: 387
  label: Ubah tabel menjadi combo chart
- at: 423
  label: Taruh di dashboard
- at: 452
  label: Warna, legenda, dan dua sumbu
questions:
- q: Apa fungsi coalesce di SAQL?
  a: Mengembalikan nilai pertama yang bukan null dalam daftarnya. Misalnya, coalesce(sum(Amount), 0) memberi 0 saat sebuah grup tidak punya amount.
- q: Kapan mengganti null dengan nol itu salah?
  a: Saat null berarti tidak diketahui atau tidak mungkin. Bulan pertama dengan perubahan 0% terlihat seolah tidak ada perubahan, padahal memang tidak ada pembandingnya.
snippets:
- title: Formula compare table dengan nol untuk null
  lang: text
  code: 'coalesce((A - B) / B, 0)

    '
---
Saat Anda memilih fungsi siap pakai, compare table menuliskan formulanya untuk Anda. Buka kolomnya lagi dan Anda bisa membaca serta mengubahnya.

Bulan pertama menampilkan tanda hubung, artinya null. Untuk menampilkan nol, bungkus seluruh formula dengan `coalesce( ... , 0)`. Fungsi itu mengembalikan nilai pertama yang bukan null. Anda bisa menambahkan `round` dengan cara yang sama. Periksa tanda kurung kalau formulanya memberi error.

Anda tidak harus terpaku pada tabel. Kembali ke chart dan pilih **combo chart**, dengan amount sebagai kolom dan perubahan sebagai garis.

1. Tekan **Done** untuk menyimpan query.
2. Seret query ke kanvas. Otomatis menjadi combo chart.
3. Atur latar, pindahkan legenda ke atas, dan sembunyikan header-nya.
4. Di pengaturan chart, coba opsi **dual axis**.

Dua sumbu penting di sini. Amount dalam jutaan dan persentase kecil tidak bisa berbagi satu skala, karena garisnya akan rata di bagian bawah.
