---
title: 'Sintaks binding: cara membacanya'
description: 'Baca binding CRM Analytics dari dalam ke luar: query sumber, selection atau result, baris, kolom, nilai default, dan format output.'
lang: id
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: Membaca binding
icon: scan-eye
permalink: "/id/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: Telusuri nilai dan formatnya
- at: 1039
  label: Dua kurung kurawal menandai binding
- at: 1059
  label: cell, column, atau row
- at: 1128
  label: Selection atau result
- at: 1194
  label: Default untuk pilihan kosong
- at: 1218
  label: Atau wajibkan pilihan
questions:
- q: Apa perbedaan selection binding dan result binding?
  a: Selection binding memakai apa yang diklik pengguna di sebuah query. Result binding memakai baris yang dikembalikan query, jadi tidak butuh klik.
- q: Apa arti 0 di cell(Stage_1.selection, 0, "StageName")?
  a: Itu indeks baris, dan hitungan mulai dari nol. Ia mengambil baris terpilih pertama.
- q: Bagaimana mencegah binding gagal saat tidak ada yang dipilih?
  a: Beri default dengan coalesce, atau atur query sumber ke single selection (required) supaya selalu ada nilai.
snippets:
- title: Satu nilai, dengan default
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: Tempat yang sama, selection atau result
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: Sintaks interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
Binding berada di antara dua pasang kurung kurawal. Terlihat sulit sampai Anda membacanya dari dalam ke luar.

1. **Query yang mana?** Nama pertama adalah ID query sumber, bukan labelnya.
2. **Selection atau result?** Dengan `.selection` ia menunggu klik. Dengan `.result` ia mengambil apa yang dikembalikan query, bahkan saat query itu tidak ada di widget mana pun.
3. **Seberapa banyak?** `cell` memberi satu nilai, `column` memberi nilai-nilai sebuah field, `row` memberi baris utuh.
4. **Yang mana?** Angkanya adalah baris, dihitung dari nol. Lalu nama field.
5. **Bagaimana kalau kosong?** `coalesce` memberi nilai pengganti.
6. **Dalam bentuk apa?** Bagian terakhir, seperti `asString()`, membentuk output untuk tempat tujuannya.

Kebanyakan kesalahan ada di poin 1 dan 6: label dipakai sebagai ID, atau bentuk yang salah.

Untuk menghindari nilai kosong tanpa kode tambahan, jadikan query sumber single selection yang wajib.
