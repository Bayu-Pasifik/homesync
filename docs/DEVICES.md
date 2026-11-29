# Perangkat final v1

Tujuh perangkat, urut sesuai storyboard di `PRD.md` bagian 6. Bentuk generik, tanpa logo merek.

| No | id | Perangkat | Node GLB | Clip animasi | Efek di kode |
|---|---|---|---|---|---|
| 1 | `lamp` | Pencahayaan pintar | `dev_lamp_01` | `lamp_on_01` | emissive dan intensity lampu |
| 2 | `motion` | Sensor gerak | `dev_sensor_motion` | (tidak ada) | lingkaran area deteksi |
| 3 | `thermostat` | AC dan termostat | `dev_thermostat` | `thermostat_dial` | aliran udara dingin |
| 4 | `cctv` | Kamera keamanan | `dev_cctv_01` | `cctv_pan_loop` | notifikasi |
| 5 | `lock` | Smart lock | `dev_lock_01` | `lock_unlock` | LED status |
| 6 | `speaker` | Speaker pintar | `dev_speaker` | `speaker_pulse_loop` | gelombang suara |
| 7 | `vacuum` | Robot penyedot | `dev_vacuum` | `vacuum_loop` | jalur pembersihan |

Pendukung (bukan bagian scroll sendiri): `dev_hub`, tirai (`curtain_open`).
