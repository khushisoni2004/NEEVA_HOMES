import type { Product, Category } from "@/lib/schemas/catalogue";

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;
export const categories: Category[] = [
  {slug:"living",name:"Living",description:"Pieces for unhurried living.",image:photo("photo-1567538096630-e0c55bd6374c"),confirmed:true,visible:true,order:1,subcategories:["Two seat sofas","Slipcover sofas","Deep seat sofas","Modular sofas","Sectional sofas","Sofa beds","Armchairs","Accent chairs","Recliners","Chaise lounges","Coffee tables","Side tables","Console tables","Benches & ottomans","TV & media units"]},
  {slug:"fabric-sofas",name:"Fabric sofas",description:"A softer place to settle in.",image:"/images/instagram/post-dfuqml.jpg",confirmed:true,visible:true,order:2,subcategories:["Slipcover sofas","Deep seat sofas","Modular sofas","Two seat sofas","Three seat sofas"]},
  {slug:"bedroom",name:"Bedroom",description:"A softer way to begin and end the day.",image:photo("photo-1616486338812-3dadae4b4ace"),confirmed:true,visible:true,order:3,subcategories:["Beds","Headboards","Bedside tables","Wardrobes","Dressers","Bedroom benches","Chest of drawers"]},
  {slug:"dining",name:"Dining",description:"Gather around considered forms.",image:photo("photo-1600607687939-ce8a6c25118c"),confirmed:true,visible:true,order:4,subcategories:["Dining tables","Dining chairs","Dining benches","Bar & counter stools","Sideboards","Display cabinets"]},
  {slug:"office",name:"Work & study",description:"Focus, with room to breathe.",image:photo("photo-1497366754035-f200968a6e72"),confirmed:false,visible:true,order:5,subcategories:["Office desks","Study tables","Office chairs","Bookcases","Work storage"]},
  {slug:"storage",name:"Storage",description:"Storage pieces for a more considered home.",image:photo("photo-1586023492125-27b2c045efd7"),confirmed:false,visible:true,order:6,subcategories:["Cabinets","Shelving","Bookcases","Consoles","Shoe storage","TV & media units"]},
  {slug:"kids",name:"Kids",description:"Thoughtful furniture for growing spaces.",image:photo("photo-1600607688969-a5bfcd646154"),confirmed:false,visible:true,order:7,subcategories:["Kids beds","Bunk beds","Study desks","Kids storage","Playroom furniture"]},
  {slug:"outdoor",name:"Outdoor",description:"Open-air living, thoughtfully made.",image:photo("photo-1600566753086-00f18fb6b3ea"),confirmed:false,visible:true,order:8,subcategories:["Outdoor seating","Outdoor dining","Lounge chairs","Garden tables"]},
  {slug:"kitchens",name:"Kitchens",description:"Kitchen planning and cabinetry enquiries.",image:photo("photo-1600607687920-4e2a09cf159d"),confirmed:false,visible:true,order:9,subcategories:["Kitchen cabinetry","Kitchen islands","Pantry storage","Kitchen fittings"]},
  {slug:"lighting",name:"Lighting",description:"Lighting selections for considered interiors.",image:photo("photo-1505693416388-ac5ce068fe85"),confirmed:false,visible:true,order:10,subcategories:["Ceiling lights","Pendant lights","Floor lamps","Table lamps","Wall lights"]},
  {slug:"decor",name:"Decor & accents",description:"Finishing touches and accents for the home.",image:photo("photo-1598300056393-4aac492f4344"),confirmed:false,visible:true,order:11,subcategories:["Mirrors","Vases","Decorative objects","Rugs","Cushions"]},
  {slug:"custom",name:"Custom furniture",description:"Made-to-brief furniture enquiries.",image:photo("photo-1600566752355-35792bedcfea"),confirmed:false,visible:true,order:12,subcategories:["Custom sofas","Custom storage","Custom dining","Made-to-measure"]},
  {slug:"interior-services",name:"Interior design",description:"Interior design and consultation enquiries.",image:photo("photo-1600210492486-724fe5c67fb0"),confirmed:false,visible:true,order:13,subcategories:["Interior design","Room consultation","Space planning","Material selection"]},
  {slug:"commercial",name:"Commercial projects",description:"Furniture and interior project enquiries.",image:photo("photo-1583847268964-b28dc8f51f92"),confirmed:false,visible:true,order:14,subcategories:["Hospitality","Workplace","Retail","Institutional"]},
];
// Clearly marked demo catalogue concepts keep every browseable furniture option useful until approved product data is connected.
const demoNames: Record<string, string[]> = {
  "Two seat sofas": ["Linwood", "Marlow", "Cedar", "Serein", "Alder"], "Slipcover sofas": ["Rowan", "Elowen", "Sunday", "Meadow", "Solace"],
  "Deep seat sofas": ["Soren", "Harbour", "Stillwater", "Haven", "Lowell"], "Modular sofas": ["Maren", "Forma", "Gather", "Cove", "Mosaic"],
  "Three seat sofas": ["Calder", "Linden", "Aven", "Monroe", "Sundown"], "Sectional sofas": ["The Residence", "Westmere", "Nook", "Loom", "Terrace"], "Sofa beds": ["Nightfall", "Daybreak", "Nadia", "Sunday Fold", "Rest"],
  "Armchairs": ["Aurelia", "Solenne", "Mira", "Eden", "Alba"], "Accent chairs": ["Vela", "Petal", "Cleo", "Arden", "Nila"], "Recliners": ["Calm", "Lounge", "Aster", "Slow", "Soma"], "Chaise lounges": ["Seren", "Sculpt", "Muse", "Luma", "Sable"],
  "Coffee tables": ["Orla", "Morrow", "Pebble", "Tala", "Forma"], "Side tables": ["Little Oak", "Noma", "Pebble", "Tavi", "Sora"], "Console tables": ["Arc", "Aven", "Linea", "Mira", "Sol"], "Benches & ottomans": ["Gather", "Pill", "Moss", "Haven", "Plein"], "TV & media units": ["Lowline", "Sloane", "Cove", "Morrow", "Oriel"],
  "Beds": ["Aarav", "Meera", "Dev", "Noor", "Anya"], "Headboards": ["Cloud", "Contour", "Serein", "Harbour", "Linen"], "Bedside tables": ["Nila", "Soma", "Tala", "Little Moon", "Cedar"], "Wardrobes": ["Rumi", "Alder", "Haven", "Monsoon", "Sol"], "Dressers": ["Ira", "Marlow", "Sundown", "Cove", "Linden"], "Bedroom benches": ["Hush", "Soleil", "Nook", "Aven", "Alba"], "Chest of drawers": ["Luma", "Noor", "Sora", "Tavi", "Mira"],
  "Dining tables": ["Ananta", "Gather", "Alder", "Morrow", "Solstice"], "Dining chairs": ["Nila", "Kavi", "Mira", "Arden", "Loom"], "Dining benches": ["Long Weekend", "Serein", "Marlow", "Cedar", "Sol"], "Bar & counter stools": ["Perch", "Tavi", "Luna", "Aven", "Soma"], "Sideboards": ["Oriel", "Morrow", "Veda", "Cove", "Forma"], "Display cabinets": ["Noor", "Arc", "Linden", "Noma", "Ira"],
  "Office desks": ["Focus", "Marlow", "Alder", "Sora", "Forma"], "Study tables": ["Nook", "Aven", "Ira", "Sol", "Tala"], "Office chairs": ["Still", "Pivot", "Mira", "Form", "Ease"], "Bookcases": ["Chapter", "Oriel", "Linden", "Cove", "Alder"], "Work storage": ["Archive", "Forma", "Noma", "Tavi", "Morrow"],
  "Cabinets": ["Oriel", "Alder", "Loom", "Mira", "Forma"], "Shelving": ["Chapter", "Linea", "Tala", "Arc", "Cedar"], "Consoles": ["Serein", "Cove", "Tavi", "Morrow", "Nila"], "Shoe storage": ["Entry", "Nook", "Sol", "Aven", "Ira"],
  "Kids beds": ["Little Cedar", "Mira Moon", "Aarav", "Nila", "Cloud Nine"], "Bunk beds": ["Treehouse", "North Star", "Meera", "Little Cove", "Aster"], "Study desks": ["Bright Start", "Nook", "Cedar", "Tavi", "Curious"], "Kids storage": ["Storybook", "Little Oriel", "Pebble", "Cloud", "Cove"], "Playroom furniture": ["Wonder", "Little Moon", "Tumble", "Moss", "Gather"],
  "Outdoor seating": ["Veranda", "Monsoon", "Terrace", "Sol", "Garden Hour"], "Outdoor dining": ["Long Table", "Sundown", "Alfresco", "Cedar", "Gather"], "Lounge chairs": ["Drift", "Sunroom", "Palm", "Slow", "Serein"], "Garden tables": ["Courtyard", "Pebble", "Tala", "Monsoon", "Solstice"],
  "Kitchen cabinetry": ["Aangan", "Nila", "Cedar House", "Serein", "Morrow"], "Kitchen islands": ["Gather", "Ananta", "Forma", "Mira", "Alder"], "Pantry storage": ["Storewell", "Oriel", "Nook", "Aven", "Sol"], "Kitchen fittings": ["Arc", "Tala", "Noma", "Sora", "Linden"],
  "Ceiling lights": ["Halo", "Dawn", "Serein", "Moonstone", "Arc"], "Pendant lights": ["Aureole", "Amber", "Mira", "Tala", "Solstice"], "Floor lamps": ["Evening", "Nila", "Quietude", "Morrow", "Cove"], "Table lamps": ["Little Dawn", "Soma", "Pebble", "Ira", "Still"], "Wall lights": ["Arc", "Halo", "Sundown", "Aven", "Mira"],
  "Mirrors": ["Oriel", "Luna", "Arched Light", "Morrow", "Sol"], "Vases": ["Earthline", "Nila", "Pebble", "Ananta", "Sora"], "Decorative objects": ["Keepsake", "Form", "Still", "Tala", "Gather"], "Rugs": ["Monsoon", "Serein", "Weave", "Moss", "Dune"], "Cushions": ["Cloud", "Mira", "Loom", "Sol", "Garden Hour"],
};
const imageIds = ["photo-1567538096630-e0c55bd6374c", "photo-1503602642458-232111445657", "photo-1596609548086-85bbf8ddb6b9", "photo-1615874694520-474822394e73", "photo-1555041469-a586c61ea9bc", "photo-1583847268964-b28dc8f51f92", "photo-1550254478-ead40cc54513", "photo-1618221195710-dd6b41faaea6", "photo-1586023492125-27b2c045efd7", "photo-1600607687939-ce8a6c25118c", "photo-1600566752355-35792bedcfea", "photo-1600210492486-724fe5c67fb0"];
const palette = [["Natural", "Ivory"], ["Walnut", "Oat"], ["Sand", "Moss"], ["Charcoal", "Linen"], ["Honey", "Cream"]];
const materialSet = [["Oak", "Linen"], ["Walnut", "Cotton"], ["Ash", "Bouclé"], ["Teak", "Textured weave"], ["Cane", "Linen blend"]];
const styleSet = [["Contemporary", "Japandi"], ["Modern Luxury", "Indian Contemporary"], ["Scandinavian", "Contemporary"], ["Classic", "Modern Luxury"], ["Minimalist", "Japandi"]];
const roomForCategory: Record<string, string[]> = { living: ["Living room"], "fabric-sofas": ["Living room"], bedroom: ["Bedroom"], dining: ["Dining room"], office: ["Study", "Home office"], storage: ["Living room", "Bedroom"], kids: ["Kids room"], outdoor: ["Balcony", "Garden"] };
const slugify = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const generatedProducts: Product[] = categories.filter((category) => ["living", "fabric-sofas", "bedroom", "dining", "office", "storage", "kids", "outdoor", "kitchens", "lighting", "decor"].includes(category.slug)).flatMap((category, categoryIndex) => (category.subcategories ?? []).flatMap((subcategory, subIndex) => {
  const names = demoNames[subcategory];
  if (!names) return [];
  return names.slice(0, 3).map((name, itemIndex) => {
    const serial = `demo-${categoryIndex + 1}-${subIndex + 1}-${itemIndex + 1}`;
    const image = photo(imageIds[(categoryIndex * 3 + subIndex + itemIndex) % imageIds.length]);
    return { id: serial, slug: `${slugify(name)}-${slugify(subcategory)}-${category.slug}`, name: `${name} ${subcategory.replace(/s$/, "")}`, category: category.slug, subcategory, description: `A considered ${subcategory.toLowerCase()} concept with a distinctive, quietly modern silhouette. Demonstration catalogue entry; imagery and details require Neeva approval.`, material: materialSet[itemIndex], color: palette[itemIndex], style: styleSet[itemIndex], size: ["Compact", "Standard", "Large"][itemIndex % 3] ? [["Compact", "Standard", "Large"][itemIndex % 3]] : [], room: roomForCategory[category.slug] ?? [category.name], image, alternateImage: photo(imageIds[(categoryIndex * 3 + subIndex + itemIndex + 5) % imageIds.length]), alt: `Demonstration concept for ${subcategory.toLowerCase()}`, demo: true as const };
  });
}));
export const products: Product[] = generatedProducts;

export const materials = [
  {name:"Solid wood",description:"Natural grain, warmth and enduring character.",image:photo("photo-1505693416388-ac5ce068fe85")},
  {name:"Linen",description:"A relaxed, tactile weave with an easy elegance.",image:photo("photo-1616486338812-3dadae4b4ace")},
  {name:"Cane",description:"Light-catching texture with a distinctly crafted feel.",image:photo("photo-1598300056393-4aac492f4344")},
];
