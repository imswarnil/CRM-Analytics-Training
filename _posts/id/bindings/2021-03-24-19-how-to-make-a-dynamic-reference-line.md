---
title: Bind nilai dan label sebuah reference line
description: Pakai result binding untuk nilai reference line dan selection binding dengan teks default untuk labelnya, lalu gabungkan keduanya dan bulatkan angkanya.
lang: id
section: bindings
number: 19
slug: how-to-make-a-dynamic-reference-line
nav: Bind nilai dan label
icon: ruler
permalink: "/id/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1312.2
end: 1854.0
moments:
- at: 1312
  label: Cari reference line di JSON
- at: 1403
  label: Ambil contoh sintaksnya
- at: 1489
  label: Bind nilainya
- at: 1562
  label: Periksa ID dan nama field
- at: 1611
  label: Label dari industri terpilih
- at: 1675
  label: Teks saat tidak ada pilihan
- at: 1727
  label: Dua binding dalam satu label
- at: 1802
  label: Bulatkan angkanya
questions:
- q: Bisakah satu properti teks berisi dua binding?
  a: Bisa. Tulis teks biasa dan taruh tiap binding dalam kurung kurawal gandanya sendiri. Teks akhirnya menggabungkan keduanya.
- q: Di mana membulatkan angka yang ditampilkan binding dalam teks?
  a: Di query sumber, misalnya dengan round di SAQL. Binding meneruskan nilai apa adanya.
snippets:
- title: Reference line yang mengikuti dashboard
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: Bulatkan di query tersembunyi
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: Atur reference line dan label
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
Garis punya nilai dan label, dan keduanya bisa di-bind.

**Cari garisnya.** Cari teks reference line Anda di JSON. Kalau garisnya ditambahkan di widget chart, ia muncul sekali, di bawah widget. Kalau ditambahkan saat membuat query, ia muncul juga di query. Yang di bawah widget adalah yang dilihat pengguna.

**Nilai.** Ambil `avg_Amount` dari query tersembunyi dengan `.result`. Sekarang garisnya bergerak saat ada yang memilih negara bagian.

**Label.** Ambil industri dari chart yang diklik orang, dengan `.selection`. Saat tidak ada yang dipilih, `coalesce` menulis "All industries".

**Keduanya bersama.** Labelnya teks biasa, jadi bisa memuat dua binding dengan satu kata di antaranya: industri, "average", dan amount.

Kalau angkanya punya banyak desimal, bulatkan di query tersembunyi. Tidak ada widget lain yang memakai query itu, jadi perubahannya aman.

Dua nama menyebabkan sebagian besar error di sini. ID query sering berakhiran `_1`, yang tidak Anda ketik. Dan measure-nya `avg_Amount`, bukan label yang terlihat di chart.

Kalau label hilang setelah perubahan, chart mungkin tidak punya ruang untuknya. Perbesar widget sebelum mencari kesalahan.
