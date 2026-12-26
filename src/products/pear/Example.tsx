import CopyButton from './CopyButton';
import DocLink from './DocLink';

export type ExampleProps = {
	language: string;
	signature?: boolean;
	fileName?: string;
	code: string;
	codeHtml: string;
	result?: string;
	resultKind?: 'output' | 'error';
	explained?: boolean;
};

const names: Record<string, string> = { sh: 'Terminal', pear: 'Pear', json: 'JSON', c: 'C', text: 'Text' };

export default function Example({ language, signature, fileName, code, codeHtml, result, resultKind, explained }: ExampleProps) {
	const diagnostic = resultKind === 'error' && !explained ? /^P\d{3}\b/.exec(result ?? '')?.[0] : undefined;
	const label = fileName ?? names[language] ?? language;

	if (signature) {
		return <figure className="pear-signature"><pre tabIndex={0}><code dangerouslySetInnerHTML={{ __html: codeHtml }} /></pre></figure>;
	}
	return (
		<figure className="pear-example" data-result={resultKind} aria-label={`Example: ${label}`}>
			<div className="pear-example-bar">
				<span>{label}</span>
				<CopyButton text={code} label={language === 'sh' ? 'Copy the command' : 'Copy the code'} />
			</div>
			<pre tabIndex={0}><code dangerouslySetInnerHTML={{ __html: codeHtml }} /></pre>
			{result !== undefined && (
				<div className="pear-result">
					<div className="pear-result-label">
						<span>{resultKind === 'error' ? 'Error' : 'Result'}</span>
						{diagnostic && <DocLink href={`/diagnostics#${diagnostic.toLowerCase()}`}>About {diagnostic}</DocLink>}
					</div>
					<pre tabIndex={0}><samp>{result}</samp></pre>
				</div>
			)}
		</figure>
	);
}
