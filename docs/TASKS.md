# TASKS — HomeSync

Kerjakan berurutan. Centang `[x]` setelah selesai dan diuji. Jangan lompat fase.

## Fase 0 — Persiapan
- [x] Tentukan 7 perangkat final (lampu, sensor gerak, AC/termostat, CCTV, smart lock, speaker, robot penyedot)
- [x] Tulis teks placeholder tiap perangkat + 3 paket (Basic, Plus, Premium)
- [x] Kumpulkan referensi gaya ruang tamu (terang, hangat, penuh detail)
- [x] Siapkan Blender + Blender MCP, uji dengan objek sederhana
- [x] Inisialisasi repo, salin `CLAUDE.md` dan folder `docs/`

## Fase 1 — Prototype ruangan dan pintu (M1)
- [x] Cari/siapkan aset (HDRI terang, texture kayu/plester/kain) dan catat di `docs/ASSETS.md`
- [x] Bangun `room_shell` (dinding, lantai, jendela, pintu depan) dengan material PBR
- [x] Tambahkan furnitur inti: sofa, meja kopi, karpet, rak TV, tanaman
- [x] Buat `dev_lock_01` + animasi `lock_unlock` dan `door_open`
- [x] Bake AO/lightmap ruangan, export GLB + Draco
- [x] Review: realistis? terang? tidak kosong? di bawah anggaran?
- [x] Simpan prompt Blender MCP yang berhasil di `docs/BLENDER_PROMPTS.md`

## Fase 1b — Kepadatan dan cahaya
- [x] Isi tiga lapisan kedalaman (depan, tengah, belakang) sesuai `STYLE.md` 7b
- [x] Atur cahaya jendela, HDRI, exposure, tone mapping
- [x] Screenshot scroll 0, 0.25, 0.5, 0.75, 1: pastikan terang dan terisi
- [ ] Cek ukuran dan uji cepat di HP

## Fase 2 — Setup proyek
- [x] Inisialisasi Vite + React + TypeScript
- [x] Pasang three, @react-three/fiber, drei, gsap, lenis
- [x] Buat `tokens.css` dari `STYLE.md`
- [x] Buat `home.json` + tipe TypeScript sesuai PRD
- [x] Konfigurasi Draco/KTX2 loader, tampilkan `room.glb` dengan HDRI

## Fase 3 — Loader dan "Scroll to open"
- [x] Loader smart lock dengan `useProgress` (ring progress, LED, min 1,2 detik)
- [x] Transisi loader ke scene (match cut)
- [x] State machine: loading -> ready -> opening -> exploring -> summary
- [x] Kunci scroll di `ready`, teks "Scroll untuk membuka" + tombol "Buka"
- [x] Mainkan `lock_unlock` + `door_open`, kamera masuk, buka kunci scroll

## Fase 4 — Perangkat dan scroll
- [x] Satu pin utama + master timeline GSAP (scrub) + Lenis
- [x] `CameraRig` di jalur kurva, titik kamera dicek agar tidak menembus furnitur
- [x] `DevicePanel` + `LeaderLine` dari `home.json`
- [x] Animasi perangkat dihubungkan ke rentang scroll (maju dan mundur)
- [x] Progress rail + lompat ke perangkat
- [x] Jeda ringan antar perangkat (angka naik / fakta singkat)

## Fase 5 — Model dan animasi lengkap (M2)
- [x] Buat/cari semua perangkat: lampu, sensor gerak, termostat/AC, CCTV, speaker, robot penyedot, hub
- [x] Animasi: `lamp_on_*`, `cctv_pan_loop`, `thermostat_dial`, `speaker_pulse_loop`, `vacuum_loop`, `curtain_open`
- [x] Efek cahaya (emissive/intensity) dikontrol di kode, bukan di Blender
- [x] Interface `DataSource` + simulator, `EnergyHud` dengan label "Data simulasi"
- [x] Ringkasan (semua perangkat menyala), paket, CTA WhatsApp
- [x] Muat aset bertahap (ruangan inti dulu, detail menyusul)

## Fase 6 — Mobile dan performa (M3)
- [x] `useIsMobile` + fallback: pixel ratio 1.5, bayangan real-time mati, partikel dikurangi
- [x] Texture dikompres (WebP/KTX2), total GLB di bawah 8 MB
- [ ] Uji scroll lock dan pin di Android dan iOS Safari
- [x] Fallback tanpa WebGL (galeri 2D bergulir)
- [x] Hormati `prefers-reduced-motion`
- [ ] Lighthouse mobile: Performance minimal 70, Accessibility minimal 90
- [ ] Review kecerahan dan kepadatan di HP dengan kecerahan layar rendah

## Fase 6b — Konten dan legal
- [ ] Ganti teks, paket, harga, dan kontak asli
- [x] Lengkapi `docs/ASSETS.md`: semua aset punya sumber dan lisensi
- [x] Halaman/section "Kredit" bila ada lisensi yang mewajibkan
- [x] Hapus logo dan merek dagang dari perangkat
- [x] Meta SEO, Open Graph, favicon

## Fase 7 — Deploy (M4)
- [x] `vite.config.ts` dengan `base: './'`
- [x] `.htaccess` (gzip/brotli, cache, MIME `.glb`)
- [ ] `npm run build`, upload isi `dist/` ke shared hosting
- [ ] Uji di domain asli (desktop + HP)
- [x] README singkat: cara ganti konten, model, dan sumber data

## Backlog (opsional)
- [ ] Pilihan paket yang mengganti perangkat menyala
- [ ] Toggle suasana siang/sore
- [ ] Kalkulator estimasi biaya
- [ ] Suara ambient dan klik halus (default mati)
- [ ] Sambung simulator ke API/WebSocket sungguhan

## Catatan kerja
<!-- Claude Code: tulis ringkasan singkat tiap task selesai di sini -->
- [Fase 0] Repo git dibuat (branch main), CLAUDE.md di root, dokumen dipindah ke docs/, remote GitHub tersambung.
- [Fase 0] 7 perangkat final dan nama node/clip ditetapkan di docs/DEVICES.md.
- [Fase 0] Teks placeholder 7 perangkat dan 3 paket di src/data/home.json; harga dan nomor WhatsApp masih contoh.
- [Fase 0] Referensi gaya di docs/REFERENCES.md; HDRI pilihan: lebombo.
- [Fase 0] Blender 5.3.0 + MCP diuji (buat bola ber-material, screenshot viewport) dan ekspor GLB Draco headless. Jalankan tools/blender/start_mcp.py untuk menyambungkan MCP.
- [Fase 1] Aset CC0 Poly Haven (HDRI, 5 texture, 23 model) diunduh lewat tools/assets/fetch.mjs, lisensi dicatat di docs/ASSETS.md.
- [Fase 1] room_shell (lantai oak, dinding plester + sage, bilah kayu, jendela, teras) dibangkitkan skrip tools/blender/; sekitar 7 ribu segitiga.
- [Fase 1] Sofa, meja kopi, karpet, rak TV, rak pajang, kursi, tirai, dan tanaman terpasang; ruangan sekitar 77 ribu segitiga.
- [Fase 1] Pintu (dev_door) dan smart lock (dev_lock_01) dengan clip lock_unlock (0,5 s) dan door_open (1,2 s); clip diverifikasi di GLB hasil ekspor.
- [Fase 1] Lightmap 2K (public/textures/lightmap.webp, intensitas di src/data/lightmap.json) untuk 32 objek; GLB Draco total 3,75 MB. Alur: build.py, bake.py, export.py.
- [Fase 1] Review render Cycles (entry, wide, sofa, window, back): realistis ya (PBR, bayangan lembut); terang ya; anggaran ya (82.746 segitiga < 120.000; GLB 3,75 MB < 8 MB). Tidak kosong: BELUM, dinding kiri dan depan masih polos, diperbaiki di Fase 1b.
- [Fase 1] Perintah, prompt, dan catatan teknis Blender di docs/BLENDER_PROMPTS.md. Fase 1 selesai.
- [Fase 1b] Tiga lapisan terisi (tanaman, buku, vas, lukisan buatan sendiri, jam, sideboard, gantungan mantel, lampu gantung); 106.954 segitiga, GLB 4,74 MB.
- [Fase 2] Vite 8 + React 19 + TypeScript strict, ESLint dan Prettier; npm run build lolos.
- [Fase 2] three, @react-three/fiber, drei, gsap, lenis terpasang (hanya yang diimpor masuk bundle).
- [Fase 2] Token warna, font, ukuran di src/styles/tokens.css; tambahan --accent-strong demi kontras AA; font Google dicek (OFL).
- [Fase 2] Tipe di src/data/types.ts; src/data/content.ts memeriksa bentuk home.json saat kompilasi.
- [Fase 2] room.glb + devices.glb tampil dengan HDRI dan lightmap; decoder Draco di-host sendiri. KTX2 tidak dipasang karena semua texture WebP. Diperiksa lewat screenshot browser.
- [Fase 1b] Cahaya jendela di Blender (matahari + area light) di-bake; di web: ACES exposure 1,1, intensitas di src/data/render.json. Terang tanpa area hitam (screenshot browser).
- [Fase 3] Loader smart lock (render model asli) + ring progress dari useProgress, LED berkedip lalu solid, minimal 1,2 detik; diperiksa di browser.
- [Fase 3] Match cut: kamera mulai di close-up kunci lalu mundur ke teras saat loader membesar dan memudar (src/data/camera.json, CameraRig).
- [Fase 3] Mesin keadaan loading, ready, opening, exploring, summary dengan transisi dijaga di src/state/experience.ts.
- [Fase 3] Scroll terkunci (Lenis stop) sampai scroll/ketuk/tombol "Buka"; teks petunjuk dari home.json. Diuji: scroll tetap 0 dan fase berpindah ke opening.
- [Fase 3] Urutan buka: kunci 0,5 s, pintu 1,2 s, kamera masuk, exposure naik, scroll dibuka. Diperiksa lewat screenshot browser. Fase 3 selesai.
- [Fase 4] Satu ScrollTrigger pin + timeline GSAP scrub 0,6 di atas Lenis, total 13,5 layar; tambahan dependency @gsap/react (sekitar 1 KB). Diuji di browser.
- [Fase 4] Kamera di CatmullRomCurve3 dengan titik di src/data/camera.json; diperiksa screenshot di 12 titik fokus dan 12 titik transisi, tidak menembus furnitur. Keluar rumah dengan berjalan mundur lewat pintu.
- [Fase 4] Panel perangkat dari home.json + garis penunjuk ke node perangkat; kamera menggeser bingkai agar perangkat tidak tertutup panel.
- [Fase 5] Lampu, sensor gerak, termostat + AC, CCTV, speaker, robot penyedot + dock, hub dibuat lewat skrip; pintu dipisah ke entry.glb agar dimuat lebih dulu. 114.994 segitiga, GLB 4,76 MB.
- [Fase 5] Clip lamp_on_01, cctv_pan_loop, thermostat_dial, speaker_pulse_loop, vacuum_loop, curtain_open diverifikasi di GLB (inspect-glb.mjs).
- [Fase 4] lamp_on_01, thermostat_dial, curtain_open, lock_unlock, door_open di-scrub scroll (maju dan mundur, diuji di browser); CCTV, speaker, robot berputar sebagai ambient.
- [Fase 4] Progress rail (titik di desktop, stepper di HP) dengan lompat ke bagian; diuji maju dan mundur di browser.
- [Fase 4] Di antara perangkat muncul hitungan naik dan satu fakta singkat. Fase 4 selesai.
- [Fase 5] Lampu (ramp + ganti suasana), area deteksi, aliran udara dingin, kerucut kamera, gelombang suara, jejak robot, dan debu (maks 40/15) dikontrol di kode; diperiksa di browser.
- [Fase 5] DataSource + simulator ber-seed (update 1x/detik) di src/sim/, metrik di panel, EnergyHud dengan grafik daya, notifikasi kamera, chip "Data simulasi" selalu tampil.
- [Fase 5] Ringkasan dengan semua perangkat aktif, pilihan paket, dan tombol WhatsApp berpesan terisi; CTA penutup di luar pintu. Nomor dan harga masih contoh.
- [Fase 5] Loader hanya menunggu ruangan, pintu, lightmap, HDRI; devices.glb dimuat di latar (diuji: ditahan 9 detik, status ready tercapai dalam 2,1 detik). Fase 5 selesai.
- [Fase 1b] Screenshot browser 1280x720 di scroll 0, 0.25, 0.5, 0.75, 1: realistis ya, terang ya, objek utama terbaca ya. Terisi: tampilan smart lock tadinya polos, ditambah lukisan, rak kunci, dan bangku. 118.401 segitiga, GLB 4,80 MB.
- [Fase 6] Di HP pixel ratio maks 1,5, partikel 15, tanpa bayangan real-time. Diuji di emulasi 390x844 (bukan perangkat fisik); semua target sentuh minimal 44 px.
- [Fase 6] Semua texture WebP 256-1024 px, total GLB 4,80 MB (batas 8 MB).
- [Fase 6] Galeri 2D bergulir (gambar render, metrik, paket, CTA) saat WebGL2 tidak ada atau model gagal dimuat; bisa dilihat lewat ?2d. Kedua kasus diuji di browser.
- [Fase 6] Reduced motion: kamera diam per bagian dengan fade, pintu terbuka seketika, partikel/loop/animasi CSS mati, smooth scroll mati. Diuji di emulasi browser.
- [Fase 6] Lighthouse mobile (belum lolos): Accessibility 100, Best Practices 96, Performance 43 (target 70). Awal 29. LCP 36 s menjadi 5,0 s, TBT 8,0 s menjadi 2,5 s setelah render berhenti saat diam, warm up texture/shader, shell loader statis, font non-blocking, HDRI 512 px. Tanpa simulasi jaringan lambat, di PC uji: FCP 0,34 s, LCP 0,52 s.
- [Fase 6b] docs/ASSETS.md lengkap: semua aset luar punya sumber dan lisensi; dua aset tak terpakai dibuang.
- [Fase 6b] Tidak ada lisensi yang mewajibkan kredit tampil; catatan lisensi pustaka ikut build sebagai licenses.txt.
- [Fase 6b] Merek pada tekstur jam dan laptop dihapus saat build (tools/blender/debrand.py), diperiksa lewat render dekat; perangkat buatan sendiri tanpa logo.
- [Fase 6b] Judul, deskripsi, Open Graph (public/images/og.jpg), favicon, robots.txt; teks dari home.json. Isi site.url dengan domain asli agar pratinjau tautan tampil.
- [Fase 7] base './' aktif; aset dimuat dengan path relatif.
- [Fase 7] public/.htaccess (brotli/gzip, cache, MIME .glb) ikut ke dist/. Belum diuji di server Apache.
- [Fase 7] README: cara ganti konten, model, sumber data, dan deploy.
- [Status] Belum dicentang: uji di HP fisik (Fase 1b, 6: scroll lock/pin Android+iOS, kecerahan), Lighthouse Performance (43, target 70), teks/harga/kontak asli, upload dan uji di domain. Backlog opsional belum dikerjakan.
