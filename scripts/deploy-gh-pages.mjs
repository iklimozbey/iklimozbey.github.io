import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const distDir = join(root, 'dist');

if (!existsSync(distDir)) {
  console.error('dist/ bulunamadı. Önce `npm run build` çalıştırın.');
  process.exit(1);
}

const git = (args, cwd = root) =>
  execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

const remoteUrl = git(['remote', 'get-url', 'origin']);
const userName = git(['config', 'user.name']);
const userEmail = git(['config', 'user.email']);

const stageDir = mkdtempSync(join(tmpdir(), 'iklim-gh-pages-'));
try {
  cpSync(distDir, stageDir, { recursive: true });
  writeFileSync(join(stageDir, '.nojekyll'), '');

  execFileSync('git', ['init', '-b', 'gh-pages'], { cwd: stageDir, stdio: 'inherit' });
  execFileSync('git', ['config', 'user.name', userName], { cwd: stageDir, stdio: 'inherit' });
  execFileSync('git', ['config', 'user.email', userEmail], { cwd: stageDir, stdio: 'inherit' });
  execFileSync('git', ['add', '-A'], { cwd: stageDir, stdio: 'inherit' });
  execFileSync('git', ['commit', '-m', 'Deploy to GitHub Pages'], { cwd: stageDir, stdio: 'inherit' });
  execFileSync('git', ['remote', 'add', 'origin', remoteUrl], { cwd: stageDir, stdio: 'inherit' });
  execFileSync('git', ['push', '--force', 'origin', 'gh-pages'], { cwd: stageDir, stdio: 'inherit' });
  console.log('\nGitHub Pages (gh-pages) güncellendi.');
} finally {
  rmSync(stageDir, { recursive: true, force: true });
}
