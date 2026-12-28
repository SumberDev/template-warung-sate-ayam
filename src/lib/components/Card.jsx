/**
 * Panel modul: garis atas 2px, tanpa bayangan. Judul 1 sampai 4 kata, label kecil opsional.
 * @param {{ title?: string, label?: string, padded?: boolean, className?: string, actions?: import(...).ReactNode, children?: import('react').ReactNode, [key: string]: any }} props
 */
export default function Card({ title, label, padded = true, className = '', actions, children, ...rest }) {
	return (
		<section className={`min-w-0 border-t-2 border-ink bg-surface ${className}`} {...rest}>
			{(title || actions) && (
				<header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pt-3 pb-3">
					<div className="flex min-w-0 flex-wrap items-baseline gap-x-3">
						{title && <h2 className="font-display text-sm font-bold tracking-tight text-fg">{title}</h2>}
						{label && <span className="label text-muted">{label}</span>}
					</div>
					{actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
				</header>
			)}
			<div className={padded ? 'pb-2' : ''}>{children}</div>
		</section>
	);
}
