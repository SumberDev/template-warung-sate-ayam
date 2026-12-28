/**
 * Judul halaman dashboard: label kecil + judul + aksi. Tanpa paragraf.
 * @param {{ title: string, label?: string, actions?: import(...).ReactNode }} props
 */
export default function PageHeader({ title, label, actions }) {
	return (
		<div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div className="min-w-0">
				{label && <p className="label mb-1 text-muted">{label}</p>}
				<h1 className="font-display text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">{title}</h1>
			</div>
			{actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
		</div>
	);
}
