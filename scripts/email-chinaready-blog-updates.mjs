import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const before=process.env.GITHUB_EVENT_BEFORE||'';
const sha=process.env.GITHUB_SHA||'';
if(!before||/^0+$/.test(before)||!sha){console.log('No prior push commit; skipping blog email delivery.');process.exit(0)}
const changed=execFileSync('git',['diff','--name-only',before,sha,'--','content/chinaready'],{encoding:'utf8'}).trim().split('\n').filter(p=>p&&p.endsWith('.md'));
if(!changed.length){console.log('No China Ready blog content changed.');process.exit(0)}
function readPost(file){const raw=fs.readFileSync(file,'utf8'),m=raw.match(/^---\n([\s\S]*?)\n---\n/);if(!m)return null;const fields={};for(const line of m[1].split('\n')){const i=line.indexOf(':');if(i<0)continue;const k=line.slice(0,i).trim();let v=line.slice(i+1).trim();if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'")))v=v.slice(1,-1);fields[k]=v}if(fields.status!=='published'||!fields.slug||!fields.title)return null;return{slug:fields.slug,title:fields.title,description:fields.description||'',url:fields.canonical_url||`https://chinaready.cc/blog/${fields.slug}/`}}
const posts=changed.map(readPost).filter(Boolean);
if(!posts.length){console.log('No newly published China Ready articles in changed files.');process.exit(0)}
const oidcUrl=process.env.ACTIONS_ID_TOKEN_REQUEST_URL,oidcRequestToken=process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
if(!oidcUrl||!oidcRequestToken)throw new Error('GitHub Actions OIDC token is unavailable.');
const tokenUrl=new URL(oidcUrl);tokenUrl.searchParams.set('audience','chinaready-blog-publisher');
const tokenResponse=await fetch(tokenUrl,{headers:{Authorization:`Bearer ${oidcRequestToken}`}});
if(!tokenResponse.ok)throw new Error(`OIDC token request failed: ${tokenResponse.status}`);
const {value:publisherToken}=await tokenResponse.json();
for(const post of posts){
  const response=await fetch('https://hqcklghtagnlihrccyqo.supabase.co/functions/v1/chinaready-blog-subscribe',{method:'POST',headers:{Authorization:`Bearer ${publisherToken}`,'Content-Type':'application/json'},body:JSON.stringify({action:'publish',...post})});
  const result=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(`Blog delivery failed for ${post.slug}: ${response.status} ${result.error||''}`);
  console.log(`China Ready blog email: ${post.slug}; recipients sent: ${result.sent??0}; duplicate: ${Boolean(result.duplicate)}`);
}
