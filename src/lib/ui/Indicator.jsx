/** Indikator ringkas: label kecil + angka + keterangan satuan + visual mini. */
export default function Indicator({ label, value, sub, children }) {
	return (
		<div className="min-w-0 border-t-2 border-ink pt-3">
			<p className="label text-muted">{label}</p>
			<div className="mt-1 flex flex-wrap items-end justify-between gap-x-3">
				<p className="num font-display text-2xl leading-none font-extrabold">{value}</p>
				{sub && <p className="num pb-0.5 text-xs font-bold text-muted">{sub}</p>}
			</div>
			{children && <div className="mt-3">{children}</div>}
		</div>
	);
}
