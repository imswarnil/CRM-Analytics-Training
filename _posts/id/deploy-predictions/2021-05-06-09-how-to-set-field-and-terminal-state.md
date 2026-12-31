---
title: Prediction field, terminal state, actionable variables
nav: Field dan end state
description: 'Langkah akhir wizard: simpan skor di field, nyatakan kapan record selesai, atur segment, dan pilih field yang bisa diubah pengguna.'
lang: id
section: deploy-predictions
number: 9
slug: how-to-set-field-and-terminal-state
icon: flag
permalink: "/id/deploy-predictions/how-to-set-field-and-terminal-state/"
video: yS1hQtdjGr4
start: 1702.1
end: 1917.0
moments:
- at: 1702
  label: Buat field untuk skor
- at: 1746
  label: Nyatakan kapan record selesai
- at: 1771
  label: 'Di sini: jumlahnya terisi'
- at: 1795
  label: 'Untuk deal: ditutup'
- at: 1819
  label: Satu segment per model
- at: 1857
  label: Field yang bisa diubah pengguna
questions:
- q: Mengapa menyimpan prediksi di field kalau halaman sudah menampilkannya?
  a: Report, list view, dan otomasi butuh nilai tersimpan. Anda juga membutuhkannya untuk membandingkan prediksi dengan hasil nyata nanti.
- q: Terminal state apa yang Anda atur untuk prediksi waktu penyelesaian case?
  a: Case ditutup. Sejak itu waktu nyatanya diketahui, jadi tidak ada yang diprediksi dan kedua nilai bisa dibandingkan.
---
Empat pilihan tersisa di wizard.

**Prediction field.** Custom field pada objek yang menampung skor. Beri nama yang dimengerti pengguna, seperti Predicted Quantity.

**Terminal state.** Aturan ini menyatakan kapan record selesai. Untuk Daily Sales: jumlahnya nol atau lebih, berarti seseorang sudah mengisinya. Untuk opportunity: sudah ditutup. Sejak itu tidak perlu prediksi baru, dan skor tersimpan bisa dibandingkan dengan yang terjadi.

**Segments.** Dengan satu model, lewati ini. Dengan dua, masing-masing mendapat filter, supaya setiap record pergi ke yang benar.

**Actionable variables.** Pilih field yang bisa dipengaruhi pengguna. Manajer bisa mengubah diskon dan promosi, tetapi tidak bisa memindahkan toko ke kota lain. Kalau Anda memilih city, kartunya memberi saran konyol.

Tinjau pengaturannya dan klik **Deploy**. Label di wizard hari ini sedikit berbeda dari video, jadi baca tiap langkah sebelum mengklik Next.
