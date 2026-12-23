# CS-LP-P01 — Portal Integration

**Status:** `CS_LP_P01_PRODUCTION_VERIFIED`
**Deployed:** 23 December 2026, 17:54 WIB (10:54 UTC)
**Portal:** https://portal.cryptosharia.id → https://www.cryptosharia.id/komunitas
**PR:** https://github.com/cryptosharia/cryptosharia-media/pull/19

## 1. Requirements

| Requirement | Before | After | Test evidence | Production evidence | Status |
|---|---|---|---|---|---|
| BR-01 Join Grup WA | Old invite `EkyYn2…` ("Gabung WhatsApp") | `https://chat.whatsapp.com/BSWj1DcOStzLO7febGEVtq` | `tests/portal-links.test.mjs`, `evidence/browser-qa/` | `evidence/production/` | PASS |
| BR-02 Cek Screening Koin Halal Haram | Not on the portal page (bot listed only on `/tentang-kami`) | `https://t.me/cryptosharia_bot` | same | same | PASS |
| BR-03 Beli Produk-produk Kami | Not present | `https://lynk.id/cryptosharia/` | same | same | PASS |

## 2. Source audit

- Portal owner: `cryptosharia-media`. `src/hooks.server.ts` redirects `portal.cryptosharia.id` to `/komunitas`. The old `cryptosharia-portal` repository is no longer what that host serves.
- Links are hardcoded in `src/lib/config.ts`; no Admin CMS setting exists for them.
- **Source drift found:** production ran `prod-5dd71dd`, built from `8a04ed5` plus an uncommitted patch stored only on the VPS (CEO profile from Unified Admin on `/tentang-kami`). The patch hash matched the server's working tree. It is now committed as `015614c`.
- Baseline: media, api, postgres and redis healthy or up; public routes 200; disk 39% used; 5.4 GiB memory available; no error lines in the media log for the previous 24 h.

## 3. Implementation

Commit `6e87d1a` on `feat/cs-lp-p01-portal-integration`:

- `src/lib/config.ts`: the three URLs in `COMMUNITY_LINKS`.
- `src/routes/komunitas/+page.svelte`: two cards added to the existing join grid; WhatsApp button relabelled; button wrapping and spacing.
- `src/lib/data/company-profile-v9.ts`: `/tentang-kami` uses the same config, so the old invite is gone there too.
- `tests/portal-links.test.mjs`: new regression test.

Card headings, the small tags ("Bot Telegram", "Toko resmi") and the descriptions are implementation copy, not stakeholder wording.

## 4. Tests

- `npm ci`, `svelte-check` (0 errors, 0 warnings), `build:node`, `test:unit` 7/7. The project has no lint script.
- Playwright (`evidence/qa.mjs`): Chromium, Firefox, WebKit × light, dark × 320, 375, 390, 430, 768, 1024, 1440, 1920 px. 48/48 runs without failures, locally and on production: exact hrefs, one of each CTA, keyboard reach, focus outline, horizontal overflow, clipped buttons, console errors.
- `evidence/before/`, `evidence/browser-qa/`, `evidence/production/`: screenshots and `report.json`.

## 5. Security

Static HTTPS destinations with `rel="noopener noreferrer"`. No redirect logic, query parameters, scripts, dependencies, secrets or access-control changes. The lockfile is unchanged; `npm audit` reports existing advisories that were not addressed here.

## 6. Deployment

- Built on the VPS from a clone at `~/apps/cryptosharia-vps-sources/media-6e87d1a`.
- Source differences from the live build: the three source files, the new test, and docs/env templates only.
- Candidate container checked before the switch, then removed.
- Image: `cryptosharia-media:prod-5dd71dd` → `cryptosharia-media:prod-6e87d1a` (`sha256:5cfcb7d9d87f…`).
- Only `cryptosharia-production-candidate-media-1` was recreated; no other container's start time changed.

## 7. Production verification

| Check | Result |
|---|---|
| PV-01 to PV-04: portal loads, three canonical URLs | PASS |
| PV-05 to PV-08: desktop, mobile, light, dark | PASS |
| PV-09 native screening | PASS (200; 43 tokens in the candidate container) |
| PV-10 Academy | PASS (200; one 401 console entry while signed out) |
| PV-11 API, PV-12 Admin | PASS (200) |
| PV-13 console errors on the portal | PASS (none) |
| PV-14 running revision | PASS (`prod-6e87d1a`, healthy) |
| PV-15 other services unchanged | PASS |

External destinations: the WhatsApp invite preview shows "4️⃣ Thullab Crypto sharia 4" (the old link showed group 3). The Telegram page resolves to "Crypto Sharia Bot". The Lynk storefront loads in a browser (`curl` gets 403 from bot protection). No group was joined, no chat started, nothing bought, so invite capacity and bot replies are not verified.

## 8. Rollback

```bash
ssh deploy@177.202.249.19
cd ~/apps/cryptosharia-production-candidate
cp -p compose.yml.bak-pre-6e87d1a compose.yml
docker compose up -d --no-deps media
```

Image `prod-5dd71dd` is retained. The rollback was not exercised.

## 9. Open items

- Later releases must be built from `release/company-profile-v9-20261129` (which receives PR 19) or a descendant, or these links revert. `main` does not contain this change.
- `profile.cryptosharia.id` (separate app, `cryptosharia-profile`) still carries the old invite. Not changed.
- Not tested on a physical phone; mobile results come from browser viewport emulation.

## 10. Stakeholder message (not sent)

> Bismillah, assalamu'alaikum warahmatullahi wabarakatuh ustadz.
>
> Alhamdulillah, tiga permintaan perubahan di landing page portal CryptoSharia sudah ana selesaikan:
>
> 1. Link Join Grup WA sudah diperbarui.
> 2. Akses Cek Screening Koin Halal Haram melalui bot Telegram sudah ditambahkan.
> 3. Link Beli Produk-produk Kami sudah ditambahkan.
>
> Semuanya sudah ana terapkan di website dan uji melalui tampilan desktop maupun mobile.
>
> Silakan dicek kembali ya ustadz:
> https://portal.cryptosharia.id
>
> Afwan baru bisa ana selesaikan. Jazakallahu khairan.
