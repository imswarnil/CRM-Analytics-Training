---
title: Filter query SOQL dengan binding
description: Teruskan nilai yang dipilih di dashboard ke query SOQL live. Fungsi join menyusun list berkutip yang dibutuhkan klausa WHERE.
lang: id
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: Filter query SOQL
icon: plug-zap
permalink: "/id/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: Kenali step SOQL
- at: 885
  label: Klausa WHERE dengan binding
- at: 912
  label: Apa yang dikembalikan fungsi column
- at: 928
  label: join menambah kutip dan koma
- at: 966
  label: Data live dan dataset bisa berbeda
questions:
- q: Mengapa column dengan asObject tidak bekerja di dalam query SOQL?
  a: Query SOQL adalah teks dan butuh nilai dalam kutip tunggal dengan koma di antaranya. Fungsi join menyusun teks itu dari list.
- q: Query langsung menampilkan stage lebih sedikit daripada chart dataset di sebelahnya. Apakah itu bug?
  a: Tidak selalu. Query langsung membaca record live, dan dataset setua run terakhirnya. Sebuah stage bisa sudah berubah sejak itu.
snippets:
- title: Query SOQL yang mengikuti pilihan
  lang: json
  code: |
    "Live_Stages_1": {
      "type": "soql",
      "query": "SELECT StageName, SUM(Amount) total FROM Opportunity WHERE StageName IN ('{{join(column(Table_1.selection, [\"StageName\"]), \"','\").asString()}}') GROUP BY StageName",
      "strings": [],
      "numbers": ["total"],
      "groups": ["StageName"],
      "selectMode": "single"
    }
- title: Apa yang dilakukan join
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: Fungsi manipulasi data
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Query langsung pergi ke Salesforce, jadi teksnya harus SOQL yang benar. List dari binding bukan. Nilainya butuh kutip tunggal dan koma.

`join` mengerjakannya. Ia menerima list dan menaruh sebuah token di antara itemnya. Dengan `','` sebagai token, tiga stage menjadi satu teks dengan tanda kutip di antaranya. Anda mengetik sendiri kutip pertama dan terakhir, mengapit binding.

1. `column` mengumpulkan nama stage terpilih.
2. `join` menaruh token di antaranya.
3. `asString` menulis hasilnya ke query.

Kalau tidak ada yang dipilih, query tidak punya nilai yang berguna. Jadikan sumbernya pilihan wajib, atau tambahkan default.

Di contoh, tiga stage dipilih dan hanya dua yang kembali. Dataset lebih lama daripada record live. Beri tahu pengguna chart mana yang live, atau mereka akan melaporkan kesalahan.

Ada juga fungsi yang lebih baru, `asSQLWhere`, yang bisa menulis kondisi lengkap untuk SOQL.
