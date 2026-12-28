/**
 * Grafik SVG buatan sendiri (tanpa dependency). Warna dari token skala kematangan --h1..--h4.
 * Semua grafik responsif lewat viewBox, punya aria-label, dan tooltip lewat hover/fokus.
 */
import { useState, useId } from 'react';

const C = { h1: 'var(--h1)', h2: 'var(--h2)', h3: 'var(--h3)', h4: 'var(--h4)', grid: 'var(--grid-line)', txt: 'var(--muted)', ink: 'var(--ink)', accent: 'var(--accent)' };
export const MATURITY = [C.h1, C.h2, C.h3, C.h4];

/** Wadah dengan tooltip mengambang. children(setTip) */
function Tipped({ children, className = '' }) {
	const [tip, setTip] = useState(null);
	return (
		<div className={`relative ${className}`} onPointerLeave={() => setTip(null)}>
			{children(setTip)}
			{tip && (
				<div
					className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full cut bg-ink px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-page [--cut:6px]"
					style={{ left: `${Math.min(88, Math.max(12, tip.x))}%`, top: `${tip.y}%` }}
					role="status"
				>
					{tip.text}
				</div>
			)}
		</div>
	);
}

/** Garis kecil di dalam KPI/tabel. */
export function Spark({ data, color = C.h3, height = 28, className = '' }) {
	const w = 100;
	const max = Math.max(...data);
	const min = Math.min(...data);
	const span = max - min || 1;
	const pts = data.map((v, i) => [(i / (data.length - 1)) * w, height - 3 - ((v - min) / span) * (height - 8)]);
	const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
	return (
		<svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className={`block w-full ${className}`} style={{ height }} aria-hidden="true">
			<path d={`${d} L${w} ${height} L0 ${height} Z`} style={{ fill: color, opacity: 0.18 }} />
			<path d={d} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" style={{ stroke: color }} />
			<circle cx={pts.at(-1)[0] - 1.5} cy={pts.at(-1)[1]} r="2.5" style={{ fill: C.ink }} />
		</svg>
	);
}

/** Batang vertikal ringkas, satu batang disorot. */
export function MiniBars({ data, labels = [], hi = -1, height = 64, label, fmt = (v) => String(v), color = C.h3 }) {
	const w = 160;
	const max = Math.max(...data, 1);
	const bw = w / data.length;
	return (
		<Tipped>
			{(setTip) => (
				<svg viewBox={`0 0 ${w} ${height}`} className="block w-full" style={{ height }} role="img" aria-label={label}>
					<line x1="0" x2={w} y1={height - 0.5} y2={height - 0.5} style={{ stroke: C.ink }} strokeWidth="1" />
					{data.map((v, i) => {
						const h = Math.max(2, (v / max) * (height - 4));
						return (
							<rect
								key={i}
								x={i * bw + 1.5}
								y={height - h}
								width={bw - 3}
								height={h}
								style={{ fill: i === hi ? C.accent : color }}
								onPointerEnter={() => setTip({ x: ((i * bw + bw / 2) / w) * 100, y: ((height - h) / height) * 100, text: `${labels[i] ?? i}: ${fmt(v)}` })}
							/>
						);
					})}
				</svg>
			)}
		</Tipped>
	);
}

/** Cincin progres terhadap target. */
export function Ring({ value, target, size = 84, label, center }) {
	const r = 34;
	const circ = 2 * Math.PI * r;
	const ratio = Math.min(1, value / target);
	return (
		<svg viewBox="0 0 84 84" width={size} height={size} role="img" aria-label={label} className="shrink-0">
			<circle cx="42" cy="42" r={r} fill="none" strokeWidth="9" style={{ stroke: C.grid }} />
			<circle cx="42" cy="42" r={r} fill="none" strokeWidth="9" strokeDasharray={`${circ * ratio} ${circ}`} transform="rotate(-90 42 42)" style={{ stroke: C.h3 }} />
			<text x="42" y="47" textAnchor="middle" fontSize="15" fontWeight="800" style={{ fill: C.ink, fontFamily: 'var(--font-display)' }}>
				{center}
			</text>
		</svg>
	);
}

/** Batang berbentuk tusukan: n tusuk, sebagian terisi. */
export function StickBar({ value, total = 20, className = '', color = 'var(--primary)' }) {
	const filled = Math.round(Math.min(1, Math.max(0, value)) * total);
	return (
		<span className={`flex h-4 w-full items-center gap-[3px] ${className}`} aria-hidden="true">
			{Array.from({ length: total }, (_, i) => (
				<span key={i} className="h-full flex-1" style={{ background: i < filled ? color : 'var(--line)', clipPath: 'polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%)' }} />
			))}
		</span>
	);
}

/** Area/garis dengan pembanding periode lalu. */
export function AreaCompare({ labels, now, prev, fmt = (v) => String(v), label, legend }) {
	const W = 640;
	const H = 220;
	const pad = { l: 44, r: 12, t: 12, b: 26 };
	const max = Math.ceil(Math.max(...now, ...prev) * 1.12 / 10) * 10;
	const x = (i) => pad.l + (i / (now.length - 1)) * (W - pad.l - pad.r);
	const y = (v) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
	const path = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
	const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(max * f));
	return (
		<div>
			<Tipped>
				{(setTip) => (
					<svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={label}>
						{ticks.map((tk) => (
							<g key={tk}>
								<line x1={pad.l} x2={W - pad.r} y1={y(tk)} y2={y(tk)} style={{ stroke: C.grid }} strokeWidth="1" />
								<text x={pad.l - 8} y={y(tk) + 4} textAnchor="end" fontSize="11" style={{ fill: C.txt }}>
									{tk}
								</text>
							</g>
						))}
						<path d={`${path(now)} L${x(now.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z`} style={{ fill: C.h3, opacity: 0.16 }} />
						<path d={path(prev)} fill="none" strokeWidth="2" strokeDasharray="5 5" style={{ stroke: C.h4 }} />
						<path d={path(now)} fill="none" strokeWidth="3" strokeLinejoin="round" style={{ stroke: C.h3 }} />
						{labels.map((l, i) => (
							<g key={l}>
								<text x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" style={{ fill: C.txt }}>
									{l}
								</text>
								<rect
									x={x(i) - 20}
									y={pad.t}
									width="40"
									height={H - pad.t - pad.b}
									fill="transparent"
									onPointerEnter={() => setTip({ x: (x(i) / W) * 100, y: (y(now[i]) / H) * 100 - 4, text: `${l}: ${fmt(now[i])} / ${fmt(prev[i])}` })}
								/>
								<circle cx={x(i)} cy={y(now[i])} r="4" style={{ fill: 'var(--surface)', stroke: C.h3 }} strokeWidth="2.5" />
							</g>
						))}
					</svg>
				)}
			</Tipped>
			{legend && (
				<p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-muted">
					<span className="inline-flex items-center gap-1.5"><span className="h-1 w-5" style={{ background: C.h3 }} />{legend[0]}</span>
					<span className="inline-flex items-center gap-1.5"><span className="h-0 w-5 border-t-2 border-dashed" style={{ borderColor: C.h4 }} />{legend[1]}</span>
				</p>
			)}
		</div>
	);
}

/** Heatmap hari x jam. */
export function Heat({ rows, cols, values, label, fmt = (v) => String(v) }) {
	const max = Math.max(...values.flat(), 1);
	const cw = 30;
	const ch = 22;
	const left = 34;
	const top = 16;
	const W = left + cols.length * cw;
	const H = top + rows.length * ch;
	const shade = (v) => {
		const f = v / max;
		const idx = f < 0.2 ? 0 : f < 0.5 ? 1 : f < 0.8 ? 2 : 3;
		return MATURITY[idx];
	};
	return (
		<Tipped>
			{(setTip) => (
				<svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={label}>
					{cols.map((c, ci) => (
						<text key={c} x={left + ci * cw + cw / 2} y="10" textAnchor="middle" fontSize="9" style={{ fill: C.txt }}>
							{c}
						</text>
					))}
					{rows.map((r, ri) => (
						<g key={r}>
							<text x="0" y={top + ri * ch + ch / 2 + 3} fontSize="9.5" style={{ fill: C.txt }}>
								{r}
							</text>
							{cols.map((c, ci) => (
								<rect
									key={c}
									x={left + ci * cw + 1.5}
									y={top + ri * ch + 1.5}
									width={cw - 3}
									height={ch - 3}
									style={{ fill: shade(values[ri][ci]) }}
									onPointerEnter={() => setTip({ x: ((left + ci * cw + cw / 2) / W) * 100, y: ((top + ri * ch) / H) * 100, text: `${r} ${c}: ${fmt(values[ri][ci])}` })}
								/>
							))}
						</g>
					))}
				</svg>
			)}
		</Tipped>
	);
}

/** Donat dengan legenda. data: [{label, value}] */
export function Donut({ data, center, centerLabel, label, fmt = (v) => String(v) }) {
	const total = data.reduce((s, d) => s + d.value, 0);
	const r = 42;
	const circ = 2 * Math.PI * r;
	let acc = 0;
	const uid = useId();
	return (
		<div className="flex flex-wrap items-center gap-x-6 gap-y-3">
			<Tipped className="w-36 shrink-0">
				{(setTip) => (
					<svg viewBox="0 0 120 120" className="block w-full" role="img" aria-label={label}>
						{data.map((d, i) => {
							const len = (d.value / total) * circ;
							const el = (
								<circle
									key={`${uid}${i}`}
									cx="60"
									cy="60"
									r={r}
									fill="none"
									strokeWidth="20"
									strokeDasharray={`${Math.max(0, len - 2)} ${circ}`}
									strokeDashoffset={-acc}
									transform="rotate(-90 60 60)"
									style={{ stroke: MATURITY[i % 4] }}
									onPointerEnter={() => setTip({ x: 50, y: 10, text: `${d.label}: ${fmt(d.value)} (${Math.round((d.value / total) * 100)}%)` })}
								/>
							);
							acc += len;
							return el;
						})}
						<text x="60" y="62" textAnchor="middle" fontSize="17" fontWeight="800" style={{ fill: C.ink, fontFamily: 'var(--font-display)' }}>
							{center}
						</text>
						<text x="60" y="76" textAnchor="middle" fontSize="8" style={{ fill: C.txt }}>
							{centerLabel}
						</text>
					</svg>
				)}
			</Tipped>
			<ul className="grid min-w-0 flex-1 grid-cols-1 gap-1.5 text-sm">
				{data.map((d, i) => (
					<li key={d.label} className="flex items-center gap-2">
						<span className="size-3 shrink-0" style={{ background: MATURITY[i % 4] }} />
						<span className="min-w-0 flex-1 truncate">{d.label}</span>
						<span className="num font-bold">{Math.round((d.value / total) * 100)}%</span>
					</li>
				))}
			</ul>
		</div>
	);
}

/** Peringkat batang horizontal. */
export function HBars({ data, fmt = (v) => String(v) }) {
	const max = Math.max(...data.map((d) => d.value), 1);
	return (
		<ol className="grid grid-cols-1 gap-2.5">
			{data.map((d, i) => (
				<li key={d.label} className="grid grid-cols-[minmax(0,8.5rem)_1fr_auto] items-center gap-3 text-sm">
					<span className="truncate font-medium">{d.label}</span>
					<span className="h-3.5 bg-surface-2">
						<span className="block h-full" style={{ width: `${(d.value / max) * 100}%`, background: i === 0 ? C.h3 : C.h2 }} />
					</span>
					<span className="num w-14 text-right font-bold">{fmt(d.value)}</span>
				</li>
			))}
		</ol>
	);
}
