import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import contact from '../api/contact';
import chat from '../api/chat';
import {PROJECTS} from '../src/data/projects';
import {CERTIFICATES} from '../src/data/certificates';
import config from '../vercel.json';

let address=0;
async function invoke(fn:typeof contact,body:unknown,options:any={}) {
  let status=0;
  let payload:any;
  const req={method:'POST',headers:{'content-type':'application/json'},socket:{remoteAddress:'local-'+address++},body,...options};
  const res={setHeader(){},status(n:number){status=n;return this},json(obj:any){payload=obj}};
  await fn(req,res as any);
  return {status,payload};
}
test('contacts validate before delivery and do not echo personal fields',async()=>{
  delete process.env.RESEND_API_KEY;
  const valid={name:'Example',email:'example@example.org',message:'private test data'};
  for(const value of [null,{},[],{...valid,company:[]},{...valid,email:'invalid'},{...valid,message:' '.repeat(3)}]){
    assert.equal((await invoke(contact,value)).status,400);
  }
  assert.equal((await invoke(contact,valid,{method:'GET'})).status,405);
  assert.equal((await invoke(contact,valid,{headers:{}})).status,415);
  assert.equal((await invoke(contact,valid,{headers:{'sec-fetch-site':'cross-site'}})).status,403);
  const result=await invoke(contact,valid);
  assert.equal(result.status,503);
  assert.ok(!JSON.stringify(result).includes(valid.message));
});
test('size limits and cooldown work without provider calls',async()=>{
  delete process.env.ENABLE_AI_CHAT;
  assert.equal((await invoke(chat,{message:'x'.repeat(34000)})).status,413);
  const same={socket:{remoteAddress:'fixture'}};
  assert.equal((await invoke(chat,{message:'hello'},same)).status,200);
  assert.equal((await invoke(chat,{message:'hello'},same)).status,429);
});
test('unique projects link to repositories',()=>{
  assert.equal(new Set(PROJECTS.map(p=>p.id)).size,PROJECTS.length);
  for(const project of PROJECTS) if(project.githubLink) assert.match(project.githubLink,/^https:\/\/github.com\/[^/]+\/[^/]+$/);
});
test('SPA deep links work without rewriting assets and APIs',()=>{
  const route=new RegExp('^'+config.rewrites[0].source+'$');
  for(const path of ['/','/contact','/projects/eve','/resume','/certificates/nasa-space-apps']) assert.ok(route.test(path));
  for(const path of ['/api/contact','/api/chat','/assets/demo.js','/Devottam-Kumar-Resume.pdf','/sitemap.xml']) assert.ok(!route.test(path));
  for(const cert of CERTIFICATES) for(const file of [cert.pdf,cert.image]){
    assert.ok(existsSync('public'+file));
    assert.ok(!route.test(file));
  }
});

test('correcting invalid contact details preserves the first delivery slot', async () => {
  delete process.env.RESEND_API_KEY;
  const same = {socket: {remoteAddress: 'contact-correction'}};
  const form = {name: 'Example', email: 'example@example.org', message: 'Local test'};
  assert.equal((await invoke(contact, {...form, name: '   '}, same)).status, 400);
  assert.equal((await invoke(contact, form, same)).status, 503);
  assert.equal((await invoke(contact, form, same)).status, 429);
});
