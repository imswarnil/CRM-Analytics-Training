---
title: Buat dataset aktivitas dengan append
description: Salesforce menyimpan aktivitas di dua objek, Task dan Event. Baca keduanya, beri field yang sama, lalu append menjadi satu dataset aktivitas.
lang: id
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: Append task dan event
icon: list-plus
permalink: "/id/dataflows/how-to-combine-tasks-and-events/"
video: RMf50gmKnng
start: 427.1
end: 578.9
moments:
- at: 427
  label: Mengapa aktivitas butuh dua objek
- at: 457
  label: Pakai app sales sebagai contoh
- at: 484
  label: Temukan node event
- at: 512
  label: Task, lalu append
- at: 546
  label: Lima node yang dibutuhkan
questions:
- q: Bagaimana membuat satu dataset berisi semua aktivitas Salesforce?
  a: Baca Task dan Event dengan dua node digest, tambahkan field yang sepadan ke masing-masing, append, dan register hasilnya. Tambahkan field tipe supaya tetap bisa dibedakan.
- q: Dua sumber punya kolom berbeda. Apa yang dilakukan sebelum di-append?
  a: Beri keduanya nama dan tipe field yang sama, dan isi yang kurang dengan nilai tetap. Di dataflow Anda juga bisa mengizinkan disjoint schema, yang membiarkan nilai yang hilang kosong.
snippets:
- title: Append dua sumber
  lang: json
  code: |
    {
      "Append_Activities": {
        "action": "append",
        "parameters": {
          "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
        }
      }
    }
links:
- title: 'Salesforce Ben: gambaran transformasi dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
"Tampilkan semua aktivitas" adalah salah satu permintaan paling umum, dan tidak ada satu objek Activity untuk dibaca. Telepon dan to-do ada di Task. Rapat ada di Event. Anda harus menyatukannya.

Butuh lima node:

1. Baca Event.
2. Baca Task.
3. Tambahkan field ke Event.
4. Tambahkan field ke Task.
5. Append keduanya.

Langkah 3 dan 4 adalah pekerjaan utamanya. Kedua sisi harus punya kolom yang sama dengan nama yang sama. Tambahkan field yang berisi "Task" atau "Event", atau nanti tidak bisa dipisahkan. Setelah append, Anda bisa lookup pemiliknya, atau join hasilnya ke akun dan opportunity.

Anda tidak perlu menciptakannya sendiri. Buat app Sales Analytics dari template-nya, buka dataflow-nya, dan cari "event". Node-nya ada di sana dengan semua field, dan bisa Anda salin dari tampilan JSON. Ini layak dilakukan meskipun tidak ada yang akan memakai app-nya.
