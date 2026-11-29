# CryptoSharia Company Profile v9 — Production Release & Acceptance

**Ticket:** `CRYPTOSHARIA-PROFILE-20261129-003`
**Date:** 29 November 2026 (deployed 16:47:40 UTC / 23:47:40 WIB)
**Executed from:** MacBook, authorized `deploy@177.202.249.19`
**Public URL:** https://www.cryptosharia.id/tentang-kami

---

## 1. Release gates

| Gate | Status | Evidence |
| --- | --- | --- |
| `HANDOFF_IMPORTED` | **PASS** | Both bundles passed `git bundle verify`; imported `feature/company-profile-v9-integration` (`7702146`) and `feature/company-profile-v9` (`3db7897`, archive only). |
| `SSH_ACCESS_VERIFIED` | **PASS** | `deploy@177.202.249.19` (`srv2170405`) reachable; production compose project located. |
| `PRODUCTION_BASELINE_CAPTURED` | **PASS** | Container, image, compose, route status, API content counts and browser QA recorded before change (§4). |
| `RELEASE_INTEGRATION_PASS` | **PASS** | `7702146` cherry-picked onto production source `e6c9eec` with zero conflicts and zero VPS-file changes (§3). |
| `CONTENT_VERIFIED` | **PASS** | Rendered production counts match Company Profile v9 (§6). |
| `BUILD_PASS` | **PASS** | `npm ci`, `svelte-check` 0/0, `build:node`, `test:unit` 6/6; VPS `docker build` exit 0. |
| `RELEASE_BRANCH_PUSHED` | **PASS** | `origin/release/company-profile-v9-20261129`; `main` (`18b7142`) and `feat/vps-migration` (`e6c9eec`) untouched; no CI run triggered. |
| `ROLLBACK_READY` | **PASS** | Previous image retained and pinned, compose backups verified by checksum (§9). Procedure prepared; no rollback was required, so it was not executed. |
| `RELEASE_IMAGE_BUILT` | **PASS** | `cryptosharia-media:prod-8a04ed5` (`sha256:5f03917fbcb2…`). |
| `BROWSER_QA_PASS` | **PASS** | Playwright on the public domain, 5 widths × 6 routes, light + dark (§7). |
| `API_REGRESSION_PASS` | **PASS** | Real API key, in-container candidate test and public domain; counts identical to baseline (§5). |
| `PRODUCTION_DEPLOYED` | **PASS** | Only `cryptosharia-production-candidate-media-1` recreated; healthy. |
| `PRODUCTION_VERIFIED` | **PASS** | Public-domain verification of all 8 URLs, content, images, links, themes (§6–7). |
| `STAKEHOLDER_UAT_READY` | **READY** | Live for stakeholder review; sign-off pending. |

---

## 2. Versions

| Item | Value |
| --- | --- |
| Previous production image | `cryptosharia-media:staging-e6c9eec` (`sha256:172a2d1d2bec…`), running since 2026-11-22 |
| Previous production SHA | `e6c9eec` (`feat/vps-migration`) |
| Imported implementation SHA | `7702146` (base `18b7142`) |
| Integrated SHA | `b0020b8` (cherry-pick of `7702146`) |
| **Final release SHA (deployed)** | **`8a04ed5`** |
| Production branch | `release/company-profile-v9-20261129` (based on `feat/vps-migration`) |
| Production image | `cryptosharia-media:prod-8a04ed5` (`sha256:5f03917fbcb2…`) |

The commit adding this report is docs-only and is not part of the deployed image.

---

## 3. Deployment architecture (verified)

```
Browser ─HTTPS─▶ Nginx Proxy Manager (cryptosharia-npm, npm-live.conf)
               ─▶ edge nginx 10.253.77.3:8080 (compose service `edge`, edge.conf)
               ─▶ media:3000  (compose service `media`, network `web`)
                     └─▶ api (alias cs-api-production) via CS_API_INTERNAL_URL
```

- Host: `177.202.249.19` (`srv2170405`); `www` and apex DNS both resolve here. Not Vercel.
- Compose project: `cryptosharia-production-candidate` at `/home/deploy/apps/cryptosharia-production-candidate/compose.yml`.
- Images are built on the VPS from per-commit clones in `~/apps/cryptosharia-vps-sources/` (`pull_policy: never`); GHCR/Portainer from `DEPLOYMENT_VPS.md` is not the live path.
- Runtime env: `private/media.env` (variable names only: `NODE_ENV HOST PORT ADDRESS_HEADER XFF_DEPTH ORIGIN PUBLIC_APP_URL PUBLIC_USE_MOCK_API PUBLIC_CS_API_URL CS_API_INTERNAL_URL CS_API_KEY`). Unchanged.
- The GitHub repo has a Vercel integration deploying `main` as Production; it is not serving the public domain.

### Integration decisions
- Feature base `18b7142` vs production `e6c9eec`: the two diffs share no files, so a cherry-pick was used instead of merging the feature branch. Dockerfile, compose, `svelte.config.js`, `hooks.server.ts`, `src/lib/api/*`, `/api/health`, lockfile and tests are byte-identical to `e6c9eec`.
- **Remediation `8a04ed5`:** the first live deploy (`b0020b8`) showed the `/tentang-kami` loader still fetching API activities and the legacy team roster. They were not rendered, but they were serialized into the page's hydration data (legacy names such as "Ust. Ali Hasan Bawazier … Board of Commissioners" in page source). The unused fetches were removed; the contact-form action is unchanged. Page weight went from 75.9 KB to 58.2 KB.

---

## 4. Production baseline (before deploy)

| Route | Status | Notes |
| --- | --- | --- |
| `/` | 200 | 8 screening token links |
| `/tentang-kami` | 200 | Old profile: no legal name, legacy roster, 0 v9 activities |
| `/aktivitas` | 308 | → `/tentang-kami#aktivitas` |
| `/berita` | 200 | 12 articles |
| `/edukasi` | 200 | 12 articles |
| `/screening` | 200 | 43 token links |
| `/komunitas` | 200 | — |
| `/api/health` | 200 | `{"status":"ok"}` |

Browser baseline: 0 console errors, 0 overflow, 0 broken images.

---

## 5. API regression (real production configuration)

Candidate images ran as isolated one-off containers (`docker compose run --no-deps`, no `media` alias, no published ports, production `media.env`), then were removed. Requests carried the edge-equivalent forwarding headers.

| Route | Baseline container `e6c9eec` | Candidate `8a04ed5` | Live after deploy |
| --- | --- | --- | --- |
| `/berita` | 200, 12 articles | 200, 12 articles | 200, 12 articles |
| `/edukasi` | 200, 12 articles | 200, 12 articles | 200, 12 articles |
| `/screening` | 200, 43 tokens | 200, 43 tokens | 200, 43 tokens |
| `/` | 200, 8 tokens | 200, 8 tokens | 200 |
| `/komunitas` | 200 | 200 | 200 |
| `/api/health` | 200 | 200 | 200 |

The earlier 503s on Windows were confirmed as local-only (missing `CS_API_KEY`). Candidate logs showed 0 application errors. No API, screening, Academy, auth, membership, financial or admin code was changed.

---

## 6. Live content verification (`/tentang-kami`, public domain)

| Item | Expected | Live |
| --- | --- | --- |
| Legal name `PT Kripto Syariah Indonesia` | present | ✅ |
| Vision + mission cards | 1 + 3 | ✅ 1 + 3 |
| Pillars | 3 | ✅ 3 |
| Products & services | 6 | ✅ 6 |
| Sharia Supervisory Board | 2 | ✅ 2 (Ust. Devin Halim Wijaya; Dr. KH. Izzuddin Edi Siswanto) |
| Executives | 5 | ✅ 5 (CEO, CSBO, CAO, CMO, CCO) |
| Activities | 12 | ✅ 12 |
| Media channels | 6 | ✅ 6 |
| Client + partner logos | 3 + 11 = 14 | ✅ 14 |
| Unidentified partner logo 07 | absent | ✅ absent |
| Contact | `contact@cryptosharia.id`, `+62 821-8658-4279`, `wa.me/6282186584279` | ✅ |
| `/aktivitas` | → `#aktivitas` | ✅ 308 → `/tentang-kami#aktivitas`, section visible |

### Dummy-content remediation evidence
Scan for `Ali Hasan`, `Dea Saka`, `Board of Commissioners`, `placehold.co`, `lorem ipsum`, `partner-logo-07` across all 8 live URLs gave **0 matches** after `8a04ed5`. The only flagged token, "Laksamana", is the authentic speaker named in the 3 March 2026 activity ("Ustadz Tengku Laksamana"), not the removed roster.

---

## 7. Browser QA (Playwright Chromium, public domain)

- Widths 360 / 390 / 768 / 1024 / 1440 × routes `/`, `/tentang-kami`, `/berita`, `/edukasi`, `/screening`, `/komunitas`.
- Horizontal overflow: **0**. Console / page / hydration errors: **0**. Broken images: **0** (`/tentang-kami` 41/41 at every width).
- Light (`rgb(252,252,252)`) and dark (`rgb(19,22,27)`) themes verified at 390 and 1440.
- Link check of `/tentang-kami`: all internal links 200. See §8 for non-200 external links.

### Production screenshots
- [tentang-kami-1440-light.jpg](screenshots/production/tentang-kami-1440-light.jpg)
- [tentang-kami-1440-dark.jpg](screenshots/production/tentang-kami-1440-dark.jpg)
- [tentang-kami-390-light.jpg](screenshots/production/tentang-kami-390-light.jpg)
- [tentang-kami-390-dark.jpg](screenshots/production/tentang-kami-390-dark.jpg)
- [home-1440.jpg](screenshots/production/home-1440.jpg)
- [home-390.jpg](screenshots/production/home-390.jpg)

---

## 8. Remaining limitations and pre-existing issues

1. **Resolved 2026-11-29 22:28 UTC by [ACADEMY_URL_HOTFIX_20261130.md](ACADEMY_URL_HOTFIX_20261130.md).** Original finding: **Academy links return HTTP 402 (pre-existing, not introduced by this release).** `PUBLIC_ACADEMY_URL` is not set in `media.env`, so `src/lib/config.ts` falls back to `https://cryptosharia-learning.vercel.app`, which currently responds 402. The same links were present in the baseline. `https://academy.cryptosharia.id` responds 200. Suggested fix, which needs separate authorization: add `PUBLIC_ACADEMY_URL=https://academy.cryptosharia.id` to `private/media.env` and recreate `media`.
2. LinkedIn returns 403 to automated clients (normal bot blocking).
3. Unidentified partner logo 07 stays unpublished pending stakeholder identification.
4. The `/aktivitas/[slug]` detail routes (API-backed) are unchanged; v9 activity cards are static and do not link to them.

---

## 9. Rollback procedure

Preserved on the VPS:
- Images: `cryptosharia-media:rollback-pre-v9-20261129` (= `staging-e6c9eec`, `172a2d1d2bec`) and `cryptosharia-media:prod-b0020b8`.
- Compose backups: `compose.yml.bak-20261129-pre-v9` (original), `compose.yml.bak-20261129-b0020b8`.

```bash
ssh deploy@177.202.249.19
cd ~/apps/cryptosharia-production-candidate
cp -p compose.yml compose.yml.bak-$(date +%Y%m%d%H%M)-8a04ed5
cp -p compose.yml.bak-20261129-pre-v9 compose.yml      # restores image staging-e6c9eec
docker compose config -q
docker compose up -d --no-deps media                   # recreates media only
docker inspect cryptosharia-production-candidate-media-1 --format '{{.Config.Image}} {{.State.Health.Status}}'
curl -sI https://www.cryptosharia.id/tentang-kami
```

The only difference between the backup and the current `compose.yml` is the `media` image line.

---

## 10. Scope compliance

- Only `cryptosharia-production-candidate-media-1` was recreated (start-time diff of all running containers before and after).
- No changes to DNS, Nginx Proxy Manager, edge config, env files, database, API, Academy, Admin, membership, financial or other services.
- No secrets printed or committed. Env inspection was limited to variable names.
- No images removed.

## 11. Git status

- `cryptosharia-media`: branch `release/company-profile-v9-20261129`, pushed, with this report on top of `8a04ed5`. Local `feat/vps-migration` and `main` untouched.
- `cryptosharia-profile`: `feature/company-profile-v9` imported locally (archive only, not pushed, not deployed).
