/**
 * Cloudflare Worker that shows this site at www.ingeniousclan.com/inyatv.
 * It forwards those requests, path unchanged, to the Pages project's own
 * *.pages.dev address (ORIGIN). Everything else goes where it went before.
 */
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    // The route pattern also matches paths such as /inyatv-old.
    if (url.pathname !== "/inyatv" && !url.pathname.startsWith("/inyatv/")) return fetch(request);
    if (url.pathname === "/inyatv") {
      url.pathname = "/inyatv/";
      return Response.redirect(url.href, 301);
    }
    return fetch(new Request(new URL(url.pathname + url.search, env.ORIGIN), request));
  },
};
