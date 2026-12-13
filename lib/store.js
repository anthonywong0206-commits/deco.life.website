'use client';
import {createClient} from '@supabase/supabase-js';
import {seedSettings,seedItems} from './seed';
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const dbClient=url&&key?createClient(url,key):null;
// Keep this website isolated from shared Supabase tables belonging to other projects.
export const supabase=dbClient?{auth:dbClient.auth,storage:dbClient.storage,from:(table)=>dbClient.from(table==='admin_users'?'deco_admin_users':table)}:null;
export const live=!!supabase;
const KEY='decolife-cms-v1';
export const safeUrl=(value)=>{if(!value)return '';try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}};
export const safeImage=(value)=>value?.startsWith('/images/')||value?.startsWith('data:image/')?value:safeUrl(value);
const initial=()=>({settings:{...seedSettings},items:seedItems.map(x=>({...x})),media:[],inquiries:[]});
export function localRead(){try{const value=localStorage.getItem(KEY);return value?JSON.parse(value):initial()}catch{return initial()}}
function localWrite(data){localStorage.setItem(KEY,JSON.stringify(data));window.dispatchEvent(new Event('deco-change'))}
const check=({data,error})=>{if(error)throw Error(error.message);return data};
export async function load(admin=false){if(!live)return localRead(); const [s,i]=await Promise.all([supabase.from('deco_site_settings').select('data').eq('id',1).maybeSingle(),supabase.from('deco_content').select('data').order('sort_order')]); const result={settings:{...seedSettings,...(check(s)?.data||{})},items:(check(i)||[]).map(x=>x.data),media:[],inquiries:[]};if(admin){const [m,q]=await Promise.all([supabase.from('deco_media').select('*').order('created_at',{ascending:false}),supabase.from('deco_inquiries').select('*').order('created_at',{ascending:false})]);result.media=check(m);result.inquiries=check(q)}return result}
export async function saveSettings(settings){if(!live){const d=localRead();d.settings=settings;localWrite(d);return}check(await supabase.from('deco_site_settings').upsert({id:1,data:settings}))}
export async function saveItem(item){if(!live){const d=localRead();d.items=d.items.filter(x=>x.id!==item.id).concat(item);localWrite(d);return}check(await supabase.from('deco_content').upsert({id:item.id,type:item.type,status:item.status,publish_at:item.publishAt||null,sort_order:Number(item.order)||0,data:item}))}
export async function removeItem(id){if(!live){const d=localRead();d.items=d.items.filter(x=>x.id!==id);localWrite(d);return}check(await supabase.from('deco_content').delete().eq('id',id))}
export async function uploadMedia(file){if(file.size>5*1024*1024)throw Error('檔案不可大於 5MB');if(!['image/jpeg','image/png','image/webp','image/gif','application/pdf'].includes(file.type))throw Error('只支援 JPG、PNG、WEBP、GIF 及 PDF'); const name=file.name, id=crypto.randomUUID();if(!live){const url=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)});const m={id,name,url,type:file.type,alt:'',created_at:new Date().toISOString()};const d=localRead();d.media.unshift(m);localWrite(d);return m}const path=id+'-'+name.replace(/[^a-zA-Z0-9._-]/g,'_');check(await supabase.storage.from('deco-site-media').upload(path,file,{contentType:file.type}));const url=supabase.storage.from('deco-site-media').getPublicUrl(path).data.publicUrl;return check(await supabase.from('deco_media').insert({id,name,url,path,type:file.type,alt:''}).select().single())}
export async function saveMedia(m){if(!live){const d=localRead();d.media=d.media.map(x=>x.id===m.id?m:x);localWrite(d);return}check(await supabase.from('deco_media').update({alt:m.alt}).eq('id',m.id))}
export async function removeMedia(m){if(!live){const d=localRead();d.media=d.media.filter(x=>x.id!==m.id);localWrite(d);return}check(await supabase.from('deco_media').delete().eq('id',m.id));if(m.path)check(await supabase.storage.from('deco-site-media').remove([m.path]))}
export async function submitInquiry(q){if(!live){const d=localRead();d.inquiries.unshift({...q,id:crypto.randomUUID(),created_at:new Date().toISOString(),handled:false});localWrite(d);return}check(await supabase.from('deco_inquiries').insert(q))}
export async function markInquiry(id,handled){if(!live){const d=localRead();d.inquiries=d.inquiries.map(x=>x.id===id?{...x,handled}:x);localWrite(d);return}check(await supabase.from('deco_inquiries').update({handled}).eq('id',id))}
export function exportLocal(){return localRead()}
export async function importLocal(){const data=localRead(), mediaMap=new Map();for(const m of data.media){if(m.url.startsWith('data:')){const blob=await (await fetch(m.url)).blob();const uploaded=await uploadMedia(new File([blob],m.name,{type:m.type}));if(m.alt)await saveMedia({...uploaded,alt:m.alt});mediaMap.set(m.url,uploaded.url)}}const replace=x=>typeof x==='string'?(mediaMap.get(x)||x):Array.isArray(x)?x.map(replace):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,replace(v)])):x;await saveSettings(replace(data.settings));for(const i of data.items)await saveItem(replace(i))}
export function isVisible(i){return i.status==='published'&&(!i.publishAt||new Date(i.publishAt)<=new Date())}
