# Moving to www.ingeniousclan.com/inyatv

Merging this code changes nothing until step 2. Do steps 2 to 4 close together:
the old subdomain's pages are missing between them.

1. In `wrangler.toml`, set `ORIGIN` to the Pages project's `*.pages.dev` address.
2. Cloudflare Pages settings: add the variable `SITE_BASE` = `/inyatv` for
   production, then redeploy.
3. Deploy the Worker: `npx wrangler deploy` in this folder. It takes over the
   `/inyatv` intro page on ingeniousclan.com.
4. Add a Cloudflare redirect rule, status 301, keeping the query string: host
   `inya.tv.ingeniousclan.com` to
   `concat("https://www.ingeniousclan.com/inyatv", http.request.uri.path)`.
   Keep the subdomain's DNS record, proxied.
5. In `ingeniousclan.com`, point links at the new address, remove the
   `/inyatv` page and add the inya.tv sitemap to `robots.txt`.
6. Submit the new sitemap in Google Search Console.

To undo: delete the redirect rule and the Worker route, remove `SITE_BASE` and
redeploy.
