import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import http from 'node:http';
import path from 'node:path';

test('Production server smoke test across core pages, news, articles, tokens, and healthcheck', async () => {
    const fixturePort = '8799';
    const serverPort = '4321';

    // 1. Launch local API fixture server
    const fixtureProcess = spawn(
        process.execPath,
        [path.resolve('scripts/local-api-fixture.mjs')],
        {
            env: {
                ...process.env,
                LOCAL_FIXTURE_PORT: fixturePort,
                LOCAL_FRONTEND_URL: `http://127.0.0.1:${serverPort}`
            },
            stdio: ['ignore', 'pipe', 'pipe']
        }
    );

    let fixtureStderr = '';
    fixtureProcess.stderr.on('data', (c) => { fixtureStderr += c.toString(); });

    // Wait for fixture server to respond
    await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error(`Fixture server failed to start: ${fixtureStderr}`)), 4000);
        const interval = setInterval(async () => {
            try {
                const res = await fetch(`http://127.0.0.1:${fixturePort}/posts`, {
                    headers: { 'api-key': 'local-fixture-key' }
                });
                if (res.ok) {
                    clearTimeout(timeout);
                    clearInterval(interval);
                    resolve(true);
                }
            } catch {
                // Polling until socket binds
            }
        }, 100);
    });

    // 2. Launch production standalone SvelteKit build server
    const serverProcess = spawn('node', [path.resolve('build/index.js')], {
        env: {
            ...process.env,
            NODE_ENV: 'production',
            PORT: serverPort,
            HOST: '127.0.0.1',
            ORIGIN: `http://127.0.0.1:${serverPort}`,
            PUBLIC_APP_URL: `http://127.0.0.1:${serverPort}`,
            PUBLIC_CS_API_URL: `http://127.0.0.1:${fixturePort}`,
            PUBLIC_USE_MOCK_API: 'false',
            CS_API_KEY: 'local-fixture-key'
        },
        stdio: ['ignore', 'pipe', 'pipe']
    });

    let serverStderr = '';
    serverProcess.stderr.on('data', (c) => { serverStderr += c.toString(); });

    // Wait for SvelteKit server to respond
    await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error(`SvelteKit server failed to start: ${serverStderr}`)), 5000);
        const interval = setInterval(async () => {
            try {
                const res = await fetch(`http://127.0.0.1:${serverPort}/api/health`);
                if (res.ok) {
                    clearTimeout(timeout);
                    clearInterval(interval);
                    resolve(true);
                }
            } catch {
                // Polling until socket binds
            }
        }, 100);
    });

    try {
        // A. Healthcheck Endpoint
        const healthRes = await fetch(`http://127.0.0.1:${serverPort}/api/health`);
        assert.equal(healthRes.status, 200, '/api/health should return 200');
        const healthJson = await healthRes.json();
        assert.equal(healthJson.status, 'ok', 'health status should be "ok"');
        assert.ok(typeof healthJson.uptime === 'number', 'uptime should be a number');

        // B. Homepage
        const homeRes = await fetch(`http://127.0.0.1:${serverPort}/`);
        assert.equal(homeRes.status, 200, 'Homepage / should return 200');
        const homeHtml = await homeRes.text();
        assert.ok(homeHtml.includes('CryptoSharia'), 'Homepage should contain "CryptoSharia"');

        // C. Berita / News Page & Items loading
        const newsRes = await fetch(`http://127.0.0.1:${serverPort}/berita`);
        assert.equal(newsRes.status, 200, '/berita should return 200');
        const newsHtml = await newsRes.text();
        assert.ok(newsHtml.toLowerCase().includes('<!doctype html>'), '/berita should return HTML');
        assert.ok(newsHtml.includes('Berita'), '/berita should mention Berita');

        // D. Article Detail Page
        const articleRes = await fetch(`http://127.0.0.1:${serverPort}/artikel/dasar-aset-kripto`);
        assert.ok([200, 404].includes(articleRes.status), `/artikel should return a valid HTTP code, got ${articleRes.status}`);

        // E. Screening / Crypto Assets Page
        const screeningRes = await fetch(`http://127.0.0.1:${serverPort}/screening`);
        assert.equal(screeningRes.status, 200, '/screening should return 200');

        // F. Screening Detail Page (Token)
        const tokenRes = await fetch(`http://127.0.0.1:${serverPort}/screening/bitcoin-local`);
        assert.ok([200, 404].includes(tokenRes.status), `/screening/bitcoin-local returned ${tokenRes.status}`);

        // G. Riset Page
        const risetRes = await fetch(`http://127.0.0.1:${serverPort}/riset`);
        assert.equal(risetRes.status, 200, '/riset should return 200');

        // H. Edukasi Page
        const eduRes = await fetch(`http://127.0.0.1:${serverPort}/edukasi`);
        assert.equal(eduRes.status, 200, '/edukasi should return 200');

        // I. Komunitas Page
        const komRes = await fetch(`http://127.0.0.1:${serverPort}/komunitas`);
        assert.equal(komRes.status, 200, '/komunitas should return 200');

        // J. Tentang Kami Page
        const tentangRes = await fetch(`http://127.0.0.1:${serverPort}/tentang-kami`);
        assert.equal(tentangRes.status, 200, '/tentang-kami should return 200');

        // K. Legacy domain redirect (via hooks.server.ts)
        const redirectRes = await new Promise((resolve, reject) => {
            const req = http.request({
                host: '127.0.0.1',
                port: Number(serverPort),
                path: '/',
                headers: { Host: 'portal.cryptosharia.id' }
            }, (res) => {
                resolve({ status: res.statusCode, location: res.headers.location });
            });
            req.on('error', reject);
            req.end();
        });
        assert.equal(redirectRes.status, 308, 'Legacy portal host should return 308 redirect');
        assert.equal(redirectRes.location, 'https://www.cryptosharia.id/komunitas');

    } finally {
        serverProcess.kill('SIGTERM');
        fixtureProcess.kill('SIGTERM');
    }
});
