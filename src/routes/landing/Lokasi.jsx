import { Copy } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import { toast } from '../../lib/stores/toast.js';
import { t, tm } from '../../lib/i18n/index.js';

/** Peta ilustrasi (bukan peta nyata): jalan, sungai, alun-alun, dan pin warung. */
function MapArt() {
	return (
		<svg viewBox="0 0 640 460" className="block h-auto w-full" role="img" aria-label={t('landing.loc.mapLabel')}>
			<rect width="640" height="460" style={{ fill: 'var(--surface-2)' }} />
			<path d="M-10 330 C120 290 220 372 360 330 S560 290 650 330 L650 372 C560 332 470 372 360 372 S120 332 -10 372Z" style={{ fill: 'var(--accent)' }} opacity="0.55" />
			<rect x="486" y="52" width="130" height="104" style={{ fill: 'var(--accent)' }} opacity="0.85" />
			<g style={{ stroke: 'var(--ink)' }} strokeWidth="2">
				<path d="M0 120H640M0 250H640M0 420H640" fill="none" />
				<path d="M120 0V460M300 0V460M470 0V460" fill="none" />
			</g>
			<g style={{ stroke: 'var(--line)' }} strokeWidth="1.5" fill="none">
				<path d="M0 60H640M0 185H640M0 300H640M60 0V460M210 0V460M390 0V460M560 0V460" />
			</g>
			<g style={{ fill: 'var(--ink)' }} fontFamily="var(--font-sans)" fontWeight="700" fontSize="14">
				<text x="16" y="112">{t('landing.loc.street1')}</text>
				<text x="16" y="242">{t('landing.loc.street2')}</text>
				<text x="496" y="108" fontSize="13">{t('landing.loc.park')}</text>
				<text x="16" y="412">{t('landing.loc.street3')}</text>
				<text x="330" y="352" fontSize="12">{t('landing.loc.river')}</text>
			</g>
			{/* pin */}
			<g transform="translate(300 250)">
				<circle r="34" style={{ fill: 'var(--primary)' }} opacity="0.25" />
				<path d="M0 0 L-18 -34 A22 22 0 1 1 18 -34 Z" transform="translate(0 -2)" style={{ fill: 'var(--primary)', stroke: 'var(--ink)' }} strokeWidth="3" />
				<circle cx="0" cy="-48" r="8" style={{ fill: 'var(--ink)' }} />
			</g>
			<g transform="translate(322 190)">
				<rect width="170" height="32" style={{ fill: 'var(--ink)' }} />
				<text x="12" y="21" fontFamily="var(--font-sans)" fontWeight="800" fontSize="15" style={{ fill: 'var(--page)' }}>
					{t('landing.loc.pin')}
				</text>
			</g>
		</svg>
	);
}

export default function Lokasi() {
	const hours = tm('landing.loc.hours');
	async function copy() {
		try {
			await navigator.clipboard.writeText(t('landing.loc.addrFull'));
		} catch {
			/* abaikan, tetap beri umpan balik */
		}
		toast.success(t('landing.loc.copied'));
	}
	return (
		<section id="lokasi" className="border-t-2 border-ink" aria-labelledby="lokasi-title">
			<div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-x-10 gap-y-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-24">
				<div className="lg:col-span-5">
					<p className="label text-primary-ink">{t('landing.loc.label')}</p>
					<h2 id="lokasi-title" className="mt-2 text-[clamp(1.5rem,3.6vw,2.7rem)] leading-[1.1] font-extrabold text-balance">
						{t('landing.loc.title')}
					</h2>
					<address className="mt-5 text-lg leading-relaxed not-italic">{t('landing.loc.addrFull')}</address>
					<p className="num mt-2 font-bold">{t('landing.loc.phone')}</p>
					<dl className="mt-6 grid grid-cols-1 border-t-2 border-ink">
						{hours.map((r) => (
							<div key={r.d} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
								<dt className="font-semibold">{r.d}</dt>
								<dd className={`num font-bold ${r.off ? 'text-primary-ink' : ''}`}>{r.h}</dd>
							</div>
						))}
					</dl>
					<div className="mt-6 flex flex-wrap gap-3">
						<Button onClick={copy} variant="outline">
							<Copy className="size-4" aria-hidden="true" />
							{t('landing.loc.copy')}
						</Button>
						<Button href="#menu">{t('landing.nav.order')}</Button>
					</div>
				</div>
				<div className="lg:col-span-7">
					<div className="frame cut-lg overflow-hidden [--cut:24px] [--frame-fill:var(--surface-2)]">
						<div className="p-[2px]">
							<MapArt />
						</div>
					</div>
					<p className="mt-3 text-xs font-semibold text-muted">{t('landing.loc.mapNote')}</p>
				</div>
			</div>
		</section>
	);
}
