# PRD — HomeSync

**Versi:** 0.1 (draft) | **Status:** siap dikerjakan dengan Claude Code

## 1. Ringkasan
Landing page jasa instalasi smart home berupa satu ruang tamu 3D realistis. Pengunjung melihat loader berupa smart lock, membaca "Scroll to open", lalu scroll untuk membuka pintu. Rumah "menyala", dan tiap perangkat (lampu, sensor gerak, AC/termostat, CCTV, smart lock, speaker, robot penyedot) didekati dan dijelaskan dengan animasi serta data bergaya realtime. Ditutup dengan ringkasan paket dan CTA konsultasi lewat WhatsApp.

## 2. Latar belakang dan masalah
- Situs jasa smart home umumnya berisi foto produk dan daftar spesifikasi yang sulit dibayangkan manfaatnya.
- Calon pelanggan ingin tahu "apa yang berubah di rumah saya" dan "berapa biayanya".
- Penyedia jasa butuh halaman yang meyakinkan dan menghasilkan permintaan penawaran.

## 3. Tujuan
1. Menjelaskan 6-8 perangkat smart home secara visual dalam satu perjalanan scroll 12-14 layar.
2. Menumbuhkan kepercayaan lewat kesan realistis dan dashboard yang terasa hidup.
3. Mengarahkan pengunjung ke CTA (WhatsApp dengan pesan terisi sesuai paket).
4. Struktur mudah dipakai ulang untuk jasa instalasi lain (ganti `home.json`, model, dan warna).

## 3b. Prinsip visual
- **Realistis:** material PBR, HDRI terang, bayangan lembut. Bukan low-poly atau kartun.
- **Terang dan jelas:** tidak ada tema gelap.
- **Padat dan hidup:** ruangan penuh furnitur dan dekorasi, tiga lapisan kedalaman, tidak ada layar yang terasa kosong.

## 4. Non-tujuan (v1)
- Tidak mengontrol perangkat sungguhan, tidak ada login atau akun.
- Tidak ada e-commerce atau pembayaran. Tidak ada CMS dan tidak ada multi-bahasa.
- Tidak mengklaim spesifikasi merek tertentu tanpa izin dan verifikasi.

## 5. Pengguna
| Pengguna | Kebutuhan |
|---|---|
| **Pemilik rumah** (utama) | Memahami manfaat tiap perangkat dan paket dengan cepat dari HP |
| **Penyedia jasa instalasi** (klien) | Halaman premium yang menghasilkan prospek |
| **Pembuat situs** (Bayu) | Template yang bisa dijual ulang |

## 6. Storyboard (target 13 layar scroll)
| No | Fase | Kamera / animasi | Konten |
|---|---|---|---|
| 0 | **Loader** | Smart lock di pintu tertutup, ring progress terisi, lampu indikator berkedip | Persentase, "Menyiapkan rumahmu..." |
| 1 | **Scroll to open** | Pintu depan diam, cahaya hangat dari celah, teks berkedip halus + panah | "Scroll untuk membuka" |
| 2 | **Pintu terbuka** | Kunci terbuka (animasi), pintu mengayun, kamera masuk ke ruang tamu yang terang | Judul: "Rumah yang mengerti kamu" |
| 3 | **Pencahayaan pintar** | Zoom ke lampu, lampu menyala bertahap dan berganti suasana | Fungsi: jadwal, dimmer, adegan |
| 4 | **Sensor gerak** | Zoom ke sensor, area deteksi tergambar sebagai lingkaran halus | Fungsi: lampu otomatis, hemat energi |
| 5 | **AC dan termostat** | Zoom ke termostat, dial berputar, aliran udara dingin bergerak | Suhu simulasi turun menuju target |
| 6 | **Keamanan: CCTV** | Zoom ke kamera yang menyapu ruangan, notifikasi muncul | Fungsi: pantau dari HP, rekaman, notifikasi |
| 7 | **Smart lock** | Zoom ke kunci pintu, kunci terbuka lewat "ponsel" | Fungsi: kode akses, log masuk |
| 8 | **Hiburan: speaker** | Zoom ke speaker, gelombang suara halus bergerak | Fungsi: multi-room, suara pengingat |
| 9 | **Robot penyedot** | Robot menyusuri karpet, jalur terlihat | Fungsi: jadwal, peta ruangan |
| 10 | **Dashboard energi** | Kamera mundur, panel HUD menampilkan watt, suhu, perangkat online | Data simulasi berganti tiap detik |
| 11 | **Ringkasan** | Semua perangkat menyala serentak, kamera mengitari ruangan | Paket dan ringkasan manfaat |
| 12 | **CTA** | Pintu menutup halus, kamera keluar | Tombol WhatsApp, kontak |

Setiap perangkat (3-9) punya 3 momen: fokus, demo, keluar. Jeda ringan di antara: angka menghitung naik atau satu fakta singkat.

## 7. Fitur v1
### Must have
- **F1 Custom loader** (smart lock + ring progress), min 1,2 detik, berbasis progress asli.
- **F2 "Scroll to open"** dengan kunci scroll, tombol "Buka", dan animasi kunci + pintu.
- **F3 Bagian perangkat** dengan kamera, animasi demo, label, garis penunjuk, panel teks.
- **F4 Dashboard energi bergaya realtime** (HUD) dengan label "Data simulasi".
- **F5 Progress rail** dan lompat ke perangkat.
- **F6 Paket dan CTA WhatsApp** dengan pesan terisi.
- **F7 Fallback mobile** (kualitas dikurangi) dan **fallback tanpa WebGL** (galeri 2D bergulir dengan animasi CSS).

### Should have
- Pilihan "paket" (Basic, Plus, Premium) yang menampilkan perangkat berbeda menyala.
- Toggle suasana "siang/sore" (tetap terang dan hangat).
- Meta SEO, Open Graph, favicon.

### Could have
- Kalkulator estimasi biaya sederhana.
- Suara ambient dan klik halus (default mati).
- Mode "malam" hangat yang tetap terang dan terbaca (bukan gelap).

## 8. Struktur data (`home.json`)
```json
{
  "site": { "brand": "...", "tagline": "...", "whatsapp": "62812xxxxxxx" },
  "devices": [
    {
      "id": "lock",
      "node": "dev_lock_01",
      "clip": "lock_unlock",
      "range": [0.52, 0.60],
      "title": "Smart Lock",
      "text": "Buka pintu dengan kode atau ponsel, lengkap dengan catatan siapa yang masuk.",
      "metrics": [{ "key": "lockStatus", "label": "Status", "base": "Terkunci" }],
      "verified": false
    }
  ],
  "packages": [
    { "id": "basic", "name": "Basic", "price": "mulai Rp ...", "devices": ["lamp", "lock"] }
  ]
}
```

## 9. Persyaratan non-fungsional
- **Performa:** 60 fps desktop, minimal 30 fps HP menengah; scroll tetap halus.
- **Ukuran aset:** GLB total di bawah 8 MB, texture 1K-2K WebP/KTX2, JS bundle (gzip) di bawah 500 KB di luar three. Aset dimuat bertahap.
- **Kecerahan dan kepadatan:** tidak ada area hitam/abu gelap; area kosong di tiap layar tidak lebih dari sekitar sepertiga layar.
- **Kompatibilitas:** Chrome, Safari iOS 15+, Firefox, Edge terbaru; WebGL2 dengan fallback 2D.
- **Aksesibilitas:** kontras AA, `prefers-reduced-motion`, tombol "Buka" dan navigasi keyboard.
- **Legal:** lisensi semua aset tercatat di `docs/ASSETS.md`; kredit ditampilkan bila diwajibkan.
- **Kejujuran data:** angka simulasi diberi label; jangan menampilkan angka palsu sebagai fakta klien.
- **Deployment:** build statis di shared hosting.

## 10. Kriteria penerimaan
- [ ] Loader mengikuti progress asli dan tidak berkedip.
- [ ] Scroll terkunci di "Scroll to open", terbuka setelah animasi buka selesai; tombol "Buka" berfungsi.
- [ ] Tujuh perangkat masing-masing punya fokus, demo, label, dan panel yang sinkron dengan scroll (maju dan mundur).
- [ ] Tampilan realistis: material PBR, bukan warna datar; tidak terlihat kartun.
- [ ] Scene terang dan jelas di semua posisi scroll, diperiksa lewat screenshot di scroll 0, 0.25, 0.5, 0.75, 1.
- [ ] Tidak ada layar yang terasa kosong; ruangan terisi furnitur dan dekorasi.
- [ ] Mengganti `home.json` mengubah teks dan paket tanpa edit kode.
- [ ] Lolos uji di Android menengah dan iPhone; Lighthouse mobile: Performance minimal 70, Accessibility minimal 90.
- [ ] Semua aset eksternal tercatat lisensinya di `docs/ASSETS.md`.
- [ ] Build berhasil dan jalan setelah di-upload ke shared hosting.

## 11. Risiko dan mitigasi
| Risiko | Mitigasi |
|---|---|
| Realistis jadi terlalu berat untuk HP | Lightmap ter-bake, texture 1K, muat bertahap, kualitas turun di mobile |
| Scene terasa kosong atau gelap | Aturan di `STYLE.md` 7/7b, screenshot review tiap fase |
| Lisensi aset bermasalah | Catat di `ASSETS.md`, pakai CC0/CC-BY atau buat sendiri |
| Model perangkat bermerek menimbulkan klaim | Pakai bentuk generik tanpa logo merek |
| Kamera menembus furnitur | Titik kamera dicek manual, collision sederhana |
| Bug scroll lock di iOS | Uji awal di perangkat nyata, tombol "Buka" |

## 12. Milestone
1. **M1 Prototype:** ruangan inti + pintu + smart lock + loader + animasi buka.
2. **M2 Alpha:** tujuh perangkat, dashboard, konten placeholder.
3. **M3 Beta:** polish material dan cahaya, optimasi mobile, uji perangkat.
4. **M4 Rilis:** deploy dan dokumentasi template.
