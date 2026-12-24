"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * Google Analytics 4. Off until NEXT_PUBLIC_GA_MEASUREMENT_ID is set in Vercel.
 * Never loads on /inbox, which shows private messages and the passcode forms. The
 * ga-disable flag covers a tag that loaded on a public page before moving to the
 * inbox: Google reads it before each send, so it follows the current address.
 */
export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const pathname = usePathname();
  if (!id || !/^G-[A-Z0-9]+$/.test(id) || /^\/inbox(\/|$)/.test(pathname)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`Object.defineProperty(window,'ga-disable-${id}',{configurable:true,get:function(){return /^\\/inbox(\\/|$)/.test(location.pathname);}});window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
