import type { ContributionCalendar, ContributionDay, ContributionLevel } from "../utils/githubContributions";
import { getGithubActivity } from "@/lib/server/previews.functions";
import { usePreviewData } from "@/lib/usePreviewData";
import { cn } from "@/lib/utils";

type GithubActivityHeatmapProps = {
	username: string;
	className?: string;
	enabled?: boolean;
};

const loadActivity = (username: string, signal: AbortSignal) => getGithubActivity({ data: username, signal });

const cardClass = "rounded-md border border-[#d1d9e0] bg-white p-3 text-[#1f2328] shadow-md dark:border-[#3d444d] dark:bg-[#0d1117] dark:text-[#f0f6fc]";

// Primer contribution graph tokens (light / dark).
const levelClasses = [
	"bg-[#eff2f5] dark:bg-[#151b23]",
	"bg-[#aceebb] dark:bg-[#033a16]",
	"bg-[#4ac26b] dark:bg-[#196c2e]",
	"bg-[#2da44e] dark:bg-[#2ea043]",
	"bg-[#116329] dark:bg-[#56d364]",
];

const levelIndex: Record<ContributionLevel, number> = {
	NONE: 0,
	FIRST_QUARTILE: 1,
	SECOND_QUARTILE: 2,
	THIRD_QUARTILE: 3,
	FOURTH_QUARTILE: 4,
};

// Fallback for cached responses fetched before `contributionLevel` was requested.
const legacyColors = ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"];

const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const dayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function GithubActivityHeatmap({
	username,
	className,
	enabled = true,
}: GithubActivityHeatmapProps) {
	const { data: calendar, status } = usePreviewData(username, enabled, loadActivity);

	if (!calendar) {
		return (
			<div className={cn(cardClass, className)} role="status">
				<p className={cn("text-sm", status === "error" ? "text-[#d1242f] dark:text-[#f85149]" : "text-[#59636e] dark:text-[#9198a1]")}>
					{status === "error" ? "Failed to load GitHub activity." : "Loading GitHub activity…"}
				</p>
			</div>
		);
	}

	return (
		<section className={cn(cardClass, className)} aria-label={`${username}'s GitHub contribution graph`}>
			<header className="mb-2 flex items-center gap-2 text-xs">
				<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className="fill-current shrink-0">
					<path d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" />
				</svg>
				<span>
					<strong className="font-semibold">{calendar.totalContributions.toLocaleString()}</strong> contributions in the last year
				</span>
			</header>

			<ContributionGraph calendar={calendar} />

			<footer className="mt-2 flex items-center justify-end gap-1 text-[10px] text-[#59636e] dark:text-[#9198a1]">
				<span className="mr-0.5">Less</span>
				{levelClasses.map(level => <Cell key={level} className={level} />)}
				<span className="ml-0.5">More</span>
			</footer>
		</section>
	);
}

function getLevel(day: ContributionDay) {
	if (day.level) return levelIndex[day.level];
	if (day.count === 0) return 0;
	const legacy = legacyColors.indexOf(day.color?.toLowerCase());
	return legacy > 0 ? legacy : 1;
}

function Cell({ className, title }: { className: string; title?: string }) {
	return <div title={title} className={cn("size-[5px] rounded-[1px] outline outline-black/5 -outline-offset-1 dark:outline-white/5", className)} />;
}

function monthLabels(calendar: ContributionCalendar) {
	const starts: { index: number; month: string }[] = [];
	calendar.weeks.forEach((week, index) => {
		const month = monthFormat.format(new Date(week.contributionDays[0].date));
		if (starts.at(-1)?.month !== month) starts.push({ index, month });
	});
	const labels: string[] = calendar.weeks.map(() => "");
	starts.forEach((start, i) => {
		const nextIndex = starts[i + 1]?.index ?? calendar.weeks.length;
		// Labels need ~3 columns of room; skip partial months at either edge, as GitHub does.
		if (nextIndex - start.index >= 3) labels[start.index] = start.month;
	});
	return labels;
}

// GitHub labels alternate weekdays only.
const weekdayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];

function ContributionGraph({ calendar }: { calendar: ContributionCalendar }) {
	const labels = monthLabels(calendar);

	return (
		<div className="flex gap-1 overflow-x-auto">
			<div className="grid grid-rows-[auto_repeat(7,5px)] gap-0.5 text-[9px] leading-[5px] text-[#59636e] dark:text-[#9198a1]" aria-hidden="true">
				<span className="h-3" />
				{weekdayLabels.map((label, i) => <span key={i}>{label}</span>)}
			</div>
			<div className="grid w-max grid-flow-col grid-rows-[auto_repeat(7,5px)] gap-0.5 auto-cols-[5px]">
				{calendar.weeks.map((week, weekIndex) => (
					<div key={week.contributionDays[0]?.date ?? weekIndex} className="contents">
						<span
							className="row-start-1 h-3 overflow-visible whitespace-nowrap text-[9px] leading-none text-[#59636e] dark:text-[#9198a1]"
							style={{ gridColumnStart: weekIndex + 1 }}
							aria-hidden="true"
						>
							{labels[weekIndex]}
						</span>
						{week.contributionDays.map(day => (
							<div
								key={day.date}
								style={{ gridColumnStart: weekIndex + 1, gridRowStart: new Date(day.date).getUTCDay() + 2 }}
							>
								<Cell
									className={levelClasses[getLevel(day)]}
									title={`${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${dayFormat.format(new Date(day.date))}`}
								/>
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
}
