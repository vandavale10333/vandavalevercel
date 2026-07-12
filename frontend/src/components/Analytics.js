import { useEffect } from "react";
import { getConsent } from "@/components/CookieBanner";

const GA4_ID = process.env.REACT_APP_GA4_ID || "";
const PIXEL_ID = process.env.REACT_APP_META_PIXEL_ID || "";

const loadGA = () => {
  if (!GA4_ID || window.__vvGaLoaded) return;
  window.__vvGaLoaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA4_ID);
};

const loadPixel = () => {
  if (!PIXEL_ID || window.__vvPixelLoaded) return;
  window.__vvPixelLoaded = true;
  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* eslint-enable */
  window.fbq("init", PIXEL_ID);
  window.fbq("track", "PageView");
};

export const Analytics = () => {
  useEffect(() => {
    const apply = () => {
      const consent = getConsent();
      if (!consent) return;
      if (consent.analytics) loadGA();
      if (consent.marketing) loadPixel();
    };
    apply();
    window.addEventListener("vv-consent-updated", apply);
    return () => window.removeEventListener("vv-consent-updated", apply);
  }, []);
  return null;
};
