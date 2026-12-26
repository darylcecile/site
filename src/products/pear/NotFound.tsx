import DocLink from './DocLink';
import Shell from './Shell';

export default function NotFound() {
	return (
		<Shell>
			<main id="content" className="pear-missing" tabIndex={-1}>
				<h1>This page does not exist</h1>
				<p>The address is not correct, or the page has a new name. Use the search, or start from the list of pages.</p>
				<DocLink className="pear-button" href="/#guide">See all pages</DocLink>
			</main>
		</Shell>
	);
}
