"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";

// Himmah Prep "hp" dataset in the Himmah ad account. The previous ID (930760333049898)
// was the Admitify pixel, so himmahprep.com traffic went to the wrong business until Oct 2026.
const PIXEL_ID = "2396785484161659";

// Google Ads account 624-985-6160 (Himmah Prep Company, Saudi payments profile).
// Conversion actions created 30 Nov 2026: "Qualified lead" (primary) and
// "Exploring lead" (secondary). Both fire on /apply/thank-you, split by ?q=.
const GOOGLE_ADS_ID = "AW-18133630145";
const GADS_LABEL_QUALIFIED = "sUpFCOzTyMIdEMH55MZD";
const GADS_LABEL_EXPLORING = "nGfaCNnbyMIdEMH55MZD";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

function RouteChangeTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const fbq = typeof window.fbq === "function" ? window.fbq : null;
    if (!isFirstRender.current && fbq) {
      fbq("track", "PageView");
    }
    isFirstRender.current = false;

    // Conversion events when a consultation request lands on the thank-you page.
    // The /apply form asks which annual plan the family is considering. Only a
    // qualified answer fires the standard Lead event (what the Meta Leads
    // campaign optimises on). "Just exploring" fires a custom event instead, so
    // Meta stops learning from free-advice seekers but we can still see them.
    if (pathname === "/apply/thank-you") {
      const plan = searchParams.get("plan") ?? "";
      // "q" is set by LeadForm: 1 when the qualifying answer counts as a real lead.
      const qualified = searchParams.get("q") === "1";
      if (fbq) {
        if (qualified) {
          fbq("track", "Lead", { content_name: "consultation-request", content_category: plan });
        } else {
          fbq("trackCustom", "ExploringLead", { content_name: "consultation-request" });
        }
      }
      // Google Ads uses the same split: only a qualified lead is a primary conversion.
      const gtag = typeof window.gtag === "function" ? window.gtag : null;
      if (gtag) {
        const label = qualified ? GADS_LABEL_QUALIFIED : GADS_LABEL_EXPLORING;
        gtag("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}`, plan });
      }
    }
  }, [pathname, searchParams]);

  return null;
}

export function MetaPixel() {
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');
fbq('track','PageView');`}
      </Script>
      <Script
        id="google-ads-tag"
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-config" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
      <Suspense fallback={null}>
        <RouteChangeTracker />
      </Suspense>
    </>
  );
}
