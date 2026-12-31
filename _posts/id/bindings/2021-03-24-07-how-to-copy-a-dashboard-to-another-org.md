---
title: Salin dashboard ke org lain dengan JSON
description: 'Pindahkan dashboard ke org lain secara manual: muat dataset, cari ID barunya, ganti ID lama di JSON, dan tempel filenya ke dashboard kosong.'
lang: id
section: bindings
number: 7
slug: how-to-copy-a-dashboard-to-another-org
nav: Salin dashboard
icon: copy
permalink: "/id/bindings/how-to-copy-a-dashboard-to-another-org/"
video: cTMxqvR6Txc
start: 0.2
end: 298.6
moments:
- at: 0
  label: Rencananya secara singkat
- at: 54
  label: Buat dataset dari file CSV
- at: 120
  label: Mengapa ID dataset jadi masalah
- at: 148
  label: Cari ID di org Anda
- at: 205
  label: Ganti ID lama di semua tempat
- at: 268
  label: Tempel ke dashboard kosong
questions:
- q: Dashboard yang ditempel menampilkan error di setiap widget. Apa yang diperiksa dulu?
  a: Periksa ID dan nama dataset di JSON. ID-nya berbeda di tiap org, jadi yang lama tidak menunjuk ke apa pun.
- q: Bagaimana mencari ID dataset untuk dashboard JSON?
  a: Buat query kecil pada dataset itu di dashboard mana pun dan buka JSON-nya. Bagian datasets di bawah menampilkan nama dan ID.
snippets:
- title: Yang Anda cari di file
  lang: json
  code: |
    "datasets": [
      {
        "id": "0FbXX0000000001CAA",
        "label": "Sample Data Bindings 101",
        "name": "Sample_Data_Bindings_101"
      }
    ]
---
Dashboard latihan untuk binding berasal dari org lain. Anda bisa membawanya ke org Anda secara manual.

1. Buat dataset dari file CSV. Pertahankan nama yang disarankan, supaya hanya ID yang berbeda.
2. Buka file dashboard di editor JSON.
3. Di org Anda, buat dashboard kosong, tambahkan satu query pada dataset baru, dan buka JSON-nya.
4. Salin ID dataset dari bagian bawah file itu.
5. Di editor, ganti setiap salinan ID lama dengan yang baru. Cari lagi untuk memastikan tidak ada yang tersisa.
6. Salin seluruh file, tempel menimpa JSON dashboard kosong Anda, dan pilih Done.

ID dibuat oleh tiap org, dan muncul di setiap query. Karena itu satu salinan yang terlupa memberi satu widget yang rusak.

Ini cukup untuk latihan atau satu dashboard. Untuk rilis sungguhan, pakai change set atau alat deployment lain, supaya tidak ada yang bergantung pada salin tempel.
