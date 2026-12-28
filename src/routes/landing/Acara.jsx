import Button from '../../lib/components/Button.jsx';
import ThreeCanvas from '../../lib/three/ThreeCanvas.jsx';
import LazyMount from '../../lib/ui/LazyMount.jsx';
import { t, tm } from '../../lib/i18n/index.js';

const loadFlag = () => import('../../lib/three/scenes/kain.js');

function FlagFallback() {
	return (
		<svg viewBox="0 0 360 210" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
			<rect x="30" y="10" width="7" height="200" style={{ fill: 'var(--ink)' }} />
			<path d="M37 24 C120 8 200 40 330 22 L330 150 C200 168 120 134 37 150 Z" fill="#f08a24" />
			<g fill="rgba(255,255,255,0.18)">
				{Array.from({ length: 12 }, (_, i) => (
					<rect key={i} x={50 + i * 25} y="20" width="4" height="130" transform={`skewX(-10)`} />
				))}
			</g>
			<rect x="56" y="48" width="150" height="10" fill="#2a1608" />
			<rect x="56" y="76" width="210" height="26" fill="#2a1608" />
		</svg>
	);
}

export default function Acara({ onAsk }) {
	const flag = { top: t('landing.acara.flag.top'), big: t('landing.acara.flag.big'), mid: t('landing.acara.flag.mid'), low: t('landing.acara.flag.low') };
	const terms = tm('landing.acara.terms');
	return (
		<section id="acara" className="border-t-2 border-ink" aria-labelledby="acara-title">
			<div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-x-10 gap-y-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-24">
				<div className="lg:col-span-5">
					<p className="label text-primary-ink">{t('landing.acara.label')}</p>
					<h2 id="acara-title" className="mt-2 text-[clamp(1.5rem,3.6vw,2.7rem)] leading-[1.1] font-extrabold text-balance">
						{t('landing.acara.title')}
					</h2>
					<p className="mt-5 text-lg leading-relaxed">{t('landing.acara.lead')}</p>
					<dl className="mt-6 grid grid-cols-1 border-t-2 border-ink">
						{terms.map((r) => (
							<div key={r.k} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
								<dt className="text-sm font-semibold text-muted">{r.k}</dt>
								<dd className="num text-right font-bold">{r.v}</dd>
							</div>
						))}
					</dl>
					<Button onClick={onAsk} size="lg" className="mt-7" variant="accent">
						{t('landing.acara.cta')}
					</Button>
				</div>
				<div className="lg:col-span-7">
					<div className="cut cut-lg relative aspect-[16/10] overflow-hidden bg-surface-2">
						<div className="absolute inset-0 opacity-70" style={{ backgroundImage: 'repeating-linear-gradient(115deg, var(--line) 0 2px, transparent 2px 16px)' }} aria-hidden="true"></div>
						<LazyMount className="absolute inset-0" placeholder={<FlagFallback />}>
							<ThreeCanvas load={loadFlag} data={{ flag }} label={t('landing.acara.flagLabel')} fallback={<FlagFallback />} className="absolute inset-0" />
						</LazyMount>
					</div>
					<p className="mt-3 text-xs font-semibold text-muted">{t('landing.acara.flagNote')}</p>
				</div>
			</div>
		</section>
	);
}
