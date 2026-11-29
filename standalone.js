/* SnapRead · modo independiente. Si la app no corre dentro de Claude, crea un window.claude mínimo:
   IA con la clave propia del usuario o un proxy, cuenta con Google Sign-In real, datos en el dispositivo. */
(function(){
 if(window.claude||/claude|anthropic/i.test(location.hostname))return;
 const CFG=Object.assign({googleClientId:'',proxyUrl:'',model:'claude-sonnet-5-5'},window.SNAPREAD_CONFIG||{});
 const LK='snapread.ai.key',GK='snapread.google';
 const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
 const hasAI=()=>!!(CFG.proxyUrl||ls.get(LK));
 const b64=blob=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=ko;r.readAsDataURL(blob)});
 function pickJSON(t){const a=t.indexOf('{'),z=t.lastIndexOf('}');if(a<0||z<a)throw Object.assign(new Error('La IA no devolvió JSON'),{code:'bad_json'});return JSON.parse(t.slice(a,z+1))}
 async function ask(prompt,opts={},asJSON=true){
  const content=[];
  for(const im of (opts.images||[]))content.push({type:'image',source:{type:'base64',media_type:im.type&&/^image\//.test(im.type)?im.type:'image/jpeg',data:await b64(im)}});
  content.push({type:'text',text:prompt+(asJSON?'\n\nResponde SOLO con un objeto JSON válido, sin texto antes ni después.':'')});
  const body={model:CFG.model,max_tokens:opts.maxTokens||4096,messages:[{role:'user',content}]};
  const headers={'content-type':'application/json'};let url=CFG.proxyUrl;
  if(!url){const k=ls.get(LK);if(!k)throw Object.assign(new Error('Falta la clave de IA'),{code:'no_key'});url='https://api.anthropic.com/v1/messages';Object.assign(headers,{'x-api-key':k,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'})}
  const r=await fetch(url,{method:'POST',headers,body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw Object.assign(new Error(j?.error?.message||('Error '+r.status)),{code:r.status===401?'bad_key':r.status===429?'rate_limited':'api_error'});
  const txt=(j.content||[]).filter(x=>x.type==='text').map(x=>x.text).join('');
  return asJSON?pickJSON(txt):txt}
 const sample={json:(p,o)=>ask(p,o,true),text:(p,o)=>ask(p,o,false)};
 /* Google: guardamos solo id, nombre, email y foto del token (nunca contraseñas) */
 const gUser=()=>{try{return JSON.parse(ls.get(GK)||'null')}catch(e){return null}};
 function decode(jwt){const p=jwt.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(atob(p).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join('')))}
 function googleButton(el,onDone){
  if(!CFG.googleClientId||!el)return false;
  const go=()=>{google.accounts.id.initialize({client_id:CFG.googleClientId,callback:res=>{try{const p=decode(res.credential);ls.set(GK,JSON.stringify({id:'g-'+p.sub,name:p.name||'',email:p.email||'',picture:p.picture||''}));onDone&&onDone()}catch(e){}}});
   google.accounts.id.renderButton(el,{theme:'filled_black',size:'large',shape:'pill',text:'continue_with',width:Math.min(340,el.clientWidth||320)})};
  if(window.google?.accounts?.id)go();else{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=go;document.head.appendChild(s)}
  return true}
 window.SNAPREAD_STANDALONE={cfg:CFG,hasAI,getKey:()=>ls.get(LK),setKey:k=>ls.set(LK,(k||'').trim()),proxy:!!CFG.proxyUrl,google:!!CFG.googleClientId,gUser,googleButton,signOut:()=>{ls.set(GK,'');try{google.accounts.id.disableAutoSelect()}catch(e){}}};
 window.claude={use:async cap=>{
  if(cap==='sample')return hasAI()?sample:null;
  if(cap==='user'){const u=gUser();return u?{id:async()=>u.id,me:async()=>({name:u.name,email:u.email})}:null}
  return null}};
 /* primera visita desde la web pública → landing */
 try{const q=new URLSearchParams(location.search);if(q.has('app'))localStorage.setItem('snapread.seenLanding','1');
  else if(location.protocol!=='file:'&&!localStorage.getItem('snapread.seenLanding')&&!localStorage.getItem('snapread.v1.in'))location.replace('landing.html')}catch(e){}
})();
