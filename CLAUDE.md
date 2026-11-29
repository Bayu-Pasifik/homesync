# CLAUDE.md — HomeSync (Smart Home)

Landing page jasa instalasi smart home berbentuk satu ruang tamu 3D **realistis, terang, dan padat**. Alur: **custom loader (smart lock) -> "Scroll to open" -> pintu terbuka dan rumah menyala -> tiap perangkat dijelaskan dengan animasi dan data bergaya realtime -> ringkasan dan CTA**.
Baca juga: `docs/PRD.md`, `docs/STYLE.md`, `docs/TASKS.md`, `docs/ASSETS.md`. Kerjakan task sesuai urutan di `TASKS.md`.

## Stack
- Vite + React + TypeScript
- three, @react-three/fiber, @react-three/drei (`useProgress`, `useGLTF`, `useAnimations`, `Environment`)
- GSAP + ScrollTrigger, Lenis untuk smooth scroll
- Tanpa backend di v1. Konten dari `src/data/home.json`; data "realtime" dari simulator `src/sim/`
- Output: build statis (`npm run build` -> `dist/`) untuk shared hosting

## Struktur folder
```
public/
  models/
    room.glb            # ruangan + furnitur (lightmap ter-bake)
    devices.glb         # perangkat smart home + animasi
  textures/             # WebP/KTX2 (1K-2K)
  hdri/                 # HDRI terang (.hdr kecil atau .exr -> .hdr 1K)
  draco/
  .htaccess
src/
  data/home.json        # perangkat, teks, rentang scroll, metrik
  sim/                  # simulator realtime (DataSource)
  components/           # Loader, ScrollHint, DevicePanel, LeaderLine, EnergyHud, Summary, CTA
  three/                # Scene, CameraRig, RoomModel, Devices, Dust
  hooks/                # useScrollProgress, useActiveDevice, useIsMobile
  styles/tokens.css
docs/                   # PRD, STYLE, TASKS, ASSETS
```

## Aturan umum
- Semua teks, spesifikasi, harga paket, dan kontak ada di `home.json`. Jangan hardcode di komponen.
- Satu komponen satu tanggung jawab, file di bawah 200 baris. TypeScript strict.
- Setiap task harus lolos `npm run build` tanpa warning. Setelah selesai, centang di `docs/TASKS.md` dan tulis ringkasan 1-2 baris.
- **Lisensi aset:** setiap model, texture, atau HDRI dari luar dicatat di `docs/ASSETS.md` (sumber, tautan, lisensi, kredit). Jangan memakai aset yang lisensinya belum dicek.

## Alur pengalaman (state machine)
`loading` -> `ready` ("Scroll to open") -> `opening` (kunci terbuka, pintu terbuka, lampu menyala) -> `exploring` -> `summary`.
- Loader memakai `useProgress`, tampil minimal 1,2 detik. Loader berupa smart lock dengan ring progress yang terisi.
- Saat `ready`, scroll dikunci (Lenis `stop()`) sampai scroll/ketuk pertama atau tombol "Buka". Setelah animasi buka selesai, scroll dibuka.
- Muat aset bertahap: ruangan inti dulu (cukup untuk loader selesai), perangkat dan texture detail dimuat di latar sambil pengunjung berada di bagian awal.

## Aturan scroll
- Satu pin utama + satu **GSAP master timeline** di-scrub oleh scroll (`scrub: 0.6`). Total 12-14 layar tinggi.
- Tiap perangkat = rentang progress (`range`) di JSON dengan 3 momen: **fokus** (kamera mendekat), **bedah/demo** (animasi perangkat + label + metrik), **keluar**.
- Kamera bergerak sepanjang kurva (`CatmullRomCurve3`) di dalam ruangan. Hindari menembus furnitur: gunakan titik kamera yang sudah dicek.
- Sisipkan jeda ringan antar perangkat (angka naik, fakta singkat).
- Progress rail dan lompat ke perangkat. `prefers-reduced-motion`: ganti gerakan kamera dengan fade antar perangkat.

## Aturan "realtime"
- Simulator di `src/sim/` di belakang interface `DataSource` (`subscribe(cb)`): suhu ruangan, konsumsi listrik (watt), status kunci, gerakan sensor, jumlah perangkat online. Seed + timer, bukan `Math.random()` liar.
- Update UI maksimal 1 kali per detik; jangan memicu re-render seluruh scene.
- Label "Data simulasi" selalu terlihat selama data palsu. Nanti bisa diganti API/MQTT-over-WebSocket tanpa mengubah komponen.

## Aturan visual: realistis, terang, padat (WAJIB)
- **Realistis:** material PBR (albedo, normal, roughness), HDRI terang, bayangan lembut, sedikit ketidaksempurnaan (noda halus, variasi roughness). Bukan low-poly atau kartun.
- **Terang dan jelas:** dilarang latar gelap, vignette berat, fog tebal, atau bayangan hitam pekat. Ikuti `docs/STYLE.md`.
- **Padat, tidak hollow:** ruangan terisi furnitur dan dekorasi (sofa, rak buku, tanaman, karpet, meja, lukisan, jendela dengan cahaya). Di tiap layar, area kosong tidak lebih dari sekitar sepertiga layar.
- Setelah tiap perubahan scene atau kamera, ambil screenshot pada scroll 0, 0.25, 0.5, 0.75, 1 dan periksa: realistis? terang? terisi? objek utama terbaca? Catat di "Catatan kerja".

## Aturan animasi Blender
- Satu animasi = satu **Action** bernama jelas, didorong ke NLA track:
  `door_open`, `lock_unlock`, `curtain_open`, `lamp_on_*`, `cctv_pan_loop`, `vacuum_loop`, `thermostat_dial`, `speaker_pulse_loop`, `blind_up`.
- 30 fps. Loop mulus (frame awal = akhir). Keyframe seperlunya, jangan bake tiap frame. Hanya transform; efek cahaya (lampu menyala) dikontrol di kode lewat emissive/intensity.
- Export GLB: Draco aktif, Animation aktif, Always Sample Animations aktif, Group by NLA Track.
- Scrub: `action.time = progress * duration`, `paused = true`. Ambient: `play()`.

## Aturan modeling dan aset (Blender / MCP)
- Realistis, PBR. Pakai texture dari Poly Haven (kayu, kain, plester, keramik, logam) dan HDRI terang; model furnitur dan perangkat dari Sketchfab/Poly Haven bila lisensi dan unduhannya jelas, atau buat sendiri untuk bentuk sederhana (kotak, silinder, lengkung).
- Shade Smooth, Bevel kecil di tepi, Subdivision untuk bentuk lengkung. Jangan warna datar tanpa material.
- **Bake** pencahayaan statis (AO + lightmap) untuk ruangan agar ringan; hanya objek bergerak dan lampu yang dinamis.
- Penamaan tanpa spasi: `room_shell`, `furn_sofa`, `dev_lock_01`, `dev_cctv_01`, `dev_thermostat`, `dev_lamp_01`, `dev_speaker`, `dev_vacuum`, `dev_sensor_motion`, `dev_hub`. Origin tiap perangkat di pusatnya, transform di-apply.
- Anggaran: total GLB di bawah 8 MB (Draco), texture 1K (furnitur) dan 2K (objek utama) dalam WebP/KTX2, di bawah 120.000 segitiga di ruangan yang terlihat bersamaan. Normals tidak dikompres agresif.
- Di Three.js: `material.flatShading = false`, tone mapping ACES, exposure 1.1-1.3.

## Aturan performa
- Pixel ratio maksimal 2 (desktop) dan 1.5 (mobile). Bayangan real-time hanya satu cahaya utama dan mati di mobile (andalkan lightmap).
- Instancing untuk objek berulang. Dispose geometry/material/texture saat unmount.
- Debu melayang dan partikel dibatasi (maksimal 40 di desktop, 15 di mobile).
- Target 60 fps desktop, minimal 30 fps HP menengah.

## Deploy ke shared hosting
- `base: './'` di `vite.config.ts`. Upload isi `dist/` ke `public_html/`.
- `.htaccess`: gzip/brotli, cache `.glb`/`.ktx2`/`.webp`/`.js`/`.css`, MIME `.glb` = `model/gltf-binary`.

## Cara bekerja dengan saya
- Jelaskan rencana singkat sebelum mengubah banyak file.
- Jika ragu (posisi kamera, copy teks, harga), tanyakan satu pertanyaan, jangan menebak diam-diam.
- Jangan menambah dependency tanpa alasan; sebutkan dampak ukuran bundle.
