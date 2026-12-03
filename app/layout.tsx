import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
export const metadata:Metadata={title:{default:"Neeva Homes — Considered living",template:"%s | Neeva Homes"},description:"A considered furniture collection and design studio for spaces that feel like you."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a href="#main" className="skip-link">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/></body></html>}
