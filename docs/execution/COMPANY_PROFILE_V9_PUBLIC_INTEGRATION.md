# CryptoSharia Company Profile v9 — Public Integration & Release Preparation Report

**Ticket:** `CRYPTOSHARIA-PROFILE-20261129-002`  
**Date:** November 29, 2026  
**Environment:** Windows (local integration, Playwright QA, and MacBook deployment handoff)  
**Actual Public Application:** `cryptosharia-media` (`https://www.cryptosharia.id`)

---

## Release Gates

| Gate | Status | Evidence |
| --- | --- | --- |
| `PUBLIC_ROUTE_OWNERSHIP_VERIFIED` | **PASS** | Verified `cryptosharia-profile` `origin/main` (`7164a1c`) permanently redirects `/` and `/:path*` to `https://www.cryptosharia.id/tentang-kami`; `cryptosharia-portal` `origin/main` (`de0eb1e`) redirects to `/komunitas`; `cryptosharia-media` serves `www.cryptosharia.id/` and `/tentang-kami`. |
| `PUBLIC_APP_INTEGRATION_COMPLETE` | **PASS** | Integrated all Company Profile v9 sections, 41 verified assets, 7 management profiles, 6 services, 12 activities, 6 media channels, 3 clients, 11 verified partners, and official contact into `cryptosharia-media` on branch `feature/company-profile-v9-integration`. |
| `CONTENT_VERIFIED` | **PASS** | Cross-checked against `CryptoSharia_Company_Profile_v9.pdf` (pages 1–12): exact names, academic titles, corporate facts (`PT Kripto Syariah Indonesia`, `2025`, `10.000+ Anggota`, `15` seminars/webinars, `Media · Riset · Komunitas`), activity dates/descriptions, and client/partner separation. |
| `PUBLIC_DUMMY_CONTENT_CLEANUP_PASS` | **PASS** | Replaced outdated 11-member roster in `src/lib/team.ts`, updated `/tentang-kami` to authoritative v9 data, updated `AboutSection.svelte` & `Footer.svelte`, and verified `mock.ts` is unused in public routes. |
| `BUILD_PASS` | **PASS** | `npm run check` (`svelte-check`: 0 errors, 0 warnings) and `npm run build` (`vite build`: SSR + client) passed on `cryptosharia-media`. |
| `BROWSER_QA_PASS` | **PASS** | Playwright Chromium QA verified `/tentang-kami` and `/` across `360px`, `390px`, `768px`, `1024px`, `1440px` (0 horizontal overflow), dark mode (`data-theme="dark"`), category filters, 0 hydration/JS errors, and full-page desktop/mobile screenshots. |
| `REGRESSION_PASS` | **PASS** | `npm run test:unit` passed (2/2 tests); `/`, `/tentang-kami`, `/komunitas` returned HTTP 200; Academy auth, coin screening, financial, and API logic untouched. (`/berita`, `/edukasi`, `/screening` returned 503 locally only because `CS_API_KEY` is blank in local `.env`.) |
| `MACBOOK_HANDOFF_READY` | **PASS** | Verified Git bundles created and validated with `git bundle verify` for both `cryptosharia-media` and `cryptosharia-profile`. |
| `PRODUCTION_DEPLOYED` | **NOT_RUN** | Windows restriction: no Vercel access, no `git push`, no deployment executed from Windows. |
| `PRODUCTION_VERIFIED` | **NOT_RUN** | Pending authorized MacBook deployment. |

---

## 1. Public Route Ownership Evidence

- `cryptosharia-profile` (`origin/main`, commit `7164a1c`): `vercel.json` redirects `/` and `/:path*` (`permanent: true` / `308`) to `https://www.cryptosharia.id/tentang-kami`.
- `cryptosharia-portal` (`origin/main`, commit `de0eb1e`): `vercel.json` redirects `/` and `/:path*` (`permanent: true`) to `https://www.cryptosharia.id/komunitas`.
- `cryptosharia-media` (`origin/main` `18b7142`; VPS branch `origin/feat/vps-migration` `e6c9eec`):
  - Serves `https://www.cryptosharia.id/` (`src/routes/+page.svelte`)
  - Serves `https://www.cryptosharia.id/tentang-kami` (`src/routes/tentang-kami/+page.svelte`)
  - Redirects `/aktivitas` (`308`) to `/tentang-kami#aktivitas` (`src/routes/aktivitas/+page.server.ts`)
  - `DEPLOYMENT_VPS.md` (on `origin/feat/vps-migration`) documents Nginx Proxy Manager (`www.cryptosharia.id` -> `cryptosharia_media:3000` over `cryptosharia_proxy` Docker network).

### Repository & Branch Mapping

| Repository | Production / Main Branch | Integration / Feature Branch | Baseline SHA |
| --- | --- | --- | --- |
| `cryptosharia-media` | `main` (`origin/main`) | `feature/company-profile-v9-integration` | `18b7142` |
| `cryptosharia-profile` | `main` (redirect) / `dev` (`6e3f071`) | `feature/company-profile-v9` | `6e3f071` -> `3db7897` |

---

## 2. Changed & Added Files (`cryptosharia-media`)

- `src/lib/data/company-profile-v9.ts` (new) — Authoritative typed v9 data reused from `cryptosharia-profile` commit `3db7897`.
- `src/lib/assets/v9/` (new, 41 files) — Verified v9 assets (`about/`, `activities/`, `brand/`, `clients/`, `management/dps-02.png`, `partners/` excluding unidentified logo 07, `pillars/`).
- `src/lib/team.ts` — Updated `TEAM_MEMBERS` from outdated 11-member roster to authoritative 7-member v9 roster (2 DPS + 5 Executives).
- `src/routes/tentang-kami/+page.svelte` — Full Company Profile v9 integration using `cryptosharia-media` native CSS tokens (`--canvas`, `--surface`, `--surface-muted`, `--border`, `--accent`, `--accent-text`, `--text`, `--muted`) supporting light & dark themes.
- `src/lib/components/home/AboutSection.svelte` — Updated homepage summary panel to reference `PT Kripto Syariah Indonesia (CryptoSharia)` and `10.000+` community members.
- `src/lib/components/Footer.svelte` — Updated copyright to `© 2025 - 2026 PT Kripto Syariah Indonesia (CryptoSharia).`
- `docs/execution/screenshots/` (new, 4 PNGs) — Desktop (light/dark) and mobile Playwright screenshots.

---

## 3. PDF-to-Website Content Mapping (`/tentang-kami`)

| PDF Page | Section | Website Section / Anchor |
| --- | --- | --- |
| 01–02 | Hero, Tentang Kami, Sekilas Facts, 3 Photos | Header + `#tentang-kami` (`PT Kripto Syariah Indonesia`, `2025`, `10.000+ Anggota`, `Media · Riset · Komunitas`, `15 Seminar & Webinar`) |
| 03 | Visi & Misi | `#visi-misi` (Visi dark card + 3 numbered Misi cards) |
| 04 | Tiga Pilar Utama | `#pilar` (Media Edukasi, Riset & Screening Koin, Komunitas CryptoSharia) |
| 05 | Enam Produk & Layanan | `#produk-layanan` (6 services + 4 segments + Community Collaboration CTA, zero invented pricing) |
| 06 | Dewan Pengawas Syariah (2) | `#tim` (`Ust. Devin Halim Wijaya, B.B.A., M.Sc.`, `Dr. KH. Izzuddin Edi Siswanto, Lc.`) |
| 07 | Tim Eksekutif (5) | `#tim` (`CEO`, `CSBO`, `CAO`, `CMO`, `CCO`) |
| 08–09 | 12 Aktivitas Kami | `#aktivitas` (All 12 activities sorted descending by verified date with category filter chips) |
| 10 | Saluran Media & Jangkauan | `#saluran-media` (`10.000+` members, `15` seminars/webinars, 6 channels) |
| 11 | Klien (3) & Mitra (11 verified) | `#klien-mitra` (Separate Klien & Mitra grids + Sharia non-endorsement disclaimer) |
| 12 | Kontak Resmi & Kolaborasi | `#hubungi-kami` (`contact@cryptosharia.id`, `+62 821-8658-4279`, `www.cryptosharia.id`, `@cryptosharia`, Bekasi office, existing form) |

---

## 4. Public Dummy-Content Remediation Register

| Route / File | Old Content | Classification | Replacement | Source | Verification |
| --- | --- | --- | --- | --- | --- |
| `/tentang-kami` (`src/lib/team.ts`) | 11-member legacy roster (`Laksamana`, `Ali Hasan`, `Dea Saka`, `Haidar`, `Fikri`; old roles `COO`, `CAO`, `CCO`) | Outdated corporate information | 2 DPS + 5 Executives with exact v9 titles & qualifications | `CryptoSharia_Company_Profile_v9.pdf` pp. 6–7 | Verified in Playwright (`dpsCount: 2`, `execCount: 5`) |
| `/tentang-kami` (`+page.svelte`) | Generic Visi/Misi/Tujuan & API-only `#aktivitas` | Incomplete/stale profile | Full v9 profile + all 12 documented activities | `CryptoSharia_Company_Profile_v9.pdf` pp. 1–12 | Verified in Playwright (`activityCount: 12`) |
| `/` (`AboutSection.svelte`) & Footer | Generic intro & `© 2026 CryptoSharia.` | Incomplete legal identity | `PT Kripto Syariah Indonesia (CryptoSharia)` & `10.000+` | `CryptoSharia_Company_Profile_v9.pdf` pp. 1–2, 12 | Verified HTTP 200 & screenshot |
| `src/lib/api/mock.ts` | `placehold.co` mock post | Dev-only mock | Confirmed not imported anywhere in `src/` | Codebase audit | Confirmed zero public exposure |

---

## 5. Unidentified Partner Logo Status

- Asset `partners/partner-logo-07-verify-name.png` (Pondok Pesantren logo with Arabic script) remains unconfirmed by stakeholders.
- **Action taken:** Withheld from `VERIFIED_PARTNERS_V9` and omitted from `cryptosharia-media/src/lib/assets/v9/partners/` so no guessed name is published on `www.cryptosharia.id`.
- **Preservation:** Original asset remains intact in `CryptoSharia_Profile_v9_Assets.zip` and `cryptosharia-profile` commit `3db7897`.

---

## 6. Technical & Playwright Browser QA Evidence

- `npm run check`: `svelte-check found 0 errors and 0 warnings`
- `npm run test:unit`: `2/2` tests passed
- `npm run build`: `vite build` completed cleanly (SSR + client)
- **Playwright Chromium QA (`http://127.0.0.1:4174`):**
  - Responsive widths verified with zero horizontal overflow (`scrollWidth === innerWidth`) on `/tentang-kami` and `/` at `360px`, `390px`, `768px`, `1024px`, `1440px`.
  - Dark mode (`data-theme="dark"`) verified on `/tentang-kami`.
  - Activity category filter verified (`Pelatihan & Bootcamp`: 2 cards; `Semua`: 12 cards).
  - Hydration / JS page errors: `0`.
  - Screenshots captured:
    - [tentang-kami-desktop-1440.png](screenshots/tentang-kami-desktop-1440.png)
    - [tentang-kami-desktop-dark-1440.png](screenshots/tentang-kami-desktop-dark-1440.png)
    - [tentang-kami-mobile-390.png](screenshots/tentang-kami-mobile-390.png)
    - [home-desktop-1440.png](screenshots/home-desktop-1440.png)

---

## 7. MacBook Handoff Package & Deployment Procedure

### Verified Git Bundles (stored in `C:\Users\Naska Jaladewa\Documents\naufal\cs\handoff\`)
1. `cryptosharia-media-feature-company-profile-v9-integration.bundle` (`main..feature/company-profile-v9-integration`)
2. `cryptosharia-profile-feature-company-profile-v9.bundle` (`dev..feature/company-profile-v9`)

### MacBook Import Commands
```bash
# In cryptosharia-media on MacBook:
git fetch origin
git checkout main
git bundle verify /path/to/cryptosharia-media-feature-company-profile-v9-integration.bundle
git fetch /path/to/cryptosharia-media-feature-company-profile-v9-integration.bundle feature/company-profile-v9-integration:feature/company-profile-v9-integration
git checkout feature/company-profile-v9-integration

# In cryptosharia-profile on MacBook (optional archive of standalone profile app):
git bundle verify /path/to/cryptosharia-profile-feature-company-profile-v9.bundle
git fetch /path/to/cryptosharia-profile-feature-company-profile-v9.bundle feature/company-profile-v9:feature/company-profile-v9
```

### Authorized Production Deployment Procedure (MacBook)
1. Verify current live production deployment target (`www.cryptosharia.id` on Vercel or Hostinger VPS Docker stack per `DEPLOYMENT_VPS.md`) and record the current production commit SHA / Docker image tag before deploying.
2. Run `npm ci && npm run check && npm run test:unit && npm run build` with production `.env`.
3. Merge `feature/company-profile-v9-integration` into the authorized production branch (or `feat/vps-migration` if deploying to VPS) and deploy via the established workflow (Vercel or GHCR + Portainer).
4. Post-deploy verify `https://www.cryptosharia.id/`, `https://www.cryptosharia.id/tentang-kami`, `/berita`, `/edukasi`, `/screening`, `/komunitas`.

### Rollback Procedure
- **Git / Vercel:** Revert or redeploy previous production commit `18b7142` on `cryptosharia-media` `main`.
- **VPS / Docker:** Re-tag and restart the previous `cryptosharia_media` container image in Portainer (`compose.production.yml`).
