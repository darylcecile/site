"use client";

import { cn } from "@/lib/utils";
import { atom, useAtomValue, useSetAtom } from "jotai";
import { useEffect, useState } from "react";

type Headings = Record<string, string>;

export const headingsCollectionAtom = atom<Headings>({});

const ACTIVE_OFFSET_RATIO = 1 / 3;

export function useScrollHintHeading(id: string, text: string) {
	const setHeadings = useSetAtom(headingsCollectionAtom);

	useEffect(() => {
		setHeadings((prev) => ({ ...prev, [id]: text }));
		return () => {
			setHeadings((prev) =>
				Object.fromEntries(Object.entries(prev).filter(([key]) => key !== id))
			);
		};
	}, [id, text, setHeadings]);
}

function findActiveIndex(ids: string[]) {
	const threshold = window.innerHeight * ACTIVE_OFFSET_RATIO;
	let active = -1;
	ids.forEach((id, i) => {
		const el = document.getElementById(id);
		if (el && el.getBoundingClientRect().top < threshold) active = i;
	});
	return active;
}

function useActiveHeadingIndex(ids: string[]) {
	const [index, setIndex] = useState(-1);
	const key = ids.join("|");

	useEffect(() => {
		const list = key ? key.split("|") : [];
		let frame = 0;
		const update = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => setIndex(findActiveIndex(list)));
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, [key]);

	return index;
}

function scrollToHeading(id: string) {
	const el = document.getElementById(id);
	if (!el) return;
	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
	history.replaceState(history.state, "", `#${id}`);
}

export function ScrollHint() {
	const headings = useAtomValue(headingsCollectionAtom);
	const ids = Object.keys(headings);
	const activeIndex = useActiveHeadingIndex(ids);

	if (ids.length < 2) return null;

	return (
		<nav
			aria-label="Sections"
			className={cn(
				"group fixed left-1.5 md:left-3 top-1/2 -translate-y-1/2 z-10",
				"pointer-events-none md:pointer-events-auto"
			)}
		>
			{/* collapsed: one short tick per section */}
			<div
				aria-hidden="true"
				className="flex flex-col gap-2.5 py-3 pl-1 pr-3 transition-opacity duration-200 motion-reduce:transition-none group-hover:opacity-0 group-focus-within:opacity-0"
			>
				{ids.map((id, i) => (
					<span
						key={id}
						className={cn(
							"block h-px rounded-full transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none",
							i === activeIndex ? "w-4 bg-foreground" : "w-2.5 bg-foreground/35"
						)}
					/>
				))}
			</div>

			{/* expanded: titled list on hover / keyboard focus */}
			<div
				className={cn(
					"absolute left-0 top-1/2 -translate-y-1/2 w-60 p-3",
					"rounded-xl border border-foreground/10 bg-background/95 backdrop-blur-md shadow-lg shadow-black/5",
					"origin-left opacity-0 -translate-x-2 scale-[0.98] pointer-events-none transition-[opacity,translate,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:translate-x-0 motion-reduce:scale-100",
					"group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100 group-hover:duration-200 md:group-hover:pointer-events-auto",
					"group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:scale-100 group-focus-within:duration-200 md:group-focus-within:pointer-events-auto"
				)}
			>
				<p className="px-3 pb-2 text-xs font-semibold text-foreground/75">On this page</p>
				<ol className="border-l border-foreground/10">
					{ids.map((id, i) => {
						const isActive = i === activeIndex;
						return (
							<li key={id}>
								<a
									href={`#${id}`}
									aria-current={isActive ? "location" : undefined}
									onClick={(event) => {
										if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
										event.preventDefault();
										scrollToHeading(id);
										event.currentTarget.blur();
									}}
									className={cn(
										"-ml-px block border-l py-1.5 pl-3 pr-2 text-[13px] leading-snug transition-colors motion-reduce:transition-none",
										"outline-none focus-visible:rounded-r-md focus-visible:bg-foreground/5 focus-visible:text-foreground",
										isActive
											? "border-foreground text-foreground font-medium"
											: "border-transparent text-foreground/55 hover:text-foreground hover:border-foreground/30"
									)}
								>
									{headings[id]}
								</a>
							</li>
						);
					})}
				</ol>
			</div>
		</nav>
	);
}
