const fs = require('fs');
const path = require('path');
const https = require('https');
const { execSync } = require('child_process');
const sharp = require('sharp');

const repo = process.env.GITHUB_WORKSPACE || process.cwd();
process.chdir(repo);

function run(cmd) {
  execSync(cmd, { stdio: 'inherit' });
}

function download(url, depth = 0) {
  return new Promise((resolve, reject) => {
    if (depth > 5) return reject(new Error('Too many redirects'));
    https.get(url, { headers: { 'User-Agent': 'touchline-makeover' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return resolve(download(res.headers.location, depth + 1));
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error('HTTP ' + res.statusCode));
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

async function main() {
  const src = await download('https://www.codebuff.com/api/v1/generate-image/e815f918-0e67-43ee-bead-2910415e28a8.jpg');
  console.log('Downloaded hero source bytes:', src.length);

  const jpg = await sharp(src)
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  fs.writeFileSync('Images/hero.jpg', jpg);
  console.log('Wrote Images/hero.jpg bytes:', jpg.length);

  const pages = [
    'cones.html',
    'f50.html',
    'inter.html',
    'jersey.html',
    'liverpool.html',
    'predator.html',
    'product.html',
    'shin-guards.html',
    'training-kit.html'
  ];

  for (const page of pages) {
    const file = path.join(repo, page);
    const html = fs.readFileSync(file, 'utf8');
    if (!html.includes('style.css?v=2')) {
      console.log('No v2 reference in', page);
      continue;
    }
    fs.writeFileSync(file, html.split('style.css?v=2').join('style.css?v=3'));
    console.log('Bumped stylesheet version in', page);
  }

  run('git config user.name "github-actions[bot]"');
  run('git config user.email "41898282+github-actions[bot]@users.noreply.github.com"');
  run('git add Images/hero.jpg ' + pages.join(' '));
  run('git commit -m "Add TOUCHLINE hero image and bump product pages to new stylesheet" -m "🤖 Generated with Freebuff" -m "Co-Authored-By: Freebuff <noreply@freebuff.com>"');

  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      run('git push origin HEAD:main');
      console.log('Pushed on attempt', attempt);
      return;
    } catch (error) {
      console.log('Push attempt', attempt, 'failed, rebasing and retrying');
      run('git pull --rebase origin main');
    }
  }

  throw new Error('Could not push after 5 attempts');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
