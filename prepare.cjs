const fs = require('node:fs');
const path = require('node:path');

fs.mkdirSync('dist', { recursive: true });
const json = fs.readFileSync(path.join('materials', 'questions.json'), 'utf8');
fs.writeFileSync(path.join('dist', 'questions.js'), 'window.QUIZ_QUESTIONS = ' + json);
