import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { cn } from "@/lib/utils"
import { getGithubProfile } from "@/lib/server/previews.functions"
import { usePreviewData } from "@/lib/usePreviewData"
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react"
import { type PropsWithChildren, useState } from "react"
import { GithubActivityHeatmap } from "../ui/githubActivity"

interface GitHubUserProps {
	handle: string
	variant?: "default" | "heatmap"
}

const loadProfile = (handle: string, signal: AbortSignal) => getGithubProfile({ data: handle, signal });

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const formatCount = (value?: number | null) => compact.format(value ?? 0);

export function GitHubUser({ handle, children, variant }: PropsWithChildren<GitHubUserProps>) {
	const [open, setOpen] = useState(false);
	const isHeatmap = variant === "heatmap";
	const { data: profile, status } = usePreviewData(handle, open && !isHeatmap, loadProfile);

	const joinDate = profile?.created_at
		? new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(new Date(profile.created_at))
		: null

	return (
		<HoverCard open={open} onOpenChange={setOpen}>
			<HoverCardTrigger asChild>
				{children}
			</HoverCardTrigger>
			<HoverCardContent
				className={cn(
					"not-prose font-sans text-left leading-normal tracking-normal",
					isHeatmap
						? "w-auto max-w-[calc(100vw-1rem)] p-0 bg-transparent border-none shadow-none rounded-md overflow-visible backdrop-blur-none backdrop-saturate-100"
						: "w-[20rem] max-w-[calc(100vw-1rem)] p-0 rounded-xl overflow-hidden bg-white text-neutral-900 border border-neutral-200 shadow-[0_8px_24px_-6px_rgb(0_0_0/0.12)] dark:bg-neutral-950 dark:text-neutral-100 dark:border-neutral-800 dark:shadow-[0_8px_24px_-6px_rgb(0_0_0/0.6)]"
				)}
				align="center"
				sideOffset={6}
			>
				{isHeatmap ? (
					<GithubActivityHeatmap username={handle} enabled={open} />
				) : !profile ? (
					<div className="px-4 py-3.5 text-[13px] text-neutral-500 dark:text-neutral-400" role="status">
						{status === "error" ? "GitHub profile is unavailable right now." : "Loading GitHub profile…"}
					</div>
				) : (
					<>
						<div className="p-4">
							<div className="flex items-center gap-3">
								<img
									src={profile.avatar_url || "/placeholder.svg"}
									alt={`${profile.name || profile.login}'s GitHub avatar`}
									className="size-12 shrink-0 rounded-full bg-neutral-100 ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10"
								/>
								<div className="min-w-0 flex-1">
									<div className="flex items-center gap-1.5">
										<h3 className="m-0 truncate text-[15px] font-semibold leading-5">
											{profile.name || profile.login}
										</h3>
										{profile.site_admin && (
											<span className="shrink-0 rounded-full border border-neutral-200 px-1.5 text-[10px] font-medium leading-4 text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
												Staff
											</span>
										)}
									</div>
									<p className="m-0 truncate text-[13px] leading-5 text-neutral-500 dark:text-neutral-400">
										@{profile.login}
									</p>
								</div>
							</div>

							{profile.bio && (
								<p className="m-0 mt-3 line-clamp-3 text-[13px] leading-[1.45] text-neutral-700 break-words dark:text-neutral-300">
									{profile.bio}
								</p>
							)}

							{(profile.location || joinDate) && (
								<div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
									{profile.location && (
										<span className="flex min-w-0 max-w-full items-center gap-1">
											<MapPin className="size-3.5 shrink-0" aria-hidden />
											<span className="truncate">{profile.location}</span>
										</span>
									)}
									{joinDate && (
										<span className="flex items-center gap-1">
											<CalendarDays className="size-3.5 shrink-0" aria-hidden />
											Joined {joinDate}
										</span>
									)}
								</div>
							)}
						</div>

						<div className="flex items-center justify-between gap-3 border-t border-neutral-200 bg-neutral-50 px-4 py-2.5 dark:border-neutral-800 dark:bg-neutral-900/60">
							<dl className="m-0 flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
								<Stat label="followers" value={profile.followers} />
								<Stat label="following" value={profile.following} />
								<Stat label="repos" value={profile.public_repos} />
							</dl>
							<a
								href={profile.html_url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`Open @${profile.login} on GitHub`}
								className="inline-flex shrink-0 items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium text-neutral-700 no-underline transition-colors hover:bg-neutral-200/70 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
							>
								Profile
								<ArrowUpRight className="size-3.5" aria-hidden />
							</a>
						</div>
					</>
				)}
			</HoverCardContent>
		</HoverCard>
	)
}

function Stat({ label, value }: { label: string, value?: number | null }) {
	return (
		<div className="flex items-baseline gap-1">
			<dt className="sr-only">{label}</dt>
			<dd className="m-0 font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">{formatCount(value)}</dd>
			<span aria-hidden>{label}</span>
		</div>
	)
}
