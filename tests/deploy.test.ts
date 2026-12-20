// SPDX-License-Identifier: GPL-3.0-or-later
// Chế độ máy chủ (VPS): mã khởi tạo, Host, sao lưu.
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, describe, expect, it } from 'vitest';
import { Db } from '../apps/server/src/db/database.ts';
import { AppContext } from '../apps/server/src/core/context.ts';
import { buildApp } from '../apps/server/src/http/app.ts';
import { createBackup, listBackups } from '../apps/server/src/core/backup.ts';

const dirs: string[] = [];
const tmpDir = () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ch-test-'));
  dirs.push(d);
  return d;
};
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

describe('server mode', () => {
  it('requires setup token, checks Host, deletes token file after setup', async () => {
    const dataDir = tmpDir();
    fs.writeFileSync(path.join(dataDir, 'setup-token.txt'), 'tok-123');
    const db = new Db(':memory:');
    db.migrate();
    const ctx = new AppContext(db, {
      dataDir,
      version: 'test',
      masterKey: randomBytes(32),
      server: { allowedHosts: ['center.example.test'], secureCookie: true, setupToken: 'tok-123' },
    });
    const app = await buildApp(ctx, { trustProxy: 'loopback,uniquelocal' });
    const host = 'center.example.test';

    expect((await app.inject({ url: '/api/v1/health', headers: { host: 'evil.example' } })).statusCode).toBe(421);
    expect((await app.inject({ url: '/api/v1/health', headers: { host: '127.0.0.1' } })).statusCode).toBe(200);

    const payload = { fullName: 'Chủ', username: 'owner', password: 'owner12345' };
    const bad = await app.inject({ method: 'POST', url: '/api/v1/setup', headers: { host }, payload: { ...payload, setupToken: 'sai' } });
    expect(bad.statusCode).toBe(403);
    const ok = await app.inject({ method: 'POST', url: '/api/v1/setup', headers: { host }, payload: { ...payload, setupToken: 'tok-123' } });
    expect(ok.statusCode).toBe(200);
    expect(fs.existsSync(path.join(dataDir, 'setup-token.txt'))).toBe(false);

    const login = await app.inject({ method: 'POST', url: '/api/v1/auth/login', headers: { host }, payload: { username: 'owner', password: 'owner12345' } });
    expect(login.statusCode).toBe(200);
    expect(String(login.headers['set-cookie'])).toMatch(/Secure/i);
    await app.close();
  });
});

describe('backup', () => {
  it('writes a consistent copy and keeps only the newest N per reason', () => {
    const dir = tmpDir();
    const db = new Db(path.join(dir, 'center.db'));
    db.migrate();
    db.run("INSERT INTO settings(key, value_json, updated_at) VALUES ('x', '1', 0)");
    const opts = { dir: path.join(dir, 'backups'), keep: 2 };

    fs.mkdirSync(opts.dir);
    for (const d of ['20200101', '20200102', '20200103']) fs.writeFileSync(path.join(opts.dir, `center-${d}-000000-hang-ngay.db`), '');
    const fresh = createBackup(db, opts, 'hang-ngay');
    createBackup(db, opts, 'truoc-nang-cap');
    db.close();

    const names = listBackups(opts).map((b) => b.name);
    expect(names).toHaveLength(3);
    expect(names).toContain('center-20200103-000000-hang-ngay.db');
    expect(names).toContain(path.basename(fresh));
    expect(names.filter((n) => n.endsWith('-truoc-nang-cap.db'))).toHaveLength(1);

    const copy = new DatabaseSync(fresh, { readOnly: true });
    expect({ ...(copy.prepare("SELECT value_json FROM settings WHERE key = 'x'").get() as object) }).toEqual({ value_json: '1' });
    copy.close();
  });
});

describe('deploy/install.sh', () => {
  it('ghi vào .env đúng các biến docker-compose.yml cần (không sót tiền tố của khuôn khác)', () => {
    const read = (f: string) => fs.readFileSync(path.join(__dirname, '..', 'deploy', f), 'utf8');
    const install = read('install.sh');
    const compose = read('docker-compose.yml');
    const printf = install.match(/printf '([^']*)'[^\n]*> \.env/);
    expect(printf).toBeTruthy();
    const written = [...printf![1]!.matchAll(/(?:^|\\n)([A-Z_]+)=/g)].map((m) => m[1]!);
    const used = new Set([...compose.matchAll(/\$\{([A-Z_]+)/g)].map((m) => m[1]!));
    const required = [...compose.matchAll(/\$\{([A-Z_]+):\?/g)].map((m) => m[1]!);
    expect(written.filter((v) => !used.has(v))).toEqual([]);
    expect(required.filter((v) => !written.includes(v))).toEqual([]);
    expect(read('.env.example').match(/^[A-Z_]+(?==)/gm)!.filter((v) => !used.has(v))).toEqual([]);
  });
});
