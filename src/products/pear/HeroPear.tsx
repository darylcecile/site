const body = 'M196 96c-38 0-58 27-64 66-8 52-88 82-88 172 0 88 70 126 152 126s152-38 152-126c0-90-80-120-88-172-6-39-26-66-64-66Z';
const spots = [
	[172, 218, 3], [128, 262, 4], [196, 262, 2.5], [112, 334, 3.5], [140, 318, 3], [184, 306, 4], [118, 366, 3], [166, 372, 3.5],
	[214, 350, 3], [92, 382, 2.5], [146, 418, 3], [204, 412, 4], [246, 300, 3], [262, 368, 3.5], [226, 246, 3], [174, 172, 2.5],
	[206, 198, 3], [250, 420, 2.5], [302, 338, 3], [288, 396, 3],
];

export default function HeroPear() {
	return (
		<svg className="pear-hero-pear" viewBox="0 0 392 466" fill="none" aria-hidden="true">
			<clipPath id="pear-hero-clip"><path d={body} /></clipPath>
			<path className="pear-hero-leaf" d="M212 58c22-46 72-62 136-44-18 54-74 78-136 44Z" />
			<path className="pear-hero-vein" d="M214 57c38-10 72-20 104-34" />
			<path className="pear-hero-body" d={body} />
			<g clipPath="url(#pear-hero-clip)">
				<path className="pear-hero-shade" d="M236 60c10 60 22 92 52 140 44 72 34 190-92 262h180V60Z" />
				<g className="pear-hero-spots">{spots.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g>
				<path className="pear-hero-light" d="M84 318c4-46 34-72 58-104" />
			</g>
			<path className="pear-hero-stem" d="M197 112c-3-40 2-70 24-100" />
		</svg>
	);
}
