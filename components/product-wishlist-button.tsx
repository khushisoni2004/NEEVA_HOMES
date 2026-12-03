"use client";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
export function ProductWishlistButton({id}:{id:string}){const [saved,setSaved]=useState(false);useEffect(()=>{try{setSaved((JSON.parse(localStorage.getItem("neeva-wishlist")||"[]") as string[]).includes(id))}catch{}},[id]);function toggle(){try{const list=JSON.parse(localStorage.getItem("neeva-wishlist")||"[]") as string[];const next=saved?list.filter(item=>item!==id):[...list,id];localStorage.setItem("neeva-wishlist",JSON.stringify(next));setSaved(!saved)}catch{setSaved(false)}}return <button className="button button-outline" onClick={toggle} aria-pressed={saved}><Heart size={17} fill={saved?"currentColor":"none"}/>{saved?"Saved to wishlist":"Save to wishlist"}</button>}
