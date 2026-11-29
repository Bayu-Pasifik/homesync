# STYLE — HomeSync

## 1. Arah visual
**Realistis, terang, dan hangat.** Ruang tamu modern minimalis-hangat di siang hari: sinar matahari lembut dari jendela, kayu terang, kain linen, tanaman, dan perangkat putih/grafit yang bersih. Kesan: **tenang, premium, nyaman, cerdas**.

Kata kunci: **realistis, terang, hangat, penuh detail, modern**.

**Hindari:** low-poly atau gaya kartun, latar gelap, vignette berat, fog tebal, bayangan hitam pekat, ruang kosong yang luas, warna datar tanpa material.

## 2. Palet warna (`src/styles/tokens.css`)
| Token | Hex | Pemakaian |
|---|---|---|
| `--bg` | `#F7F3EC` | Latar UI utama (putih hangat) |
| `--paper` | `#FFFFFF` | Kartu dan panel |
| `--ink` | `#22262B` | Teks utama |
| `--oak` | `#C9A27A` | Aksen hangat (kayu), garis dekoratif |
| `--sage` | `#8FB39A` | Aksen sekunder, status aman |
| `--accent` | `#2F7BF6` | Aksen teknologi, tombol, indikator realtime |
| `--amber` | `#F5B24A` | Lampu menyala, peringatan lembut |
| `--mist` | `#E7ECEF` | Garis, pembatas |

Aturan: UI selalu terang. Satu aksen dominan per layar; `--accent` hanya untuk elemen data/realtime dan tombol. Kontras teks minimal 4.5:1. Bayangan UI memakai warna hangat, bukan hitam.

## 3. Tipografi
- **Judul:** Manrope atau Sora, 600-700
- **Isi:** Inter, 400-500
- **Angka/metrik:** JetBrains Mono, 500
- Skala (rem): 0.75 / 0.875 / 1 / 1.25 / 2 / 3.5
- Judul bagian maksimal 4 kata, label huruf kapital kecil. Paragraf maksimal 3 baris di mobile.
- Google Fonts, `font-display: swap`, fallback `system-ui` / `ui-monospace`.

## 4. Loader
- Latar `--bg`. Di tengah: smart lock realistis (atau gambar 3D ringan) di pintu kayu terang, dengan **ring progress** `--accent` mengitari tombol kunci.
- LED kecil di kunci berkedip hijau saat progress mendekati 100%, lalu berubah solid.
- Teks `Menyiapkan rumahmu...` dan persentase monospace.
- Transisi keluar: kamera menyatu ke scene 3D pintu (match cut), lalu fade.

## 5. Scroll to open
- Teks `SCROLL UNTUK MEMBUKA` huruf kapital kecil, letter-spacing lebar, berkedip halus.
- Ikon kunci/kartu akses dengan panah turun pelan. Tombol sekunder `Buka`.
- Pintu berdiri diam, cahaya hangat merembes dari celah.

## 6. Layout dan komponen
- Scene 3D penuh layar (pinned). UI melayang dan tidak menutupi perangkat yang dijelaskan.
- **Panel perangkat:** kartu `--paper` 92%, blur halus, radius 18 px, bayangan lembut hangat, di kiri/kanan (desktop) atau bawah (mobile).
- **Garis penunjuk:** tipis, warna `--accent`, tergambar dengan `stroke-dashoffset`.
- **HUD energi:** kartu kaca terang berisi angka monospace (watt, suhu, perangkat online), titik berkedip `--accent` untuk "live", chip "Data simulasi".
- **Progress rail:** titik per perangkat di sisi layar.
- **Tombol utama:** `--accent`, teks putih, radius pill, tinggi minimal 48 px. **WhatsApp:** `#25D366` hanya untuk CTA pesan.
- Bentuk dekoratif pastel (lingkaran, blob `--oak`/`--sage`) di balik panel agar halaman tidak polos.
- Padding horizontal 20 px (mobile), 56 px (desktop). Target sentuh minimal 44x44 px.

## 7. Gaya 3D (realistis)
- **Cahaya:** HDRI terang (interior siang dengan jendela besar), `HemisphereLight` lembut, satu directional light hangat dari jendela, tone mapping ACES, exposure 1.1-1.3. Tidak ada area yang jatuh ke hitam.
- **Material PBR:** kayu oak terang, linen/boucle untuk sofa, plester putih hangat, keramik, logam sikat, kaca. Roughness bervariasi, ada normal map halus. Perangkat: plastik matte putih, grafit, aksen logam, LED kecil emissive.
- **Lightmap ter-bake** untuk ruangan statis (AO + bayangan), hanya objek bergerak dan lampu yang dinamis.
- Bayangan lembut dan transparan (opacity 0.25-0.35), berwarna hangat.
- Kedalaman medan (depth of field) sangat ringan pada foreground; jangan mengaburkan objek utama.

## 7b. Kepadatan scene (anti-hollow)
Aturan: di layar mana pun, **minimal 60-70% area terisi objek atau detail**, tanpa ruang kosong lebih besar dari sekitar sepertiga layar.

Tiga lapisan kedalaman:
1. **Depan:** daun tanaman, ujung sofa, vas, buku, bergerak sedikit lebih cepat saat scroll.
2. **Tengah:** perangkat yang dijelaskan, meja kopi, sofa, karpet, rak TV.
3. **Belakang:** jendela dengan cahaya dan tirai, rak buku, lukisan, lampu lantai, tanaman besar, pintu ke ruang lain.

Dekorasi yang disarankan: tanaman (monstera, sansevieria), buku dan majalah, vas bunga, bantal, selimut, jam dinding, frame foto, cangkir kopi, remote, laptop di meja. Tiap bagian perangkat mendapat props tematik (bagian dapur/AC: gelas dingin, kipas tirai bergoyang).
- **Elemen melayang halus:** debu cahaya di berkas sinar jendela, bayangan daun yang bergoyang.
- Saat satu perangkat disorot, sekitarnya tetap terlihat jelas; fokus lewat kamera, glow tipis, dan label, bukan dengan meredupkan sekeliling.

## 8. Motion
- Easing: `power3.out` untuk masuk, `power2.inOut` untuk kamera dan pintu, `back.out(1.3)` untuk panel yang muncul.
- Kunci terbuka 0.5 s, pintu mengayun 1.2 s, lampu menyala dengan ramp 0.6 s.
- Panel masuk 0.5-0.8 s, stagger 0.07 s; angka metrik menghitung naik 0.6 s.
- Ambient maksimal 3-4 aktif per bagian: debu cahaya, tirai bergoyang halus, CCTV menyapu, robot penyedot.
- `prefers-reduced-motion`: matikan gerakan ambient, ganti kamera berjalan dengan fade.

## 9. Nada tulisan
- Bahasa Indonesia ramah dan profesional, kalimat pendek, minim jargon teknis.
- Fokus manfaat harian: hemat, aman, nyaman.
- Contoh judul: "Rumah yang mengerti kamu", "Lampu yang menyala sendiri", "Aman, bahkan saat kamu pergi".
- Angka dengan satuan: `24,5 °C`, `320 W`. Beri label "Data simulasi".
- Pesan WhatsApp otomatis: "Halo, saya tertarik dengan paket [nama paket] smart home untuk rumah [tipe/ukuran]. Bisa minta penawaran?"

## 10. Gaya kode
- TypeScript strict, komponen fungsional, hooks untuk scroll dan simulasi.
- Penamaan: komponen `PascalCase`, hook `useXxx`, data `kebab-case.json`, konstanta `UPPER_SNAKE`.
- Warna hanya dari CSS variables `tokens.css`. Komentar hanya untuk "kenapa".
- Prettier + ESLint sebelum commit. Commit: `feat:`, `fix:`, `chore:`.
