# Panduan Deployment CryptoSharia Media ke Hostinger VPS

Dokumen ini adalah panduan teknis implementasi migrasi CryptoSharia Media dari Vercel ke Hostinger VPS menggunakan **Docker**, **GitHub Container Registry (GHCR)**, **Portainer CE**, dan **Nginx Proxy Manager (NPM)**.

---

## 1. Arsitektur Infrastruktur

```
                [ Pengunjung / Browser ]
                           │
                           ▼ HTTPS (Port 443)
              ┌─────────────────────────┐
              │   Nginx Proxy Manager   │
              │  (Reverse Proxy & SSL)  │
              └────────────┬────────────┘
                           │ Network: cryptosharia_proxy (Internal Docker)
                           ▼ HTTP (Port 3000 - No Host Port Exposed)
              ┌─────────────────────────┐
              │   cryptosharia_media    │
              │  (Node.js / SvelteKit)  │
              └────────────┬────────────┘
                           │
                           ▼ HTTPS
              ┌─────────────────────────┐
              │  api.cryptosharia.id    │
              │   (Upstream Backend)    │
              └─────────────────────────┘
```

### Spesifikasi Lingkungan:
- **OS**: Ubuntu 26.04.1 LTS
- **Container Runtime**: Docker Engine + Docker Compose
- **Manajemen Stack**: Portainer CE
- **Ingress / SSL**: Nginx Proxy Manager (NPM)
- **Docker Network**: `cryptosharia_proxy` (External network bertipe `bridge`)

---

## 2. Struktur File & Modifikasi

| File | Peran / Deskripsi |
|---|---|
| `Dockerfile` | Multi-stage build (`deps` -> `builder` -> `prod-deps` -> `runner`) menggunakan `node:22-alpine`, non-root user `node`, precompressed assets, dan native healthcheck. |
| `.dockerignore` | Mengabaikan `.git`, `node_modules`, `tests`, dan **seluruh file `.env*`** demi mencegah kebocoran secret. |
| `compose.production.yml` | Konfigurasi Portainer Stack: bergabung dengan network `cryptosharia_proxy`, zero exposed host ports, limit resource (1.5 CPU / 1GB RAM), log rotation, dan runtime env injection. |
| `.env.production.example` | Template variabel lingkungan untuk Portainer Stack. |
| `.github/workflows/docker-publish.yml` | CI/CD GitHub Actions untuk build dan publish image ke GHCR dengan tag commit SHA dan latest. |
| `svelte.config.js` | Dual-adapter: menggunakan `adapter-node` secara default/Docker dan mempertahankan `@sveltejs/adapter-auto` jika terdeteksi env `VERCEL` atau `ADAPTER=vercel`. |
| `src/routes/api/health/+server.ts` | Endpoint healthcheck internal `/api/health` untuk Docker daemon & Portainer. |
| `tests/secret-leakage.test.mjs` | Automated test pencegahan kebocoran `CS_API_KEY` ke static bundle client. |
| `tests/smoke-server.test.mjs` | Automated smoke test menyeluruh pada standalone Node server. |

---

## 3. Keamanan Secret (`CS_API_KEY`)

1. **Build Time**: `CS_API_KEY` **TIDAK PERNAH** dimasukkan ke dalam `Dockerfile` baik sebagai `ARG` maupun `ENV`.
2. **Bundle Client**: `CS_API_KEY` diakses melalui `$env/dynamic/private` di `src/lib/api/client.ts`. SvelteKit secara arsitektural mencegah import modul private ke kode browser/client-side.
3. **Runtime Server**: `CS_API_KEY` diinjeksikan secara eksklusif saat container berjalan melalui Portainer Environment Variables.

---

## 4. Langkah Deployment di Portainer CE

### A. Pastikan Network External Tersedia di VPS
Jalankan di shell VPS (hanya perlu sekali jika belum ada):
```bash
docker network create cryptosharia_proxy
```

### B. Buat Stack di Portainer
1. Masuk ke dashboard **Portainer CE**.
2. Pilih environment (misal: `local`).
3. Buka menu **Stacks** -> klik **Add stack**.
4. Beri nama stack: `cryptosharia-media`.
5. Pada pilihan **Build method**, pilih **Web editor** atau **Repository**:
   - Jika menggunakan **Web editor**: salin isi dari `compose.production.yml`. For VPS staging, configure `CS_API_INTERNAL_URL=http://cryptosharia-api-staging:3000` and keep `PUBLIC_CS_API_URL=https://api.cryptosharia.id`.
   - Jika menggunakan **Repository**: arahkan ke branch `feat/vps-migration` (atau `main` setelah merge) dan tentukan compose path `compose.production.yml`.
6. Di bagian **Environment variables**, tambahkan variabel berikut:

| Name | Contoh Nilai | Keterangan |
|---|---|---|
| `IMAGE_TAG` | `latest` atau `sha-xxxxxxx` | Tag image dari GHCR |
| `ORIGIN` | `https://www.cryptosharia.id` | Host canonical untuk validasi CSRF |
| `PUBLIC_APP_URL` | `https://www.cryptosharia.id` | URL publik aplikasi |
| `PUBLIC_CS_API_URL` | `https://api.cryptosharia.id` | Endpoint backend API production |
| `PUBLIC_USE_MOCK_API` | `false` | Memastikan mock API nonaktif |
| `CS_API_KEY` | `[ISI_SECRET_API_KEY_PRODUCTION]` | Secret server-only |

7. Klik **Deploy the stack**.
8. Periksa tab **Containers**: container `cryptosharia_media` harus dalam status `healthy` dan terhubung ke network `cryptosharia_proxy`.

---

## 5. Konfigurasi Nginx Proxy Manager (NPM)

1. Buka dashboard Nginx Proxy Manager (`http://IP_VPS:81`).
2. Masuk ke menu **Proxy Hosts** -> klik **Add Proxy Host**.
3. **Tab Details**:
   - **Domain Names**: `www.cryptosharia.id` **only**; the portal redirect and other apps have their own hosts
   - **Scheme**: `http`
   - **Forward Hostname / IP**: `cryptosharia_media` *(nama container di network cryptosharia_proxy)*
   - **Forward Port**: `3000`
   - **Cache Assets**: Centang / Aktif
   - **Block Common Exploits**: Centang / Aktif
   - **Websockets Support**: Centang / Aktif
4. **Tab SSL**:
   - **SSL Certificate**: Request a new SSL Certificate (Let's Encrypt) atau pilih sertifikat domain wildcard jika ada.
   - **Force SSL**: Centang / Aktif
   - **HTTP/2 Support**: Centang / Aktif
   - **HSTS Enabled**: Centang / Aktif
5. **Tab Advanced** (Custom Nginx Configuration):
   Tambahkan konfigurasi berikut untuk optimasi reverse proxy:
   ```nginx
   client_max_body_size 20M;
   proxy_http_version 1.1;
   proxy_set_header Upgrade $http_upgrade;
   proxy_set_header Connection $connection_upgrade;
   proxy_set_header Host $host;
   proxy_set_header X-Real-IP $remote_addr;
   proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
   proxy_set_header X-Forwarded-Proto $scheme;
   proxy_set_header X-Forwarded-Host $host;
   proxy_set_header X-Forwarded-Port $server_port;

   # Gzip static support
   gzip_static on;
   ```
6. Klik **Save**.

---

## 6. Prosedur Pengujian & Verifikasi (Smoke Test)

### Pengujian Lokal Sebelum Push:
```bash
# Typecheck
npm run check

# Build Node adapter
npm run build:node

# Unit, security, dan smoke test
npm run test:unit
```

### Pengujian di VPS (Staging / Pre-Cutover):
Gunakan curl atau uji via internal network sebelum mengalihkan DNS:
```bash
# 1. Healthcheck container internal
docker exec -it cryptosharia_media node -e "fetch('http://127.0.0.1:3000/api/health').then(r => r.json()).then(console.log)"

# 2. Uji respons NPM dari terminal VPS
curl -I -H "Host: www.cryptosharia.id" http://127.0.0.1/
curl -I -H "Host: www.cryptosharia.id" http://127.0.0.1/berita
curl -I -H "Host: www.cryptosharia.id" http://127.0.0.1/screening
curl -I -H "Host: portal.cryptosharia.id" http://127.0.0.1/  # Harus 308 redirect ke /komunitas
```

---

## 7. Prosedur Cutover DNS

Lakukan cutover setelah verifikasi staging lulus 100%:
1. Turunkan TTL DNS di Cloudflare/DNS provider menjadi **60 detik** (1 hari sebelum migrasi).
2. Ubah `A Record` untuk `@` dan `www` ke IP publik Hostinger VPS:
   - `cryptosharia.id` -> `A` -> `<IP_HOSTINGER_VPS>`
   - `www.cryptosharia.id` -> `A` (atau CNAME) -> `<IP_HOSTINGER_VPS>`
   - Subdomain legacy (`portal`, `profile`, `media`) diarahkan juga ke `<IP_HOSTINGER_VPS>` agar dihandle oleh redirect handler.
3. Pantau traffic realtime di Nginx Proxy Manager dan Portainer container log:
   ```bash
   docker logs -f --tail 100 cryptosharia_media
   ```

---

## 8. Rencana Rollback Cepat (Zero-Downtime Rollback)

Jika terjadi kendala kritis pada VPS saat cutover:
1. **Jangan matikan deployment Vercel** sampai cutover terbukti stabil minimal 48 jam.
2. Di dashboard DNS (Cloudflare / Registrar):
   - Ubah `A Record` / `CNAME` kembali mengarah ke Vercel:
     - `CNAME www` -> `cname.vercel-dns.com`
     - `A @` -> `76.76.21.21` (IP Anycast Vercel)
3. Karena TTL telah diatur rendah (60-300 detik), propagasi kembali ke Vercel akan selesai dalam 1-5 menit tanpa kehilangan uptime.
