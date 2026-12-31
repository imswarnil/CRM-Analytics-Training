---
title: Beri label perubahan naik atau turun di recipe
nav: Naik atau turun
description: Bandingkan nilai dengan baris sebelumnya, beri label Up, Down, atau No change, dan tangani baris pertama yang tidak punya pembanding.
lang: id
section: recipes
number: 12
slug: how-to-label-a-change-up-or-down
icon: trending-up
permalink: "/id/recipes/how-to-label-a-change-up-or-down/"
video: spvKiA4n-w4
start: 926.1
end: 1136.2
moments:
- at: 926
  label: Selisih dari baris sebelumnya
- at: 966
  label: Case untuk naik atau turun
- at: 1019
  label: Perbaiki error pada nama field
- at: 1032
  label: Null mendapat label yang salah
- at: 1044
  label: Periksa null lebih dulu
- at: 1081
  label: Tambahkan output dan jalankan
questions:
- q: Mengapa pemeriksaan null harus paling awal di statement case?
  a: Kondisi benar pertama yang menang, dan perbandingan dengan null tidak pernah benar. Tanpa pemeriksaan itu, baris tersebut jatuh ke else dan mendapat label yang tidak benar.
- q: Bagaimana mencari opportunity yang amount-nya turun sejak snapshot terakhir?
  a: Bandingkan tiap amount dengan lag dari amount, dipartisi per opportunity dan diurutkan per tanggal. Simpan hasilnya sebagai field dan filter berdasarkan itu.
snippets:
- title: Beri label perubahan (Multiple row formula menyala)
  lang: text
  code: |
    case
      when lag(Amount) is null then 'N/A'
      when current(Amount) > lag(Amount) then 'Up'
      when current(Amount) < lag(Amount) then 'Down'
      else 'No change'
    end
---
Setelah bisa membaca baris sebelumnya, Anda bisa menyatakan apa yang terjadi: amount naik atau turun?

Pakai **Multiple row formula** lagi, dengan partisi dan urutan yang sama. Tulis `case` dengan pemeriksaan ini, dalam urutan ini:

1. Tidak ada baris sebelumnya: "N/A".
2. Amount sekarang lebih tinggi: "Up".
3. Amount sekarang lebih rendah: "Down".
4. Selain itu: "No change".

Pemeriksaan null harus pertama. Video melupakannya di awal, dan baris pertama tiap deal mendapat label padahal tidak ada yang bisa dibandingkan.

Hati-hati juga dengan arahnya. Formula di layar mengambil amount sebelumnya dikurangi yang sekarang. Kalau hasilnya di bawah nol, amount **naik**, tetapi video melabelinya turun. Membandingkan dua nilai secara langsung, seperti di snippet, lebih sulit salah.

Nama field di formula peka huruf besar kecil di sini, jadi "amount" sebagai ganti "Amount" memberi error. Pilih nama dari daftar.

Periksa tiga baris secara manual sebelum menjalankannya.
