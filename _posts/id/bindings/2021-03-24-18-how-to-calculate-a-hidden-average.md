---
title: 'Reference line dinamis: query tersembunyi untuk target'
description: Ganti target tetap 5 juta dengan rata-rata live. Buat query yang tidak ada di widget mana pun, jangan taruh di halaman, dan catat ID serta nama measure-nya.
lang: id
section: bindings
number: 18
slug: how-to-calculate-a-hidden-average
nav: Query target tersembunyi
icon: target
permalink: "/id/bindings/how-to-calculate-a-hidden-average/"
video: gGfPFYeHgh8
start: 1131.8
end: 1312.4
moments:
- at: 1131
  label: Target yang mengikuti pilihan
- at: 1181
  label: Dashboard mana yang dipakai
- at: 1232
  label: Buat query rata-rata
- at: 1271
  label: Periksa nama measure
- at: 1300
  label: Mengapa ini result binding
questions:
- q: Sebuah query tidak ada di widget mana pun. Bisakah widget lain tetap memakainya?
  a: Bisa. Ia berjalan bersama dashboard, dan result binding bisa memakai barisnya.
- q: Bagaimana mencari nama persis measure untuk binding?
  a: Buka tampilan SAQL query dan lihat alias setelah as. Rata-rata Amount biasanya avg_Amount.
snippets:
- title: Query di balik target
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate avg('Amount') as 'avg_Amount';
    q = limit q 2000;
links:
- title: Atur reference line dan label
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
Reference line dengan nilai tetap menyatakan hal yang sama untuk semua industri. Garis yang lebih baik menampilkan rata-rata dari apa yang sedang dipilih.

Anda butuh query yang menghitungnya:

1. Buat query pada dataset yang sama dengan chart. Faceting lalu menjaganya selaras dengan pilihan.
2. Pilih rata-rata amount, tanpa pengelompokan. Hasilnya satu baris.
3. Buka tampilan SAQL-nya dan catat nama measure, seperti `avg_Amount`.
4. Jangan taruh query di halaman.

Tidak ada yang bisa mengklik query yang tidak ada di halaman, jadi binding harus memakai `.result`.

Sekarang Anda juga bisa membuat reference line dinamis tanpa kode.
