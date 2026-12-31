---
title: 'Result binding: filter dari detail balik ke induk'
description: Product family hanya ada di dataset produk. Query tersembunyi dan result binding meneruskan opportunity-nya kembali, jadi chart opportunity mengikuti klik.
lang: id
section: bindings
number: 20
slug: what-is-a-result-binding
nav: Result binding
icon: waypoints
permalink: "/id/bindings/what-is-a-result-binding/"
video: _PUHjhqmH9I
start: 0.5
end: 189.8
moments:
- at: 0
  label: Saat koneksi tidak cukup
- at: 57
  label: Product family hanya ada di produk
- at: 97
  label: Query tersembunyi sebagai jembatan
- at: 140
  label: Batas 10.000 baris
questions:
- q: Mengapa Connect Data Sources tidak bisa meneruskan klik pada product family ke chart opportunity?
  a: Dataset opportunity tidak punya field product family, jadi tidak ada yang bisa dihubungkan. Anda butuh field yang dimiliki kedua dataset, seperti ID opportunity.
- q: Apa risiko result binding?
  a: Ia hanya meneruskan baris yang dikembalikan query-nya, jadi batas baris bisa memotong list tanpa peringatan. List yang sangat panjang juga bisa membuat filter gagal atau memperlambat dashboard.
snippets:
- title: Query tersembunyi pada dataset produk
  lang: json
  code: |
    "Result_Step_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["count", "*"]],
        "groups": ["Opportunity.Name"],
        "limit": 10000
      }
    }
links:
- title: Bind query dari dataset berbeda
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-different-datasets.html
---
Anda punya opportunity di satu dataset dan produk di dataset lain. Menghubungkan keduanya lewat nama opportunity atau industri berhasil, karena kedua dataset punya field itu. Product family berbeda. Ia hanya ada di sisi produk.

Result binding membangun jembatan dalam dua bagian:

1. Query tersembunyi pada dataset produk, dikelompokkan per opportunity. Saat ada yang mengklik "Accessories", faceting menyisakan hanya opportunity yang berisi aksesori.
2. Filter di tiap chart opportunity yang mengambil daftar opportunity ini dari result.

Titik lemahnya ukuran list. Lebih dari 10.000 nilai tidak akan berhasil. Batas query tersembunyi juga penting: query yang dibuat di designer biasanya berhenti di 2.000 baris, jadi naikkan batasnya kalau list bisa lebih panjang.

Sebelum membangunnya, tanyakan apa yang diinginkan pengguna. Kalau pertanyaannya sebenarnya tentang produk, link ke dashboard produk sering jadi jawaban lebih baik.
