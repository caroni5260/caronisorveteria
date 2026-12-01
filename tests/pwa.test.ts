import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import manifest from '../src/app/manifest';

test('manifesto instalável aponta para PNGs existentes nas dimensões declaradas',async()=>{
  const m=manifest();assert.equal(m.display,'standalone');assert.equal(m.start_url,'/');assert.equal(m.scope,'/');
  for(const icon of m.icons||[]){
    const png=await readFile(new URL('../public'+icon.src,import.meta.url));
    assert.equal(png.subarray(1,4).toString(),'PNG');
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`,icon.sizes);
  }
  const apple=await readFile(new URL('../public/icons/apple-touch-icon.png',import.meta.url));assert.equal(apple.readUInt32BE(16),180);
});
test('worker usa a página de reconexão e não intercepta APIs nem grava dados autenticados',async()=>{
  const source=await readFile(new URL('../public/sw.js',import.meta.url),'utf8');
  const handlers:Record<string,(event:any)=>void>={};const cached:string[]=[];
  const context=vm.createContext({URL,self:{location:{origin:'https://cremoso.example'},addEventListener:(name:string,fn:any)=>handlers[name]=fn,skipWaiting(){},clients:{claim(){}}},caches:{open:async()=>({add:async(path:string)=>cached.push(path)}),keys:async()=>[],match:async()=>({offline:true}),delete:async()=>true},fetch:async()=>{throw new Error('offline');}});
  vm.runInContext(source,context);
  let install:Promise<unknown>|undefined;handlers.install({waitUntil:(p:Promise<unknown>)=>install=p});await install;assert.deepEqual(cached,['/offline.html']);
  let result:Promise<unknown>|undefined;
  handlers.fetch({request:{mode:'cors',url:'https://supabase.example/rest/v1/rpc/workspace_get'},respondWith:(p:Promise<unknown>)=>result=p});assert.equal(result,undefined);
  handlers.fetch({request:{mode:'cors',url:'https://cremoso.example/api/private'},respondWith:(p:Promise<unknown>)=>result=p});assert.equal(result,undefined);
  handlers.fetch({request:{mode:'navigate',url:'https://cremoso.example/'},respondWith:(p:Promise<unknown>)=>result=p});assert.deepEqual(await result,{offline:true});
  assert.deepEqual(cached,['/offline.html']);
});

