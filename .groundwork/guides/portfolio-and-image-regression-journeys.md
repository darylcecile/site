## Portfolio and image regression journeys

- Exercise `/`, `/notes`, `/projects`, `/bookmarks`, representative articles, unknown slugs, feeds/search assets, social redirects, and WebFinger.
- Browser flows include search/navigation, project filters, code copying, article/gallery interactions, GitHub/link hover cards, contribution heatmap and embedded tweets.
- Image proxy cases include a same-origin `/og?slug=throwaway-prototypes` URL encoded in `u`, relative OG URLs, local static images, and remote images. A valid proxied OG image should decode as a 600×315 WebP; unknown slugs return 404 and malformed inputs return 400.
- Inspect direct OG PNGs and optimized images as images, not just HTTP status codes. Check both site themes at appropriate desktop/mobile sizes.

