#!/usr/bin/env node
/*
 * Builds a one-line "javascript:" bookmarklet next to every *.src.js file.
 *
 *   node scripts/build.js
 *
 * For example github/new-release/release.src.js produces
 * github/new-release/release.bookmarklet.js.
 *
 * Comments are stripped with a small tokenizer (so "//" inside strings or
 * regular expressions is left alone), each line is trimmed and the lines are
 * joined with a single space. Because lines are joined, the source must end
 * its statements with semicolons.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SKIP = new Set(['.git', 'node_modules']);

function findSources(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findSources(full, out);
    else if (entry.name.endsWith('.src.js')) out.push(full);
  }
  return out;
}

const KEYWORDS_BEFORE_REGEX = new Set([
  'return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do', 'else', 'yield', 'await',
]);

function stripComments(src) {
  let out = '';
  let i = 0;
  let lastSignificant = ''; // last non-whitespace token text, used to tell regex from division
  const n = src.length;

  const regexAllowed = () => {
    if (lastSignificant === '') return true;
    if (KEYWORDS_BEFORE_REGEX.has(lastSignificant)) return true;
    // After an identifier, number, string, ')' or ']' a slash is division; after other punctuation it starts a regex.
    if (lastSignificant === '++' || lastSignificant === '--') return false;
    return !/^[\w$)\]'"`]/.test(lastSignificant);
  };

  while (i < n) {
    const c = src[i];
    const next = src[i + 1];

    if (c === '/' && next === '/') {
      while (i < n && src[i] !== '\n') i++;
      continue;
    }
    if (c === '/' && next === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? n : end + 2;
      out += ' ';
      continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < n && src[j] !== c) {
        if (src[j] === '\\') j++;
        j++;
      }
      out += src.slice(i, j + 1);
      lastSignificant = c;
      i = j + 1;
      continue;
    }
    if (c === '/' && regexAllowed()) {
      let j = i + 1;
      let inClass = false;
      while (j < n && (src[j] !== '/' || inClass)) {
        if (src[j] === '\\') j++;
        else if (src[j] === '[') inClass = true;
        else if (src[j] === ']') inClass = false;
        j++;
      }
      j++;
      while (j < n && /[a-z]/i.test(src[j])) j++; // flags
      out += src.slice(i, j);
      lastSignificant = ')'; // a regex literal acts like a value
      i = j;
      continue;
    }
    if (/[\w$]/.test(c)) {
      let j = i;
      while (j < n && /[\w$]/.test(src[j])) j++;
      lastSignificant = src.slice(i, j);
      out += lastSignificant;
      i = j;
      continue;
    }
    if (!/\s/.test(c)) {
      // "++" and "--" end a value (x++ / 2), so keep them as one token.
      if ((c === '+' || c === '-') && next === c) {
        out += c + c;
        lastSignificant = c + c;
        i += 2;
        continue;
      }
      lastSignificant = c;
    }
    out += c;
    i++;
  }
  return out;
}

function build(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const code = stripComments(raw)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' ');

  // Fail the build if the one-line version is not valid JavaScript.
  new vm.Script(code, { filename: file });

  const outFile = file.replace(/\.src\.js$/, '.bookmarklet.js');
  fs.writeFileSync(outFile, 'javascript:' + code + '\n');
  return { outFile, bytes: code.length + 11 };
}

let failed = false;
for (const file of findSources(ROOT)) {
  try {
    const { outFile, bytes } = build(file);
    console.log(`${path.relative(ROOT, file)} -> ${path.relative(ROOT, outFile)} (${bytes} bytes)`);
  } catch (err) {
    failed = true;
    console.error(`${path.relative(ROOT, file)}: ${err.message}`);
  }
}
process.exit(failed ? 1 : 0);
