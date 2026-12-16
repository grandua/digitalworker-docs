const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { check } = require('./check-details-names');

function run(...pages) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'details-test-'));
  try {
    pages.forEach((page, i) => fs.writeFileSync(path.join(dir, `${i}.html`), page));
    return check(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
test('detects repeated labels on different regions', () => {
  assert.equal(run('<details><summary>Show details</summary>One</details>', '<details><summary>Show details</summary>Two</details>')[0][0], 'show_details');
});
test('accepts exact duplicates and distinct explicit names', () => {
  const one = '<details data-details-id="one"><summary>Show details</summary>One</details>';
  const two = '<details data-details-id="two"><summary>Show details</summary>Two</details>';
  assert.equal(run(one, one, two).length, 0);
});
test('detects truncated-name and nested collisions', () => {
  const prefix = 'A'.repeat(60);
  assert.equal(run(`<details><summary>${prefix} one</summary>One</details>`, `<details><summary>${prefix} two</summary>Two</details>`)[0][0], 'a'.repeat(60));
  assert.equal(run('<details><summary>Outer</summary><details><summary>Same</summary>One</details></details><details><summary>Same</summary>Two</details>')[0][0], 'same');
});
