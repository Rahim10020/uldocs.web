"use client";

import { X } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef } from "react";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { cn } from "@/lib/utils";

const FOCUSABLE_SELECTOR =
	"button:not([disabled]):not([tabindex='-1']), [href], input:not([disabled]):not([type='hidden']), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * Coquille de dialogue accessible : voile, piège de focus, Échap,
 * verrouillage du scroll et restauration du focus à la fermeture.
 */
export function Modal({
	open,
	onClose,
	title,
	description,
	children,
	className,
	dismissible = true,
}: {
	open: boolean;
	onClose: () => void;
	title: string;
	description?: string;
	children: ReactNode;
	className?: string;
	/** Empêche la fermeture par Échap ou clic sur le voile pendant une action. */
	dismissible?: boolean;
}) {
	const titleId = useId();
	const descriptionId = useId();
	const dialogRef = useRef<HTMLDivElement>(null);
	const onCloseRef = useRef(onClose);
	const dismissibleRef = useRef(dismissible);

	onCloseRef.current = onClose;
	dismissibleRef.current = dismissible;

	useBodyScrollLock(open);

	useEffect(() => {
		if (!open) {
			return;
		}

		const previousFocus = document.activeElement as HTMLElement | null;
		const dialog = dialogRef.current;
		const focusTimer = window.setTimeout(() => {
			const first = dialog?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
			(first ?? dialog)?.focus();
		}, 0);

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				event.preventDefault();
				if (dismissibleRef.current) {
					onCloseRef.current();
				}
				return;
			}

			if (event.key !== "Tab" || !dialog) {
				return;
			}

			const focusable = Array.from(
				dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
			).filter((element) => element.offsetParent !== null);

			if (focusable.length === 0) {
				event.preventDefault();
				return;
			}

			const first = focusable[0];
			const last = focusable[focusable.length - 1];

			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		}

		document.addEventListener("keydown", handleKeyDown);

		return () => {
			window.clearTimeout(focusTimer);
			document.removeEventListener("keydown", handleKeyDown);
			if (previousFocus?.isConnected) {
				previousFocus.focus();
			}
		};
	}, [open]);

	if (!open) {
		return null;
	}

	return (
		<div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
			<button
				type="button"
				tabIndex={-1}
				aria-label="Fermer la fenêtre"
				disabled={!dismissible}
				onClick={() => onCloseRef.current()}
				className="absolute inset-0 cursor-pointer bg-black-40 disabled:cursor-default"
			/>
			<div
				ref={dialogRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby={titleId}
				aria-describedby={description ? descriptionId : undefined}
				tabIndex={-1}
				className={cn(
					"relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl outline-none sm:rounded-lg sm:p-7",
					className,
				)}
			>
				<button
					type="button"
					aria-label="Fermer"
					onClick={() => onCloseRef.current()}
					disabled={!dismissible}
					className="absolute right-3 top-3 flex size-8 cursor-pointer items-center justify-center rounded text-black-50 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 disabled:cursor-not-allowed disabled:opacity-40"
				>
					<X aria-hidden className="size-4" />
				</button>

				<h2 id={titleId} className="pr-10 text-xl font-bold text-black">
					{title}
				</h2>
				{description ? (
					<p id={descriptionId} className="mt-1 text-sm text-black-60">
						{description}
					</p>
				) : null}

				<div className="mt-5">{children}</div>
			</div>
		</div>
	);
}
