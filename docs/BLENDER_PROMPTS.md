# Blender: perintah dan prompt yang berhasil

Diuji di Blender 5.3.0. Scene dibangun dari skrip agar bisa diulang; Blender MCP dipakai untuk memeriksa secara interaktif.

## Alur membangun ulang

```bash
node tools/assets/fetch.mjs
blender -b --factory-startup --python tools/blender/shrink_hdri.py
blender -b --factory-startup --python-exit-code 1 --python tools/blender/build.py
blender -b assets-src/homesync.blend --python-exit-code 1 --python tools/blender/bake.py      # +-2,5 menit di RTX 5070
blender -b assets-src/homesync.blend --python-exit-code 1 --python tools/blender/export.py
node tools/assets/inspect-glb.mjs
```

Render pemeriksaan (nama shot ada di `preview.py`, `@36` memilih frame):

```bash
blender -b assets-src/homesync.blend --python tools/blender/preview.py -- <folder> entry wide sofa window back lock entry@36
```

## Blender MCP

```bash
blender --python tools/blender/start_mcp.py   # mengaktifkan addon dan menyalakan server lokal port 9876
```

Prompt yang sudah dicoba dan berhasil:
- "Tambahkan bola halus bernama `mcp_test_sphere` dengan material kayu (Principled, roughness 0.45), lalu ambil screenshot viewport."

Telemetry addon dibiarkan mati.

## Catatan teknis (supaya tidak terulang)
- Cari node shader lewat `type == "BSDF_PRINCIPLED"`, jangan lewat nama.
- Warna texture diubah langsung di piksel (`lib.recolor`) karena node Mix tidak selalu terbawa ke glTF.
- Bidang pemandangan di luar jendela harus `visible_shadow = False`, kalau tidak matahari tertutup.
- Kaca jendela disembunyikan saat bake.
- Objek yang berbagi mesh harus disalin dulu sebelum unwrap lightmap.
- Satu clip = satu NLA track per objek dengan nama sama; ekspor `NLA_TRACKS` menggabungkannya.
- Tanaman Poly Haven berisi beberapa varian berjejer; pilih satu lewat argumen `pick`.
