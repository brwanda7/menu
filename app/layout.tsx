import 'bootstrap/dist/css/bootstrap.css';
import type { Metadata } from "next";
import "./globals.css";

import  NextTopLoader  from "nextjs-toploader"
import { Toaster } from 'sonner';
import Script from 'next/script'

import Provider from '@/lib/queryProvider'

import "react-loading-skeleton/dist/skeleton.css";

import StickyIcons from '@/components/sticky';

export const metadata: Metadata = {
  title: "N Residential Suites - Menu",

  description: "N Residential Suites - Menu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Provider>
      <body className="overflow-x-hidden">
      <NextTopLoader color="#523929"
 initialPosition={0.08}

 height={3}
 crawl={true}
 showSpinner={false}
 easing="ease"

 shadow="0 0 10px #523929,0 0 5px #523929"/>
     <Toaster richColors position='top-right' />
        
    
    
      
        {children}

      </body>
      </Provider>
    </html>
  );
}
