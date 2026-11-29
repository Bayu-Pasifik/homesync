# ASSETS — HomeSync

Catat **setiap** aset eksternal (model, texture, HDRI, font, ikon) sebelum dipakai. Jangan memakai aset yang lisensinya belum diperiksa.

Lisensi Poly Haven diperiksa 2026-11-29: semua aset CC0, bebas dipakai komersial tanpa kredit (https://polyhaven.com/license). API-nya juga gratis untuk pemakaian komersial (https://github.com/Poly-Haven/Public-API/blob/master/ToS.md). Unduh ulang: `node tools/assets/fetch.mjs`.

| Aset | Jenis | Sumber / tautan | Lisensi | Perlu kredit? | Dipakai di | Status |
|---|---|---|---|---|---|---|
| Draco decoder (dari paket three) | Pustaka | https://github.com/google/draco | Apache 2.0 | Tidak | `public/draco/` | Dicek |
| Manrope, Inter, JetBrains Mono | Font | https://fonts.google.com | SIL OFL 1.1 | Tidak | Judul, isi, angka | Dicek |
| `lebombo` | HDRI 1k | https://polyhaven.com/a/lebombo | CC0 | Tidak | Pencahayaan (`public/hdri/`, diperkecil ke 512 px) | Dicek |
| `wood_floor` | Texture PBR 1K | https://polyhaven.com/a/wood_floor | CC0 | Tidak | Lantai | Dicek |
| `white_plaster_02` | Texture PBR 1K | https://polyhaven.com/a/white_plaster_02 | CC0 | Tidak | Dinding, plafon | Dicek |
| `wool_boucle` | Texture PBR 1K | https://polyhaven.com/a/wool_boucle | CC0 | Tidak | Sofa, karpet | Dicek |
| `rough_linen` | Texture PBR 1K | https://polyhaven.com/a/rough_linen | CC0 | Tidak | Tirai, bantal | Dicek |
| `oak_veneer_01` | Texture PBR 1K | https://polyhaven.com/a/oak_veneer_01 | CC0 | Tidak | Pintu, perabot | Dicek |
| `modern_arm_chair_01` | Model | https://polyhaven.com/a/modern_arm_chair_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `modern_coffee_table_01` | Model | https://polyhaven.com/a/modern_coffee_table_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `modern_wooden_cabinet` | Model | https://polyhaven.com/a/modern_wooden_cabinet | CC0 | Tidak | Ruang tamu | Dicek |
| `wooden_display_shelves_01` | Model | https://polyhaven.com/a/wooden_display_shelves_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `side_table_01` | Model | https://polyhaven.com/a/side_table_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `potted_plant_01` | Model | https://polyhaven.com/a/potted_plant_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `potted_plant_02` | Model | https://polyhaven.com/a/potted_plant_02 | CC0 | Tidak | Ruang tamu | Dicek |
| `potted_plant_04` | Model | https://polyhaven.com/a/potted_plant_04 | CC0 | Tidak | Ruang tamu | Dicek |
| `anthurium_botany_01` | Model | https://polyhaven.com/a/anthurium_botany_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `calathea_orbifolia_01` | Model | https://polyhaven.com/a/calathea_orbifolia_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `ceramic_vase_01` | Model | https://polyhaven.com/a/ceramic_vase_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `ceramic_vase_02` | Model | https://polyhaven.com/a/ceramic_vase_02 | CC0 | Tidak | Ruang tamu | Dicek |
| `ceramic_vase_03` | Model | https://polyhaven.com/a/ceramic_vase_03 | CC0 | Tidak | Ruang tamu | Dicek |
| `ceramic_vase_04` | Model | https://polyhaven.com/a/ceramic_vase_04 | CC0 | Tidak | Ruang tamu | Dicek |
| `throw_pillows_01` | Model | https://polyhaven.com/a/throw_pillows_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `wall_clock` | Model | https://polyhaven.com/a/wall_clock | CC0 | Tidak | Ruang tamu | Dicek |
| `hanging_picture_frame_01` | Model | https://polyhaven.com/a/hanging_picture_frame_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `hanging_picture_frame_02` | Model | https://polyhaven.com/a/hanging_picture_frame_02 | CC0 | Tidak | Ruang tamu | Dicek |
| `standing_picture_frame_01` | Model | https://polyhaven.com/a/standing_picture_frame_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `wooden_bowl_01` | Model | https://polyhaven.com/a/wooden_bowl_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `wicker_basket_01` | Model | https://polyhaven.com/a/wicker_basket_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `modern_ceiling_lamp_01` | Model | https://polyhaven.com/a/modern_ceiling_lamp_01 | CC0 | Tidak | Ruang tamu | Dicek |
| `classic_laptop` | Model | https://polyhaven.com/a/classic_laptop | CC0 | Tidak | Ruang tamu | Dicek |

Model yang dibuat sendiri (ruangan, sofa, pintu, perangkat) dibangkitkan oleh skrip di `tools/blender/`.

## Aturan
- Pastikan tombol **Download** tersedia dan lisensi mengizinkan pemakaian komersial bila situs dijual.
- Untuk lisensi CC-BY (atau sejenis), tampilkan kredit di halaman "Kredit" atau footer.
- Simpan tangkapan layar atau tautan halaman lisensi sebagai bukti.
- Hindari logo dan desain merek dagang pada perangkat; gunakan bentuk generik.
- Font dari Google Fonts dicatat juga (lisensinya biasanya terbuka, tetap dicek).

## Daftar kredit (diisi seiring pengerjaan)
- Tidak ada kredit wajib. Ucapan terima kasih opsional: Poly Haven (polyhaven.com).
