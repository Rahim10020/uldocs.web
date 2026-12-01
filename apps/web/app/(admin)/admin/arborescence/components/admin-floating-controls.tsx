"use client";

import { ChevronDown, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Contrôles flottants sticky : ajout racine et tout déplier / replier. */
export function AdminFloatingControls({
	allExpanded,
	onAdd,
	onToggleAll,
	className,
}: {
	allExpanded: boolean;
	onAdd: () => void;
	onToggleAll: () => void;
	className?: string;
}) {
	const [scrolling, setScrolling] = useState(false);

	useEffect(() => {
		const scrollContainer = document.querySelector("main");
		if (!scrollContainer) return;

		let hideTimer = 0;
		function handleScroll() {
			setScrolling(true);
			window.clearTimeout(hideTimer);
			hideTimer = window.setTimeout(() => setScrolling(false), 700);
		}

		scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
		return () => {
			window.clearTimeout(hideTimer);
			scrollContainer.removeEventListener("scroll", handleScroll);
		};
	}, []);

	return (
		<div
			className={cn(
				"sticky bottom-6 z-20 ml-auto flex w-fit flex-col gap-1 transition-opacity",
				scrolling
					? "pointer-events-auto opacity-100"
					: "pointer-events-none opacity-0",
				className,
			)}
			aria-hidden={!scrolling}
		>
			<Button
				onClick={onAdd}
				aria-label="Ajouter une structure"
				className="size-11 px-0"
			>
				<Plus aria-hidden className="size-5" />
			</Button>

			<button
				type="button"
				onClick={onToggleAll}
				aria-label={allExpanded ? "Tout replier" : "Tout déplier"}
				title={allExpanded ? "Tout replier" : "Tout déplier"}
				className="flex size-11 cursor-pointer items-center justify-center rounded-sm border border-black-20 bg-white text-black shadow-sm transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
			>
				<ChevronDown
					aria-hidden
					className={cn(
						"size-5 transition-transform",
						allExpanded && "rotate-180",
					)}
				/>
			</button>
		</div>
	);
}
