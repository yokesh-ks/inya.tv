// Cookie consent for IngeniousClan's apps. No analytics loads until the visitor accepts.
// The original lives in the ingeniousclan.com repository (shared/consent.js), with its tests.
//
//   <script src="/consent.js" data-gtm="GTM-…" data-ga="G-…" data-clarity="…" data-posthog="phc_…" defer></script>
//
// Any element with data-cookie-settings reopens the banner; with none, a small button is added
// (data-button="none" turns that off).
(function () {
  var ids = document.currentScript.dataset;
  var NAME = "ic_consent";
  var ANALYTICS = /^(_ga|_gid|_gat|_clck|_clsk|ph_)/;
  var domain = /(^|\.)ingeniousclan\.com$/.test(location.hostname) ? ".ingeniousclan.com" : "";
  var loaded = false;
  var banner;

  function choice() {
    var match = document.cookie.match(new RegExp("(?:^|; )" + NAME + "=(granted|denied)"));
    return match && match[1];
  }

  function writeCookie(text, onDomain) {
    document.cookie = text + (onDomain ? "; domain=" + onDomain : "");
  }

  function forget() {
    document.cookie.split("; ").forEach(function (pair) {
      var name = pair.split("=")[0];
      if (!ANALYTICS.test(name)) return;
      writeCookie(name + "=; path=/; max-age=0");
      if (domain) writeCookie(name + "=; path=/; max-age=0", domain);
    });
    Object.keys(window.localStorage).forEach(function (key) {
      if (/^ph_/.test(key)) window.localStorage.removeItem(key);
    });
  }

  function script(src) {
    var node = document.createElement("script");
    node.async = true;
    node.src = src;
    document.head.appendChild(node);
  }

  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    if (ids.gtm) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      script("https://www.googletagmanager.com/gtm.js?id=" + ids.gtm);
    }
    if (ids.ga) {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", ids.ga);
      script("https://www.googletagmanager.com/gtag/js?id=" + ids.ga);
    }
    if (ids.clarity) {
      window.clarity =
        window.clarity ||
        function () {
          (window.clarity.q = window.clarity.q || []).push(arguments);
        };
      script("https://www.clarity.ms/tag/" + ids.clarity);
    }
    if (ids.posthog) {
      // PostHog's script reads its settings from this queue when it arrives.
      window.posthog = window.posthog || [];
      window.posthog.__SV = 1;
      window.posthog._i = [
        [ids.posthog, { api_host: "https://us.i.posthog.com", defaults: "2026-05-30", person_profiles: "identified_only" }],
      ];
      script("https://us-assets.i.posthog.com/static/array.js");
    }
  }

  function element(tag, css, text) {
    var node = document.createElement(tag);
    node.style.cssText = css;
    if (text) node.textContent = text;
    return node;
  }

  function choose(value) {
    writeCookie(NAME + "=" + value + "; path=/; max-age=15552000; samesite=lax", domain);
    banner.remove();
    banner = null;
    if (value === "granted") return load();
    forget();
    // Scripts that are already running only stop with a fresh page.
    if (loaded) location.reload();
  }

  function ask() {
    if (banner) return;
    banner = element(
      "div",
      "position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;max-width:640px;margin:0 auto;" +
        "padding:16px;background:#fff;color:#1a1a1a;border:2px solid #1a1a1a;border-radius:12px;" +
        "box-shadow:0 8px 24px rgba(0,0,0,.25);font:15px/1.5 system-ui,sans-serif;" +
        "display:flex;flex-wrap:wrap;align-items:center;gap:12px"
    );
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Cookie consent");
    var text = element("p", "margin:0;flex:1 1 260px", "May we use analytics cookies to see how this app is used? ");
    var policy = element("a", "color:inherit;text-decoration:underline", "Cookie Policy");
    policy.href = "https://www.ingeniousclan.com/cookies/";
    policy.target = "_blank";
    policy.rel = "noopener";
    text.append(policy);
    banner.append(text);
    // Both choices look the same, so neither is pushed on the visitor.
    [
      ["Reject", "denied"],
      ["Accept", "granted"],
    ].forEach(function (option) {
      var button = element(
        "button",
        "flex:1 0 96px;min-height:44px;padding:0 16px;cursor:pointer;font:inherit;font-weight:700;" +
          "background:#1a1a1a;color:#fff;border:0;border-radius:8px",
        option[0]
      );
      button.type = "button";
      button.addEventListener("click", function () {
        choose(option[1]);
      });
      banner.append(button);
    });
    document.body.appendChild(banner);
  }

  function settingsButton() {
    if (ids.button === "none") return;
    var button = element(
      "button",
      "position:fixed;left:8px;bottom:8px;z-index:2147483646;min-height:32px;padding:0 10px;cursor:pointer;" +
        "font:12px system-ui,sans-serif;background:#fff;color:#1a1a1a;border:1px solid #767676;border-radius:16px",
      "Cookie settings"
    );
    button.type = "button";
    button.setAttribute("data-cookie-settings", "");
    document.body.appendChild(button);
  }

  function start() {
    settingsButton();
    if (!choice()) ask();
  }

  window.cookieSettings = ask;
  document.addEventListener("click", function (event) {
    if (event.target.closest && event.target.closest("[data-cookie-settings]")) ask();
  });
  if (choice() === "granted") load();
  else forget();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
