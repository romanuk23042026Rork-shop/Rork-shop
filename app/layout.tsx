import type { Metadata } from "next"; import "./globals.css";
export const metadata: Metadata={title:"RORK SHOP — магазин товарів",description:"Корисні товари для дому, електроніки, кухні, саду та відпочинку."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="uk"><body>{children}</body></html>}
