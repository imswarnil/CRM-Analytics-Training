---
title: 'Pengelompokan dinamis: siapkan toggle'
description: 'Siapkan chart yang berganti pengelompokan: buat query chart dan query kustom berisi API name field, tambahkan toggle, dan wajibkan pilihannya.'
lang: id
section: bindings
number: 14
slug: how-to-set-up-a-grouping-toggle
nav: Toggle untuk pengelompokan
icon: toggle-left
permalink: "/id/bindings/how-to-set-up-a-grouping-toggle/"
video: gGfPFYeHgh8
start: 37.4
end: 369.2
moments:
- at: 37
  label: Use case-nya
- at: 95
  label: Apa yang ingin dibuat
- at: 126
  label: Buat query chart
- at: 204
  label: Buat query kustom
- at: 230
  label: Pakai API name field
- at: 287
  label: Lihat kedua query di JSON
- at: 331
  label: Wajibkan pilihannya
questions:
- q: Mengapa nilai pengelompokan dinamis harus API name?
  a: Nilai itu menggantikan field di query, dan query hanya mengenal API name. Label hanya untuk toggle yang dilihat pengguna.
- q: Mengapa toggle pengelompokan sebaiknya single selection (required)?
  a: Chart yang memakai binding butuh pengelompokan setiap saat. Kalau pengguna bisa mengosongkan toggle, binding tidak mengembalikan apa pun dan chart gagal.
snippets:
- title: Query kustom di balik toggle
  lang: json
  code: |
    "Group_By_1": {
      "type": "staticflex",
      "label": "Group By",
      "selectMode": "singlerequired",
      "values": [
        { "display": "Type", "value": "AccountId.Type" },
        { "display": "Industry", "value": "AccountId.Industry" }
      ],
      "start": { "display": ["Type"] }
    }
links:
- title: Bind query kustom dengan query lain
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
Tujuannya satu chart dan satu toggle. Pilih "Type" dan bar menampilkan tipe akun. Pilih "Industry" dan chart yang sama menampilkan industri.

1. Buat query pada dataset yang punya kedua field. Kelompokkan per tipe akun dan beri nama yang jelas, karena binding akan memakai ID-nya.
2. Buat query kustom untuk pilihannya. Display adalah yang dibaca pengguna. Value adalah API name field, misalnya `AccountId.Type`.
3. Taruh toggle di dashboard dan hubungkan ke query kustom.
4. Atur selection type query itu ke single selection, required.
5. Simpan dashboard sebelum menyentuh JSON.

Nilainya harus persis cocok dengan API name, dengan huruf besar kecil yang sama. Salah eja kecil di sini belakangan terlihat seperti binding rusak.

Catat ID tiap query. Designer sering menambahkan angka ke nama yang Anda ketik, seperti `_1`.
