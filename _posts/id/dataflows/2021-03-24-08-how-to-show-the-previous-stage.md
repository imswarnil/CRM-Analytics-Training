---
title: Tampilkan stage sebelumnya dan perubahan amount
description: 'Buat tiga field computeRelative: stage sebelumnya, status naik atau turun, dan persentase perubahan amount. Lalu register dataset dan jalankan.'
lang: id
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: Stage lama dan selisih
icon: trending-up
permalink: "/id/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: Stage sebelumnya dari source field
- at: 1587
  label: Naik, turun, atau tetap dengan SAQL
- at: 1613
  label: Tambahkan ikon panah ke teks
- at: 1662
  label: Persentase perubahan amount
- at: 1715
  label: Register dataset dan jalankan
questions:
- q: Kapan memakai source field dan kapan ekspresi SAQL di computeRelative?
  a: Pakai source field untuk menyalin satu nilai dari baris lain. Pakai ekspresi SAQL saat membandingkan atau menghitung, misalnya current(Amount) dikurangi previous(Amount).
- q: Bagaimana menulis persentase perubahan dari baris sebelumnya?
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100. Atur default untuk baris pertama, yang tidak punya amount sebelumnya."
snippets:
- title: Status dan persentase perubahan
  lang: json
  code: |
    [
      {
        "name": "ChangeStatus",
        "label": "Change Status",
        "expression": {
          "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
          "type": "Text",
          "default": "No Change"
        }
      },
      {
        "name": "AmountChangePct",
        "label": "Amount Change %",
        "expression": {
          "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
          "type": "Numeric",
          "scale": 2,
          "default": "0"
        }
      }
    ]
---
Tiap field di node computeRelative salah satu dari dua tipe.

**Source field.** Anda menyalin nilai apa adanya. Untuk stage sebelumnya, pilih field stage, atur offset ke previous, dan pakai "N/A" sebagai default.

**Ekspresi SAQL.** Anda membandingkan atau menghitung. Bungkus tiap field dengan `current()` atau `previous()`.

- Field status adalah `case`: lebih besar dari sebelumnya berarti naik, lebih kecil berarti turun, selain itu tidak berubah. Anda bahkan bisa menempel karakter panah ke dalam teks.
- Field persen mengambil selisih, membaginya dengan amount lama, dan mengalikan 100. Atur tipe ke Numeric dan pilih jumlah desimal yang diinginkan.

Snapshot pertama tiap deal tidak punya amount sebelumnya, jadi pasang default. Nol mudah dipakai di chart, tetapi juga terlihat seperti "tidak berubah".

Akhiri dengan node register, lalu perbarui, jalankan, dan periksa beberapa baris secara manual.
