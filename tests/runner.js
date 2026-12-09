/* eslint-env node */
'use strict';

var fs = require('fs');
var path = require('path');
// mocha 12 is ESM-only; require() returns its module namespace.
var Mocha = require('mocha').default;

var mocha = new Mocha({
  reporter: 'spec',
});

var arg = process.argv[2];
var root = 'tests/';

function addFiles(mocha, suffix) {
  fs.readdirSync(root, { recursive: true })
    .filter((file) => file.endsWith(suffix))
    .sort()
    .forEach((file) => mocha.addFile(path.join(root, file)));
}

addFiles(mocha, '-nodetest.js');

if (arg === 'all') {
  addFiles(mocha, '-nodetest-slow.js');
}

mocha.run(function (failures) {
  process.on('exit', function () {
    process.exit(failures);
  });
});
