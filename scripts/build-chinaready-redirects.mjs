import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const redirect=(target,label)=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="${target}"><title>China Ready moved</title></head><body><p>This China Ready page has moved to <a href="${target}">${label}</a>.</p><script>location.replace(${JSON.stringify(target)})</script></body></html>`;
fs.mkdirSync(path.join(root,'chinaready','blog'),{recursive:true});
fs.writeFileSync(path.join(root,'chinaready','index.html'),redirect('https://chinaready.cc/','the China Ready homepage'));
fs.writeFileSync(path.join(root,'chinaready','blog','index.html'),redirect('https://chinaready.cc/blog/','the China Ready blog'));
const source=path.join(root,'content','chinaready');
for(const file of fs.readdirSync(source).filter(f=>f.endsWith('.md'))){
  const raw=fs.readFileSync(path.join(source,file),'utf8');
  const match=raw.match(/^---\n([\s\S]*?)\n---/); if(!match) continue;
  const slug=match[1].match(/^slug:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1]?.trim();
  const status=match[1].match(/^status:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1]?.trim();
  if(!slug||status!=='published') continue;
  const dir=path.join(root,'chinaready','blog',slug); fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),redirect(`https://chinaready.cc/blog/${slug}/`,'the article on chinaready.cc'));
}
