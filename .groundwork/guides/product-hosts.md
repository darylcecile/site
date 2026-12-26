## Product hosts

`src/lib/product-sites.ts` recognizes the eight explicit project domains and their named localhost equivalents, including worktree prefixes. `src/lib/current-product.ts` selects the hostname in the matching server/browser environment. `src/routes/index.tsx` loads the selected project; `src/routes/__root.tsx` selects document metadata and page chrome. Local portfolio hosts end in `site.darylcecile.localhost`, while project hosts end in `projects.darylcecile.localhost`, preventing a branch named `kato` from being mistaken for the Kato website.

Starting from a running Portless server or deployed Worker:

1. Load each product hostname at `/` directly and refresh it. Confirm the correct product content is present in SSR HTML and remains correct after hydration.
2. Confirm its title, description, canonical URL, social image and icon identify that product.
3. Follow section anchors and exercise navigation/back behavior. Unknown page paths should produce a 404 for the product rather than portfolio content. Pear is the exception with many pages: `src/routes/$.tsx` serves the slugs in `src/products/pear/nav.ts`, and every other host must still return a 404 for those paths.
4. Confirm assets, demo workers and WebAssembly files load from that origin. Product engines must be lazy and browser execution must not occur during SSR.
5. Revisit the apex and a note/project route to confirm the portfolio layout and existing navigation still work.

Source recognition is an allowlist; a hostname containing a product name at an unrelated domain must not select that product.

