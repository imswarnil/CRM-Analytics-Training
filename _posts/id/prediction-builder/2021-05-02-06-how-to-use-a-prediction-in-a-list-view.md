---
title: Aktifkan prediksi dan pakai di list view
description: Nyalakan prediksinya, tunggu skornya, lalu tambahkan field ke list view dan urutkan, supaya tim menghubungi pelanggan paling berisiko dulu.
lang: id
section: prediction-builder
number: 6
slug: how-to-use-a-prediction-in-a-list-view
nav: Aktifkan dan pakai skor
icon: list-ordered
permalink: "/id/prediction-builder/how-to-use-a-prediction-in-a-list-view/"
video: xnCiaQRCIX8
start: 653.4
end: 754.6
moments:
- at: 653
  label: Aktifkan prediksi
- at: 675
  label: Tunggu skor pertama
- at: 697
  label: Tambahkan skor ke list view
- at: 711
  label: Urutkan dan tentukan siapa dihubungi dulu
questions:
- q: Di mana Anda bisa memakai field prediksi setelah diaktifkan?
  a: 'Hampir di semua tempat custom field bekerja: list view, report, page layout, dan flow. Misalnya, flow bisa membuat task saat skornya di atas 80.'
- q: Bagaimana memeriksa bahwa prediksi berfungsi di dunia nyata?
  a: Tunggu sampai record yang diberi skor selesai, lalu bandingkan. Di report, kelompokkan per rentang skor dan lihat apakah skor tinggi benar-benar punya lebih banyak hasil ya.
- q: Anda mengaktifkan prediksi tetapi field-nya kosong. Apa yang diperiksa?
  a: Beri waktu dulu, karena scoring bisa butuh sampai satu jam. Lalu periksa bahwa record ada di segment dan bukan salah satu contoh, dan bahwa Anda punya akses ke field.
---
Saat scorecard terlihat benar, kembali ke Prediction Builder dan aktifkan prediksinya. Einstein sekarang mulai mengisi field di record terbuka Anda. Putaran pertama bisa butuh sampai satu jam, jadi field kosong tepat setelah diaktifkan itu normal.

Lalu taruh skornya di tempat orang sudah bekerja:

1. Buat list view invoice yang pending.
2. Tambahkan field prediksi sebagai kolom.
3. Urutkan dari tinggi ke rendah.

Pelanggan yang paling mungkin telat sekarang ada di atas, dan tim akun tahu siapa yang dihubungi dulu.

Beberapa hal yang perlu disepakati dengan tim:

- Skor berapa yang cukup tinggi untuk ditindaklanjuti.
- Apa tindakannya, seperti pengingat ramah atau telepon.
- Siapa yang melihat daftar, dan seberapa sering.

Beri tahu mereka bahwa angkanya probabilitas. Pelanggan berskor tinggi masih bisa membayar tepat waktu. Setelah beberapa minggu, bandingkan skor dengan yang benar-benar terjadi.
