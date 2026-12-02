# Intro Day 1: In-Class Warm-Up

[![Tests](https://github.com/RickRieger/intro-day-1-in-class/actions/workflows/tests.yml/badge.svg)](https://github.com/RickRieger/intro-day-1-in-class/actions/workflows/tests.yml)

### 🔗 Test report: **[rickrieger.github.io/intro-day-1-in-class](https://rickrieger.github.io/intro-day-1-in-class/)**

A warm-up from the first day of a new unit at the **Code Immersives** bootcamp in New York City (**May 2021**): 20 small JavaScript functions, each checked by a **Mocha** test using **Chai**'s `expect`. They start with "return an empty string" and work up to filtering odd numbers out of an array. Open the link above, and the browser runs every test and shows the results.

## What it practices

**Reading a test to know what to write.** Each test names a function, calls it, and says what should come back:

```js
describe("return only odds number", function () {
  it("should return [1,3,5]", function () {
    expect(oddArray([1, 2, 3, 4, 5])).to.eql([1, 3, 5]);
  });
});
```

`to.equal` checks that two values are the same (`===`), so it works for numbers and strings. Arrays need `to.eql`, a "deep" equal that compares contents, because two separate arrays are never `===` to each other.

**Loops over arrays.** Most of the functions walk an array with `for...of`, either keeping a running total (`arraySum`, `multiplicationArray`) or keeping the items that pass a test (`oddArray`, `returnFruits`).

## Run the tests

- **In a browser:** open `index.html`, or the test report link above. Mocha draws the results on the page.
- **In Node**, the same tests (this is what the badge runs):

```bash
npm ci
npm test   # expected: 26 passing
```

[`node-globals.js`](node-globals.js) gives Node the same setup the page has: `describe` and `it`, Chai's `expect`, and the functions from `functions.js`. It uses Node's built-in test runner, so the only package needed is Chai.

| File | What it is |
| --- | --- |
| [`functions.js`](functions.js) | my functions |
| [`test.js`](test.js) | the 20 class tests |
| [`cleanup.test.js`](cleanup.test.js) | 6 tests I added in 2026 (see below) |
| [`index.html`](index.html) | the browser test page |

## Cleanup log

### 2026-12-02

My commits from May 12, 2021 ("first commit", "added some files") passed all 20 tests. But by 2026 the test page showed nothing, and a few functions only passed because of how the tests were written.

**1. The test page ran zero tests**

*Why:* `index.html` loaded Chai and Mocha from `unpkg.com` without a version number, which always means the newest one. Chai 5 is an ES module and no longer creates a global `chai` when loaded with a plain `<script>` tag. So `test.js` stopped at its first line ("chai is not defined"), and the page showed 0 passes and 0 failures. The page now loads the versions from when this was written:

```html
<script src="https://unpkg.com/chai/chai.js"></script>        <!-- before: newest -->
<script src="https://unpkg.com/chai@4.3.4/chai.js"></script>  <!-- after: pinned -->
```

**2. Functions that only worked for `[1, 2, 3]`**

*Why:* every test passes `[1, 2, 3]`, so a few functions passed without really using their input:

- **`returnFirstIndex`** ignored its argument and returned the first item of its own hard-coded `[1, 2, 3]`.
- **`arraySum`, `multiplicationArray` and `divisionArray`** used only the first three items, so `arraySum([1, 2, 3, 4])` gave 6 instead of 10.

They now use every item they're given. I added [`cleanup.test.js`](cleanup.test.js) with other arrays (longer, shorter, negative numbers). Those tests failed on the old code, and all 26 pass now.

Before:

```js
const arraySum = function (arg1) {
  return arg1[0] + arg1[1] + arg1[2];
};
```

After:

```js
const arraySum = function (arg1) {
  let total = 0;
  for (const number of arg1) {
    total += number;
  }
  return total;
};
```

**3. Tidied `functions.js`**

*Why:* to make it consistent and easier to read: consistent indentation and spacing, and clearer names in the last three functions (`odds`, `evens` and `fruits` instead of `newArray`). I also added a comment on why `% 2 !== 0` is the safe test for odd numbers: for a negative odd number, the remainder is `-1`, not `1`.

**4. Tests in Node and on GitHub Actions**

*Why:* the tests only ran in a browser. Now `npm test` runs them in Node, and GitHub Actions runs them on every push (the badge above). I first tried Mocha for this, but the page's version (8) doesn't run on current Node, and newer versions pull in packages with security advisories. Node's built-in test runner reads the same `describe` / `it` tests with no extra packages.

**5. Published the test page and wrote this README**

*Why:* the README was just the repo name. The test page is now on GitHub Pages (link at the top), so anyone can see the tests run.
