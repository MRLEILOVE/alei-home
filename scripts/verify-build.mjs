import { readFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const dist = path.join(root, 'dist');
const base = `/${(process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
const html = await readFile(path.join(dist, 'index.html'), 'utf8');
const studyHtml = await readFile(path.join(dist, 'study', 'index.html'), 'utf8');
assert(html.includes(`href="${base}study/"`), '首页缺少 3D 书房入口或入口未带部署子路径');
const mainContent = (document) => document.match(/<main id="main"[^>]*>([\s\S]*?)<\/main>/)?.[1];
assert(mainContent(html), '首页主要内容不存在');
assert.equal(mainContent(studyHtml), mainContent(html), '3D 书房与原站的主要内容不一致');
const novelLink = 'https://mrleilove.github.io/article-library-site/novel/';
const novelCard = mainContent(html).match(/<a\b[^>]*class="novel-book-link"[^>]*>[\s\S]*?<\/a>/)?.[0];
assert(novelCard?.includes(`href="${novelLink}"`), '文字区缺少小说目录的阅读入口');
assert(novelCard.includes('我手握GPT6，你拿什么跟我玩'), '小说书名无效');
assert(novelCard.includes('100 章完结'), '小说卡片缺少完结章节数');
assert(/<img\b[^>]*src="[^\"]+\.webp"/.test(novelCard), '小说卡片缺少 WebP 封面');
const decode = (value) =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&');
let references = 0;

async function verifyReference(value, page = 'index.html', ids = new Set()) {
  value = decode(value);
  if (/^(https?:|data:|mailto:|tel:|javascript:)/i.test(value)) return;
  const url = new URL(value, `https://local.invalid${base}${page}`);
  if (value.startsWith('#')) {
    if (url.hash) assert(ids.has(decodeURIComponent(url.hash.slice(1))), `锚点不存在：${value}`);
    references++;
    return;
  }
  assert(url.pathname.startsWith(base), `资源缺少部署子路径 ${base}：${value}`);
  let relative = decodeURIComponent(url.pathname.slice(base.length));
  if (!relative || relative.endsWith('/')) relative += 'index.html';
  const target = path.resolve(dist, relative);
  assert(target.startsWith(dist + path.sep), `资源超出构建目录：${value}`);
  assert((await stat(target)).isFile(), `本地资源不存在：${value}`);
  references++;
}

let pageCount = 0;
async function verifyPages(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await verifyPages(file);
    } else if (entry.name.endsWith('.html')) {
      const document = await readFile(file, 'utf8');
      const page = path.relative(dist, file).split(path.sep).join('/');
      const ids = new Set([...document.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
      for (const match of document.matchAll(/\b(?:src|href|data-book-url)="([^"]+)"/g)) {
        await verifyReference(match[1], page, ids);
      }
      for (const match of document.matchAll(/\bsrcset="([^"]+)"/g)) {
        for (const source of match[1].split(',')) {
          await verifyReference(source.trim().split(/\s+/)[0], page, ids);
        }
      }
      assert(!document.includes('�'), `页面包含乱码替换字符：${page}`);
      pageCount++;
    }
  }
}
await verifyPages(dist);
const tracksMatch = html.match(/data-tracks="([^"]+)"/);
assert(tracksMatch, '播放器配置未写入页面');
const tracks = JSON.parse(decode(tracksMatch[1]));
for (const track of [...tracks.songs, ...tracks.stories]) {
  assert(track.name && track.artist, '曲目信息不完整');
  await verifyReference(track.url);
  if (track.cover) await verifyReference(track.cover);
  if (track.lrc) await verifyReference(track.lrc);
}
const requiredLinks = [
  'https://github.com/MRLEILOVE',
  'https://blog.csdn.net/qq_34845394',
  'https://www.cnblogs.com/leigq',
  'https://juejin.cn/user/1239904846353710',
  'https://mrleilove.github.io/article-library-site/',
  'https://music.163.com/#/djradio?id=1499531119',
];
for (const link of requiredLinks) assert(html.includes(link), `缺少个人入口：${link}`);
assert(!html.includes('�'), '构建页面包含乱码替换字符');

async function verifyEncoding(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await verifyEncoding(file);
    else if (/\.(astro|ts|css|mjs)$/.test(file))
      new TextDecoder('utf-8', { fatal: true }).decode(await readFile(file));
  }
}
await verifyEncoding(path.join(root, 'src'));
console.log(
  `验证通过：${pageCount} 个页面，${references} 个本地资源/锚点，${tracks.songs.length} 首歌曲，${tracks.stories.length} 段有声书；UTF-8 正常。部署子路径：${base}`,
);
