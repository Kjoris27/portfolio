import { notFound } from "next/navigation";
import type { Metadata } from "next";
import EstateSite from "../components/EstateSite";
import CatalogSite from "../components/CatalogSite";
import "../atelier.css";

const names:Record<string,string>={"miabe-residence":"Miabe Residence","agence":"Carnet de visites","pepiniere":"Carnet des pépinières","evenements-fleuris":"Atelier floral événementiel","boutique":"Comptoir de Lomé"};
type Args={params:Promise<{secteur:string}>};
export async function generateMetadata({params}:Args):Promise<Metadata>{const {secteur}=await params;const title=names[secteur]||"Atelier";const image=secteur==="pepiniere"||secteur==="evenements-fleuris"?"plante-hibiscus":secteur==="boutique"?"boutique-savon":"immo-hero";return {title,description:"Démonstration interactive réalisée par Joseph Edim.",robots:{index:false,follow:false},openGraph:{title,description:"Une démonstration interactive à explorer sur téléphone.",images:["/atelier-medias/"+image+".webp"]},referrer:"no-referrer"}}
export default async function Page({params}:Args){const {secteur}=await params;if(!Object.hasOwn(names,secteur))notFound();return secteur==="miabe-residence"||secteur==="agence"?<EstateSite miabe={secteur==="miabe-residence"}/>:<CatalogSite mode={secteur}/>}
