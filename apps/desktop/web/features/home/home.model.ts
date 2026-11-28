export type Market = "Comercio" | "Marketplace" | "Alojamientos" | "Proveedores" | "Movilidad";
export type Item = Readonly<{ id: string; name: string; market: Market; cents: number | null; old?: number; unit?: string; meta: string }>;
export const items: readonly Item[] = [
 {id:"burger",name:"Combo hamburguesa",market:"Comercio",cents:1990,old:2500,meta:"Restaurante de ejemplo · Huacho"},
 {id:"camera",name:"Cámara digital",market:"Marketplace",cents:85000,meta:"Buen estado · Huacho"},
 {id:"stay",name:"Escapada frente al mar",market:"Alojamientos",cents:12000,unit:"/ noche",meta:"Estancia de ejemplo"},
 {id:"yogurt",name:"Yogur y lácteos",market:"Comercio",cents:1290,meta:"Supermercado de ejemplo"},
 {id:"rice",name:"Arroz seleccionado",market:"Comercio",cents:1850,meta:"Compra diaria · Ejemplo"},
 {id:"watch",name:"Reloj deportivo",market:"Marketplace",cents:18000,meta:"Usado · Huacho"},
 {id:"shoes",name:"Zapatillas urbanas",market:"Marketplace",cents:9500,meta:"Usado · Huaura"},
 {id:"bag",name:"Bolso de tela",market:"Marketplace",cents:4500,meta:"Buen estado"},
 {id:"tent",name:"Carpa de camping",market:"Marketplace",cents:16000,meta:"Usado · Huacho"},
 {id:"fan",name:"Ventilador de mesa",market:"Marketplace",cents:7000,meta:"Usado · Huaura"},
 {id:"pizza",name:"Pizza artesanal",market:"Comercio",cents:2890,meta:"Restaurante de ejemplo"},
 {id:"shirt",name:"Polera casual",market:"Marketplace",cents:3500,meta:"Buen estado"},
 {id:"supplier",name:"Suministros comerciales",market:"Proveedores",cents:null,meta:"Cotización de ejemplo"},
 {id:"car",name:"Tu próximo destino",market:"Movilidad",cents:null,meta:"Tarifa según recorrido"}
];
export const groups = {
 oportunidades:["burger","camera","stay","yogurt"],
 marketplace:["watch","shoes","bag","tent","fan"],
 recomendados:["rice","shirt","pizza","stay"]
} as const;
export function findItem(id: string): Item | undefined { return items.find(item => item.id === id); }
export function selectItems(ids: readonly string[]): Item[] { return ids.flatMap(id => {const item=findItem(id);return item?[item]:[];}); }
export function normalize(text: string): string { return text.toLocaleLowerCase("es-PE").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim(); }
export function searchItems(query: string): Item[] { const q=normalize(query);return items.filter(i=>normalize(i.name+" "+i.market+" "+i.meta).includes(q)); }
export type Filter = Market | "oportunidades" | "recomendados";
export function filterItems(filter: Filter): Item[] { if(filter==="oportunidades"||filter==="recomendados")return selectItems(groups[filter]);return items.filter(i=>i.market===filter); }
export type Cart = Readonly<Record<string,number>>;
export function changeQuantity(cart: Cart,id:string,delta:1|-1):Cart {
 const item=findItem(id);if(!item||item.market!=="Comercio"||item.cents===null||(delta!==1&&delta!==-1))return cart;
 const quantity=Math.max(0,Math.min(99,(cart[id]??0)+delta));
 const next={...cart};if(quantity===0)delete next[id];else next[id]=quantity;return next;
}
export function cartLines(cart:Cart) { return items.flatMap(item=>{const quantity=cart[item.id]??0;return item.market==="Comercio"&&item.cents!==null&&Number.isInteger(quantity)&&quantity>0&&quantity<=99?[{item,quantity,total:item.cents*quantity}]:[];}); }
export function subtotal(cart:Cart):number {return cartLines(cart).reduce((sum,line)=>sum+line.total,0);}
export function count(cart:Cart):number {return cartLines(cart).reduce((sum,line)=>sum+line.quantity,0);}
export function toggleFavorite(ids:ReadonlySet<string>,id:string):ReadonlySet<string> {if(!findItem(id))return ids;const next=new Set(ids);if(next.has(id))next.delete(id);else next.add(id);return next;}
const format=new Intl.NumberFormat("es-PE",{minimumFractionDigits:2,maximumFractionDigits:2});
export function money(cents:number|null):string{return cents===null?"Consultar":"S/ "+format.format(cents/100);}
