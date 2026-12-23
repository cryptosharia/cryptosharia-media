import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';

const port = '4322';
const origin = `http://127.0.0.1:${port}`;
const OLD_INVITE = 'EkyYn2gmXVN7tspbMvz6fx';
const CTAS = [
    ['Join Grup WA', 'https://chat.whatsapp.com/BSWj1DcOStzLO7febGEVtq'],
    ['Cek Screening Koin Halal Haram', 'https://t.me/cryptosharia_bot'],
    ['Beli Produk-produk Kami', 'https://lynk.id/cryptosharia/']
];

test('Portal CTAs render once with canonical, safe external links', async () => {
    const server = spawn('node', [path.resolve('build/index.js')], {
        env: {
            ...process.env,
            PORT: port,
            HOST: '127.0.0.1',
            ORIGIN: origin,
            // Unreachable on purpose: these pages must not depend on the API for CTAs.
            PUBLIC_CS_API_URL: 'http://127.0.0.1:9',
            CS_API_KEY: 'test-key'
        },
        stdio: 'ignore'
    });

    try {
        for (let i = 0; i < 50; i++) {
            if (await fetch(`${origin}/api/health`).then((r) => r.ok, () => false)) break;
            await new Promise((r) => setTimeout(r, 100));
        }

        const html = await (await fetch(`${origin}/komunitas`)).text();
        const anchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attrs, body]) => ({
            attrs,
            text: body.replace(/<[^>]*>|<!--.*?-->/g, '').replace('↗', '').trim()
        }));

        for (const [label, href] of CTAS) {
            const matches = anchors.filter((a) => a.text === label);
            assert.equal(matches.length, 1, `exactly one "${label}" CTA`);
            assert.match(matches[0].attrs, new RegExp(`href="${href.replaceAll('.', '\\.')}"`));
            assert.match(matches[0].attrs, /target="_blank"/);
            assert.match(matches[0].attrs, /rel="noopener noreferrer"/);
        }
        assert.ok(!html.includes(OLD_INVITE), 'old invite removed from /komunitas');

        const about = await (await fetch(`${origin}/tentang-kami`)).text();
        assert.ok(!about.includes(OLD_INVITE), 'old invite removed from /tentang-kami');
        assert.ok(about.includes(CTAS[0][1]), '/tentang-kami uses the new invite');
    } finally {
        server.kill();
    }
});
