import type { ComponentProps } from 'react';
import { Link } from '@tanstack/react-router';

export default function DocLink({ href = '', children, ...props }: ComponentProps<'a'>) {
	if (!href.startsWith('/') || /\.\w+$/.test(href)) return <a href={href} {...props}>{children}</a>;
	const [path, hash] = href.split('#');
	if (path === '/') return <Link to="/" hash={hash} {...props}>{children}</Link>;
	return <Link to="/$" params={{ _splat: path.slice(1) }} hash={hash} preload="intent" activeOptions={{ exact: true, includeHash: true }} {...props}>{children}</Link>;
}
