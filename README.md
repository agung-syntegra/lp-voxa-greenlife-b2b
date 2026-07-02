# PosterPop Landing

Landing page bergaya PosterPop — single-page HTML statis, disajikan lewat Express kecil supaya siap deploy ke Railway (atau host Node manapun).

## Local dev

```bash
npm install
npm start
# buka http://localhost:5757
```

Port default `5757` sengaja dipilih supaya tidak bentrok dengan project lain di `C:\SYNTEGRA`
(3000 = website-syntegra / lp-syntia / mom-landing, 3001 = syntegra-pos).
Override kapan saja dengan `PORT=6000 npm start`. Di Railway, `$PORT` di-inject otomatis
dan mengabaikan default ini.

## Deploy ke Railway

1. Push repo ini ke GitHub (lihat bagian di bawah).
2. Buka [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo** → pilih repo `posterpop-landing`.
3. Railway auto-detect Node (via Nixpacks) dan jalankan `npm start`.
4. Set custom domain kalau perlu — Railway kasih URL `*.up.railway.app` by default.

Config `railway.json` sudah aktifkan healthcheck di `/health`, restart on failure (max 3x).

## Struktur

```
posterpop-landing/
├─ index.html      # halaman utama
├─ server.js       # Express static server (pakai $PORT dari Railway)
├─ package.json
├─ railway.json    # config deploy
└─ .gitignore
```

## Kustomisasi

- Palet warna & font ada di blok `:root { ... }` di dalam `<style>` `index.html`.
- Copy Bahasa Indonesia semuanya inline — cari-ganti string `PosterPop` untuk rebrand.
