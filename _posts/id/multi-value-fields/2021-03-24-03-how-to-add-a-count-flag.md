---
title: Tambahkan count flag ke baris case di dataflow
nav: Tambah count flag
description: Beri tiap case sebuah field bernilai 1. Saat case dijumlahkan ke akunnya, jumlah angka satu itu adalah banyaknya case.
lang: id
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: "/id/multi-value-fields/how-to-add-a-count-flag/"
video: pjW57Q8pi70
start: 278.6
end: 463.5
moments:
- at: 278
  label: 'Tujuannya: jumlah case per akun'
- at: 319
  label: Muat akun dan case
- at: 361
  label: Tambahkan compute expression
- at: 402
  label: Mengapa nilainya selalu 1
- at: 444
  label: Scale, default, dan simpan
questions:
- q: Bagaimana menghitung record anak kalau lookup hanya bisa menjumlahkan angka?
  a: Tambahkan field numerik bernilai 1 ke tiap baris anak. Menjumlahkan angka satu itu memberi jumlah baris.
- q: Apa beda computeExpression dan computeRelative di dataflow?
  a: computeExpression bekerja dengan field di satu baris. computeRelative bisa melihat baris lain di grup yang sama, misalnya nilai sebelumnya.
snippets:
- title: Flag sebagai node dataflow
  lang: json
  code: |
    "Add_Case_Count": {
      "action": "computeExpression",
      "parameters": {
        "source": "Load_Cases",
        "mergeWithSource": true,
        "computedFields": [
          {
            "name": "CaseCount",
            "label": "Case Count",
            "type": "Numeric",
            "precision": 18,
            "scale": 0,
            "defaultValue": "1",
            "saqlExpression": "1"
          }
        ]
      }
    }
---
Tujuannya dataset akun yang tiap akunnya tahu berapa case yang dimiliki. Lookup bisa menjumlahkan angka tetapi tidak bisa menghitung, jadi kita beri dulu sesuatu untuk dijumlahkan.

1. Buat dataflow baru.
2. Tambahkan node **edgemart** yang memuat dataset Accounts, dan satu lagi untuk Cases. Keduanya berasal dari app Sales Analytics. Cari dengan API name, yang bisa berbeda dari label.
3. Tambahkan node **computeExpression** dengan case sebagai sumber.
4. Tambahkan satu field numerik, misalnya `CaseCount`, dengan ekspresi `1`.
5. Atur scale ke 0 dan default ke 1, lalu simpan.

Sekarang tiap baris case membawa angka satu. Kalau akun A1 punya tiga case, tiga angka satu bertemu di A1 dan menjadi tiga.

Di recipe Anda bisa melakukan hal yang sama dengan field formula, atau lewati flag dan pakai node **Aggregate** yang menghitung baris per akun.
