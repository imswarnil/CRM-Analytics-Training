---
title: 'Accuracy, precision, recall: atur threshold yang tepat'
nav: Precision dan recall
description: Skor menjadi ya atau tidak hanya dengan threshold. Pelajari bagaimana accuracy, precision, dan recall berubah, dan mana yang cocok untuk kasus Anda.
lang: id
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/id/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: Tiga metrik untuk difokuskan
- at: 156
  label: Threshold mengubah skor jadi ya atau tidak
- at: 169
  label: Confusion matrix
- at: 196
  label: 'Precision: jangan buang uang'
- at: 261
  label: 'Recall: jangan lewatkan kemenangan'
questions:
- q: Kapan precision lebih penting daripada recall?
  a: Saat ya yang salah itu mahal, seperti hadiah mahal atau kunjungan. Saat ya yang terlewat lebih buruk, seperti penipuan atau pelanggan yang hampir pergi, Anda ingin recall tinggi.
- q: Apa yang terjadi pada precision dan recall saat threshold dinaikkan?
  a: Recall turun atau tetap, karena lebih sedikit record ditandai ya. Precision biasanya naik, karena hanya yang paling pasti yang tersisa.
- q: Mengapa accuracy 95% bisa jadi hasil buruk?
  a: Kalau hanya 5% pelanggan yang pergi, model yang selalu menjawab "bertahan" akurat 95% dan tidak menemukan siapa pun. Periksa juga recall dan precision pada grup langka.
snippets:
- title: Formulanya
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: 'Trailhead: evaluasi sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 'Einstein Discovery: seberapa bagus model saya?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Model memberi skor antara 0 dan 1. Untuk bertindak, Anda butuh ya atau tidak, jadi Anda memilih threshold. Semua di atasnya adalah ya.

Confusion matrix lalu menghitung empat kasus: ya yang benar, tidak yang benar, ya yang salah, dan tidak yang salah. Tiga metrik berasal darinya.

- **Accuracy** adalah porsi semua jawaban yang benar. Di contoh, threshold 0,56 memberi sekitar 74%.
- **Precision** bertanya berapa dari jawaban ya Anda yang benar. Atur threshold sangat tinggi dan hampir setiap pilihan bagus, tetapi Anda hanya memilih lima deal. Ini cocok untuk campaign mahal.
- **Recall** bertanya berapa kemenangan nyata yang Anda temukan. Atur threshold rendah dan Anda menangkap hampir semuanya, dan tetap membuang deal tanpa harapan.

Tidak ada pengaturan terbaik untuk semua orang. Tim sales yang dibayar komisi tidak akan menerima daftar lima deal. Tanyakan mana yang lebih mahal, ya yang salah atau ya yang terlewat, sebelum memilih.

F1, F2, dan F0.5 menggabungkan precision dan recall dalam satu angka, dengan bobot berbeda.
