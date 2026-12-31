---
title: Partisi dan urutkan baris di computeRelative
description: computeRelative memberi jawaban salah kalau baris tidak dikelompokkan dan diurutkan. Muat dataset CSV dengan edgemart, partisi per opportunity, urutkan tanggal.
lang: id
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: Partisi dan urutan
icon: list-ordered
permalink: "/id/dataflows/how-to-partition-and-sort-rows/"
video: fiVVRLc58Yw
start: 1309.2
end: 1514.8
moments:
- at: 1309
  label: Mengapa urutan baris penting
- at: 1332
  label: Buat dataflow terpisah
- at: 1343
  label: Muat dataset CSV dengan edgemart
- at: 1402
  label: Pilih partisi dan urutan
- at: 1443
  label: Lihat hasilnya seperti spreadsheet
questions:
- q: Apa fungsi partition by dan order by di computeRelative?
  a: Partition by mengumpulkan baris satu item, misalnya satu opportunity. Order by mengurutkan baris di dalam grup itu, supaya previous dan next punya arti yang jelas.
- q: Apa yang dikembalikan previous() untuk baris pertama sebuah partisi?
  a: Tidak ada baris sebelumnya, jadi Anda mendapat null atau nilai default yang diatur. Ia tidak pernah mengambil baris dari partisi lain.
snippets:
- title: Kelompokkan per opportunity, baris terlama dulu
  lang: json
  code: |
    {
      "Add_Previous_Values": {
        "action": "computeRelative",
        "parameters": {
          "source": "Load_Snapshots",
          "partitionBy": ["OpportunityId"],
          "orderBy": [
            { "name": "SnapshotDate", "direction": "asc" }
          ],
          "computedFields": [
            {
              "name": "PrevStage",
              "label": "Previous Stage",
              "expression": {
                "sourceField": "Stage",
                "offset": "previous()",
                "default": "N/A"
              }
            }
          ]
        }
      }
    }
---
"Sebelumnya" tidak ada artinya sampai barisnya berurutan. File yang diunggah diurutkan per bulan, jadi baris di atas sebuah opportunity milik opportunity lain. Perbaiki itu sebelum menambah field apa pun.

1. Buat dataflow baru untuk latihan ini.
2. Tambahkan node edgemart dan pilih dataset CSV. Dataset itu tidak dibangun di dataflow ini, jadi harus dimuat.
3. Tambahkan node computeRelative dengan node itu sebagai sumbernya.
4. Atur **Partition by** ke opportunity.
5. Atur **Order by** ke tanggal snapshot, menaik.

Anggap seperti mengurutkan spreadsheet. Semua baris opportunity pertama berkumpul, yang terlama di atas, lalu semua baris yang kedua.

Baris pertama tiap grup tidak punya apa pun sebelumnya. Beri field default seperti "N/A", supaya tidak kosong.

File kita memakai nama opportunity. Di data sungguhan, pakai ID record, karena dua deal bisa bernama sama lalu tercampur dalam satu grup.
