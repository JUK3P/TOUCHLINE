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
    if (depth > 6) return reject(new Error('Too many redirects'));
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
        'Accept': 'image/*,*/*'
      }
    };
    https.get(url, options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return resolve(download(res.headers.location, depth + 1));
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error('HTTP ' + res.statusCode + ' for ' + url));
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

const images = [
  ['Images/puma-future.jpg', 'https://dk3wdpvyk5ksy.cloudfront.net/wp-content/uploads/sites/244/2025/05/28214840/1884927.jpg'],
  ['Images/tiempo.jpg', 'https://soccerplususa.com/prodimages/37937-DEFAULT-l.jpg'],
  ['Images/tiro-jacket.jpg', 'https://cdn11.bigcommerce.com/s-a047b/images/stencil/1280x1280/products/24296/119901/White__20194.1768225100.jpg?c=2'],
  ['Images/puma-jersey.jpg', 'https://i.sportisimo.com/products/images/2812/2812197/700x700/puma-teamfinal-26-training-jersey_3.jpg'],
  ['Images/flight-ball.jpg', 'https://europeansports.com/cdn/shop/files/AURORA_FZ3023-100_PHSBZ001-1000_1024x.jpg?v=1719597966'],
  ['Images/goalkeeper-gloves.jpg', 'https://europeansports.com/cdn/shop/files/JY6296_1_HARDWARE_Photography_StandardView_transparent_1024x.png?v=1765302170']
];

function replaceOnce(src, find, replacement, label) {
  const count = src.split(find).length - 1;
  if (count !== 1) {
    throw new Error(label + ': expected 1 match, found ' + count);
  }
  return src.replace(find, replacement);
}

function insertAfter(src, anchor, addition, label) {
  const count = src.split(anchor).length - 1;
  if (count !== 1) {
    throw new Error(label + ': expected 1 anchor, found ' + count);
  }
  return src.replace(anchor, anchor + addition);
}

async function main() {
  for (const item of images) {
    const out = item[0];
    const url = item[1];
    const buf = await download(url);
    const info = await sharp(buf)
      .rotate()
      .flatten({ background: '#ffffff' })
      .resize(800, 800, { fit: 'contain', background: '#ffffff' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(out);
    console.log(out, info.width + 'x' + info.height, info.size + 'B');
  }

  const scriptPath = path.join(repo, 'script.js');
  let js = fs.readFileSync(scriptPath, 'utf8');

  const cleatsAddition = '\n\n    {\n        name: "Puma Future 7 Match FG/AG",\n        category: "cleats",\n        price: 89.99,\n        image: "Images/puma-future.jpg",\n        page: "puma-future.html"\n    },\n\n    {\n        name: "Nike Tiempo Legend 10 Academy",\n        category: "cleats",\n        price: 84.99,\n        image: "Images/tiempo.jpg",\n        page: "tiempo.html"\n    },';

  const jerseysAddition = '\n\n    {\n        name: "Adidas Tiro 26 Training Jacket",\n        category: "jerseys",\n        price: 74.99,\n        image: "Images/tiro-jacket.jpg",\n        page: "tiro-jacket.html"\n    },\n\n    {\n        name: "Puma teamFINAL 26 Training Jersey",\n        category: "jerseys",\n        price: 59.99,\n        image: "Images/puma-jersey.jpg",\n        page: "puma-jersey.html"\n    },';

  const conesAnchor = '        page: "cones.html"\n    }\n\n];';
  const accessoriesReplacement = '        page: "cones.html"\n    },\n\n    {\n        name: "Nike Flight Soccer Ball",\n        category: "accessories",\n        price: 162.00,\n        image: "Images/flight-ball.jpg",\n        page: "flight-ball.html"\n    },\n\n    {\n        name: "Adidas Predator Pro Goalkeeper Gloves",\n        category: "accessories",\n        price: 129.99,\n        image: "Images/goalkeeper-gloves.jpg",\n        page: "goalkeeper-gloves.html"\n    }\n\n];';

  js = insertAfter(js, '        page: "predator.html"\n    },', cleatsAddition, 'cleats anchor');
  js = insertAfter(js, '        page: "jersey.html"\n    },', jerseysAddition, 'jerseys anchor');
  js = replaceOnce(js, conesAnchor, accessoriesReplacement, 'accessories anchor');
  fs.writeFileSync(scriptPath, js);
  console.log('Updated script.js');

  const indexPath = path.join(repo, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  html = replaceOnce(html, '6 curated products', '12 curated products', 'hero meta count');
  html = replaceOnce(html, '<strong>6</strong><span>Curated products</span>', '<strong>12</strong><span>Curated products</span>', 'about stat count');
  html = replaceOnce(html, 'script.js?v=3', 'script.js?v=4', 'script version');
  fs.writeFileSync(indexPath, html);
  console.log('Updated index.html');

  run('git config user.name "github-actions[bot]"');
  run('git config user.email "41898282+github-actions[bot]@users.noreply.github.com"');
  run('git add Images/puma-future.jpg Images/tiempo.jpg Images/tiro-jacket.jpg Images/puma-jersey.jpg Images/flight-ball.jpg Images/goalkeeper-gloves.jpg script.js index.html');
  run('git commit -m "Add six new products to the catalog with real product photos" -m "🤖 Generated with Freebuff" -m "Co-Authored-By: Freebuff <noreply@freebuff.com>"');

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
