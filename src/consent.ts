// @ts-nocheck
// Samtykke til statistik-cookies (7/12-2026).
// Valget gemmes i localStorage. Ved "ja" slås Google Analytics (Consent Mode),
// Segment og Mixpanel Session Replay til. Ved "nej" bruges kun nødvendige cookies.

export const CONSENT_KEY = "sr_cookie_consent"; // "all" | "necessary"
export const CONSENT_EVENT = "sr-consent-change";
export const OPEN_SETTINGS_EVENT = "sr-open-cookie-settings";

const MIXPANEL_TOKEN = process.env.GATSBY_MIXPANEL_TOKEN;
const MIXPANEL_API_HOST = process.env.GATSBY_MIXPANEL_API_HOST; // fx https://api-eu.mixpanel.com, ellers standard
const REPLAY_PERCENT = Number(process.env.GATSBY_MIXPANEL_REPLAY_PERCENT || 30);

const isBrowser = typeof window !== "undefined";

export function getConsent(): "all" | "necessary" | null {
  if (!isBrowser) return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch (e) {
    return null;
  }
}

export function hasStatisticsConsent(): boolean {
  return getConsent() === "all";
}

export function setConsent(value: "all" | "necessary") {
  if (!isBrowser) return;
  const before = getConsent();
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch (e) {}
  applyConsent(value);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
  // Trækkes samtykket tilbage, genindlæses siden, så scripts, der allerede kører, stopper.
  if (before === "all" && value === "necessary") window.location.reload();
}

export function openCookieSettings() {
  if (isBrowser) window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

function gtagUpdate(granted: boolean) {
  const v = granted ? "granted" : "denied";
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "update", {
    analytics_storage: v,
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
  });
}

let applied = false;
export function applyConsent(value = getConsent()) {
  if (!isBrowser || value !== "all") return;
  gtagUpdate(true);
  if (applied) return;
  applied = true;
  // Segment (sender videre til Mixpanel m.fl.) – plugin er slået fra indtil samtykke
  import("./analytics").then(({ analytics }) => analytics.plugins.enable("segment"));
  loadMixpanelReplay();
}

// Mixpanel bruges KUN til Session Replay her. Hændelser sendes fortsat via Segment,
// så autocapture og sidevisninger er slået fra for ikke at tælle dobbelt.
function loadMixpanelReplay() {
  if (!MIXPANEL_TOKEN || window.mixpanel?.__loaded) return;
  /* Mixpanels officielle indlæsningskode (github.com/mixpanel/mixpanel-js, dist/mixpanel-jslib-snippet.min.js) */
  (function(e,c){if(!c.__SV){var l,h;window.mixpanel=c;c._i=[];c.init=function(q,r,f){function t(d,a){var g=a.split(".");2==g.length&&(d=d[g[0]],a=g[1]);d[a]=function(){d.push([a].concat(Array.prototype.slice.call(arguments,0)))}}var b=c;"undefined"!==typeof f?b=c[f]=[]:f="mixpanel";b.people=b.people||[];b.toString=function(d){var a="mixpanel";"mixpanel"!==f&&(a+="."+f);d||(a+=" (stub)");return a};b.people.toString=function(){return b.toString(1)+".people (stub)"};l="disable time_event track track_pageview track_links track_forms track_with_groups add_group set_group remove_group register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking object_to_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking start_batch_senders start_session_recording stop_session_recording people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user people.remove".split(" ");
  for(h=0;h<l.length;h++)t(b,l[h]);var n="set set_once union unset remove delete".split(" ");b.get_group=function(){function d(p){a[p]=function(){b.push([g,[p].concat(Array.prototype.slice.call(arguments,0))])}}for(var a={},g=["get_group"].concat(Array.prototype.slice.call(arguments,0)),m=0;m<n.length;m++)d(n[m]);return a};c._i.push([q,r,f])};c.__SV=1.2;var k=e.createElement("script");k.type="text/javascript";k.async=!0;k.src="undefined"!==typeof MIXPANEL_CUSTOM_LIB_URL?MIXPANEL_CUSTOM_LIB_URL:"file:"===
  e.location.protocol&&"//cdn.mxpnl.com/libs/mixpanel-2-latest.min.js".match(/^\/\//)?"https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js":"//cdn.mxpnl.com/libs/mixpanel-2-latest.min.js";e=e.getElementsByTagName("script")[0];e.parentNode.insertBefore(k,e)}})(document,window.mixpanel||[]);

  const config = {
    autocapture: false,
    track_pageview: false,
    persistence: "localStorage",
    record_sessions_percent: REPLAY_PERCENT,
    record_mask_text_selector: "input, textarea, [data-private]",
    loaded: (mp) => {
      // Samme bruger-id som Segment, så optagelser hænger sammen med køb og opsigelser
      import("./analytics").then(({ analytics }) => {
        const userId = analytics.user("userId");
        if (userId) mp.identify(userId);
      });
    },
  };
  if (MIXPANEL_API_HOST) config.api_host = MIXPANEL_API_HOST;
  window.mixpanel.init(MIXPANEL_TOKEN, config);
}

// Lægger replay-id på hændelser, der sendes via Segment, så Mixpanel kan vise
// optagelsen direkte fra fx "Lead" og "Subscribe".
export function replayProperties(): Record<string, unknown> {
  try {
    const mp = isBrowser && window.mixpanel;
    return mp && typeof mp.get_session_recording_properties === "function"
      ? mp.get_session_recording_properties() || {}
      : {};
  } catch (e) {
    return {};
  }
}
