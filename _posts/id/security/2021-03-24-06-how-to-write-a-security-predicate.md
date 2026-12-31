---
title: 'Sintaks security predicate: kutip dan spasi'
nav: Sintaks predicate
description: Kutip tunggal untuk field, kutip ganda untuk nilai, spasi di kedua sisi operator. Aturan sintaks yang mencegah error predicate.
lang: id
section: security
number: 6
slug: how-to-write-a-security-predicate
icon: quote
permalink: "/id/security/how-to-write-a-security-predicate/"
video: bMAmFPI1qLY
start: 603.5
end: 674.8
moments:
- at: 603
  label: Seperti apa jalur role
- at: 632
  label: Spasi, kutip, dan escape
- at: 645
  label: Cari panduan keamanan
questions:
- q: Mengapa predicate 'Amount'>100 gagal?
  a: Harus ada minimal satu spasi di tiap sisi operator. Bentuk yang benar adalah 'Amount' > 100.
- q: Bagaimana menguji security predicate sebelum pengguna melihat dataset?
  a: Login sebagai pengguna dari jenis berbeda, misalnya sales, manajer, dan orang tanpa record, lalu bandingkan jumlah baris mereka dengan Salesforce.
snippets:
- title: Predicate yang sama di dua tempat
  lang: text
  code: |
    On the dataset's edit page:
    'OwnerId' == "$User.Id"

    Inside dataflow JSON:
    "rowLevelSecurityFilter": "'OwnerId' == \"$User.Id\""
- title: Dua kondisi dengan tanda kurung
  lang: text
  code: '(''Amount'' > 4000 || ''StageName'' == "Closed Won") && ''Region'' == "EMEA"

    '
links:
- title: 'Salesforce: panduan keamanan Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Predicate itu pendek, dan satu karakter yang hilang merusaknya. Ini aturan yang paling penting:

- Nama field ditulis dalam **kutip tunggal**, nilai teks dalam **kutip ganda**.
- Beri **spasi** di tiap sisi `==`, `>`, `&&`, dan `||`.
- Seluruh ekspresi **peka huruf besar kecil**: nama field dan nilai.
- Panjangnya paling banyak 5.000 karakter.
- Apostrof di dalam nama butuh backslash di depannya.

Saat menulis predicate di JSON dataflow, ia berada di dalam teks yang sudah memakai kutip ganda. Kutip di dalamnya butuh backslash di sana. Di halaman edit dataset tidak, jadi baris yang disalin dari satu tempat ke tempat lain harus diubah.

Kesalahan tidak selalu dilaporkan saat disimpan. Pengguna bisa jadi yang pertama menemuinya, sebagai error di setiap chart. Jadi buka lens pada dataset segera setelah tiap perubahan.

Daftar lengkap operator ada di akhir panduan keamanan Salesforce.
