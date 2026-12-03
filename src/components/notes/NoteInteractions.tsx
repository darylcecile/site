
import { useNav } from "@/components/nav";
import type { ComponentProps, PropsWithChildren } from "react";

type NotesPageClientProps = PropsWithChildren & ComponentProps<"div">;

export default function NotesPageClient(props: NotesPageClientProps) {
	const nav = useNav();

	nav.useBackButton();

	return <div {...props} />;
}
