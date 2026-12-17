import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title:'LOCKIN — Your 2027 Operating System', description:'Your private command center for goals, habits, business, finance and self-development.', applicationName:'LOCKIN OS', manifest:'/manifest.webmanifest' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }