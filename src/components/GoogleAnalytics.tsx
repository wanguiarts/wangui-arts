"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { site } from "@/data/site";

const KEY = "wa-cookie-consent";
const OPEN_EVENT = "wa-open-cookie-settings";

type Choice = "granted" | "denied" | null;

/**
 * Loads Google Analytics only after the visitor accepts analytics cookies
 * (UK GDPR / PECR). The choice is kept in localStorage and can be changed
 * from the "Cookie settings" link in the footer.
 */
export function GoogleAnalytics() {
  const id = site.googleAnalyticsId;
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "granted" || saved === "denied") setChoice(saved);
    setReady(true);
    const open = () => setChoice(null);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (!id || !ready) return null;

  const decide = (c: "granted" | "denied") => {
    localStorage.setItem(KEY, c);
    if (c === "denied" && localStorage.getItem(KEY + "-loaded")) {
      // GA was running this session; reload so it stops and its cookies are not refreshed.
      localStorage.removeItem(KEY + "-loaded");
      document.cookie.split(";").forEach((ck) => {
        const name = ck.split("=")[0].trim();
        if (name.startsWith("_ga")) {
          document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`;
          document.cookie = `${name}=; Max-Age=0; path=/`;
        }
      });
      location.reload();
      return;
    }
    setChoice(c);
  };

  return (
    <>
      {choice === "granted" && id.startsWith("GTM-") && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');localStorage.setItem('${KEY}-loaded','1');`}
        </Script>
      )}
      {choice === "granted" && !id.startsWith("GTM-") && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
            strategy="afterInteractive"
            onLoad={() => localStorage.setItem(KEY + "-loaded", "1")}
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
          </Script>
        </>
      )}
      {choice === null && (
        <div className="cookie-banner" role="dialog" aria-label="Cookie choice">
          <p>
            May I use analytics cookies (Google Analytics) to see how visitors find and use this site? They are only
            used for visit statistics.
          </p>
          <div className="cookie-actions">
            <button className="btn btn-dark" onClick={() => decide("granted")}>
              Accept
            </button>
            <button className="btn btn-ghost" onClick={() => decide("denied")}>
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsLink() {
  if (!site.googleAnalyticsId) return null;
  return (
    <button className="cookie-settings" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}
