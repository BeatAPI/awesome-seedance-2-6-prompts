import { readFile, writeFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const save = (path, content) => writeFile(new URL(path, root), content.trimEnd() + '\n');
const cases = JSON.parse(await read('data/cases.json'));
const { categories, links, related } = JSON.parse(await read('data/config.json'));
if (new Set(cases.map(c => c.slug)).size !== cases.length) throw Error('Duplicate slug');
await mkdir(new URL('prompts/', root), {recursive: true});
function html(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

for (const c of cases) {
  if (!/^[a-z0-9-]+$/.test(c.slug) || !categories[c.categoryId]) throw Error('Invalid entry: ' + c.slug);
  if (/\p{Script=Han}/u.test(c.title) || !/\p{Script=Han}/u.test(c.titleZh)) {
    throw Error('Check display title language: ' + c.slug);
  }
  const promptSources = c.promptSourceUrls.map((url, i) => '[Prompt source ' + (i + 1) + '](' + url + ')').join(' · ');
  const fence = '~'.repeat(Math.max(4, ...(c.prompt.match(/~+/g) || []).map(s => s.length + 1)));
  const refBlock = Array.isArray(c.referenceImages) && c.referenceImages.length > 0
    ? [
        '## Reference inputs (' + c.referenceImages.length + ' self-hosted sheets)',
        '<table><tr>' + c.referenceImages.map(r => '<td valign="top"><img src="' + html(r.url) + '" alt="' + html(r.label) + '" width="100%" /><br><sub>' + html(r.label) + '</sub></td>').join('') + '</tr></table>',
      ]
    : [];
  await save('prompts/' + c.slug + '.md', [
    '# ' + c.title, '**' + c.modelTag + '** · ' + c.category + ' · Published clip: ' + c.duration + ' · ' + c.aspectRatio,
    '[![Preview](' + c.mediaUrl + ')](' + c.videoUrl + ')',
    '[' + c.author + ' · ' + c.sourceDateUtc + '](' + c.source.url + ') · ' + promptSources,
    ...refBlock,
    '## Creator prompt', fence + 'text\n' + c.prompt + '\n' + fence,
    'Creator rights apply. [Collection and comparison](../README.md) · [Attribution](../LICENSE.md)',
  ].join('\n\n'));
}
const isLive26 = c => typeof c.modelTag === 'string' && c.modelTag.startsWith('Seedance 2.6');
const live26 = cases.filter(isLive26);
const baseline25 = cases.filter(c => !isLive26(c));
const groups = Object.entries(categories)
  .map(([id, labels]) => ({ id, labels, entries: baseline25.filter(c => c.categoryId === id) }))
  .filter(group => group.entries.length > 0);

const campaign = 'awesome-seedance-2-6-prompts';
const heroTarget = 'https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=referral&utm_campaign=' + campaign;
function tracked(url, placement) {
  const target = new URL(url);
  target.searchParams.set('utm_source', 'github');
  target.searchParams.set('utm_medium', 'referral');
  target.searchParams.set('utm_campaign', campaign);
  target.searchParams.set('utm_content', placement);
  return target.href;
}

function card(c, zh) {
  const title = html(zh ? c.titleZh : c.title);
  const detail = './prompts/' + c.slug + '.md';
  const video = html(c.videoUrl);
  return [
    '<td width="33%" valign="top">',
    '<a href="' + video + '"><img src="' + html(c.mediaUrl) + '" alt="' + title + '" width="100%" /></a><br>',
    '<a href="' + detail + '"><strong>' + title + '</strong></a><br>',
    '<a href="' + html(c.source.url) + '">' + html(c.author) + '</a> · ' +
      '<a href="' + detail + '">' + (zh ? '完整提示词' : 'Full prompt') + '</a> · ' +
      '<a href="' + video + '">' + (zh ? '视频' : 'Video') + '</a><br>',
    '<sub>' + [c.modelTag, c.duration, c.aspectRatio, c.category].map(html).join(' · ') + '</sub>',
    '</td>',
  ].join('\n');
}

function grid(entries, zh) {
  const rows = [];
  for (let i = 0; i < entries.length; i += 3) {
    const cells = entries.slice(i, i + 3).map(c => card(c, zh));
    while (cells.length < 3) cells.push('<td></td>');
    rows.push(['<tr>', ...cells, '</tr>'].join('\n'));
  }
  return ['<table>', ...rows, '</table>'].join('\n');
}

for (const [lang, file] of [['en', 'README.md'], ['zh', 'README.zh-CN.md']]) {
  const zh = lang === 'zh';
  const label = zh ? 1 : 0;
  const cta = links.map(([key, en, cn, url]) =>
    '[' + (zh ? cn : en) + '](' + tracked(url, lang + '-header-' + key) + ')');
  const mediaBlock = zh
    ? [
        '[![Seedance 2.6 API Preview: How to Plan a 45-Second One-Take Ad](https://i.ytimg.com/vi/Thd2qcbYQK4/maxresdefault.jpg)](https://www.youtube.com/watch?v=Thd2qcbYQK4)',
        '**3:24 实战视频与播客音频版：** [YouTube (EN)](https://www.youtube.com/watch?v=Thd2qcbYQK4) / [日本語](https://www.youtube.com/watch?v=rcHOnrPj8CI) / [한국어](https://www.youtube.com/watch?v=SFbOhdvuQsA) / [Русский](https://www.youtube.com/watch?v=OBXK47Q3D80) / [VK Video](https://vkvideo.ru/video-243276986_456239037) · [Listen on Spotify (EP06)](https://open.spotify.com/episode/4YN3aCLXKOWS7ooVe0VbcF) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/ai-agent-gateway-brief/id6845423699) · [GitBook 实战指南](https://wmhub.gitbook.io/beatapi/model-guides/seedance-2-6-api-preview-45s-one-take-guide)',
      ]
    : [
        '[![Seedance 2.6 API Preview: How to Plan a 45-Second One-Take Ad](https://i.ytimg.com/vi/Thd2qcbYQK4/maxresdefault.jpg)](https://www.youtube.com/watch?v=Thd2qcbYQK4)',
        '**Watch & Listen (3:24 Walkthrough):** [YouTube (EN)](https://www.youtube.com/watch?v=Thd2qcbYQK4) / [日本語](https://www.youtube.com/watch?v=rcHOnrPj8CI) / [한국어](https://www.youtube.com/watch?v=SFbOhdvuQsA) / [Русский](https://www.youtube.com/watch?v=OBXK47Q3D80) / [VK Video](https://vkvideo.ru/video-243276986_456239037) · [Listen on Spotify (EP06)](https://open.spotify.com/episode/4YN3aCLXKOWS7ooVe0VbcF) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/ai-agent-gateway-brief/id6845423699) · [Seedance 2.6 Guide (GitBook)](https://wmhub.gitbook.io/beatapi/model-guides/seedance-2-6-api-preview-45s-one-take-guide)',
      ];
  const parts = [
    '<p align="center"><a href="' + heroTarget + '"><img src="./assets/readme-hero.webp" alt="Awesome Seedance 2.6 Prompts" width="100%" /></a></p>',
    '# Awesome Seedance 2.6 Prompts' + (zh ? '（中文版）' : ''),
    (await read('scripts/compare.' + lang + '.md')).trimEnd(),
    '> **' + cta.slice(0, 2).join(' & ') + ' · ' + cta.slice(2).join(' · ') + '**',
    zh ? '[English](./README.md)' : '[简体中文](./README.zh-CN.md)',
    ...mediaBlock,
    (await read('scripts/introduction.' + lang + '.md')).trimEnd(),
    zh ? '## Contents · 目录' : '## Contents',
    [
      ...(live26.length ? ['- [' + (zh ? 'Seedance 2.6 & 2.6 Flash 真实首测案例（置顶）' : 'Verified Seedance 2.6 & 2.6 Flash Live Cases (Pinned)') + ' (' + live26.length + ')](#gallery-seedance-2-6-live)'] : []),
      ...groups.map(({id, labels, entries}) => '- [' + labels[label] + ' — 2.5 Baseline (' + entries.length + ')](#gallery-' + id + ')'),
    ].join('\n'),
    zh ? '点击预览播放视频，点击标题查看完整提示词、参考图与原作者署名。卡片时长为发布成片长度。[下载案例目录](./data/cases.json)' :
      'Select a still to play the video or a title to read the attributed prompt and reference sheets. Durations are published clip lengths. [Download the catalog](./data/cases.json).',
  ];
  if (live26.length) {
    parts.push('<a name="gallery-seedance-2-6-live"></a>', '### ' + (zh ? 'Seedance 2.6 & 2.6 Flash 真实首测案例（置顶）' : 'Verified Seedance 2.6 & 2.6 Flash Live Cases (Pinned)'), grid(live26, zh));
  }
  for (const {id, labels, entries} of groups) {
    parts.push('<a name="gallery-' + id + '"></a>', '### ' + labels[label], grid(entries, zh));
  }
  parts.push((await read('scripts/faq.' + lang + '.md')).trimEnd(),
    zh ? '## More BeatAPI Prompt & Coding Galleries · 更多提示词与开发工具' : '## More BeatAPI Prompt & Coding Galleries');
  const repos = related.map(([repo, en, cn]) => '[' + (zh ? cn : en) + '](' +
    tracked('https://github.com/BeatAPI/' + repo, lang + '-footer-' + repo) + ')');
  parts.push('**' + (zh ? 'Seedance 2.6 开发工具' : 'Seedance 2.6 developer tools') + '** · ' + repos.slice(0, 4).join(' · '),
    '**' + (zh ? '提示词画廊' : 'Prompt galleries') + '** · ' + repos.slice(4).join(' · '));
  await save(file, parts.join('\n\n'));
}
console.log('Built bilingual catalog: ' + live26.length + ' live Seedance 2.6 + ' + baseline25.length + ' baseline = ' + cases.length + ' total case pages.');
