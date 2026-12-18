import {readFileSync, existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
const pages=['index.html','titanium-research.html','smart-irrigation.html','resume.html'];
const idsByPage=new Map();
for(const file of pages){
  const html=readFileSync(`dist/${file}`,'utf8');
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(ids.length,new Set(ids).size,`Duplicate IDs: ${file}`);
  idsByPage.set(file,new Set(ids));
  assert(html.includes('name="viewport"'));
  assert(!/Mario Rhodes|My Google AI Studio App/.test(html));
}
for(const file of pages){
  const html=readFileSync(`dist/${file}`,'utf8');
  for(const [,target] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^(https?:|mailto:|data:)/.test(target))continue;
    const [resource,anchor]=target.split('#');
    const resolved=resource||file;
    assert(existsSync(path.join('dist',resolved)),`Broken local URL ${target} in ${file}`);
    if(anchor)assert(idsByPage.get(resolved)?.has(anchor),`Broken anchor ${target} in ${file}`);
  }
}
console.log('All four pages, local image assets, navigation links, anchors and page metadata validated.');
