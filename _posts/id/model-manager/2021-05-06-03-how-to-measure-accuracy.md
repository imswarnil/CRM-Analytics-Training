---
title: 'App Einstein Accuracy Analytics: prediksi vs nyata'
nav: App akurasi
description: Buat app akurasi dari Model Manager untuk membandingkan hasil prediksi dan nyata. Lihat apa yang harus siap dulu dan mengapa tim melupakannya.
lang: id
section: model-manager
number: 3
slug: how-to-measure-accuracy
icon: gauge
permalink: "/id/model-manager/how-to-measure-accuracy/"
video: CMAFDfxLQLc
start: 298.4
end: 450.2
moments:
- at: 298
  label: Kapan Analyze Accuracy muncul
- at: 313
  label: App membangun dashboard
- at: 341
  label: Cari halaman bantuan
- at: 392
  label: Rencanakan setelah go-live
questions:
- q: Apa yang harus ada sebelum Anda bisa membuat app akurasi?
  a: Model aktif, record yang sudah diberi skor, field model dipetakan ke objek Salesforce, dan permission untuk membuat app. Anda juga butuh terminal state, atau tidak ada yang dibandingkan.
- q: Bagaimana memutuskan bahwa model perlu dilatih ulang?
  a: Sepakati akurasi minimum sebelum go-live dan pantau trennya. Satu minggu lemah bisa kebetulan, tetapi penurunan terus-menerus, atau banyak nilai yang tidak pernah dilihat model, berarti waktunya melatih ulang.
links:
- title: Mengelola model Einstein Discovery di lapangan
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
**Analyze Accuracy** membangun app analytics dari template. Dashboard-nya membandingkan field prediksi dengan field aktual untuk record yang sudah mencapai terminal state.

Kalau Anda tidak melihat opsinya, periksa poin ini:

1. Prediksi punya model aktif.
2. Minimal satu record sudah diberi skor.
3. Field model dipetakan ke objek Salesforce.
4. Anda punya permission untuk membuat app.

Petunjuknya tersimpan dalam di Salesforce Help. Cari "Accuracy Analytics App" di sana daripada menelusuri menu, karena menunya sudah berubah sejak video.

Rencana proyek sering melewatkan bagian ini. Tim menghabiskan waktu pada kualitas model sebelum launch, lalu tidak ada yang memeriksa skor sesudahnya. Masukkan pemeriksaan bulanan ke rencana dan beri pemiliknya. Admin analytics bisa mengerjakannya, karena data scoring dan dashboard sudah ada di platform yang sama.
