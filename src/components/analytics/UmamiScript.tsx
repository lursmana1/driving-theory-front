"use client";

import { useEffect } from "react";
import Script from "next/script";
import { UMAMI_ORIGIN, UMAMI_WEBSITE_ID } from "@/CONSTS/analytics";
import { nameVisitor } from "@/utills/helpers/visitorId";

/** The Umami tracker, started with this browser's own id (`nameVisitor`). Production only, see `app/layout.tsx`. */
export function UmamiScript() {
  // In time: `lazyOnload` adds the script only when the browser is idle, after this effect.
  useEffect(nameVisitor, []);

  return (
    <Script
      src={`${UMAMI_ORIGIN}/script.js`}
      data-website-id={UMAMI_WEBSITE_ID}
      // count prava.ge only: a local production build (next start on localhost) must not add visits
      data-domains="prava.ge"
      // after the page is idle, so it does not compete with React on slow phones
      strategy="lazyOnload"
    />
  );
}
