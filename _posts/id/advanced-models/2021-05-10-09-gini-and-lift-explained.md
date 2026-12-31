---
title: Cumulative capture rate, lift, dan Gini dijelaskan
nav: Gini dan lift
description: 'Baca chart cumulative capture: berapa kemenangan ada di deal berskor terbaik, cara menghitung lift, dan apa yang dibandingkan koefisien Gini.'
lang: id
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/id/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: Buka model metrics
- at: 26
  label: Baca chart capture rate
- at: 40
  label: Dari capture rate ke lift
- at: 66
  label: 80% kemenangan dari 60% deal
- at: 92
  label: Koefisien Gini
questions:
- q: 10% lead berskor teratas berisi 25% dari semua kemenangan. Berapa lift-nya?
  a: 2,5, yaitu 25% dibagi 10%. Lead dari grup itu 2,5 kali lebih mungkin menang daripada yang dipilih acak.
- q: Apa arti koefisien Gini 0?
  a: Model memeringkat record tidak lebih baik daripada kebetulan. Nilai 1 adalah peringkat sempurna, yang di data nyata biasanya berarti sebuah kolom membocorkan jawaban.
snippets:
- title: Lift dan capture rate
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: 'Einstein Discovery: seberapa bagus model saya?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 'Trailhead: evaluasi sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Saat beberapa story masuk akal, biarkan angka yang memilih. Buka menu di kanan atas story dan pilih model metrics.

Chart pertama adalah cumulative capture rate. Bayangkan semua deal diurutkan menurut skor, yang terbaik dulu. Chart menunjukkan porsi kemenangan nyata yang sudah Anda temukan setelah tiap langkah.

- 10% deal terbaik berisi 25% kemenangan. Bagi 25 dengan 10 dan Anda mendapat **lift** 2,5.
- 60% terbaik berisi hampir 80% kemenangan.

Baris kedua itu mudah dijelaskan ke manajer sales: lewati 40% deal terlemah dan Anda kehilangan sekitar seperlima kemenangan.

**Koefisien Gini** mengubah chart menjadi satu angka. Ia mengukur posisi model antara urutan acak dan urutan sempurna. Model yang berguna berada antara 0 dan 1, dan lebih tinggi lebih baik.

Gini hanya menilai urutan record. Ia tidak menyatakan skor mana yang dihitung ya. Untuk itu Anda butuh threshold.
