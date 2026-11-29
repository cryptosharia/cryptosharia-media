# Hotfix — Production Academy URL

**Ticket:** `CRYPTOSHARIA-HOTFIX-20261130-001`
**Applied:** 2026-11-29 22:28:54 UTC (2026-11-30 05:28 WIB)
**Service:** `cryptosharia-production-candidate-media-1` on `177.202.249.19`
**Image:** `cryptosharia-media:prod-8a04ed5` (unchanged, no rebuild)

## Gates

| Gate | Status | Evidence |
| --- | --- | --- |
| `ACADEMY_URL_CONFIGURED` | **PASS** | `PUBLIC_ACADEMY_URL=https://academy.cryptosharia.id` present in the running container (`printenv`). |
| `ACADEMY_LINKS_VERIFIED` | **PASS** | 0 Vercel Academy references on 10 pages (server HTML) and 8 pages × 2 widths after hydration, mobile menu open; all Academy targets return 200. |
| `PRODUCTION_REGRESSION_PASS` | **PASS** | All 8 URLs re-verified; v9 content counts, API counts, browser QA unchanged. |
| `PRODUCTION_VERIFIED` | **PASS** | Public-domain Playwright verification, light and dark. |

## Root cause

`src/lib/config.ts` reads `PUBLIC_ACADEMY_URL` from `$env/dynamic/public` and falls back to `https://cryptosharia-learning.vercel.app` when it is unset. Production `private/media.env` did not set the variable, so every Academy link pointed to the Vercel deployment, which returns HTTP 402.

`$env/dynamic/public` is resolved **at runtime** (server environment, sent to the client in the page payload). The fix therefore needed only an env change plus a container recreate, not an image rebuild.

## Change

1. `academy.cryptosharia.id` verified: `/`, `/e-learning`, `/auth/login`, `/profile` all return 200.
2. Backup: `private/media.env.bak-20261130-pre-academy-url` (mode 0600, checksum identical to the original before the edit).
3. Appended one line, matching the file's existing quoting style:
   `PUBLIC_ACADEMY_URL='https://academy.cryptosharia.id'`
   The diff against the backup is exactly that line. No other values were read or printed.
4. `docker compose up -d --no-deps --force-recreate media`. The container is healthy, and a start-time diff of all running containers shows only `media-1` changed.
5. Repo templates updated (non-secret): `.env.example`, `.env.production.example`, `compose.production.yml`.

## Academy link verification

Server HTML (`curl`, public domain):

| Page | Vercel refs | Academy links |
| --- | --- | --- |
| `/` (header, hero, spotlight, sections, footer) | 0 | 16× `/e-learning`, 2× `/auth/login` |
| `/tentang-kami` (incl. v9 Academy product link) | 0 | 6× `/e-learning`, 2× `/auth/login`, 1× root |
| `/berita`, `/screening`, `/komunitas` | 0 | 6× `/e-learning`, 2× `/auth/login` |
| `/edukasi` | 0 | 7× `/e-learning`, 2× `/auth/login` |
| `/artikel/rupiah-melemah-di-atas-rp18-000-siapa-tekor-siapa-untung` | 0 | 6× `/e-learning`, 2× `/auth/login` |
| `/screening/bitcoin` | 0 | 7× `/e-learning`, 2× `/auth/login` |

Hydrated DOM (Playwright, 390 px with mobile menu opened, and 1440 px): `vercel.app` links = 0 and `cryptosharia-learning.vercel.app` absent from the DOM on all 8 pages; page errors = 0.

## Regression (public domain)

| URL | Result |
| --- | --- |
| `/` | 200 |
| `/tentang-kami` | 200: 12 activities, 5 executives, 2 DPS, 6 products, 3 pillars, 3 missions, 6 channels, 14 logos, legal name, no legacy roster, no logo 07 |
| `/aktivitas` | 308 → `/tentang-kami#aktivitas` |
| `/berita` | 200, 12 articles |
| `/edukasi` | 200, 12 articles |
| `/screening` | 200, 43 tokens* |
| `/komunitas` | 200 |
| `/api/health` | 200 |

Browser QA at 360/390/768/1024/1440 px: 0 overflow, 0 console or page errors, 0 broken images (`/tentang-kami` 41/41), light and dark themes correct.

\* One sample returned 41 unique token links. A same-moment comparison against the pre-v9 rollback image (isolated one-off container, removed afterwards) returned 43 on both images, and the public domain returned 43. The difference came from live market data, not from this hotfix.

## Rollback

```bash
ssh deploy@177.202.249.19
cd ~/apps/cryptosharia-production-candidate
cp -p private/media.env.bak-20261130-pre-academy-url private/media.env
docker compose up -d --no-deps --force-recreate media
```

All earlier backups remain: `compose.yml.bak-20261129-pre-v9`, `compose.yml.bak-20261129-b0020b8`, and images `rollback-pre-v9-20261129` and `prod-b0020b8`. Source clones in `~/apps/cryptosharia-vps-sources/` are retained.

## Scope

No changes to Academy, DNS, Nginx Proxy Manager, edge config, database, auth, membership, financial services or other containers. No secrets exposed.
