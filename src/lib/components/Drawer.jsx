/** Panel samping (drawer) berbasis <dialog>: Esc/klik latar menutup, fokus terkunci. */
import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { t } from '../i18n/index.js';

/** @param {{ open: boolean, onClose: () => void, title: string, label?: string, children?: import(...).ReactNode, footer?: import('react').ReactNode }} props */
export default function Drawer({ open, onClose, title, label, children, footer }) {
	const ref = useRef(/** @type {HTMLDialogElement | null} */ (null));
	const titleId = useId();
	const closeRef = useRef(onClose);
	useEffect(() => {
		closeRef.current = onClose;
	});
	useEffect(() => {
		const d = ref.current;
		if (!d) return;
		if (open && !d.open) d.showModal();
		else if (!open && d.open) d.close();
		if (!open) return;
		const root = document.documentElement;
		root.style.overflow = 'hidden';
		return () => {
			root.style.overflow = '';
		};
	}, [open]);
	return (
		<dialog
			ref={ref}
			aria-labelledby={titleId}
			className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(26rem,100%)] max-w-none border-0 border-l-2 border-ink bg-page p-0 text-fg backdrop:bg-black/55"
			onClose={() => closeRef.current?.()}
			onClick={(e) => {
				if (e.target === ref.current) closeRef.current?.();
			}}
		>
			{open && (
				<div className="flex h-full flex-col">
					<header className="flex items-start justify-between gap-4 border-b-2 border-ink px-5 py-4">
						<div className="min-w-0">
							{label && <p className="label text-muted">{label}</p>}
							<h2 id={titleId} className="font-display text-lg font-extrabold">
								{title}
							</h2>
						</div>
						<button type="button" className="grid size-11 shrink-0 place-items-center hover:bg-surface-2" aria-label={t('action.close')} onClick={() => closeRef.current?.()}>
							<X className="size-5" aria-hidden="true" />
						</button>
					</header>
					<div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
					{footer && <footer className="flex flex-wrap gap-2 border-t-2 border-ink px-5 py-3">{footer}</footer>}
				</div>
			)}
		</dialog>
	);
}
