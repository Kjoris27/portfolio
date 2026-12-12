"use client";
import { useState } from "react";
export type Tenant={space:string;key?:string};
export const money=(x:number)=>new Intl.NumberFormat("fr-FR").format(x)+" F CFA";
export const timeText=(s:string)=>s?new Intl.DateTimeFormat("fr-FR",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Africa/Lome"}).format(new Date(s+"Z")):"";
export const dayString=(t=Date.now())=>new Date(t).toISOString().slice(0,10);
export const phoneLink=(n:string,text:string)=>"https://wa.me/"+n+"?text="+encodeURIComponent(text);
export const privateLink=(path:string,q:Record<string,string>)=>path+"?"+new URLSearchParams(q).toString();
export async function api<T>(t:Tenant,endpoint:string,method="GET",payload?:unknown):Promise<T>{
  const [p,q=""]=endpoint.split("?"),params=new URLSearchParams(q);params.set("space",t.space);
  const headers=new Headers();if(t.key&&p.startsWith("manage/"))headers.set("Authorization","Bearer "+t.key);
  let body:BodyInit|undefined;
  if(payload instanceof Blob){body=payload;headers.set("Content-Type",payload.type)}else if(payload!==undefined){headers.set("Content-Type","application/json");body=JSON.stringify(payload)}
  const r=await fetch("/api/atelier/"+p+"?"+params,{method,headers,body,cache:"no-store"});let data;try{data=await r.json()}catch{throw Error("Le service est indisponible. Réessayez dans un instant.")}
  if(!r.ok)throw Error(data.error||"La demande n’a pas abouti.");return data as T;
}
export function useAction(){const [busy,working]=useState(false),[error,fail]=useState("");async function run(fn:()=>Promise<void>){working(true);fail("");try{await fn()}catch(e){fail(e instanceof Error?e.message:"Échec. Réessayez.")}finally{working(false)}}return {busy,error,run}}
export function Mark({plant=false}:{plant?:boolean}){return <span className="at-mark" aria-hidden="true">{plant?"✿":"⌂"}</span>}
export function Field({children,label}:{children:React.ReactNode;label:string}){return <label className="at-field"><span>{label}</span>{children}</label>}
export function Feedback({error}:{error:string}){return error?<p className="at-error" role="alert">{error}</p>:null}
export function Footer({brand,miabe=false}:{brand:string;miabe?:boolean}){return <footer className="at-footer"><span>{brand}</span>{miabe?<span>Lomé · <a href={phoneLink("22898545993","Bonjour Miabe Residence, je souhaite vous contacter.")} target="_blank" rel="noreferrer">Contacter l’agence</a></span>:<span>Prototype de Joseph Edim · <a href="mailto:edimjoseph04@gmail.com">Contacter le développeur</a></span>}</footer>}
