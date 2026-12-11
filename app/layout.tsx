import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Why Wait? Buy Zero Down | Washington Homebuyer Options',description:'Explore Washington home financing programs with little or no down payment. Learn about VA, USDA and down payment assistance options. Eligibility varies.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
