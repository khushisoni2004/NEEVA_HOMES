"use client";
import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/schemas/catalogue";
import { ProductListSchema } from "@/lib/schemas/catalogue";
import { ProductCard } from "@/components/product-card";
import { Search, SlidersHorizontal, X } from "lucide-react";

const filters = {material:"Material",color:"Colour",style:"Style",size:"Size",room:"Room"} as const;
export function CatalogueClient({products,scope}:{products:Product[];scope:string[]}){
  const [query,setQuery]=useState("");
  const [selected,setSelected]=useState<Record<string,string[]>>({});
  const [visible,setVisible]=useState(()=>products.filter(product=>scope.includes(product.subcategory)));
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [mobileFilters,setMobileFilters]=useState(false);
  const [retry,setRetry]=useState(0);
  const options=useMemo(()=>Object.fromEntries(Object.keys(filters).map((key)=>[key,[...new Set(products.flatMap((p)=>p[key as keyof Product] as string[]))]])),[products]);
  const selectedCount=Object.values(selected).reduce((total,values)=>total+values.length,0);
  useEffect(()=>{const controller=new AbortController();const timer=window.setTimeout(async()=>{setLoading(true);setError("");try{const params=new URLSearchParams();if(query.trim())params.set("q",query.trim());scope.forEach(value=>params.append("subcategory",value));Object.entries(selected).forEach(([key,values])=>values.forEach(value=>params.append(key,value)));const response=await fetch(`/api/search?${params}`,{signal:controller.signal});if(!response.ok)throw new Error("Catalogue search is temporarily unavailable.");setVisible(ProductListSchema.parse(await response.json()))}catch(e){if(!controller.signal.aborted)setError(e instanceof Error?e.message:"Catalogue search is temporarily unavailable.")}finally{if(!controller.signal.aborted)setLoading(false)}},160);return()=>{controller.abort();window.clearTimeout(timer)}},[query,selected,retry,scope]);
  function toggleFilter(key:string,value:string){setSelected(current=>{const values=current[key]??[];return {...current,[key]:values.includes(value)?values.filter(item=>item!==value):[...values,value]}})}
  function clearAll(){setSelected({});setQuery("")}
  return <div className="catalogue-layout">
    <button className="filter-mobile-trigger" aria-expanded={mobileFilters} onClick={()=>setMobileFilters(!mobileFilters)}>{mobileFilters?<X size={16}/>:<SlidersHorizontal size={16}/>} Filters{selectedCount>0&&<span> · {selectedCount}</span>}</button>
    <aside className={`filter-sidebar ${mobileFilters?"is-open":""}`} aria-label="Filter catalogue">
      <div className="filter-header"><span><SlidersHorizontal size={16}/> Filter</span><button onClick={clearAll} disabled={!selectedCount&&!query}>Clear</button></div>
      {Object.entries(filters).map(([key,label])=><details className="filter-group" key={key} open={key==="material"}><summary>{label}<span className="filter-chevron"/></summary><fieldset><legend className="sr-only">Filter by {label}</legend>{(options[key] as string[]).map(value=><label className="filter-option" key={value}><input type="checkbox" checked={(selected[key]??[]).includes(value)} onChange={()=>toggleFilter(key,value)}/><span>{value}</span><small>{products.filter(product=>(product[key as keyof Product] as string[]).includes(value)).length}</small></label>)}</fieldset></details>)}
      <button className="filter-mobile-done" onClick={()=>setMobileFilters(false)}>Show {visible.length} pieces</button>
    </aside>
    <section className="catalogue-main" aria-label="Furniture catalogue results">
      <div className="catalogue-tools"><label className="search-field"><Search size={18}/><span className="sr-only">Search this collection</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name or material"/></label><p className="result-count" aria-live="polite">{loading?"Searching…":`${visible.length} pieces`}</p></div>
      {error?<div className="empty-state" role="alert"><h2>We could not load the collection.</h2><p>{error}</p><button className="button button-outline" onClick={()=>setRetry(count=>count+1)}>Try again</button></div>:visible.length?<div className={`product-grid ${loading?"is-loading":""}`}>{visible.map(product=><ProductCard key={product.id} product={product}/>)}</div>:<div className="empty-state"><h2>No pieces match just yet.</h2><p>Try a broader search or clear a filter to explore the collection.</p><button className="button button-outline" onClick={clearAll}>Clear filters</button></div>}
    </section>
  </div>
}
