// 言語ごとの入口ページ (dist/<言語>/index.html) と dist/sitemap.xml を dist/index.html から作る。
//
// なぜ: GitHub Pages は ?lang=ko でも ?lang=en でも同じ (日本語の) HTML を返す。 題名・訳文・
// 正規 URL (canonical) を JavaScript が後から入れるだけだと、 Google が「重複しています。
// ユーザーにより、正規ページとして選択されていません」 と見なして登録しない事がある
// (2026-12-26 に ?lang=ko で検出)。 そこで、 初めからその言語で書いた HTML を別の URL に置く。
//   /            … ブラウザーの言語で表示 (x-default)
//   /ja/ /en/ …  … その言語のページ。 古い /?lang=xx はここへ移る (dist/index.html の先頭)
//
// prepare.cjs の最後に呼ばれる。 単独でも動く: node tools/build-language-pages.cjs
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://trivia.hisator-notebook.com/';
const LANGS = [
  { code: 'ja', og: 'ja_JP' },
  { code: 'en', og: 'en_US' },
  { code: 'zh-Hans', og: 'zh_CN' },
  { code: 'zh-Hant', og: 'zh_TW' },
  { code: 'ko', og: 'ko_KR' },
  { code: 'es', og: 'es_ES' },
];

const readJson = (...p) => JSON.parse(fs.readFileSync(path.join(ROOT, ...p), 'utf8'));
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => escText(s).replace(/"/g, '&quot;');

const questions = readJson('materials', 'questions.json');
const isAvailable = (q, lang) => {
  if (Array.isArray(q.langs) && q.langs.length > 0) return q.langs.includes(lang);
  return q.jaOnly ? lang === 'ja' : true;
};
const ROUND_SIZE = Number(/const ROUND_SIZE = (\d+);/.exec(fs.readFileSync(path.join(DIST, 'app.js'), 'utf8'))[1]);
const MESSAGE_MIN = Number(/const CONTACT_MESSAGE_MIN = (\d+);/.exec(fs.readFileSync(path.join(DIST, 'app.js'), 'utf8'))[1]);

function replaceOnce(html, pattern, replacement, what) {
  const hits = html.match(new RegExp(pattern.source, pattern.flags.replace('g', '') + 'g')) || [];
  if (hits.length !== 1) throw new Error(`${what}: ${hits.length} か所見つかった (1 か所のはず)`);
  return html.replace(pattern, () => replacement);
}

function buildPage(source, { code, og }) {
  const dict = readJson('materials', 'i18n', 'ui', `${code}.json`);
  const active = questions.filter((q) => isAvailable(q, code));
  const params = {
    total: active.length,
    cats: new Set(active.map((q) => q.category)).size,
    round: ROUND_SIZE,
    min: MESSAGE_MIN,
  };
  const t = (key) => {
    let v = dict[key];
    if (v === undefined) throw new Error(`[${code}] 訳がない: ${key}`);
    if (v && typeof v === 'object') v = v.other || v.one || '';
    return String(v).replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));
  };
  const url = `${SITE}${code}/`;
  const title = t('app.title');
  const desc = t('app.description');
  let html = source;

  // 固定の文言。 i18n.js の applyStatic と同じ規則 (画面では後から同じ物が入る)。
  html = html.replace(/<([a-z][\w-]*)((?:\s[^<>]*?)?\sdata-i18n="([^"]+)"[^<>]*)>([^<]*)<\/\1>/g,
    (m, tag, attrs, key) => `<${tag}${attrs}>${escText(t(key))}</${tag}>`);
  html = html.replace(/<([a-z][\w-]*)((?:\s[^<>]*?)?\sdata-i18n-html="([^"]+)"[^<>]*)>([\s\S]*?)<\/\1>/g,
    (m, tag, attrs, key) => `<${tag}${attrs}>${t(key)}</${tag}>`);
  html = html.replace(/<[a-z][^<>]*\sdata-i18n-attr="([^"]+)"[^<>]*>/g, (tagText, spec) => {
    let out = tagText;
    for (const pair of spec.split(';')) {
      const i = pair.indexOf(':');
      if (i <= 0) continue;
      const attr = pair.slice(0, i).trim();
      const value = `${attr}="${escAttr(t(pair.slice(i + 1).trim()))}"`;
      const re = new RegExp(`(\\s)${attr}="[^"]*"`);
      out = re.test(out) ? out.replace(re, (x, sp) => sp + value) : out.replace(/\s*\/?>$/, (end) => ` ${value}${end}`);
    }
    return out;
  });

  // 頭の部分。
  const meta = (attr, name, value) => {
    html = replaceOnce(html, new RegExp(`<meta ${attr}="${name}" content="[^"]*">`), `<meta ${attr}="${name}" content="${escAttr(value)}">`, name);
  };
  html = replaceOnce(html, /<html lang="ja" class="i18n-pending">/, `<html lang="${code}" class="i18n-pending" data-page-lang="${code}">`, 'html');
  // 画像・スクリプトの ./ をサイトの先頭から引く (file:// で開いた時も同じ)。
  html = replaceOnce(html, /<meta charset="UTF-8">/, '<meta charset="UTF-8">\n  <base href="../">', 'charset');
  html = replaceOnce(html, /  <script data-lang-redirect>[\s\S]*?<\/script>\n/, '', 'lang redirect');
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escText(title)}</title>`, 'title');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`, 'canonical');
  html = replaceOnce(html, /href="#quiz"/, `href="./${code}/#quiz"`, 'brand link');
  meta('name', 'description', desc);
  meta('property', 'og:site_name', t('app.name'));
  meta('property', 'og:title', title);
  meta('property', 'og:description', desc);
  meta('property', 'og:url', url);
  meta('property', 'og:image:alt', title);
  meta('property', 'og:locale', og);
  meta('name', 'twitter:title', title);
  meta('name', 'twitter:description', desc);
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (m, json) => {
    const data = JSON.parse(json);
    Object.assign(data, { name: t('app.name'), url, description: desc, inLanguage: code });
    return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  });
  return html.replace(/^<!DOCTYPE html>\n/, `<!DOCTYPE html>\n<!-- tools/build-language-pages.cjs が dist/index.html から作る。 手で直さない -->\n`);
}

const source = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
for (const lang of LANGS) {
  const dir = path.join(DIST, lang.code);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildPage(source, lang));
}

// sitemap.xml。 lastmod は今の物を引き継ぎ、 中身が変わった時だけ --date=YYYY-MM-DD で進める。
const mapPath = path.join(DIST, 'sitemap.xml');
const dateArg = process.argv.find((a) => /^--date=\d{4}-\d{2}-\d{2}$/.test(a));
const old = fs.existsSync(mapPath) ? /<lastmod>([^<]+)<\/lastmod>/.exec(fs.readFileSync(mapPath, 'utf8')) : null;
const lastmod = dateArg ? dateArg.slice(7) : old ? old[1] : new Date().toISOString().slice(0, 10);
const alternates = LANGS.map((l) => [l.code, `${SITE}${l.code}/`]).concat([['x-default', SITE]])
  .map(([h, u]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>\n`).join('');
fs.writeFileSync(mapPath,
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  [SITE].concat(LANGS.map((l) => `${SITE}${l.code}/`)).map((u) =>
    `  <url>\n    <loc>${u}</loc>\n${alternates}    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n  </url>\n`).join('') +
  '</urlset>\n');
console.log(`language pages: ${LANGS.map((l) => l.code).join(', ')} / sitemap.xml (${lastmod})`);
