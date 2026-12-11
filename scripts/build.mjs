import { readFile, writeFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const save = (path, content) => writeFile(new URL(path, root), content.trimEnd() + '\n');
const cases = JSON.parse(await read('data/cases.json'));
const categories = {
  'stories-films': ['Stories and films', '叙事与短片'],
  'action-fantasy': ['Action and fantasy', '动作与幻想'],
  'ads-products': ['Products and fashion', '产品与时尚'],
  'music-performance': ['Music and performance', '音乐与表演'],
  'vlog-social': ['Everyday life', '日常与生活'],
};
const md = (s) => s.replaceAll('|', '\\|').replaceAll('[', '\\[').replaceAll(']', '\\]');
if (new Set(cases.map(c => c.slug)).size !== cases.length) throw Error('Duplicate slug');
await mkdir(new URL('prompts/', root), {recursive: true});
for (const c of cases) {
  if (!/^[a-z0-9-]+$/.test(c.slug) || !categories[c.categoryId]) throw Error('Invalid entry: ' + c.slug);
  const promptSources = c.promptSourceUrls.map((url, i) => '[Prompt source ' + (i + 1) + '](' + url + ')').join(' · ');
  const fence = '~'.repeat(Math.max(4, ...(c.prompt.match(/~+/g) || []).map(s => s.length + 1)));
  await save('prompts/' + c.slug + '.md', [
    '# ' + c.title, '**' + c.modelTag + '** · ' + c.category + ' · Published clip: ' + c.duration + ' · ' + c.aspectRatio,
    '[![Preview](' + c.mediaUrl + ')](' + c.videoUrl + ')',
    '[' + c.author + ' · ' + c.sourceDateUtc + '](' + c.source.url + ') · ' + promptSources,
    '## Creator prompt', fence + 'text\n' + c.prompt + '\n' + fence,
    'Creator rights apply. [Collection and comparison](../README.md) · [Attribution](../LICENSE.md)',
  ].join('\n\n'));
}
for (const [lang, file] of [['en', 'README.md'], ['zh', 'README.zh-CN.md']]) {
  const zh = lang === 'zh';
  const parts = [(await read('scripts/introduction.' + lang + '.md')).trimEnd()];
  for (const [id, labels] of Object.entries(categories)) {
    parts.push('### ' + labels[zh ? 1 : 0]);
    const rows = [zh ? '| 样片 | 提示词与出处 | 成片时长 |' : '| Watch | Prompt and creator | Clip length |', '| --- | --- | --- |'];
    for (const c of cases.filter(c => c.categoryId === id)) {
      const thumb = '<img src="' + c.mediaUrl + '" width="180" alt="' + (zh ? '播放样片' : 'Play clip') + '" />';
      rows.push('| [' + thumb + '](' + c.videoUrl + ') | [' + md(zh ? c.titleZh : c.title) + '](./prompts/' + c.slug + '.md)<br>[' + c.author + '](' + c.source.url + ') | ' + c.duration + ' |');
    }
    parts.push(rows.join('\n'));
  }
  parts.push(zh ? '## 开发者工具' : '## Run a baseline');
  parts.push(['seedance-2-6-api','seedance-2-6-mcp','n8n-nodes-seedance-2-6','seedance-2-6-comfyui'].map((name,i) => '[' + ['API starter kit','MCP','n8n','ComfyUI'][i] + '](https://github.com/BeatAPI/' + name + ')').join(' · '));
  parts.push(zh ? '工具脚本采用 MIT 许可。提示词与影像保留原作者权利。[版权与署名](./LICENSE.md)' : 'The MIT license covers repository tooling. Creators retain rights to their prompts and media. [License and attribution](./LICENSE.md)');
  await save(file, parts.join('\n\n'));
}
console.log('Built bilingual catalog and ' + cases.length + ' baseline case pages.');
