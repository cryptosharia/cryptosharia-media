<script lang="ts">
    import { enhance } from '$app/forms';
    import Seo from '$lib/components/Seo.svelte';
    import {
        ABOUT_V9,
        ACTIVITY_FILTER_GROUPS_V9,
        CLIENTS_V9,
        COMMUNITY_COLLAB_V9,
        COMPANY_FACTS,
        CORPORATE_ACTIVITIES_V9,
        EXECUTIVE_TEAM_V9,
        MAIN_PILLARS_V9,
        MEDIA_CHANNELS_V9,
        MEDIA_REACH_V9,
        PRODUCTS_SERVICES_V9,
        SERVICE_SEGMENTS_V9,
        SHARIA_BOARD_V9,
        VERIFIED_PARTNERS_V9,
        VISION_MISSION_V9,
        type ActivityFilterGroup
    } from '$lib/data/company-profile-v9';
    import type { SubmitFunction } from '@sveltejs/kit';
    import type { ActionData, PageData } from './$types';

    let { data, form }: { data: PageData; form: ActionData | null } = $props();
    let submitting = $state(false);
    let selectedActivityGroup = $state<'Semua' | ActivityFilterGroup>('Semua');

    const filteredActivities = $derived(
        selectedActivityGroup === 'Semua'
            ? CORPORATE_ACTIVITIES_V9
            : CORPORATE_ACTIVITIES_V9.filter((item) => item.filterGroup === selectedActivityGroup)
    );

    const handleSubmit: SubmitFunction = () => {
        submitting = true;
        return async ({ update }) => {
            try {
                await update();
            } finally {
                submitting = false;
            }
        };
    };
</script>

<Seo
    title="Tentang Kami — CryptoSharia (PT Kripto Syariah Indonesia)"
    description="Company Profile resmi PT Kripto Syariah Indonesia (CryptoSharia): platform media, riset, screening kehalalan koin, dan komunitas kripto sesuai syariah."
    canonicalPath="/tentang-kami"
/>

<main id="main-content" class="site-main about-page">
    <!-- 1. Corporate Hero & Tentang Kami + Sekilas Facts -->
    <header class="container about-hero">
        <div class="about-hero-main">
            <p class="eyebrow page-enter page-enter-1">Company Profile · {ABOUT_V9.eyebrow}</p>
            <h1 class="page-enter page-enter-2">
                <span class="accent-word">CryptoSharia</span> Menghubungkan Inovasi Aset Digital dengan
                Prinsip-Prinsip Keuangan Islam.
            </h1>
            <p class="about-lead page-enter page-enter-3">{ABOUT_V9.description}</p>

            <div class="about-docs page-enter page-enter-4">
                <div class="about-docs-grid">
                    {#each ABOUT_V9.photos as photo (photo.alt)}
                        <figure class="doc-thumb">
                            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                        </figure>
                    {/each}
                </div>
                <p class="doc-caption">{ABOUT_V9.caption}</p>
            </div>
        </div>

        <aside class="sekilas-card page-enter page-enter-4" aria-label="Sekilas PT Kripto Syariah Indonesia">
            <p class="sekilas-eyebrow">Sekilas</p>
            <dl class="sekilas-list">
                {#each COMPANY_FACTS as fact (fact.label)}
                    <div>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                    </div>
                {/each}
            </dl>
        </aside>
    </header>

    <!-- 2. Visi & Misi -->
    <section id="visi-misi" class="about-band" aria-labelledby="visi-misi-title">
        <div class="container">
            <div class="section-intro">
                <p class="eyebrow">{VISION_MISSION_V9.eyebrow}</p>
                <h2 id="visi-misi-title">{VISION_MISSION_V9.title}</h2>
            </div>

            <div class="vm-grid">
                <article class="visi-card">
                    <span class="visi-quote" aria-hidden="true">“</span>
                    <p class="visi-label">Visi</p>
                    <p class="visi-text">{VISION_MISSION_V9.vision}</p>
                </article>

                <div class="misi-stack">
                    <p class="misi-label">Misi</p>
                    {#each VISION_MISSION_V9.missions as mission, i (mission.number)}
                        <article class="misi-card">
                            <span class="misi-num">{mission.number}</span>
                            <p>{mission.text}</p>
                        </article>
                    {/each}
                </div>
            </div>
        </div>
    </section>

    <!-- 3. Tiga Pilar Utama -->
    <section id="pilar" class="container section-block" aria-labelledby="pilar-title">
        <div class="section-intro">
            <p class="eyebrow">Pilar Utama</p>
            <h2 id="pilar-title">Tiga Pilar yang Saling Menguatkan</h2>
        </div>

        <div class="pillars-grid">
            {#each MAIN_PILLARS_V9 as pillar, i (pillar.number)}
                <article class="pillar-card">
                    <figure class="pillar-media">
                        <img src={pillar.image} alt={pillar.imageAlt} loading="lazy" decoding="async" />
                        <figcaption>{pillar.caption}</figcaption>
                    </figure>
                    <div class="pillar-body">
                        <div class="pillar-top">
                            <span class="pillar-num">{pillar.number}</span>
                            <h3>{pillar.title}</h3>
                        </div>
                        <p class="pillar-desc">{pillar.description}</p>
                        <ul class="pillar-bullets">
                            {#each pillar.bullets as bullet (bullet)}
                                <li>{bullet}</li>
                            {/each}
                        </ul>
                    </div>
                </article>
            {/each}
        </div>
    </section>

    <!-- 4. Enam Produk & Layanan -->
    <section id="produk-layanan" class="about-band" aria-labelledby="produk-title">
        <div class="container">
            <div class="section-intro">
                <p class="eyebrow">Produk &amp; Layanan</p>
                <h2 id="produk-title">Layanan untuk Individu, Institusi, dan Brand</h2>
            </div>

            <div class="products-layout">
                <aside class="products-summary-card">
                    <div>
                        <p class="products-count">6</p>
                        <h3>produk unggulan CryptoSharia</h3>
                    </div>
                    <ul class="segments-list">
                        {#each SERVICE_SEGMENTS_V9 as seg (seg.label)}
                            <li>
                                <strong>{seg.label}</strong>
                                <span>{seg.detail}</span>
                            </li>
                        {/each}
                    </ul>
                    <p class="products-note">
                        Ketersediaan program dan pendaftaran diinformasikan melalui kanal resmi CryptoSharia.
                    </p>
                </aside>

                <div class="products-right">
                    <div class="products-grid">
                        {#each PRODUCTS_SERVICES_V9 as item, i (item.number)}
                            {@const isExternal = item.href.startsWith('http')}
                            <article class="product-card">
                                <div class="product-head">
                                    <span class="product-num">{item.number}</span>
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p class="product-segment">{item.segment}</p>
                                    </div>
                                </div>
                                <p class="product-desc">{item.description}</p>
                                <div class="product-foot">
                                    <a
                                        href={item.href}
                                        target={isExternal ? '_blank' : undefined}
                                        rel={isExternal ? 'noopener noreferrer' : undefined}
                                    >
                                        {item.ctaLabel} {isExternal ? '↗' : '→'}
                                    </a>
                                </div>
                            </article>
                        {/each}
                    </div>

                    <div class="collab-callout">
                        <div>
                            <h3>{COMMUNITY_COLLAB_V9.title}</h3>
                            <p>{COMMUNITY_COLLAB_V9.description}</p>
                        </div>
                        <a class="button button-primary" href="#hubungi-kami">Ajukan Kolaborasi →</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 5. Struktur Manajemen: Dewan Pengawas Syariah & Tim Eksekutif -->
    <section id="tim" class="container section-block" aria-labelledby="tim-title">
        <div class="section-intro">
            <p class="eyebrow">Struktur Manajemen</p>
            <h2 id="tim-title">Dewan Pengawas Syariah &amp; Tim Eksekutif</h2>
        </div>

        <div class="mgmt-group">
            <h3 class="mgmt-subtitle">Dewan Pengawas Syariah</h3>
            <div class="dps-grid">
                {#each SHARIA_BOARD_V9 as member, i (member.name)}
                    <article class="dps-card">
                        <div class="dps-header">
                            <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
                            <div>
                                <h4>{member.name}</h4>
                                <span class="role-pill">{member.role}</span>
                            </div>
                        </div>
                        <p class="mgmt-focus">{member.focus}</p>
                        <ul class="dps-creds">
                            {#each member.credentials as cred (cred)}
                                <li>{cred}</li>
                            {/each}
                        </ul>
                    </article>
                {/each}
            </div>
        </div>

        <div class="mgmt-group">
            <h3 class="mgmt-subtitle">Tim Eksekutif</h3>
            <div class="exec-grid">
                {#each EXECUTIVE_TEAM_V9 as profile (profile.code)}
                    {@const isCeo = profile.code === 'CEO'}
                    {@const member = isCeo ? data.ceo : profile}
                    {#if member}
                        <article class="exec-card" class:exec-ceo={isCeo}>
                            <div class="exec-top">
                                {#if member.image}
                                    <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
                                {/if}
                                <span class="exec-badge">{profile.code}</span>
                                <h4>{member.name}</h4>
                                <p class="exec-role">{member.role}</p>
                            </div>
                            <div class="exec-body">
                                <p class="mgmt-focus">{member.focus}</p>
                                <p class="exec-desc">{member.description}</p>
                                <p class="exec-creds">{profile.credentials}</p>
                            </div>
                        </article>
                    {/if}
                {/each}
            </div>
        </div>
    </section>

    <!-- 6. Aktivitas Kami (12 Verified Activities) -->
    <section id="aktivitas" class="about-band" aria-labelledby="aktivitas-title">
        <div class="container">
            <div class="section-intro">
                <p class="eyebrow">Aktivitas Kami</p>
                <h2 id="aktivitas-title">Aktif Membangun Literasi Kripto yang Sesuai Syariah</h2>
                <p class="section-lead">
                    12 dokumentasi resmi seminar, webinar, bootcamp, kajian publik, pameran halal nasional,
                    dan kopdar komunitas CryptoSharia.
                </p>
            </div>

            <div class="activity-filters" role="group" aria-label="Filter kategori aktivitas">
                <button
                    type="button"
                    class="filter-chip"
                    class:is-active={selectedActivityGroup === 'Semua'}
                    onclick={() => (selectedActivityGroup = 'Semua')}
                >
                    Semua ({CORPORATE_ACTIVITIES_V9.length})
                </button>
                {#each ACTIVITY_FILTER_GROUPS_V9 as group (group)}
                    {@const count = CORPORATE_ACTIVITIES_V9.filter((a) => a.filterGroup === group).length}
                    <button
                        type="button"
                        class="filter-chip"
                        class:is-active={selectedActivityGroup === group}
                        onclick={() => (selectedActivityGroup = group)}
                    >
                        {group} ({count})
                    </button>
                {/each}
            </div>

            <ul class="v9-activity-grid" aria-label="Daftar 12 aktivitas CryptoSharia">
                {#each filteredActivities as activity (activity.id)}
                    <li class="v9-activity-card">
                        <div class="v9-activity-media">
                            <img src={activity.image} alt={activity.title} loading="lazy" decoding="async" />
                        </div>
                        <div class="v9-activity-body">
                            <div class="v9-activity-meta">
                                <span class="v9-activity-cat">{activity.category}</span>
                                <span class="v9-activity-date">{activity.dateLabel}</span>
                            </div>
                            <h3>{activity.title}</h3>
                            <p>{activity.description}</p>
                        </div>
                    </li>
                {/each}
            </ul>
        </div>
    </section>

    <!-- 7. Saluran Media & Jangkauan -->
    <section id="saluran-media" class="container section-block" aria-labelledby="media-title">
        <div class="section-intro">
            <p class="eyebrow">Saluran Media &amp; Jangkauan</p>
            <h2 id="media-title">Hadir di Setiap Kanal Umat Belajar dan Berdiskusi</h2>
        </div>

        <div class="media-layout">
            <aside class="reach-card">
                <div>
                    <p class="sekilas-eyebrow">Jangkauan Komunitas</p>
                    <p class="reach-big">{MEDIA_REACH_V9.communityCount}</p>
                    <p class="reach-label">{MEDIA_REACH_V9.communityLabel}</p>
                </div>
                <div class="reach-sub">
                    <span class="reach-sub-num">{MEDIA_REACH_V9.eventsCount}</span>
                    <span>{MEDIA_REACH_V9.eventsLabel}</span>
                </div>
            </aside>

            <div class="channels-grid">
                {#each MEDIA_CHANNELS_V9 as ch (ch.name)}
                    <a
                        class="channel-card"
                        href={ch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <strong>{ch.name}</strong>
                        <span>{ch.handle} ↗</span>
                    </a>
                {/each}
            </div>
        </div>
    </section>

    <!-- 8. Klien & Mitra (Separate Sections) -->
    <section id="klien-mitra" class="about-band" aria-labelledby="klien-mitra-title">
        <div class="container">
            <div class="section-intro">
                <p class="eyebrow">Dipercaya Oleh</p>
                <h2 id="klien-mitra-title">Klien &amp; Mitra</h2>
            </div>

            <div class="logos-section">
                <div class="logos-group">
                    <h3 class="logos-label">Klien</h3>
                    <div class="clients-grid">
                        {#each CLIENTS_V9 as client (client.name)}
                            <div class="logo-tile" class:logo-tile-dark={client.darkBg}>
                                <img src={client.logo} alt={client.name} title={client.name} loading="lazy" decoding="async" />
                            </div>
                        {/each}
                    </div>
                </div>

                <div class="logos-group">
                    <h3 class="logos-label">Mitra</h3>
                    <div class="partners-grid">
                        {#each VERIFIED_PARTNERS_V9 as partner (partner.name)}
                            <div class="logo-tile" class:logo-tile-dark={partner.darkBg}>
                                <img src={partner.logo} alt={partner.name} title={partner.name} loading="lazy" decoding="async" />
                            </div>
                        {/each}
                    </div>
                </div>

                <p class="logos-disclaimer">
                    Catatan: Pencantuman logo klien dan mitra menunjukkan kerja sama layanan, edukasi, media,
                    atau kolaborasi acara, dan tidak merupakan pengesahan ataupun fatwa kesesuaian syariah atas
                    seluruh produk atau layanan pihak ketiga.
                </p>
            </div>
        </div>
    </section>

    <!-- 9. Kontak Resmi & Kolaborasi -->
    <section id="hubungi-kami" class="container section-block" aria-labelledby="contact-title">
        <div class="about-contact">
            <div>
                <p class="eyebrow">Kontak Resmi</p>
                <h2 id="contact-title">
                    Mari Bertumbuh Bersama di Ekosistem Aset Digital yang
                    <span class="accent-word">Sesuai Syariah.</span>
                </h2>
                <p>Terbuka untuk kolaborasi edukasi, riset, media, dan kemitraan strategis bersama PT Kripto Syariah Indonesia.</p>
                <dl>
                    <div><dt>Email</dt><dd><a href="mailto:contact@cryptosharia.id">contact@cryptosharia.id</a></dd></div>
                    <div><dt>WhatsApp Official</dt><dd><a href="https://wa.me/6282186584279" target="_blank" rel="noopener noreferrer">+62 821-8658-4279 ↗</a></dd></div>
                    <div><dt>Website</dt><dd><a href="https://www.cryptosharia.id">www.cryptosharia.id</a></dd></div>
                    <div><dt>Instagram &amp; YouTube</dt><dd><a href="https://www.instagram.com/cryptosharia" target="_blank" rel="noopener noreferrer">@cryptosharia ↗</a></dd></div>
                    <div><dt>Alamat</dt><dd><a href="https://maps.google.com/?q=Jl.+Wibawa+Mukti+II+No.+6,+Jatiluhur,+Jatiasih,+Kota+Bekasi" target="_blank" rel="noopener noreferrer">Jl. Wibawa Mukti II No. 6, Jatiluhur, Jatiasih, Bekasi ↗</a></dd></div>
                </dl>
            </div>

            <form
                class="form-grid about-form"
                method="POST"
                action="?/sendMessage#hubungi-kami"
                aria-busy={submitting}
                use:enhance={handleSubmit}
            >
                <div class="field">
                    <label for="contact-name">Nama</label>
                    <input id="contact-name" class="input" name="name" autocomplete="name" required minlength="2" maxlength="120" value={form?.fields?.name ?? ''} />
                </div>
                <div class="field">
                    <label for="contact-email">Email</label>
                    <input id="contact-email" class="input" type="email" name="email" autocomplete="email" required maxlength="255" value={form?.fields?.email ?? ''} />
                </div>
                <div class="field">
                    <label for="contact-message">Pesan</label>
                    <textarea id="contact-message" class="textarea" name="message" required minlength="10" maxlength="5000">{form?.fields?.message ?? ''}</textarea>
                </div>
                <button class="button button-primary" type="submit" disabled={submitting}>
                    {submitting ? 'Mengirim…' : 'Kirim Pesan →'}
                </button>
                {#if data.messageSent}<div class="alert alert-success" role="status">Pesan berhasil dikirim. Terima kasih.</div>{/if}
                {#if form?.error}<div class="alert alert-error" role="alert">{form.error}</div>{/if}
            </form>
        </div>
    </section>
</main>

<style>
    .about-page {
        overflow-x: clip;
    }

    .about-page .eyebrow::before {
        display: none;
    }

    .accent-word {
        color: var(--accent-text);
    }

    /* Hero + Sekilas */
    .about-hero {
        display: grid;
        grid-template-columns: minmax(0, 1.5fr) minmax(260px, 0.85fr);
        align-items: start;
        gap: clamp(32px, 6vw, 72px);
        padding-block: clamp(48px, 7vw, 88px);
    }

    .about-hero h1 {
        margin: 0;
        font-size: clamp(1.9rem, 4.2vw, 3.1rem);
        line-height: 1.1;
        letter-spacing: -0.04em;
    }

    .about-lead {
        max-width: 660px;
        margin: 20px 0 0;
        color: var(--muted);
        line-height: 1.7;
    }

    .about-docs {
        margin-top: 28px;
    }

    .about-docs-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
    }

    .doc-thumb {
        margin: 0;
        overflow: hidden;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--surface);
    }

    .doc-thumb img {
        display: block;
        width: 100%;
        aspect-ratio: 3 / 2;
        object-fit: cover;
    }

    .doc-caption {
        margin: 8px 0 0;
        color: var(--muted);
        font-size: 0.78rem;
        font-style: italic;
    }

    .sekilas-card,
    .visi-card,
    .products-summary-card,
    .reach-card {
        padding: 28px;
        border: 1px solid rgb(255 255 255 / 12%);
        border-bottom: 4px solid var(--accent);
        border-radius: var(--radius-lg);
        background: #14171c;
        color: #f4f3ef;
        box-shadow: var(--shadow-md);
    }

    .sekilas-eyebrow {
        margin: 0;
        color: #ffad42;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.18em;
        text-transform: uppercase;
    }

    .sekilas-list {
        margin: 20px 0 0;
        display: grid;
        gap: 16px;
    }

    .sekilas-list > div {
        padding-bottom: 14px;
        border-bottom: 1px solid rgb(255 255 255 / 10%);
    }

    .sekilas-list > div:last-child {
        padding-bottom: 0;
        border-bottom: 0;
    }

    .sekilas-list dt {
        color: #aeb4be;
        font-size: 0.78rem;
    }

    .sekilas-list dd {
        margin: 4px 0 0;
        font-size: 1.08rem;
        font-weight: 700;
        color: #fff;
    }

    /* Section bands */
    .about-band {
        padding-block: clamp(56px, 7vw, 88px);
        border-block: 1px solid var(--border);
        background: color-mix(in srgb, var(--surface-muted) 54%, transparent);
    }

    .section-block {
        padding-block: clamp(56px, 7vw, 88px);
    }

    .section-intro {
        margin-bottom: 32px;
    }

    .section-intro h2 {
        margin: 0;
        font-size: clamp(1.65rem, 3.2vw, 2.45rem);
        line-height: 1.12;
        letter-spacing: -0.035em;
    }

    .section-lead {
        max-width: 660px;
        margin: 12px 0 0;
        color: var(--muted);
    }

    /* Visi & Misi */
    .vm-grid {
        display: grid;
        grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
        gap: 24px;
        align-items: stretch;
    }

    .visi-card {
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

    .visi-quote {
        color: #ffad42;
        font-size: 2.5rem;
        line-height: 1;
        font-weight: 700;
    }

    .visi-label,
    .misi-label {
        margin: 8px 0 0;
        color: var(--accent-text);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.18em;
        text-transform: uppercase;
    }

    .visi-card .visi-label {
        color: #ffad42;
    }

    .visi-text {
        margin: 12px 0 0;
        font-size: 1.12rem;
        line-height: 1.65;
        font-weight: 600;
        color: #fff;
    }

    .misi-stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
    }

    .misi-label {
        margin-top: 0;
    }

    .misi-card {
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 20px 22px;
        border: 1px solid var(--border);
        border-left: 4px solid var(--accent);
        border-radius: var(--radius);
        background: var(--surface);
    }

    .misi-num {
        color: var(--accent-text);
        font-size: 1.35rem;
        font-weight: 800;
        flex-shrink: 0;
    }

    .misi-card p {
        margin: 0;
        line-height: 1.55;
        font-weight: 500;
    }

    /* Pillars */
    .pillars-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 24px;
    }

    .pillar-card {
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        background: var(--surface);
        box-shadow: var(--shadow-sm);
    }

    .pillar-media {
        margin: 0;
        padding: 14px 14px 0;
    }

    .pillar-media img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border);
    }

    .pillar-media figcaption {
        margin-top: 8px;
        color: var(--muted);
        font-size: 0.75rem;
        font-style: italic;
        text-align: center;
    }

    .pillar-body {
        display: flex;
        flex: 1;
        flex-direction: column;
        padding: 18px 20px 22px;
    }

    .pillar-top {
        display: flex;
        align-items: baseline;
        gap: 10px;
    }

    .pillar-num {
        color: var(--accent-text);
        font-weight: 800;
        font-size: 0.85rem;
    }

    .pillar-body h3 {
        margin: 0;
        font-size: 1.15rem;
    }

    .pillar-desc {
        margin: 10px 0 0;
        color: var(--muted);
        font-size: 0.92rem;
        line-height: 1.6;
    }

    .pillar-bullets {
        margin: 16px 0 0;
        padding: 14px 0 0 18px;
        border-top: 1px solid var(--border);
        display: grid;
        gap: 6px;
        font-size: 0.88rem;
    }

    /* Products & Services */
    .products-layout {
        display: grid;
        grid-template-columns: minmax(260px, 0.72fr) minmax(0, 1.45fr);
        gap: 24px;
        align-items: stretch;
    }

    .products-summary-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
    }

    .products-count {
        margin: 0;
        color: #ffad42;
        font-size: 3.5rem;
        line-height: 1;
        font-weight: 800;
    }

    .products-summary-card h3 {
        margin: 8px 0 0;
        color: #fff;
        font-size: 1.25rem;
    }

    .segments-list {
        margin: 0;
        padding: 18px 0;
        border-block: 1px solid rgb(255 255 255 / 12%);
        list-style: none;
        display: grid;
        gap: 14px;
    }

    .segments-list li {
        display: grid;
        gap: 2px;
    }

    .segments-list strong {
        color: #fff;
        font-size: 0.9rem;
    }

    .segments-list span {
        color: #aeb4be;
        font-size: 0.8rem;
    }

    .products-note {
        margin: 0;
        color: #aeb4be;
        font-size: 0.78rem;
        line-height: 1.5;
    }

    .products-right {
        display: flex;
        flex-direction: column;
        gap: 18px;
    }

    .products-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
    }

    .product-card {
        display: flex;
        flex-direction: column;
        padding: 20px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--surface);
    }

    .product-head {
        display: flex;
        gap: 12px;
        align-items: flex-start;
    }

    .product-num {
        color: var(--accent-text);
        font-weight: 800;
        font-size: 1.1rem;
    }

    .product-head h3 {
        margin: 0;
        font-size: 1.02rem;
    }

    .product-segment {
        margin: 4px 0 0;
        color: var(--accent-text);
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    .product-desc {
        margin: 12px 0 0;
        color: var(--muted);
        font-size: 0.88rem;
        line-height: 1.55;
        flex: 1;
    }

    .product-foot {
        margin-top: 14px;
        padding-top: 10px;
        border-top: 1px solid var(--border);
        text-align: right;
    }

    .product-foot a {
        color: var(--accent-text);
        font-size: 0.82rem;
        font-weight: 700;
        text-decoration: none;
    }

    .product-foot a:hover {
        text-decoration: underline;
    }

    .collab-callout {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        padding: 20px 24px;
        border: 1px solid var(--border);
        border-left: 4px solid var(--accent);
        border-radius: var(--radius);
        background: var(--surface-selected);
    }

    .collab-callout h3 {
        margin: 0;
        color: var(--accent-text);
        font-size: 1rem;
    }

    .collab-callout .button {
        white-space: nowrap;
        flex-shrink: 0;
    }

    .collab-callout p {
        margin: 4px 0 0;
        font-size: 0.88rem;
        color: var(--text);
    }

    /* Management */
    .mgmt-group + .mgmt-group {
        margin-top: 44px;
    }

    .mgmt-subtitle {
        margin: 0 0 18px;
        font-size: 1.25rem;
    }

    .dps-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
    }

    .dps-card {
        padding: 24px;
        border: 1px solid var(--border);
        border-left: 4px solid var(--accent);
        border-radius: var(--radius-lg);
        background: var(--surface);
        box-shadow: var(--shadow-sm);
    }

    .dps-header {
        display: flex;
        align-items: center;
        gap: 18px;
    }

    .dps-header img {
        width: 84px;
        height: 84px;
        border-radius: 999px;
        border: 3px solid var(--accent);
        object-fit: cover;
        object-position: 50% 20%;
        flex-shrink: 0;
    }

    .dps-header h4 {
        margin: 0;
        font-size: 1.08rem;
    }

    .role-pill {
        display: inline-block;
        margin-top: 6px;
        padding: 3px 10px;
        border-radius: 999px;
        background: var(--surface-selected);
        color: var(--accent-text);
        font-size: 0.74rem;
        font-weight: 700;
    }

    .mgmt-focus {
        margin: 18px 0 0;
        padding-top: 14px;
        border-top: 1px solid var(--border);
        color: var(--accent-text);
        font-size: 0.88rem;
        font-weight: 700;
    }

    .dps-creds {
        margin: 12px 0 0;
        padding-left: 18px;
        display: grid;
        gap: 8px;
        font-size: 0.88rem;
        color: var(--muted);
        line-height: 1.5;
    }

    .exec-grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 16px;
    }

    .exec-card {
        display: flex;
        flex-direction: column;
        padding: 20px 16px;
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        background: var(--surface);
        text-align: center;
    }

    .exec-ceo {
        background: var(--surface-selected);
    }

    .exec-top {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .exec-top img {
        width: 84px;
        height: 84px;
        border-radius: 999px;
        border: 3px solid var(--accent);
        object-fit: cover;
        object-position: 50% 20%;
    }

    .exec-badge {
        margin-top: 12px;
        padding: 3px 10px;
        border-radius: 999px;
        background: var(--accent);
        color: var(--on-accent);
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.08em;
    }

    .exec-top h4 {
        margin: 10px 0 0;
        font-size: 0.96rem;
        line-height: 1.3;
    }

    .exec-role {
        margin: 4px 0 0;
        color: var(--muted);
        font-size: 0.76rem;
        font-style: italic;
    }

    .exec-body {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 8px;
        margin-top: 12px;
    }

    .exec-body .mgmt-focus {
        margin-top: 0;
        font-size: 0.8rem;
    }

    .exec-desc {
        margin: 0;
        font-size: 0.8rem;
        line-height: 1.5;
        color: var(--text);
        flex: 1;
    }

    .exec-creds {
        margin: 6px 0 0;
        padding-top: 10px;
        border-top: 1px solid var(--border);
        color: var(--muted);
        font-size: 0.72rem;
        font-style: italic;
        line-height: 1.45;
    }

    /* Activities */
    .activity-filters {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 24px;
    }

    .filter-chip {
        padding: 8px 14px;
        border: 1px solid var(--border-control);
        border-radius: 999px;
        background: var(--surface);
        color: var(--text);
        font-size: 0.82rem;
        font-weight: 600;
        cursor: pointer;
        transition: background var(--motion-micro) var(--ease-standard), border-color var(--motion-micro) var(--ease-standard);
    }

    .filter-chip.is-active {
        border-color: var(--accent);
        background: var(--accent);
        color: var(--on-accent);
    }

    .v9-activity-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .v9-activity-card {
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        background: var(--surface);
        box-shadow: var(--shadow-sm);
    }

    .v9-activity-media img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
    }

    .v9-activity-body {
        padding: 18px 20px 20px;
    }

    .v9-activity-meta {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
    }

    .v9-activity-cat {
        color: var(--accent-text);
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    .v9-activity-date {
        color: var(--muted);
        font-size: 0.76rem;
        font-weight: 600;
    }

    .v9-activity-body h3 {
        margin: 0;
        font-size: 1.05rem;
        line-height: 1.3;
    }

    .v9-activity-body p {
        margin: 8px 0 0;
        color: var(--muted);
        font-size: 0.86rem;
        line-height: 1.55;
    }

    /* Media Channels */
    .media-layout {
        display: grid;
        grid-template-columns: minmax(250px, 0.72fr) minmax(0, 1.45fr);
        gap: 24px;
        align-items: stretch;
    }

    .reach-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
    }

    .reach-big {
        margin: 12px 0 0;
        font-size: 3rem;
        line-height: 1;
        font-weight: 800;
        color: #fff;
    }

    .reach-label {
        margin: 8px 0 0;
        color: #d0d4dc;
        font-size: 0.88rem;
    }

    .reach-sub {
        display: flex;
        align-items: baseline;
        gap: 10px;
        padding-top: 18px;
        border-top: 1px solid rgb(255 255 255 / 12%);
        color: #d0d4dc;
        font-size: 0.84rem;
    }

    .reach-sub-num {
        color: #ffad42;
        font-size: 1.75rem;
        font-weight: 800;
    }

    .channels-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
    }

    .channel-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 24px 16px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--surface);
        text-align: center;
        text-decoration: none;
        color: var(--text);
        transition: border-color var(--motion-micro) var(--ease-standard), transform var(--motion-micro) var(--ease-standard);
    }

    .channel-card:hover {
        border-color: var(--accent);
        transform: translateY(-2px);
    }

    .channel-card strong {
        font-size: 1rem;
    }

    .channel-card span {
        color: var(--accent-text);
        font-size: 0.84rem;
        font-weight: 600;
    }

    /* Clients & Partners */
    .logos-section {
        display: grid;
        gap: 28px;
    }

    .logos-label {
        margin: 0 0 14px;
        color: var(--accent-text);
        font-size: 0.74rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
    }

    .clients-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
    }

    .partners-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 14px;
    }

    .logo-tile {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 92px;
        padding: 14px 18px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: #ffffff;
    }

    .logo-tile-dark {
        border-color: #2b303b;
        background: #14171c;
    }

    .logo-tile img {
        max-height: 48px;
        max-width: 100%;
        width: auto;
        object-fit: contain;
    }

    .logos-disclaimer {
        margin: 0;
        color: var(--muted);
        font-size: 0.78rem;
        line-height: 1.5;
    }

    /* Contact */
    .about-contact {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: clamp(32px, 6vw, 72px);
        align-items: start;
    }

    .about-contact h2 {
        margin: 0;
        font-size: clamp(1.65rem, 3.2vw, 2.35rem);
        line-height: 1.15;
    }

    .about-contact > div > p:last-of-type {
        margin: 14px 0 0;
        color: var(--muted);
    }

    .about-contact dl {
        margin: 24px 0 0;
        display: grid;
        gap: 12px;
    }

    .about-contact dl > div {
        display: grid;
        grid-template-columns: 150px minmax(0, 1fr);
        gap: 12px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--border);
    }

    .about-contact dt {
        color: var(--muted);
        font-size: 0.84rem;
    }

    .about-contact dd {
        margin: 0;
        font-weight: 600;
        word-break: break-word;
    }

    .about-contact dd a {
        color: var(--text);
        text-decoration: none;
    }

    .about-contact dd a:hover {
        color: var(--accent-text);
    }

    @media (max-width: 1080px) {
        .exec-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .pillars-grid,
        .v9-activity-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 820px) {
        .about-hero,
        .vm-grid,
        .products-layout,
        .dps-grid,
        .media-layout,
        .about-contact {
            grid-template-columns: minmax(0, 1fr);
        }

        .channels-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .partners-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .collab-callout {
            flex-direction: column;
            align-items: flex-start;
        }
    }

    @media (max-width: 600px) {
        .about-docs-grid,
        .pillars-grid,
        .products-grid,
        .exec-grid,
        .v9-activity-grid,
        .clients-grid {
            grid-template-columns: minmax(0, 1fr);
        }

        .partners-grid,
        .channels-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .about-contact dl > div {
            grid-template-columns: minmax(0, 1fr);
            gap: 4px;
        }
    }
</style>
