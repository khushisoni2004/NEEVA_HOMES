"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const heroPhoto = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=90`;
const slides = [
  { image: heroPhoto("photo-1555041469-a586c61ea9bc"), alt: "Editorial view of a softly layered living room with a sculptural sofa", eyebrow: "THE ART OF LIVING", title: <>A softer place<br/><em>to settle in.</em></>, copy: "Thoughtfully chosen forms for the everyday rituals that make a home.", href: "/catalogue/fabric-sofas", label: "Explore living" },
  { image: heroPhoto("photo-1615874694520-474822394e73"), alt: "Quiet reading corner with an upholstered lounge chair", eyebrow: "ROOM TO UNWIND", title: <>Find your<br/><em>favourite corner.</em></>, copy: "Considered seating that makes slowing down feel natural.", href: "/catalogue/living?type=Armchairs", label: "Explore armchairs" },
  { image: heroPhoto("photo-1600607687939-ce8a6c25118c"), alt: "Warm contemporary dining room set for a gathering", eyebrow: "MADE FOR GATHERING", title: <>Come together<br/><em>around the table.</em></>, copy: "A welcoming setting for long conversations and easy evenings.", href: "/catalogue/dining", label: "Explore dining" },
  { image: heroPhoto("photo-1497366754035-f200968a6e72"), alt: "Natural light falling across a considered home workspace", eyebrow: "A MORE CONSIDERED WORKDAY", title: <>Make space<br/><em>for good ideas.</em></>, copy: "Furniture for work and study, composed with comfort in mind.", href: "/catalogue/office", label: "Explore workspace" },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);
  return <section className="hero hero-carousel" aria-label="Neeva Homes collections" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
    {slides.map((slide, index) => <div className={`hero-slide${active === index ? " is-active" : ""}`} key={slide.image} aria-hidden={active !== index}>
      <Image src={slide.image} alt={slide.alt} fill priority={index === 0} sizes="100vw" />
      <div className="hero-shade" />
      {active === index && <div className="hero-copy" key={index}><span className="eyebrow">{slide.eyebrow}</span><h1>{slide.title}</h1><p>{slide.copy}</p><Link className="button button-light" href={slide.href}>{slide.label} <span>↗</span></Link></div>}
    </div>)}
    <div className="hero-caption"><span>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span><span>Editorial room inspiration · Unsplash</span><div className="hero-controls" aria-label="Choose featured collection">{slides.map((slide, index) => <button type="button" key={slide.image} aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`} aria-pressed={active === index} onClick={() => setActive(index)}><span /></button>)}</div></div>
  </section>;
}
