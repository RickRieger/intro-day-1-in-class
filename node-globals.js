// Lets the browser tests (test.js, cleanup.test.js) run in Node too, for
// GitHub Actions, using Node's built-in test runner (no Mocha needed).
// In the browser, index.html loads Mocha, Chai and functions.js with
// <script> tags, so they're globals; this does the same in Node.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { describe, it } = require('node:test');

global.describe = describe;
global.it = it;
global.chai = require('chai');
// test.js defines "expect"; in the browser later scripts share it, but in
// Node each file is separate, so cleanup.test.js gets it from here
global.expect = global.chai.expect;

// Top-level "const" in a script isn't added to the global object, so
// run functions.js with "var" instead, making each function a global
// just like in the browser
const code = fs.readFileSync(path.join(__dirname, 'functions.js'), 'utf8');
vm.runInThisContext(code.replace(/^const /gm, 'var '), { filename: 'functions.js' });
