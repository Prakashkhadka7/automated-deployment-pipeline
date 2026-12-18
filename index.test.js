const { test } = require('node:test');
const assert = require('node:assert');
const { greet } = require('./index');

test('greet should return a welcome message', () => {
  assert.strictEqual(
    greet('Developer'),
    "Hello, Developer! Welcome to git and it's commands training."
  );
});