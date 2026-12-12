export type Estate = {id:string;title:string;district:string;kind:string;deal:string;price:number;beds:number;baths:number;features:string[];description:string;photos:string[];sample:boolean;state:string;views:number;category?:string;minStay?:number;visitStart?:string;visitEnd?:string;visitSunday?:boolean;priceUnit?:"nuit"|"mois"};
export const types = ["Chambre","Chambre-salon","2 chambres-salon","3 chambres-salon","Pièce","1 pièce","Studio","Villa","Appartement","Terrain"];
export const options = ["Cuisine","Parking","Climatisation","Meublé","Gardien"];
const base = "/atelier-medias/";
const rows = [
  ["villa-agoe","Villa avec cour à Agoè","Agoè","Villa","Location",250000,3,2,["Cuisine","Parking","Gardien"],"Une villa de plain-pied avec une cour pour les repas en famille et un séjour largement ouvert sur l’extérieur.",["immo-villa","immo-appartement"]],
  ["appartement-be","Appartement lumineux à Bè","Bè","Appartement","Location",150000,2,1,["Cuisine","Climatisation"],"Un séjour lumineux, deux chambres et une cuisine séparée pour s’installer à Bè.",["immo-appartement","immo-studio"]],
  ["studio-adidogome","Studio meublé à Adidogomé","Adidogomé","Studio","Location",80000,1,1,["Cuisine","Meublé","Climatisation"],"Un pied-à-terre meublé avec un espace nuit et une cuisine compacte.",["immo-studio","immo-appartement"]],
  ["terrain-agoenyive","Terrain à Agoè-Nyivé","Agoè-Nyivé","Terrain","Vente",12500000,0,0,[],"Exemple de parcelle à découvrir lors d’une visite accompagnée dans le quartier.",["immo-terrain"]],
  ["chambre-be","Chambre avec douche à Bè","Bè","Chambre","Location",45000,1,1,[],"Une chambre indépendante avec sa salle d’eau.",["immo-studio"]],
  ["villa-adidogome","Villa familiale à Adidogomé","Adidogomé","Villa","Vente",45000000,4,3,["Cuisine","Parking","Climatisation"],"Une maison familiale et son jardin, à découvrir sur rendez-vous.",["immo-hero","immo-villa"]]
] as const;
export const seeds:Estate[] = rows.map(([id,title,district,kind,deal,price,beds,baths,features,description,photos])=>({
  id,title,district,kind,deal,price,beds,baths,features:[...features],description,photos:photos.map(p=>base+p+".webp"),sample:true,state:"Disponible",views:0,category:kind==="Terrain"?"Terrain à vendre":([...features] as string[]).includes("Meublé")?"Appartement meublé":"Location simple",minStay:1,priceUnit:"mois"
}));
