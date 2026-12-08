const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('desktop shell blocks networking and isolates the renderer',()=>{
 const s=fs.readFileSync('main.cjs','utf8');
 assert.match(s,/webRequest\.onBeforeRequest/);
 assert.match(s,/callback\(\{\s*cancel: true\s*\}\)/);
 assert.match(s,/nodeIntegration: false/);
 assert.match(s,/contextIsolation: true/);
 assert.match(s,/sandbox: true/);
 assert.match(s,/setWindowOpenHandler/);
 assert.match(s,/will-navigate/);
});
