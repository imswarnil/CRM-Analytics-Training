---
title: Node filter atau filter sfdcDigest di dataflow?
description: Filter di node sfdcDigest bisa menghapus baris dari dataset lain juga. Lihat kapan memakai node filter dan kapan memfilter objek sumbernya.
lang: id
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Node filter atau digest
icon: funnel
permalink: "/id/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: Tambahkan node filter
- at: 1410
  label: Risiko filter di digest
- at: 1473
  label: Sengaja memfilter di sumber
questions:
- q: Di tingkat mana saja data Salesforce bisa difilter sebelum sampai ke dataset?
  a: Di connected object, yang membuang baris untuk semua yang memakainya, atau di node filter, yang hanya memengaruhi cabang dataflow itu.
- q: Mengapa filter di node sfdcDigest bisa mengejutkan tim lain?
  a: Data sync bisa menyalurkan satu objek hasil sync ke banyak dataflow. Filter yang dipasang di sana bisa membuang baris yang dibutuhkan dataset lain.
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
