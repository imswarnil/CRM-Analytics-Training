---
title: Transformasi dataflow dijelaskan dengan sederhana
description: 'Fungsi tiap node dataflow: sfdcDigest, digest, edgemart, append, augment, compute, flatten, filter, slice, update, register, dan kapan memakainya.'
lang: id
section: dataflows
number: 3
slug: transformations-explained
nav: Semua transformasi
icon: shapes
permalink: "/id/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: Dataset builder
- at: 449
  label: sfdcDigest membaca objek Salesforce
- at: 550
  label: Edgemart memuat dataset jadi
- at: 570
  label: Append dan augment
- at: 616
  label: Dua cara menghitung field
- at: 645
  label: Flatten, filter, slice, update, register
questions:
- q: Apa perbedaan append dan augment?
  a: 'Append menaruh baris satu sumber di bawah baris sumber lain. Augment adalah lookup: ia mempertahankan baris sumber kiri dan menambah kolom dari yang kanan berdasarkan key.'
- q: Pada augment opportunity dengan akun, mana sumber kirinya?
  a: Opportunity. Sumber kiri menentukan baris yang dipertahankan, dan field akun di-lookup dari kanan.
- q: Kapan Anda butuh node edgemart?
  a: Saat dataflow harus membaca dataset yang sudah ada, misalnya yang dibuat dari file CSV atau oleh dataflow lain.
links:
- title: 'Salesforce Ben: gambaran transformasi dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: 'Trailhead: pelajari lapisan data'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Membaca data**
- `sfdcDigest` membaca field dari objek Salesforce.
- `digest` membaca objek hasil sync dari koneksi luar.
- `edgemart` memuat dataset yang sudah ada, misalnya hasil unggah CSV.

**Menggabungkan**
- `append` menumpuk baris.
- `augment` mencari kolom tambahan berdasarkan key. Taruh record rinci di kiri, jadi opportunity di kiri dan akun di kanan.

**Mengubah**
- `computeExpression` membuat field dari nilai di baris yang sama.
- `computeRelative` membuat field dari baris lain, seperti baris sebelumnya.
- `dim2mea` mengubah dimension menjadi measure.
- `flatten` menulis hierarki ke dalam satu baris.
- `filter` mempertahankan sebagian baris, `sliceDataset` membuang atau menyimpan kolom, dan `update` mengganti nilai lewat lookup.

**Menyimpan**
- `sfdcRegister` menulis hasilnya sebagai dataset.

Dataset builder adalah jalan pintas yang menulis node digest, augment, dan register untuk Anda. Kalau membangun sendiri, jangan lupa node register. Tanpanya, pekerjaan dilakukan di memori lalu hilang.
