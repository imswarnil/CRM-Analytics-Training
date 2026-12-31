---
title: Apa yang terjadi saat field hilang dalam prediksi
nav: Nilai field hilang
description: Anda tetap mendapat skor saat nilai hilang, tetapi kurang andal. Lihat cara memakai field dari record induk dan mengapa setiap field perlu dipetakan.
lang: id
section: deploy-predictions
number: 13
slug: what-happens-when-fields-are-missing
icon: unlink
permalink: "/id/deploy-predictions/what-happens-when-fields-are-missing/"
video: rrJG90wzjqw
start: 27.5
end: 135.0
moments:
- at: 27
  label: Dua cara pakai berikutnya
- at: 39
  label: Beberapa model, satu prediksi
- at: 55
  label: Pakai field dari record induk
- at: 69
  label: Skor tanpa semua nilai
- at: 113
  label: Di mana panahnya
questions:
- q: Bagaimana Anda bisa melihat bahwa prediksi dibuat tanpa sebagian field?
  a: Di respons API, import warnings mendaftar kolom yang hilang. Di prediksi di Model Manager, peringatan juga menunjuk kolom yang tidak terisi.
- q: Model opportunity butuh industri akun. Apakah Anda menyalin field ke opportunity?
  a: Tidak. Di field mapping Anda bisa pergi dari opportunity ke akun induknya dan memilih industri di sana.
---
Anda sudah memakai prediksi di record page. Berikutnya dataset dan API. Sebelum itu, satu aturan berlaku untuk ketiganya: prediksi hanya sebaik nilai yang diterimanya.

Bayangkan Anda bertanya ke rekan berapa yang akan Anda jual. Anda memberi tahu kota dan produk, tetapi tidak bulan atau diskonnya. Ia tetap memberi angka. Hanya saja lebih lemah. Einstein Discovery berperilaku sama. Ia tidak berhenti dengan error, jadi mungkin tidak ada yang menyadari.

Untuk menghindarinya:

- Petakan setiap kolom model ke field.
- Pakai field dari record terkait. Di layar mapping, panah kecil di sebelah field membuka objek induk. Dari opportunity Anda bisa mencapai akun dan field-nya.
- Ambil nilai yang tidak ada di Salesforce dari dataset tambahan.

Kalau Anda punya beberapa model di bawah satu prediksi, periksa ini untuk masing-masing. Mereka bisa memakai kolom berbeda.
