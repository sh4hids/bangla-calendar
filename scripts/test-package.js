import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { env, execPath } from 'node:process';

const npm = env.npm_execpath;
assert.ok(npm, 'Run this check with npm run test:package');

const require = createRequire(import.meta.url);
const tsc = require.resolve('typescript/bin/tsc');
const temp = mkdtempSync(join(tmpdir(), 'bangla-calendar-package-'));

function run(args, cwd) {
  execFileSync(execPath, args, { cwd, stdio: 'inherit' });
}

try {
  run([npm, 'pack', '--ignore-scripts', '--quiet', '--pack-destination', temp]);
  const tarball = readdirSync(temp).find((file) => file.endsWith('.tgz'));
  assert.ok(tarball, 'npm pack did not create a tarball');
  writeFileSync(join(temp, 'package.json'), '{"private":true}');
  run(
    [
      npm,
      'install',
      '--offline',
      '--ignore-scripts',
      '--no-audit',
      '--no-fund',
      '--no-save',
      '--no-package-lock',
      join(temp, tarball),
    ],
    temp
  );

  const check = `assert.equal(getDate(new Date('2026-04-14T00:00:00+06:00')), 'মঙ্গলবার, ১ বৈশাখ, ১৪৩৩');`;
  run(
    [
      '--input-type=commonjs',
      '-e',
      `const assert = require('node:assert/strict');
       const { getDate } = require('bangla-calendar');
       ${check}`,
    ],
    temp
  );
  run(
    [
      '--input-type=module',
      '-e',
      `import assert from 'node:assert/strict';
       import { getDate } from 'bangla-calendar';
       ${check}`,
    ],
    temp
  );

  writeFileSync(
    join(temp, 'consumer.cts'),
    `import calendar = require('bangla-calendar');
     const date: string = calendar.getDate(new Date());`
  );
  writeFileSync(
    join(temp, 'consumer.mts'),
    `import { getDate } from 'bangla-calendar';
     const date: string = getDate(new Date());`
  );
  run(
    [
      tsc,
      '--noEmit',
      '--strict',
      '--module',
      'nodenext',
      'consumer.cts',
      'consumer.mts',
    ],
    temp
  );
} finally {
  rmSync(temp, { recursive: true, force: true });
}
