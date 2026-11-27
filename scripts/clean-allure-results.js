const fs = require('node:fs');
const path = require('node:path');

const resultsDirectory = path.resolve(__dirname, '..', 'allure-results');
fs.rmSync(resultsDirectory, { recursive: true, force: true });
