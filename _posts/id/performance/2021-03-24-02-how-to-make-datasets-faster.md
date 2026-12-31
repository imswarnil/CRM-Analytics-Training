---
title: Buat dataset lebih cepat di-query
description: Kerjakan bagian berat saat data dimuat, bukan saat dashboard dibuka. Buat field flag, buang desimal yang tak perlu, dan uji dengan data realistis.
lang: id
section: performance
number: 2
slug: how-to-make-datasets-faster
nav: Dataset lebih cepat
icon: database-zap
permalink: "/id/performance/how-to-make-datasets-faster/"
video: 7GnANeEAS60
start: 169.6
end: 270.8
moments:
- at: 169
  label: Urutan group di SAQL
- at: 182
  label: Desimal lebih sedikit
- at: 196
  label: Mengapa sampel sandbox bisa menyesatkan
- at: 244
  label: Buat flag saat data dimuat
- at: 262
  label: Field bersama untuk data terhubung
questions:
- q: Apa itu cardinality dan mengapa penting untuk kecepatan?
  a: Jumlah nilai berbeda dalam sebuah field. Mengelompokkan berdasarkan field dengan sejuta nilai, seperti ID record, jauh lebih berat daripada berdasarkan field dengan sepuluh.
- q: Dashboard cepat di sandbox tetapi lambat di produksi. Mengapa?
  a: Sandbox biasanya punya baris lebih sedikit dan nilai kurang beragam. Uji dengan volume data dan campuran nilai yang mendekati produksi.
snippets:
- title: Sebuah flag untuk dipakai filter
  lang: saql
  code: |
    case
      when 'Amount' >= 100000 && 'DaysOpen' > 90 then "Yes"
      else "No"
    end
links:
- title: 'Trailhead: pelajari lapisan data'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
Pekerjaan yang dilakukan sekali, saat data dimuat, tidak diulang untuk tiap pengguna.

**Buat flag sejak awal.** Kalau sebuah chart memeriksa empat kondisi untuk mencari deal berisiko, lakukan pemeriksaan itu di recipe atau dataflow dan simpan jawabannya sebagai "Yes" atau "No". Dashboard lalu memfilter satu field, dan semua chart memakai aturan yang sama.

**Buang desimal.** Umur dalam hari tidak butuh desimal.

**Perhatikan urutan group.** Pada SAQL yang berat, kelompokkan dulu berdasarkan field dengan nilai berbeda terbanyak, lalu urutkan hasilnya sesuai keinginan.

**Tambahkan field bersama.** Wilayah, pemilik, atau akun di setiap dataset memungkinkan Anda menghubungkannya tanpa binding.

Kesalahan yang harus dihindari adalah menguji dengan sampel yang gampang. Kalau Anda menyalin sejuta baris dan semuanya dari satu negara bagian, chart per negara bagian terlihat sangat cepat. Produksi punya semua negara bagian dan banyak nilai lain. Salin sampel dengan campuran yang sama seperti data sebenarnya.
