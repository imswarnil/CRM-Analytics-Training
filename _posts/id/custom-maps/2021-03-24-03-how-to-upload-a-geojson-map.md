---
title: Unggah peta GeoJSON ke sebuah chart
nav: Unggah file GeoJSON
description: Tambahkan file GeoJSON sebagai tipe peta kustom di panel format chart, bingkai area yang perlu, dan atasi tanda plus yang hilang atau bentuk kosong.
lang: id
section: custom-maps
number: 3
slug: how-to-upload-a-geojson-map
icon: upload
permalink: "/id/custom-maps/how-to-upload-a-geojson-map/"
video: vE_KkxSHG7I
start: 265.8
end: 534.2
moments:
- at: 265
  label: Kelompokkan upah per kode pos
- at: 298
  label: Buka format peta
- at: 326
  label: 'Tidak ada tanda plus: periksa izin'
- at: 353
  label: id harus cocok dengan data
- at: 404
  label: Zoom ke area yang diperlukan
- at: 459
  label: Langkahnya sekali lagi
questions:
- q: Peta kustom menggambar bentuknya, tetapi tidak ada nilai yang muncul. Apa yang diperiksa?
  a: Periksa bahwa tiap feature di GeoJSON punya id di sebelah "type", bukan hanya di dalam "properties", dan bahwa nilai id sama dengan field yang dipakai untuk mengelompokkan.
- q: Seorang pengguna tidak melihat tombol untuk menambah peta kustom. Mengapa?
  a: Izin untuk peta kustom tidak ada di permission set-nya. Bandingkan dengan permission set pengguna yang bisa melihat tombol itu.
snippets:
- title: 'Bentuk yang bisa dicocokkan CRM Analytics: id di tingkat atas'
  lang: json
  code: |
    {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "id": "90012",
          "properties": { "name": "90012" },
          "geometry": {
            "type": "Polygon",
            "coordinates": [[
              [-118.25, 34.05],
              [-118.23, 34.05],
              [-118.23, 34.07],
              [-118.25, 34.07],
              [-118.25, 34.05]
            ]]
          }
        }
      ]
    }
---
Anda bisa melakukannya di lens atau langsung di dashboard. Langkahnya sama.

1. Jelajahi dataset. Ambil jumlah upah dan kelompokkan per kode pos.
2. Ubah tipe chart menjadi peta.
3. Buka panel format dan masuk ke bagian **Map**.
4. Tekan tanda plus di sebelah tipe peta, lalu pilih file GeoJSON.
5. Beri peta nama dan label.
6. Zoom ke bagian yang ingin ditampilkan, lalu tekan **Done**.
7. Simpan lens-nya atau klip ke dashboard.

Kalau tidak ada tanda plus, permission set Anda tidak mencakup peta kustom.

Kesalahan paling umum adalah peta kosong: bentuknya muncul tanpa warna. CRM Analytics membandingkan nilai group dengan `id` tiap bentuk. `id` itu harus berada di tingkat atas feature. Banyak file dari web menyimpannya di dalam `properties`, lalu tidak ada yang cocok, jadi pindahkan ke atas sebelum mengunggah.
