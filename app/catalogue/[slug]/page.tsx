import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CatalogueClient } from "@/components/catalogue-client";
import { SectionHeading } from "@/components/section-heading";
import { getCategories, getProducts } from "@/lib/data";

export const revalidate=300;
async function categoryBySlug(slug:string){return (await getCategories()).find(item=>item.slug===slug&&item.visible)}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const category=await categoryBySlug(slug);return {title:category?.name??"Furniture collection",description:category?.description}}
export default async function CategoryPage({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<{type?:string}>}){
  const {slug}=await params;const {type}=await searchParams;const category=await categoryBySlug(slug);if(!category)notFound();
  const products=(await getProducts()).filter(p=>p.category===category.slug&&(category.subcategories??[]).includes(p.subcategory));
  const subcategories=category.subcategories??[];
  const scope=type&&subcategories.includes(type)?[type]:subcategories;
  return <div className="catalogue-page"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/catalogue/living">Furniture</Link><span>/</span><span>{category.name}</span></div>
    <section className="category-hero"><Image src={category.image} alt={`${category.name} in a considered interior`} fill priority sizes="100vw"/><div className="category-hero-shade"/><div><span className="eyebrow">A more considered home</span><h1>{category.name}</h1><p>{category.description}</p></div></section>
    {subcategories.length>0&&<div className="subcategories" aria-label={`${category.name} collections`}><Link className={!type?"active":""} href={`/catalogue/${slug}#collection`}>All {category.name.toLowerCase()}</Link>{subcategories.map(item=><Link className={type===item?"active":""} key={item} href={`/catalogue/${slug}?type=${encodeURIComponent(item)}#collection`}>{item}</Link>)}</div>}
    <section className="catalogue-content" id="collection"><div className="catalogue-intro"><SectionHeading eyebrow="The Neeva edit" title="Find a piece that feels at home" copy="Explore the collection by material, colour, style, size and room. Product details are shown only when verified."/><span className="catalogue-note">{category.confirmed?"DEMO CATALOGUE · APPROVED PRODUCT ASSETS REQUIRED":"CATEGORY CANDIDATE · DEMO CATALOGUE"}</span></div>
      {products.length?<CatalogueClient products={products} scope={scope}/>:<div className="category-setup-state"><span className="eyebrow">Collection in preparation</span><h2>Thoughtful pieces are being added.</h2><p>This category is available to explore, but verified NEEVA product photography, specifications and models are not yet attached.</p><Link className="button button-outline" href="/#contact">Enquire about {category.name.toLowerCase()} <span>↗</span></Link></div>}
    </section>
    <section className="faq-section section-pad" id="faq"><SectionHeading eyebrow="A few helpful notes" title="Questions, considered"/><details><summary>How do I check product details?</summary><p>Every product entry is demonstration content until NEEVA product information is connected. Confirm materials and measurements with the design team.</p></details><details><summary>Can I ask about a different finish?</summary><p>Share the piece and finish you have in mind. The available options will be confirmed using approved product information.</p></details><details><summary>Can I view a product in 3D?</summary><p>A 3D view appears only when a verified product model is attached. Models are not available for the current demo pieces.</p></details></section>
    <section className="related-section section-pad"><SectionHeading eyebrow="Keep exploring" title="More ways to make it yours"/><div className="related-links"><Link href="/catalogue/living">Living room <span>↗</span></Link><Link href="/catalogue/bedroom">Bedroom <span>↗</span></Link><Link href="/catalogue/dining">Dining <span>↗</span></Link></div></section>
  </div>;
}
