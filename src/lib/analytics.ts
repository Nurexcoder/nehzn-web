import mixpanel from "mixpanel-browser";

/**
 * Website analytics, through Mixpanel.
 *
 * The project token is public by design (it ships in every browser), so it
 * lives in NEXT_PUBLIC_MIXPANEL_TOKEN. With no token set, as in local dev,
 * every call here does nothing.
 */
const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
let ready = false;

export function initAnalytics() {
  if (!token || ready || typeof window === "undefined") return;
  try {
    mixpanel.init(token, {
      // Set this for an EU or India data-residency project, e.g. https://api-in.mixpanel.com
      api_host: process.env.NEXT_PUBLIC_MIXPANEL_API_HOST || undefined,
      track_pageview: "url-with-path",
      persistence: "localStorage",
      ip: false,
      api_transport: "sendBeacon",
    });
    ready = true;
  } catch {
    // Analytics must never break the page.
  }
}

export function track(event: string, props?: Record<string, unknown>) {
  if (!ready) return;
  try {
    mixpanel.track(event, props);
  } catch {
    // Same: a failed event is not worth an error.
  }
}

/** Where on the page a Play Store button sits. */
export type PlayButtonPlace = "header" | "hero" | "waitlist";

export function trackPlayStoreClick(place: PlayButtonPlace) {
  track("Play Store Click", { button: place, page: window.location.pathname });
}
