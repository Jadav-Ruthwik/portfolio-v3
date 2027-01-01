import { get, put } from '@vercel/blob';
// Start a fresh count for the new canonical portfolio domain.
const key='portfolio-visits-ruthwikjadav-2027-01-01.json';
const canonicalHost='ruthwikjadav.vercel.app';
const cookie='portfolio_visit_v2';
const options={access:'private',useCache:false};
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const hdr={'Cache-Control':'no-store, no-cache, max-age=0','Content-Type':'application/json','X-Content-Type-Options':'nosniff'};
const response=(data,status=200,extra={})=>new Response(JSON.stringify(data),{status,headers:{...hdr,...extra}});
async function readCount(){
  const result=await get(key,options);
  if(!result)return {count:0,etag:null};
  if(result.statusCode!==200)throw new Error('Invalid storage response');
  const obj=JSON.parse(await new Response(result.stream).text());
  if(!Number.isSafeInteger(obj.count)||obj.count<0)throw Error('Invalid stored count');
  return {count:obj.count,etag:result.blob.etag};
}
async function handler(request){
  try {
    if(request.method==='GET')return response({count:(await readCount()).count});
    if(request.method!=='POST')return response({error:'Method not allowed'},405,{'Allow':'GET, POST'});
    const origin=request.headers.get('origin'),url=new URL(request.url);
    if(origin!==url.origin)return response({error:'Invalid origin'},403);
    // Preview and deployment URLs can read the total but cannot increase it.
    if(url.hostname!==canonicalHost)return response({count:(await readCount()).count});
    const hasCookie=(request.headers.get('cookie')??'').split(';').some(v=>v.trim()===cookie+'=1');
    if(hasCookie)return response({count:(await readCount()).count});
    for(let attempt=0;attempt<5;attempt++){
      const current=await readCount();
      let count=current.count+1;
      try {
        await put(key,JSON.stringify({count}),{
          access:'private',addRandomSuffix:false,contentType:'application/json',
          ...(current.etag?{allowOverwrite:true,ifMatch:current.etag}:{allowOverwrite:false})
        });
        // Anonymous 30-minute browser marker; neither IP nor identity is stored.
        return response({count},200,{'Set-Cookie':cookie+'=1; Path=/api/visits; Max-Age=1800; HttpOnly; Secure; SameSite=Lax'});
      }catch(error){
        if(attempt===4)throw error;
        await delay(35*(attempt+1)+Math.floor(Math.random()*50));
      }
    }
    return response({error:'Counter busy'},503);
  }catch(error){console.error('Visit counter unavailable:',error?.name??'Error');return response({error:'Counter unavailable'},503);}
}

export function GET(request){ return handler(request); }
export function POST(request){ return handler(request); }
