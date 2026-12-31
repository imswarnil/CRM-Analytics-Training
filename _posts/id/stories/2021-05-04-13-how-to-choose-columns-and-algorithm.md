---
title: Pilih kolom dan algoritma untuk model
nav: Kolom dan algoritma
description: Cara kerja pemilihan kolom otomatis pada dataset lebar, cara meninjau kolom bersama ahli bisnis, dan kapan mengubah algoritma model.
lang: id
section: stories
number: 13
slug: how-to-choose-columns-and-algorithm
icon: list-checks
permalink: "/id/stories/how-to-choose-columns-and-algorithm/"
video: N1Z7GYS16Ug
start: 716.4
end: 895.4
moments:
- at: 716
  label: Pemilihan otomatis atau manual
- at: 733
  label: Lebih dari 50 kolom
- at: 748
  label: Tinjau tiap kolom dengan ahli
- at: 775
  label: Kolom yang hampir kosong
- at: 817
  label: Angka butuh regresi
- at: 858
  label: Biarkan algoritma berkompetisi
questions:
- q: Apa yang dilakukan model tournament di Einstein Discovery?
  a: Melatih model dengan beberapa algoritma dan mempertahankan yang kinerjanya terbaik. Butuh waktu lebih lama daripada melatih dengan satu algoritma.
- q: Mengapa mungkin mempertahankan model linear saat model tree sedikit lebih baik?
  a: Model linear lebih mudah dijelaskan, karena tiap nilai punya efek jelas. Kalau kenaikannya kecil, pengguna mungkin lebih percaya dan memakai model sederhana.
- q: Apa yang Anda tanyakan ke ahli bisnis soal tiap kolom?
  a: Apa artinya, siapa mengisi dan kapan, dan seberapa sering kosong. Kolom yang baru diisi setelah hasil diketahui tidak bisa dipakai.
---
Layar pengaturan mendaftar semua kolom. Kalau dataset punya lebih dari 50, pilihan otomatis di video mempertahankan maksimal 50, dan sisanya abu-abu. Daftar batas Salesforce saat ini tidak menyebut maksimum, jadi lihat apa yang ditampilkan layar Anda. Anda bisa menyalakan atau mematikan kolom sendiri.

Jangan lakukan sendirian. Jadwalkan panggilan dengan orang yang paham prosesnya dan telusuri daftarnya. Apa arti kolomnya? Apakah selalu terisi? Kolom diskon yang kosong di kebanyakan baris mengajarkan model sangat sedikit.

Anda mungkin melihat kolom prediksi tambahan di video. Ada karena dataset ini sudah pernah diberi skor. Anda tidak akan punya, dan ia tidak boleh menjadi input.

Algoritma juga diatur di sini. Outcome-nya angka, jadi alat mulai dengan model linear, disebut GLM. Anda bisa memilih yang berbasis tree, seperti GBM, XGBoost, atau random forest. Atau memulai tournament, yang mencoba semuanya dan lebih lama.

Mulai dengan default. Ubah hanya untuk alasan yang jelas.
