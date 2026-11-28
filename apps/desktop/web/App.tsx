import { useState, useEffect } from "react";
import { AppShell } from "./components/AppShell";
import { Dialog } from "./components/Dialog";
import { HomePage, ProductCard, Visual } from "./features/home/HomePage";
import { changeQuantity, count, subtotal, cartLines, toggleFavorite, searchItems, filterItems, findItem, items, money, type Cart, type Filter, type Item } from "./features/home/home.model";
type View={kind:"home"}|{kind:"search"}|{kind:"filter";filter:Filter}|{kind:"favorites"};
type Modal={kind:"detail";id:string}|{kind:"cart"}|{kind:"notice";title:string;description:string};
export function App(){
 const [query,setQuery]=useState("");const [view,setView]=useState<View>({kind:"home"});const [cart,setCart]=useState<Cart>({});const [favorites,setFavorites]=useState<ReadonlySet<string>>(new Set());const [modal,setModal]=useState<Modal|null>(null);const [notice,setNotice]=useState("");
 useEffect(()=>{if(!notice)return;const timer=window.setTimeout(()=>setNotice(""),2200);return()=>window.clearTimeout(timer);},[notice]);
 function go(next:View){setView(next);window.scrollTo(0,0);}
 function home(){setQuery("");go({kind:"home"});}
 function filter(f:Filter){setQuery("");go({kind:"filter",filter:f});}
 function nav(name:string){if(name==="Inicio")home();else if(name==="Favoritos"){setQuery("");go({kind:"favorites"});}else setModal({kind:"notice",title:name,description:"Acceso reservado. El alcance actual desarrolla exclusivamente Inicio."});}
 function search(q:string){setQuery(q);go({kind:q.trim()?"search":"home"});}
 function add(id:string){setCart(c=>changeQuantity(c,id,1));setNotice("Carrito de demostración actualizado");}
 function favorite(id:string){setFavorites(f=>toggleFavorite(f,id));setNotice("Favoritos actualizados");}
 function detail(id:string){if(findItem(id))setModal({kind:"detail",id});}
 function renderProduct(item:Item){return <ProductCard key={item.id} item={item} favorite={favorites.has(item.id)} onFavorite={favorite} onDetail={detail} onAdd={add}/>;}
 const results=view.kind==="search"?searchItems(query):view.kind==="filter"?filterItems(view.filter):view.kind==="favorites"?items.filter(i=>favorites.has(i.id)):[];
 const title=view.kind==="search"?"Resultados de búsqueda":view.kind==="favorites"?"Tus favoritos":view.kind==="filter"?(view.filter==="oportunidades"?"Oportunidades de hoy":view.filter==="recomendados"?"Recomendado para ti":view.filter+" · Vista de descubrimiento"):"";
 const item=modal?.kind==="detail"?findItem(modal.id):undefined;
 return <><AppShell query={query} onSearch={search} onNav={nav} active={view.kind==="favorites"?"Favoritos":"Inicio"} cartCount={count(cart)} onCart={()=>setModal({kind:"cart"})} onNotify={()=>setModal({kind:"notice",title:"Notificaciones",description:"No tienes notificaciones de demostración."})} onLocation={()=>setModal({kind:"notice",title:"Tu ubicación",description:"Huacho, Perú · Ubicación de ejemplo; no se utiliza geolocalización."})}>
 {view.kind==="home"?<HomePage renderProduct={renderProduct} onFilter={filter} onDetail={detail}/>:<section className="results"><div className="section-head"><h1>{title}</h1><button className="see" type="button" onClick={home}>Volver a Inicio <span aria-hidden="true">›</span></button></div><p className="result-note" role="status">{results.length} resultados de demostración</p>{results.length?<div className="products">{results.map(renderProduct)}</div>:<p className="empty">No hay resultados en esta maqueta.</p>}</section>}
 </AppShell>
 {modal&&<Dialog title={modal.kind==="cart"?"Tu carrito":modal.kind==="notice"?modal.title:item?.name??"Detalle"} onClose={()=>setModal(null)}>
 {modal.kind==="notice"?<><p>{modal.description}</p><button type="button" className="secondary" onClick={()=>setModal(null)}>Cerrar</button></>:modal.kind==="cart"?<>{cartLines(cart).length? <>{cartLines(cart).map(({item:line,quantity})=><div className="cartrow" key={line.id}><Visual label={line.name}/><div><strong>{line.name}</strong><small>{money(line.cents)} · Unidad</small></div><div className="qty"><button type="button" aria-label={"Reducir "+line.name} onClick={()=>setCart(c=>changeQuantity(c,line.id,-1))}>−</button><span>{quantity}</span><button type="button" aria-label={"Aumentar "+line.name} disabled={quantity>=99} onClick={()=>setCart(c=>changeQuantity(c,line.id,1))}>+</button></div></div>)}<div className="subtotal"><strong>Subtotal ilustrativo</strong><strong>{money(subtotal(cart))}</strong></div><p>No incluye tarifas ni impuestos calculados. No se procesan pagos.</p><button type="button" className="primary" disabled>Continuar (no disponible)</button></>:<p>No hay artículos en tu carrito.</p>}<button className="secondary" type="button" onClick={()=>setModal(null)}>Seguir explorando</button></>:item?<><div className="detail"><Visual label={item.name}/></div><p>{item.market} · {item.meta}</p><h3>{money(item.cents)} {item.unit}</h3><p>Contenido ilustrativo. No es una publicación ni un servicio real.</p>{item.market==="Comercio"?<button className="primary" type="button" onClick={()=>add(item.id)}>Añadir al carrito (demo)</button>:<button className="secondary" type="button" disabled>Operación no disponible</button>}</>:<p>Contenido no disponible.</p>}
 <div className="dialog-status" role="status">{notice}</div></Dialog>}
 {!modal&&<div className="toast" role="status">{notice}</div>}</>;
}
