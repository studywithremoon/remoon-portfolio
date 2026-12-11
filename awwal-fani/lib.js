/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
const enc=new TextEncoder();
export const b64=u=>{u=new Uint8Array(u);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
export const ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export const normCode=c=>c.trim().toLowerCase();
export async function sha(s){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function kdf(code,pw,salt){const m=await crypto.subtle.importKey('raw',enc.encode(normCode(code)+'\u0000'+pw.trim()),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:ub(salt),iterations:150000,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function seal(key,bytes){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes);return b64(iv)+'.'+b64(ct)}
async function unseal(key,s){const [i,c]=s.split('.');return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(i)},key,ub(c)))}
const mk=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
export async function build(content,students){
 const raw=crypto.getRandomValues(new Uint8Array(32));const master=await mk(raw);
 const out={v:1,content:await seal(master,enc.encode(JSON.stringify(content))),students:[]};
 for(const s of students){const salt=b64(crypto.getRandomValues(new Uint8Array(16)));const k=await kdf(s.code,s.pw,salt);
  out.students.push({h:await sha(normCode(s.code)),salt,w:await seal(k,enc.encode(JSON.stringify({k:b64(raw),name:s.name||''})))})}
 return out}
export async function login(data,code,pw){
 const h=await sha(normCode(code));const s=data.students.find(x=>x.h===h);if(!s)return null;
 try{const k=await kdf(code,pw,s.salt);const p=JSON.parse(new TextDecoder().decode(await unseal(k,s.w)));return p}catch(e){return null}}
export async function readContent(data,keyB64){const t=await unseal(await mk(ub(keyB64)),data.content);return JSON.parse(new TextDecoder().decode(t))}
export function parse(text){
 const subjects=[];let sub,sec,it,field;
 const push=()=>{it=null};
 for(let line of text.split(/\r?\n/)){const l=line.trim();let m;
  if(m=l.match(/^#\s*مادة\s*:\s*(.+)$/)){let n=m[1];const sample=/\[نموذج\]/.test(n),unconfirmed=/\[غير مؤكد\]/.test(n);n=n.replace(/\[(نموذج|غير مؤكد)\]/,'').trim();sub={name:n,sample,unconfirmed,sections:[]};subjects.push(sub);sec=null;it=null;continue}
  if(m=l.match(/^##\s*(فصل|امتحان)\s*:\s*(.+)$/)){if(!sub)continue;sec={name:m[2].trim(),kind:m[1]==='امتحان'?'exam':'chapter',items:[]};sub.sections.push(sec);it=null;continue}
  if(m=l.match(/^س\s*:\s*(.*)$/)){if(!sec)continue;it={q:m[1],a:''};sec.items.push(it);field='q';continue}
  if(m=l.match(/^ج\s*:\s*(.*)$/)){if(!it)continue;it.a=m[1];field='a';continue}
  if(it&&l){it[field]+='\n'+l}}
 return {updated:new Date().toISOString().slice(0,10),subjects}}
