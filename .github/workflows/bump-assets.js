const fs = require('fs');

const files = ['index.html', 'cones.html', 'f50.html', 'inter.html', 'jersey.html', 'liverpool.html', 'predator.html', 'product.html', 'shin-guards.html', 'training-kit.html'];

for (const f of files) {
    let s = fs.readFileSync(f, 'utf8');
    const links = s.split('href="style.css"').length - 1;
    if (links !== 1) throw new Error(f + ': expected 1 stylesheet link, got ' + links);
    s = s.replace('href="style.css"', 'href="style.css?v=2"');
    if (f === 'index.html') {
        const scripts = s.split('<script src="script.js"></script>').length - 1;
        if (scripts !== 1) throw new Error(f + ': expected 1 script tag, got ' + scripts);
        s = s.replace('<script src="script.js"></script>', '<script src="script.js?v=2"></script>');
    }
    fs.writeFileSync(f, s);
}

console.log('asset versions bumped');
