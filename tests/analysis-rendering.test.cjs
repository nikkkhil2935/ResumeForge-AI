const test=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs'); const vm=require('node:vm');
const source=fs.readFileSync('popup.js','utf8');
test('AI-supplied analysis text is escaped in every HTML interpolation',()=>{
 const start=source.indexOf('function escapeHtml(value)'); const end=source.indexOf('\n}',start)+2;
 const escapeHtml=vm.runInNewContext('('+source.slice(start,end)+')');
 assert.equal(escapeHtml('<img src=x onerror="bad()">'), '&lt;img src=x onerror=&quot;bad()&quot;&gt;');
 for(const name of ['c','kw','s'])assert.ok(source.includes('${escapeHtml('+name+')}'));
 assert.ok(source.includes('analysisCards.replaceChildren()'));
});
