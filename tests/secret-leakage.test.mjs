import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Dockerfile does not contain CS_API_KEY or secret injection', () => {
    const dockerfileContent = fs.readFileSync(path.resolve('Dockerfile'), 'utf-8');
    assert.doesNotMatch(dockerfileContent, /ARG\s+CS_API_KEY/i, 'Dockerfile must not declare ARG CS_API_KEY');
    assert.doesNotMatch(dockerfileContent, /ENV\s+CS_API_KEY/i, 'Dockerfile must not declare ENV CS_API_KEY');
});

test('.dockerignore ignores all .env secret files', () => {
    const dockerignoreContent = fs.readFileSync(path.resolve('.dockerignore'), 'utf-8');
    assert.match(dockerignoreContent, /\.env\*/, '.dockerignore must ignore .env* files');
});

test('No private secrets or API keys leaked into client bundles in build/client', () => {
    const clientDir = path.resolve('build/client');
    if (!fs.existsSync(clientDir)) {
        assert.fail('build/client directory does not exist. Run npm run build first.');
    }

    function scanDir(dir) {
        const files = fs.readdirSync(dir);
        for (const file of files) {
            const fullPath = path.join(dir, file);
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory()) {
                scanDir(fullPath);
            } else if (file.endsWith('.js')) {
                const content = fs.readFileSync(fullPath, 'utf-8');
                // Ensure no direct reference to private CS_API_KEY or $env/dynamic/private
                assert.doesNotMatch(
                    content,
                    /CS_API_KEY/,
                    `Client bundle ${file} leaked CS_API_KEY!`
                );
                assert.doesNotMatch(
                    content,
                    /\$env\/dynamic\/private/,
                    `Client bundle ${file} imported private environment!`
                );
            }
        }
    }

    scanDir(clientDir);
});
