const fs = require('node:fs');
const path = require('node:path');

// 1) Japanese source questions → dist/questions.js
fs.mkdirSync('dist', { recursive: true });
const json = fs.readFileSync(path.join('materials', 'questions.json'), 'utf8');
const questions = JSON.parse(json);
const questionIds = new Set(questions.map((q) => q.id));
const isLanguageAvailable = (q, lang) => {
  if (Array.isArray(q.langs) && q.langs.length > 0) return q.langs.includes(lang);
  if (q.jaOnly) return lang === 'ja';
  return true;
};
const translatableQuestions = questions.filter((q) => !q.jaOnly && (!Array.isArray(q.langs) || q.langs.length === 0));
const jaOnlyCount = questions.length - translatableQuestions.length;

// Per-question illustrations (materials/question-images.json: id → Noto Emoji name or null).
// The SVGs in dist/art/q/ are made by tools/make-question-art.cjs.
const imagesPath = path.join('materials', 'question-images.json');
const images = {};
if (fs.existsSync(imagesPath)) {
  const raw = JSON.parse(fs.readFileSync(imagesPath, 'utf8'));
  for (const [id, name] of Object.entries(raw)) {
    if (!questionIds.has(id)) console.warn(`[images] unknown question id: ${id}`);
    else if (name && !fs.existsSync(path.join('dist', 'art', 'q', name + '.svg'))) console.warn(`[images] missing dist/art/q/${name}.svg (run tools/make-question-art.cjs)`);
    else if (name) images[id] = name;
  }
}
// Per-question original explainer videos (materials/explainer-videos.json).
// The MP4/JPG/VTT assets in dist/videos/ are built by tools/generate-videos.py.
// Videos already published on the Trivia Lab YouTube channel (materials/explainer-youtube.json,
// { questionId: { youtube: videoId, mp4: commit that still has dist/videos/<id>.mp4 } }, written by the
// movie-post app's `npm run sync:trivia`) are played as a YouTube embed instead; their MP4 is not kept in dist/.
const explainerPath = path.join('materials', 'explainer-videos.json');
const explainerYoutubePath = path.join('materials', 'explainer-youtube.json');
const explainerYoutube = fs.existsSync(explainerYoutubePath)
  ? JSON.parse(fs.readFileSync(explainerYoutubePath, 'utf8'))
  : {};
const explainerVideos = {};
let youtubeVideoCount = 0;
const explainerWithoutMp4 = [];
if (fs.existsSync(explainerPath)) {
  const rawVideos = JSON.parse(fs.readFileSync(explainerPath, 'utf8'));
  for (const item of rawVideos) {
    const id = item && item.id;
    if (!id || !questionIds.has(id)) {
      console.warn(`[explainer-videos] unknown question id: ${id}`);
      continue;
    }
    const youtubeEntry = explainerYoutube[id];
    let youtubeId =
      typeof youtubeEntry === 'string' ? youtubeEntry : (youtubeEntry && youtubeEntry.youtube) || null;
    if (youtubeId && !/^[A-Za-z0-9_-]{11}$/.test(youtubeId)) {
      console.warn(`[explainer-youtube] invalid YouTube id for ${id}: ${youtubeId} (falling back to the MP4)`);
      youtubeId = null;
    }
    const mp4Rel = `./videos/${id}.mp4`;
    const mp4Abs = path.join('dist', 'videos', `${id}.mp4`);
    if (!youtubeId && !fs.existsSync(mp4Abs)) {
      // Not on the site yet: the MP4 is kept as stock outside the repo until there is room (see README)
      explainerWithoutMp4.push(id);
      continue;
    }
    if (youtubeId) youtubeVideoCount++;
    const posterAbs = path.join('dist', 'videos', `${id}.jpg`);
    const vttAbs = path.join('dist', 'videos', `${id}.vtt`);
    explainerVideos[id] = {
      src: youtubeId ? null : mp4Rel,
      youtube: youtubeId,
      poster: fs.existsSync(posterAbs) ? `./videos/${id}.jpg` : null,
      vtt: !youtubeId && fs.existsSync(vttAbs) ? `./videos/${id}.vtt` : null,
      title: item.title || '',
      summary: item.summary || '',
      topics: Array.isArray(item.topics) ? item.topics : [],
      duration: typeof item.duration === 'number' ? item.duration : null,
      lang: 'ja',
    };
  }
}

if (explainerWithoutMp4.length) {
  console.warn(
    `[explainer-videos] ${explainerWithoutMp4.length} video(s) have no dist/videos/<id>.mp4 and are not shown yet ` +
      `(stock waiting for room, or run python3 tools/generate-videos.py --id <id>): ${explainerWithoutMp4.slice(0, 5).join(', ')}` +
      (explainerWithoutMp4.length > 5 ? ', ...' : '')
  );
}

fs.writeFileSync(
  path.join('dist', 'questions.js'),
  'window.QUIZ_QUESTIONS = ' +
    json.trimEnd() +
    ';\nwindow.QUIZ_QUESTION_IMAGES = ' +
    JSON.stringify(images) +
    ';\nwindow.QUIZ_EXPLAINER_VIDEOS = ' +
    JSON.stringify(explainerVideos) +
    ';\n'
);
const withTerms = questions.filter((q) => Array.isArray(q.searchTerms) && q.searchTerms.length > 0).length;
const totalTerms = questions.reduce((sum, q) => sum + (Array.isArray(q.searchTerms) ? q.searchTerms.length : 0), 0);
console.log(
  `questions.js: ${questions.length} questions (${jaOnlyCount} ja-only), ${Object.keys(images).length} with their own illustration, ${Object.keys(explainerVideos).length} with explainer video (${youtubeVideoCount} on YouTube), ${withTerms} with related search terms (${totalTerms} terms)`
);

// 2) UI dictionaries (materials/i18n/ui/<lang>.json) → dist/i18n-strings.js
const uiDir = path.join('materials', 'i18n', 'ui');
const uiStrings = {};
for (const file of fs.readdirSync(uiDir).filter((f) => f.endsWith('.json')).sort()) {
  const lang = path.basename(file, '.json');
  uiStrings[lang] = JSON.parse(fs.readFileSync(path.join(uiDir, file), 'utf8'));
}
const baseKeys = Object.keys(uiStrings.ja || {});
for (const [lang, dict] of Object.entries(uiStrings)) {
  const missing = baseKeys.filter((k) => !(k in dict));
  if (missing.length) console.warn(`[ui:${lang}] ${missing.length} missing key(s): ${missing.slice(0, 5).join(', ')}…`);
}
fs.writeFileSync(
  path.join('dist', 'i18n-strings.js'),
  '// Generated by prepare.cjs from materials/i18n/ui/*.json — do not edit by hand.\n' +
    'window.TRIVIA_UI_STRINGS = ' + JSON.stringify(uiStrings) + ';\n'
);

// 3) Question translations (materials/i18n/questions/<lang>.json) → dist/i18n/questions.<lang>.js
const qDir = path.join('materials', 'i18n', 'questions');
fs.mkdirSync(path.join('dist', 'i18n'), { recursive: true });
for (const file of fs.readdirSync(qDir).filter((f) => f.endsWith('.json')).sort()) {
  const lang = path.basename(file, '.json');
  const pack = JSON.parse(fs.readFileSync(path.join(qDir, file), 'utf8'));
  const ids = Object.keys(pack);
  const expectedForLang = questions.filter((q) => isLanguageAvailable(q, lang));
  const expectedIdsForLang = new Set(expectedForLang.map((q) => q.id));
  const missing = expectedForLang.filter((q) => !pack[q.id]).length;
  const unknown = ids.filter((id) => !expectedIdsForLang.has(id)).length;
  const termMismatch = expectedForLang.filter((q) => {
    const baseLen = Array.isArray(q.searchTerms) ? q.searchTerms.length : 0;
    const localLen = pack[q.id] && Array.isArray(pack[q.id].s) ? pack[q.id].s.length : 0;
    return baseLen !== localLen;
  }).length;
  if (missing || unknown) console.warn(`[questions:${lang}] missing ${missing}, unknown ${unknown}`);
  if (termMismatch) console.warn(`[questions:${lang}] searchTerms length mismatch on ${termMismatch} question(s)`);
  fs.writeFileSync(
    path.join('dist', 'i18n', `questions.${lang}.js`),
    '// Generated by prepare.cjs from materials/i18n/questions/' + file + ' — do not edit by hand.\n' +
      '(window.TRIVIA_QUESTION_I18N = window.TRIVIA_QUESTION_I18N || {})[' +
      JSON.stringify(lang) + '] = ' + JSON.stringify(pack) + ';\n'
  );
  console.log(`questions.${lang}.js: ${ids.length} questions`);
}
console.log(`i18n-strings.js: ${Object.keys(uiStrings).join(', ')}`);

// 4) Language pages (dist/<lang>/index.html) and dist/sitemap.xml, made from dist/index.html
require('./tools/build-language-pages.cjs');
