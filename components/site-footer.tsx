import Link from "next/link";
import { Clock3, Mail, Phone } from "lucide-react";

const company=[["Our approach","/#craft"],["Selected spaces","/#portfolio"],["Materials & craft","/#craft"],["Custom furniture","/#contact"],["Design journal","/#portfolio"]];
const services=[["Room consultation","/#contact"],["Bespoke furniture","/#contact"],["Commercial projects","/#contact"],["AI Design Studio","/#studio"]];
const catalogue=[["Fabric sofas","/catalogue/fabric-sofas"],["Armchairs","/catalogue/armchairs"],["Bedroom furniture","/catalogue/bedroom"],["Dining & work","/catalogue/dining"]];
function FooterLinks({items}:{items:string[][]}){return <ul>{items.map(([label,href])=><li key={label}><Link href={href}>{label}</Link></li>)}</ul>}

export function SiteFooter(){
 const email=process.env.NEXT_PUBLIC_CONTACT_EMAIL;const phone=process.env.NEXT_PUBLIC_CONTACT_PHONE;
 return <footer className="site-footer">
  <div className="footer-main">
   <section className="footer-col"><h2>Our company</h2><FooterLinks items={company}/></section>
   <section className="footer-col"><h2>Customer care</h2><FooterLinks items={[["Frequently asked questions","/catalogue/armchairs#faq"],["Product knowledge & care","/catalogue/armchairs#faq"],["Contact the design team","/#contact"],["Catalogue enquiries","/catalogue/fabric-sofas"]]}/></section>
   <section className="footer-col"><h2>Design services</h2><FooterLinks items={services}/><h2 className="footer-subhead">Explore the collection</h2><FooterLinks items={catalogue.slice(0,2)}/></section>
   <section className="footer-col footer-contact"><h2>Call us</h2>{phone?<a className="footer-contact-line" href={`tel:${phone}`}><Phone size={17}/>{phone}</a>:<p className="footer-contact-line"><Phone size={17}/>Phone contact setup required</p>}{email?<a className="footer-contact-line" href={`mailto:${email}`}><Mail size={17}/>{email}</a>:<p className="footer-contact-line"><Mail size={17}/>Email contact setup required</p>}<p className="footer-contact-line"><Clock3 size={17}/>Consultation hours setup required</p><div className="newsletter"><h3>Sign up for our journal</h3><div className="newsletter-setup"><span>Newsletter integration setup required</span><button type="button" disabled>Join</button></div></div></section>
  </div>
  <div className="footer-social"><span>Follow Neeva</span><span className="social-setup">Social links setup required</span><span className="social-divider"/><span>Design that feels like home.</span></div>
  <div className="footer-bottom"><Link href="/" className="footer-brand">NEEVA HOMES</Link><span>© {new Date().getFullYear()} NEEVA HOMES</span><span>DEMO catalogue · Replace with approved product and brand assets</span></div>
 </footer>
}
