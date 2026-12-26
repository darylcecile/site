## Pear website

- Entry: `https://pear.darylcecile.net/` or its Portless equivalent.
- Owner: `src/products/pear/`, `scripts/pearDocs.ts`, `scripts/pearDocsPlugin.ts`, `src/routes/$.tsx` and the Markdown branch in `src/server.ts`.
- Journey: open the home page, compare the example tabs, then follow the guide from installation to a first program. Use the search (`Ctrl+K` or `⌘K`) to find a diagnostic such as `P201`. Go from page to page with the sidebar, the page contents and the previous/next links. On a narrow screen, use the menu drawer. Copy a page as Markdown, or add `.md` to its address.
- Expected: every page in `nav.ts` has an HTML version and a `.md` version from the same source. `/index.md`, `/llms.txt` and `/llms-full.txt` list or contain all pages. An unknown path returns a 404 in both formats. Results below examples are actual compiler output for the Pear version named on the installation page. The text follows Simplified Technical English; the website does not claim certification.
- Evidence: `bun test src/products/pear`, `scripts/checkPearExamples.ts` with a local compiler, HTML and Markdown responses, keyboard use of search and drawer, and desktop/mobile theme screenshots.
