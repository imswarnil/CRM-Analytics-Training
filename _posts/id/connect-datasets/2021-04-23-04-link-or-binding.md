---
title: Tautkan ke dashboard atau pakai binding?
description: Connect Data Sources gagal saat sebuah field hanya ada di satu dataset. Tautkan ke dashboard kedua untuk detail, atau tulis binding kalau harus tetap di sana.
lang: id
section: connect-datasets
number: 4
slug: link-or-binding
nav: Link atau binding
icon: git-branch
permalink: "/id/connect-datasets/link-or-binding/"
video: ohWr_sTvH3c
start: 511.9
end: 674.7
moments:
- at: 511
  label: Saat koneksi tidak cukup
- at: 528
  label: Tanyakan dashboard ini tentang apa
- at: 541
  label: Tambahkan link ke dashboard produk
- at: 576
  label: Field harus ada di kedua dataset
- at: 603
  label: Binding adalah cara lanjutan
- at: 642
  label: Dashboard mana yang menjawab pertanyaan
questions:
- q: Kapan Anda memakai binding, bukan Connect Data Sources?
  a: Saat interaksinya lebih dari sekadar mencocokkan field yang sama di dua dataset. Contohnya mengubah pengelompokan atau measure, atau memakai hasil satu query sebagai filter di query lain.
- q: Mengapa klik pada product family tidak bisa memfilter chart opportunity lewat koneksi?
  a: Product family milik baris produk, bukan milik opportunity. Dataset opportunity tidak punya field itu, jadi tidak ada yang bisa dicocokkan.
- q: Apa biaya memakai banyak binding?
  a: Binding ada di kode dashboard, jadi admin tidak mudah melihat atau mengubahnya, dan query yang diganti namanya bisa merusaknya. Pakai pengaturan standar atau link kalau sudah cukup.
snippets:
- title: Filter satu query berdasarkan pilihan di query lain
  lang: saql
  code: |
    q = load "OpportunityProducts";
    q = filter q by {{column(Industry_1.selection, ["Industry"]).asEquality("Account.Industry")}};
    q = group q by 'Product_Family';
    q = foreach q generate 'Product_Family' as 'Product_Family', sum('TotalPrice') as 'Total';
    q = order q by 'Total' desc;
---
Koneksi sejauh ini berjalan satu arah: pilih field opportunity dan produk mengikuti. Lalu seorang pengguna ingin sebaliknya, mengklik product family dan memfilter semua yang lain. **Connect Data Sources** tidak bisa, karena dataset opportunity tidak punya product family. Produk adalah tingkat yang lebih rinci daripada opportunity.

Anda punya dua pilihan.

**Tautkan ke dashboard lain.** Tambahkan widget link bernama Go to products, dan arahkan ke dashboard yang dibangun di atas dataset produk. Dataset itu juga punya industri, negara bagian, dan nama, jadi semua chart-nya saling memfilter. Admin bisa merawatnya tanpa kode.

**Tulis binding.** Binding meneruskan pilihan atau hasil dari satu query ke query lain. Ia bisa mengerjakan ini, tetapi harus ada orang yang memahami dan merawatnya.

Tanyakan dashboard ini tentang apa. Kalau pertanyaannya berawal dari produk, tempatnya di dashboard produk. Pilih link dulu, dan pakai binding hanya kalau pengguna benar-benar harus tetap di satu halaman.
