// Run from the project folder (Node 18+):  SUPABASE_SERVICE_KEY=xxx node tools/upload-to-supabase.mjs
// Uploads a/ and bg/ to the public "assets" bucket, then points the code at those URLs.
// The service key is secret: never commit it.
import {readdir,readFile,writeFile} from 'node:fs/promises';
const URL_='https://xpclrmrqiuiadpcxmugq.supabase.co',KEY=process.env.SUPABASE_SERVICE_KEY;
if(!KEY){console.error('Set SUPABASE_SERVICE_KEY first.');process.exit(1)}
const TYPE={webp:'image/webp',png:'image/png',jpg:'image/jpeg',gif:'image/gif',mp4:'video/mp4'};
for(const dir of ['a','bg'])for(const f of await readdir(dir)){
  const type=TYPE[f.split('.').pop()];if(!type)continue;
  const r=await fetch(`${URL_}/storage/v1/object/assets/${dir}/${f}`,{method:'POST',headers:{apikey:KEY,Authorization:`Bearer ${KEY}`,'Content-Type':type,'x-upsert':'true','cache-control':'max-age=31536000'},body:await readFile(`${dir}/${f}`)});
  if(!r.ok){console.error('Failed:',dir,f,r.status,await r.text());process.exit(1)}
  console.log('ok',`${dir}/${f}`);
}
const BASE=`${URL_}/storage/v1/object/public/assets/`;
for(const file of ['index.html','app.js','app.css']){
  const s=await readFile(file,'utf8');
  await writeFile(file,s.replace(/(?<=["'`(=])(a|bg)\/(?=[\w-]+\.(?:webp|png|jpg|gif|mp4)|pack\$)/g,BASE+'$1/'));
}
console.log('Done. Commit and push the updated files.');
