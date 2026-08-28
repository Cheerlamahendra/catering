import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Sri Lakshmi Catering Services | Catering for Weddings & Events',description:'Sri Lakshmi Catering Services offers delicious catering for weddings, family functions, birthdays, corporate events and traditional celebrations. Contact us on WhatsApp for a custom quote.',openGraph:{title:'Sri Lakshmi Catering Services',description:'Traditional Taste • Quality Food • Memorable Events',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
