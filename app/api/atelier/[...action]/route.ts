const origin="https://ateliers-lome-visites.edimjoseph04.chatgpt.site";
export const dynamic="force-dynamic";
type Context={params:Promise<{action:string[]}>};
async function proxy(req:Request,{params}:Context){
  const {action}=await params;
  const target=new URL("/api/atelier/"+action.map(encodeURIComponent).join("/"),origin);
  const input=new URL(req.url);
  for(const k of ["space","day"]){const v=input.searchParams.get(k);if(v)target.searchParams.set(k,v)}
  const headers=new Headers();
  for(const k of ["content-type","authorization"]){const v=req.headers.get(k);if(v)headers.set(k,v)}
  if(Number(req.headers.get("content-length")||0)>4194304)return Response.json({error:"Fichier limité à 4 Mo."},{status:413});
  const body=["GET","HEAD"].includes(req.method)?undefined:await req.arrayBuffer();
  if(body&&body.byteLength>4194304)return Response.json({error:"Fichier limité à 4 Mo."},{status:413});
  try{
    const res=await fetch(target,{method:req.method,headers,body,cache:"no-store",redirect:"error"});
    const out=new Headers({"Cache-Control":action[0]==="media"?"public,max-age=31536000,immutable":"private,no-store","Content-Type":res.headers.get("content-type")||"application/json","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"});
    return new Response(res.body,{status:res.status,headers:out})
  }catch{return Response.json({error:"Le service de visites est momentanément indisponible."},{status:503})}
}
export {proxy as GET,proxy as POST,proxy as PATCH,proxy as DELETE};
