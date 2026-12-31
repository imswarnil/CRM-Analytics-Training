---
title: Urutkan stage sesuai urutan Anda dengan recipe
nav: Urutan sortir kustom
description: Chart mengurutkan nama stage dari A ke Z. Taruh angka di depan tiap stage dengan formula case, dan funnel mengikuti proses penjualan Anda.
lang: id
section: recipes
number: 8
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: "/id/recipes/how-to-sort-stages-in-your-own-order/"
video: RwAjt3m4uBU
start: 1431.8
end: 1592.2
moments:
- at: 1431
  label: Mengapa A ke Z salah untuk stage
- at: 1465
  label: Buka custom formula
- at: 1479
  label: Tulis satu baris per stage
- at: 1529
  label: Else menangkap stage lainnya
- at: 1569
  label: Periksa kolom baru
questions:
- q: Bagaimana menampilkan stage penjualan sesuai urutan proses di chart?
  a: Buat field di recipe yang menaruh angka sebelum tiap nama stage, lalu kelompokkan dan urutkan berdasarkan field itu.
- q: Mengapa menulis 01 dan bukan 1 di depan nama stage?
  a: Field-nya teks, jadi diurutkan karakter demi karakter. Dengan sepuluh nilai atau lebih, "10" akan muncul sebelum "2". Dua digit mencegahnya.
snippets:
- title: Stage dengan angka di depan
  lang: text
  code: |
    case
      when StageName = 'Prospecting' then '01 - Prospecting'
      when StageName = 'Qualification' then '02 - Qualification'
      when StageName = 'Closed Won' then '03 - Closed Won'
      else '99 - Not mapped'
    end
---
Funnel seharusnya berjalan dari stage pertama ke terakhir. Chart tidak tahu proses penjualan Anda, jadi mengurutkan menurut huruf atau ukuran.

Solusinya field teks baru dengan posisi di depan nama: "01 - Prospecting", "02 - Qualification", dan seterusnya. Mengurutkan field itu dari A ke Z memberi urutan yang benar di mana saja.

1. Pilih kolom stage dan buka **Custom Formula**.
2. Tulis `case` dengan satu `when` untuk tiap stage. Pakai API name field, `StageName`, bukan labelnya.
3. Tambahkan `else` untuk apa pun yang tidak Anda daftarkan.
4. Atur tipe output ke teks, beri nama field, dan klik Apply.

Salin nama stage dari Salesforce Setup. Satu huruf berbeda membuat barisnya jatuh ke `else`.

Titik lemahnya perawatan. Kalau ada yang menambah stage tahun depan, ia masuk "Other" sampai Anda mengedit recipe. Pasang label yang jelas di sana, seperti "99 - Not mapped", supaya celahnya mudah terlihat.
