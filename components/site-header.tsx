"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Heart, Menu, Search, X } from "lucide-react";

const navigation = [
  { id:"furniture", label:"Furniture", columns:[
    {title:"Living room",items:[["Sofas & sectionals","/catalogue/fabric-sofas"],["Armchairs & recliners","/catalogue/armchairs"],["Sofa beds","/catalogue/living"],["Coffee & side tables","/catalogue/living"],["Consoles & media units","/catalogue/storage"],["Benches & ottomans","/catalogue/living"]]},
    {title:"Bedroom",items:[["Beds & headboards","/catalogue/bedroom"],["Bedside tables","/catalogue/bedroom"],["Wardrobes","/catalogue/bedroom"],["Dressers & chests","/catalogue/bedroom"],["Bedroom benches","/catalogue/bedroom"]]},
    {title:"Dining",items:[["Dining tables","/catalogue/dining"],["Dining chairs","/catalogue/dining"],["Dining benches","/catalogue/dining"],["Bar & counter stools","/catalogue/dining"],["Sideboards","/catalogue/dining"]]},
    {title:"Explore more",items:[["Office & study","/catalogue/office"],["Storage & shelving","/catalogue/storage"],["Kids furniture","/catalogue/kids"],["Outdoor living","/catalogue/outdoor"],["Kitchens","/catalogue/kitchens"],["Lighting","/catalogue/lighting"],["Decor & accents","/catalogue/decor"],["Custom furniture","/catalogue/custom"],["Interior design","/catalogue/interior-services"],["Commercial projects","/catalogue/commercial"]]},
  ]},
  { id:"spaces",label:"Spaces",href:"/#portfolio" },
  { id:"materials",label:"Materials",href:"/#craft" },
  { id:"services",label:"Design services",columns:[
    {title:"Design with us",items:[["Bespoke furniture","/#contact"],["Room consultation","/#contact"],["Commercial projects","/#contact"]]},
    {title:"A thoughtful process",items:[["Our approach","/#craft"],["AI Design Studio","/#studio"],["Enquire with our team","/#contact"]]},
  ]},
  { id:"about",label:"About Neeva",href:"/#craft" },
];

export function SiteHeader() {
  const [active,setActive]=useState<string|null>(null);
  const [mobileOpen,setMobileOpen]=useState(false);
  useEffect(()=>{function close(e:KeyboardEvent){if(e.key==="Escape"){setActive(null);setMobileOpen(false)}}window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
  return <header className="site-header" onMouseLeave={()=>setActive(null)}>
    <div className="header-top">
      <button className="icon-button menu-toggle" aria-label={mobileOpen?"Close menu":"Open menu"} aria-expanded={mobileOpen} onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X size={20}/>:<Menu size={20}/>}</button>
      <Link href="/" className="wordmark" aria-label="Neeva Homes home"><span className="wordmark-name">NEEVA HOMES</span><small>FURNITURE · INTERIORS · BESPOKE</small></Link>
      <div className="header-actions"><Link href="/catalogue/fabric-sofas#collection" className="icon-button" aria-label="Search catalogue"><Search size={19}/></Link><Link href="/catalogue/armchairs#collection" className="icon-button wishlist-shortcut" aria-label="Browse saved pieces"><Heart size={19}/></Link><Link href="/#contact" className="button button-dark header-enquire">Enquire</Link></div>
    </div>
    <nav className={`main-nav ${mobileOpen?"is-open":""}`} aria-label="Main navigation">
      {navigation.map((item)=>item.columns?<button key={item.id} className={`nav-trigger ${active===item.id?"active":""}`} aria-expanded={active===item.id} aria-controls={`mega-${item.id}`} onMouseEnter={()=>setActive(item.id)} onFocus={()=>setActive(item.id)} onClick={()=>setActive(active===item.id?null:item.id)}>{item.label}<ChevronDown size={13}/></button>:<Link key={item.id} href={item.href!} onMouseEnter={()=>setActive(null)} onFocus={()=>setActive(null)} onClick={()=>setMobileOpen(false)}>{item.label}</Link>)}
    </nav>
    {navigation.filter((item)=>item.columns).map((item)=><div key={item.id} id={`mega-${item.id}`} className={`mega-menu ${active===item.id?"is-open":""}`} aria-hidden={active!==item.id} onMouseEnter={()=>setActive(item.id)}>
      <div className="mega-columns">{item.columns!.map((column)=><section key={column.title} className="mega-column"><h2>{column.title}</h2>{column.items.map(([label,href])=><Link key={label} href={href} tabIndex={active===item.id?0:-1} onClick={()=>{setActive(null);setMobileOpen(false)}}>{label}</Link>)}</section>)}</div>
      <Link className="mega-feature" href={item.id==="furniture"?"/catalogue/fabric-sofas":"/#contact"} tabIndex={active===item.id?0:-1} onClick={()=>{setActive(null);setMobileOpen(false)}}><Image src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85" alt="Calm living room with considered furniture" fill sizes="35vw"/><span className="mega-feature-shade"/><span><small>THE NEEVA EDIT</small><strong>Considered living,<br/>made personal.</strong><i>Explore the collection ↗</i></span></Link>
    </div>)}
    {active&&<button className="mega-dismiss" aria-label="Close menu" onMouseEnter={()=>setActive(null)} onClick={()=>setActive(null)}/>}
  </header>;
}
