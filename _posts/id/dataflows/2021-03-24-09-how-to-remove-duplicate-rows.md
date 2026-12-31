---
title: Hapus baris duplikat di dataflow
description: Simpan hanya baris terbaru tiap record. Urutkan tanggal menurun, tandai baris terbaru dengan computeRelative, lalu buang sisanya dengan node filter.
lang: id
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: Hapus baris duplikat
icon: copy-x
permalink: "/id/dataflows/how-to-remove-duplicate-rows/"
video: RMf50gmKnng
start: 11.1
end: 426.4
moments:
- at: 11
  label: 'Tujuannya: satu baris per opportunity'
- at: 58
  label: Tambahkan node computeRelative kedua
- at: 86
  label: Urutkan menurun supaya terbaru di atas
- at: 177
  label: Lihat cara kerja flag
- at: 254
  label: Filter berdasarkan flag
- at: 344
  label: Periksa kedua dataset
questions:
- q: Bagaimana menyimpan hanya record terbaru per pelanggan di dataflow?
  a: Partisi per pelanggan dan urutkan tanggal menurun di node computeRelative. Tandai baris yang tidak punya baris sebelumnya, lalu simpan hanya baris bertanda dengan node filter.
- q: Bagaimana menulis node filter yang menyimpan baris dengan Status Open?
  a: Status:EQ:Open, tanpa tanda kutip. Perbandingannya peka huruf besar kecil. Anda juga bisa menyalakan Use SAQL dan menulis kondisi SAQL.
snippets:
- title: 'Node filter: simpan baris terbaru'
  lang: json
  code: |
    {
      "Keep_Latest": {
        "action": "filter",
        "parameters": {
          "source": "Add_DupFlag",
          "filter": "DupFlag:EQ:N/A"
        }
      }
    }
links:
- title: 'Salesforce Ben: gambaran transformasi dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Anda punya beberapa baris untuk tiap opportunity dan hanya ingin yang terbaru. Tidak ada fungsi "last", jadi urutkan sebaliknya.

1. Tambahkan node computeRelative dari dataset yang sama yang sudah dimuat.
2. Partisi per opportunity, dan urutkan tanggal snapshot secara **descending**. Sekarang baris terbaru ada di urutan pertama grupnya.
3. Tambahkan field bernama DupFlag. Ia mengambil nama opportunity dari baris sebelumnya, dengan "N/A" sebagai default.
4. Baris terbaru tidak punya apa pun sebelumnya, jadi mendapat "N/A". Setiap baris lama mendapat sebuah nama.
5. Tambahkan node filter dengan `DupFlag:EQ:N/A`.
6. Register hasilnya sebagai dataset baru.

Satu dataset yang dimuat bisa memasok dua cabang. Anda tidak perlu memuatnya lagi.

Filter punya sintaks pendek sendiri tanpa tanda kutip. Huruf besar dan kecil berpengaruh. Kalau hasilnya kosong, periksa itu dulu.

Setelah run, buka kedua dataset sebagai tabel. Yang pertama berisi semua bulan. Yang kedua seharusnya satu baris per opportunity.
