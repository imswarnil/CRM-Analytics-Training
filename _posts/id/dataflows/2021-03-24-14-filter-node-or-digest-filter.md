---
title: Node filter atau filter sfdcDigest di dataflow?
description: Filter di node sfdcDigest bisa menghapus baris dari dataset lain juga. Pakai node filter, dan pelajari cara mengatur nilai default serta offset tahun fiskal.
lang: id
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Node filter atau digest
icon: funnel
permalink: "/id/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1349
end: 1561
moments:
- at: 1349
  label: Tambahkan node filter
- at: 1410
  label: Risiko filter di digest
- at: 1473
  label: Sengaja memfilter di sumber
- at: 1486
  label: Tambahkan field yang kurang
- at: 1499
  label: Atur offset bulan fiskal
- at: 1521
  label: Nilai default untuk dimension
questions:
- q: Di tingkat mana saja data Salesforce bisa difilter sebelum sampai ke dataset?
  a: Di connected object, yang membuang baris untuk semua yang memakainya, atau di node filter, yang hanya memengaruhi cabang dataflow itu.
- q: Tahun fiskal perusahaan mulai Oktober. Apa yang Anda ubah?
  a: Atur fiscal month offset ke 9 pada field tanggal di dataflow. Pakai offset yang sama untuk semua tanggal di satu dataset, atau filter fiskal bisa memberi hasil salah.
- q: Sebagian baris hilang dari bar chart yang dikelompokkan per wilayah. Apa kemungkinan penyebabnya?
  a: Baris dengan wilayah null. Beri dimension nilai default seperti N/A, supaya muncul sebagai grup tersendiri.
snippets:
- title: Node filter dengan SAQL
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: 'Trailhead: mengekstrak data Salesforce ke CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Node sfdcDigest punya kotak untuk kondisi filter. Hati-hati dengannya. Dengan data sync, banyak dataflow bisa berbagi satu objek hasil sync. Kalau Anda membatasi opportunity ke tahun ini untuk dataset sendiri, tim lain yang butuh semua tahun bisa kehilangan baris tanpa tahu sebabnya.

Aturan sederhana:

- Untuk memfilter **satu dataset**, tambahkan node filter setelah digest.
- Untuk menahan baris dari **semua dataset**, filter connected object di pengaturan sync. Lakukan dengan sengaja, dan beri tahu yang lain.

Node digest tetap tempat Anda mengatur field:

- **Field yang kurang:** pilih di sini, dan ia diteruskan ke node berikutnya.
- **Tahun fiskal:** buka field tanggal dan atur fiscal month offset. Ini jumlah bulan setelah Januari, jadi Oktober adalah 9.
- **Nilai default:** beri tiap dimension default seperti "N/A". Nilai kosong bisa jatuh dari grup.
- **Picklist multi-pilih:** tandai sebagai multinilai dan atur pemisahnya.
