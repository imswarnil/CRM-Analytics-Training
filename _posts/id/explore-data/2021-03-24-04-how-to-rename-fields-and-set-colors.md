---
title: Ganti nama field dataset dan atur warna di lens
nav: Label, warna, kolom
description: Pakai panel Fields untuk mengganti nama field, memilih kolom tabel default, dan memberi warna tetap, supaya chart baru langsung punya pengaturan yang tepat.
lang: id
section: explore-data
number: 4
slug: how-to-rename-fields-and-set-colors
icon: tags
permalink: "/id/explore-data/how-to-rename-fields-and-set-colors/"
video: G3NLtd5A1VM
start: 462.8
end: 736.4
moments:
- at: 462
  label: Apa yang diubah panel Fields
- at: 505
  label: Perubahan yang perlu dibuat
- at: 545
  label: Atur kolom default
- at: 587
  label: Ganti nama dimension
- at: 640
  label: Beri nilai warnanya sendiri
- at: 682
  label: Jangan ganti nama nilai di sini
questions:
- q: Bagaimana mengubah label field untuk semua chart baru sekaligus?
  a: Buka dataset di lens, pilih Fields, edit labelnya, dan simpan. Label disimpan bersama dataset, jadi chart baru dan pembuat lain juga mendapatkannya.
- q: Pengguna ingin nilai Customer terbaca Client. Di mana Anda mengubahnya?
  a: Di recipe, sebagai field baru atau yang diubah. Label baru di panel Fields hanya mengubah tampilan, jadi filter dan SAQL tetap memakai Customer dan orang jadi bingung.
---
Dataset baru punya label seperti `AccountId.Name`. Panel **Fields** di lens memungkinkan Anda memperbaikinya untuk semua orang, karena pengaturannya milik dataset, bukan milik chart Anda.

Tiga perubahan layak langsung dikerjakan:

1. **Kolom default.** Pilih empat atau lima field yang diinginkan orang di values table, misalnya akun, opportunity, pemilik, dan amount.
2. **Label.** Ubah `AccountId.Name` menjadi "Account Name" dan `OwnerId.Name` menjadi "Rep Name".
3. **Warna.** Buka sebuah dimension, edit nilainya, dan beri tiap nilai penting warna tetap. "Customer" lalu berwarna hijau yang sama di setiap chart.

Anda butuh izin mengedit dataset untuk ini.

Layar yang sama juga memungkinkan Anda mengganti nama nilai, misalnya Customer menjadi Client. Hindari. Datanya tetap menyimpan kata lama, jadi filter atau query masih menyebut Customer sementara chart menyebut Client. Ubah nilai di recipe.

Lakukan semua ini sekali, sebelum dashboard pertama. Kalau belakangan, Anda harus membereskannya chart demi chart.
