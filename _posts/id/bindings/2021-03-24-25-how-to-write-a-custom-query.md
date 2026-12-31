---
title: Query kustom untuk sebuah toggle
description: Buat query kustom yang pilihannya membawa field, measure, dan nama sortir. Editor membacanya dari dataset, jadi Anda tidak mengetik API name.
lang: id
section: bindings
number: 25
slug: how-to-write-a-custom-query
nav: Kolom query kustom
icon: list-checks
permalink: "/id/bindings/how-to-write-a-custom-query/"
video: "-PB3oVmmQy8"
start: 257.2
end: 668.2
moments:
- at: 257
  label: Tambahkan toggle dan chart
- at: 319
  label: Buat chart yang dikendalikan
- at: 370
  label: Buat query kustom
- at: 441
  label: Kolom untuk pengelompokan
- at: 495
  label: Kolom untuk measure
- at: 535
  label: Kolom untuk sortir
- at: 608
  label: Wajibkan pilihannya
questions:
- q: Apa itu query kustom di CRM Analytics?
  a: Query dengan baris yang Anda definisikan sendiri, bukan dari dataset. Biasanya memasok toggle atau list, dan nilainya pergi ke query lain lewat binding. Dulu disebut static step.
- q: Mengapa query kustom butuh kolom untuk sortir?
  a: Sortir memakai nama measure, seperti sum_Amount. Saat measure berubah, nama lama tidak lagi ada di query dan sortir juga harus berubah.
snippets:
- title: Apa yang harus dibawa tiap pilihan
  lang: text
  code: |
    display            group_by       measure        sort_by
    Opportunity view   Name           sum of Amount  sum_Amount
    Account view       Account.Name   count of rows  count
---
Editor lanjutan menghemat banyak ketikan. Contoh ini punya dua pilihan, "Opportunity view" dan "Account view", dan masing-masing mengubah pengelompokan, measure, dan sortir sebuah chart.

1. Tambahkan toggle dan chart. Buat chart dulu: jumlah amount per nama opportunity, diurutkan dari tinggi ke rendah.
2. Klik toggle dan kembali ke daftar dataset. Di bawah, pilih **Create Custom Query**.
3. Ketik kedua label di kolom display.
4. Tambahkan kolom bertipe dimension, namai `group_by`, dan pilih field dari dataset.
5. Tambahkan kolom bertipe measure: jumlah amount untuk pilihan pertama, count baris untuk yang kedua.
6. Tambahkan kolom teks `sort_by` berisi `sum_Amount` dan `count`.
7. Atur query ke single selection, required.

Langkah 4 dan 5 keuntungan besarnya. Editor mengambil API name dari dataset, jadi tidak bisa salah eja. Kolom sortir teks biasa, jadi periksa sendiri.
