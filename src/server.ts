import { productForHostname } from '@/lib/product-sites';
import { isMarkdownPath, markdownResponse } from '@/products/pear/markdown';
import handler, { createServerEntry } from '@tanstack/react-start/server-entry';

export default createServerEntry({
	fetch(request, options) {
		const url = new URL(request.url);
		if (url.hostname === 'www.darylcecile.net') {
			url.hostname = 'darylcecile.net';
			url.protocol = 'https:';
			return Response.redirect(url, 302);
		}
		if (productForHostname(url.hostname) === 'pear' && isMarkdownPath(url.pathname)) return markdownResponse(request);
		return handler.fetch(request, options);
	},
});
