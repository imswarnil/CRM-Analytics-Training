---
title: Peringatan strong predictor dan duplikat
nav: Prediktor dan duplikat
description: 'Dua peringatan butuh keputusan: kolom yang terlalu baik memprediksi outcome, dan dua kolom yang menyatakan hal sama. Cara memeriksa dan bertindak.'
lang: id
section: stories
number: 12
slug: what-to-do-with-duplicate-alerts
icon: copy
permalink: "/id/stories/what-to-do-with-duplicate-alerts/"
video: N1Z7GYS16Ug
start: 492.3
end: 716.6
moments:
- at: 492
  label: Kolom yang tahu terlalu banyak
- at: 512
  label: 'Contoh: alasan churn'
- at: 525
  label: 35% untuk kota bukan masalah
- at: 582
  label: Tandai kolom sensitif
- at: 609
  label: Promosi dan diskon bergerak bersama
- at: 689
  label: Simpan satu atau keduanya?
questions:
- q: Peringatan strong predictor menunjukkan 99% untuk satu kolom. Apa yang Anda curigai?
  a: Data leakage. Kolom itu mungkin diisi setelah hasilnya diketahui, atau dihitung darinya, jadi akan kosong saat Anda butuh prediksi sungguhan.
- q: Bagaimana dua kolom bisa jadi duplikat di data bisnis?
  a: Sering karena sebuah aturan, misalnya setiap kupon berdiskon 10%. Bisa juga kode dan namanya, atau nilai yang dihitung dari kolom lain.
---
**Strongest predictor.** Peringatan ini menyatakan satu kolom saja memberi tahu banyak soal hasil. Bayangkan model churn dengan alasan churn di dalamnya. Alasan itu hanya ada untuk pelanggan yang sudah pergi, jadi kolomnya membocorkan jawaban dan harus dibuang.

Di sini peringatannya soal kota, dengan 35%. Kota diketahui sebelum penjualan, dan 35% tidak mendekati kepastian. Jadi tidak ada kebocoran. Buang sebagai uji kalau mau, dan bandingkan kedua versi.

**Duplikat.** Peringatan ini menyatakan promosi dan diskon berperilaku sama. Mungkin setiap kupon datang dengan diskon 10%. Model lalu tidak bisa tahu yang mana dari keduanya yang membuat perbedaan.

Tanyakan bisnis apakah ada aturan:

- **Ya, selalu pasangan yang sama.** Simpan satu kolom.
- **Tidak, kebetulan saja.** Simpan keduanya, dan bandingkan kualitas model dengan dan tanpanya.

Peringatan adalah pertanyaan, bukan perintah. Alatnya melihat angka yang bergerak bersama, tetapi tidak tahu mengapa.
