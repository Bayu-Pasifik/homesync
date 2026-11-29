# HomeSync

Landing page jasa instalasi smart home: satu ruang tamu 3D yang dijelajahi dengan scroll.
React, TypeScript, Vite, three.js, GSAP, Lenis. Hasil build statis untuk shared hosting.

## Menjalankan

```bash
npm install
npm run dev       # pengembangan
npm run build     # hasil di dist/
npm run preview   # coba hasil build
npm run lint
```

Tambahkan `?2d` di alamat untuk melihat galeri 2D (tampilan saat WebGL2 tidak ada).

## Mengganti konten

Semua teks, perangkat, paket, harga, dan kontak ada di `src/data/home.json`. Bentuknya diperiksa
saat build lewat `src/data/types.ts`.

| Yang diganti | Kunci |
|---|---|
| Nomor WhatsApp dan pesan | `site.whatsapp`, `site.whatsappMessage` (`{package}` diisi nama paket) |
| Catatan "masih contoh" | `site.contactNote` |
| Alamat situs (untuk pratinjau tautan) | `site.url`, diakhiri `/` |
| Paket dan harga | `packages` |
| Teks tiap perangkat | `devices` |
| Urutan dan panjang bagian | `range` tiap bagian (0 sampai 1, tanpa celah) |

Warna ada di `src/styles/tokens.css`. Posisi kamera ada di `src/data/camera.json`
(sumbu three.js: x kanan, y atas, z ke arah pintu). Exposure dan cahaya di `src/data/render.json`.

## Mengganti model 3D

Scene dibangkitkan skrip di `tools/blender/` (Blender 5.3). Urutan perintah ada di
`docs/BLENDER_PROMPTS.md`. Hasilnya:

| File | Isi |
|---|---|
| `public/models/room.glb` | ruangan, furnitur, dekorasi (pakai lightmap) |
| `public/models/entry.glb` | pintu dan smart lock, dimuat bersama ruangan |
| `public/models/devices.glb` | perangkat lain, dimuat di latar |
| `public/textures/lightmap.webp` | cahaya statis hasil bake |

Kode mencari node dan clip lewat nama (`dev_lock_01`, `lock_unlock`, dan seterusnya, lihat
`docs/DEVICES.md`). Pertahankan nama itu, atau ubah juga `home.json` dan `src/three/`.
Periksa ukuran dan segitiga dengan `node tools/assets/inspect-glb.mjs`
(batas: 8 MB dan 120.000 segitiga).

## Mengganti sumber data

Angka di layar berasal dari simulator. Antarmukanya ada di `src/sim/types.ts`:

```ts
interface DataSource {
  subscribe(listener: (snapshot: Snapshot) => void): () => void;
  send(state: Partial<HouseState>): void;
  current(): Snapshot;
}
```

Buat sumber baru (API atau MQTT lewat WebSocket) yang memenuhi antarmuka itu, pasang di
`src/sim/index.ts`, lalu ubah `isSimulated` menjadi `false`. Kirim pembaruan paling sering
sekali per detik. Label "Data simulasi" tampil selama `isSimulated` bernilai `true`.

## Deploy ke shared hosting

1. `npm run build`
2. Unggah **isi** folder `dist/` ke `public_html/`, termasuk file tersembunyi `.htaccess`.
3. Buka situs, pastikan `.glb` terkirim sebagai `model/gltf-binary` dan terkompresi.

Path dibuat relatif (`base: './'`), jadi subfolder juga bisa.

## Lisensi aset

Rinciannya di `docs/ASSETS.md`. Catatan lisensi pustaka ikut dalam build sebagai
`licenses.txt`; perbarui dengan `node tools/assets/licenses.mjs` setelah mengubah dependency.
