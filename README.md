# PosterPop Landing

Landing page bergaya PosterPop — single-page HTML statis, disajikan lewat Express kecil supaya siap deploy ke Railway (atau host Node manapun).

## Local dev

```bash
npm install
npm start
# buka http://localhost:3000
```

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
