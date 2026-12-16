// Check rendered pages: node scripts/check-details-names.js _site
const fs = require('node:fs');
const path = require('node:path');
const { parse } = require('node-html-parser');

function check(directory) {
  const names = new Map();
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) visit(file);
      else if (entry.isFile() && entry.name.endsWith('.html')) {
        const document = parse(fs.readFileSync(file, 'utf8'));
        for (const details of document.querySelectorAll('details')) {
          const summary = details.querySelector('summary');
          const text = summary ? summary.textContent.replace(/\s+/g, ' ').trim() : '';
          if (!text) continue;
          const name = details.getAttribute('data-details-id') || text.toLowerCase()
            .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').replace(/_{2,}/g, '_').substring(0, 60);
          const occurrences = names.get(name) || [];
          occurrences.push({ file, content: details.toString() });
          names.set(name, occurrences);
        }
      }
    }
  }
  visit(directory);
  return [...names].filter(([, items]) => items.some(item => item.content !== items[0].content));
}

if (require.main === module) {
  const directory = process.argv[2];
  if (!directory || !fs.existsSync(directory) || !fs.statSync(directory).isDirectory()) {
    console.error('Usage: node scripts/check-details-names.js <built-site-directory>');
    process.exit(2);
  }
  const issues = check(directory);
  for (const [name, items] of issues) {
    console.error(`Collision for details_name=${JSON.stringify(name)}:`);
    for (const item of items) console.error(`  ${item.file}`);
  }
  if (issues.length) {
    console.error('Assign distinct data-details-id values to different regions with the same name.');
    process.exit(1);
  }
  console.log('No conflicting details tracking names found.');
}
module.exports = { check };
