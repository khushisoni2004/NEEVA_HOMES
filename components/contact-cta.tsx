export function ContactCta({product}:{product?:string}){
 const message=product?`Hello, I would like to enquire about ${product}.`:"Hello, I would like to speak with the Neeva Homes design team.";
 const phone=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
 const email=process.env.NEXT_PUBLIC_CONTACT_EMAIL;
 return <div className="contact-actions">{phone?<a className="button button-dark" href={`https://wa.me/${phone.replace(/\D/g,"")}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>:<span className="setup-note">WhatsApp contact setup required</span>}{email?<a className="button button-outline" href={`mailto:${email}?subject=${encodeURIComponent(product?`Enquiry: ${product}`:"Design consultation")}&body=${encodeURIComponent(message)}`}>Email the design team</a>:<span className="setup-note">Email contact setup required</span>}</div>
}
