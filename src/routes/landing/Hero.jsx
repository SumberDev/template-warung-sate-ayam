import Button from '../../lib/components/Button.jsx';
import ThreeCanvas from '../../lib/three/ThreeCanvas.jsx';
import Photo from '../../lib/ui/Photo.jsx';
import { t } from '../../lib/i18n/index.js';

const loadWrap = () => import('../../lib/three/scenes/bungkus.js');

/** Gambar statis bungkus sate: dipakai sebagai cadangan dan saat 3D belum dimuat. */
function WrapFallback() {
	return (
		<svg viewBox="0 0 400 460" className="absolute inset-0 size-full" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
			<ellipse cx="200" cy="420" rx="150" ry="16" fill="rgba(0,0,0,0.2)" />
			<rect x="55" y="388" width="290" height="34" style={{ fill: 'var(--ink)' }} />
			<g stroke="#e2c48b" strokeWidth="5">
				{Array.from({ length: 10 }, (_, i) => (
					<line key={i} x1={110 + i * 20} y1={200} x2={86 + i * 25} y2={30 + Math.abs(i - 4.5) * 5} />
				))}
			</g>
			<g fill="#b9651e">
				{Array.from({ length: 10 }, (_, i) => (
					<ellipse key={i} cx={92 + i * 24} cy={92 + Math.abs(i - 4.5) * 5} rx="11" ry="9" />
				))}
			</g>
			<path d="M92 190 L308 190 L322 390 L78 390 Z" fill="#c99b63" />
			<path d="M92 190 L308 190 L312 240 L88 240 Z" fill="#a97a45" opacity="0.35" />
			<rect x="112" y="250" width="176" height="10" fill="#2a1608" />
			<rect x="112" y="274" width="130" height="10" fill="#2a1608" />
		</svg>
	);
}

export default function Hero() {
	const wrap = { kicker: t('landing.hero.wrap.kicker'), l1: t('landing.hero.wrap.l1'), l2: t('landing.hero.wrap.l2'), stamp1: t('landing.hero.wrap.stamp1'), stamp2: t('landing.hero.wrap.stamp2'), foot: t('landing.hero.wrap.foot') };
	const scale = tmScale();
	return (
		<section className="mx-auto max-w-[84rem] px-4 pt-8 pb-12 sm:px-6 sm:pt-10 lg:px-10 lg:pt-12 lg:pb-16" aria-labelledby="hero-title">
			<p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
				<span>{t('landing.hero.kicker')}</span>
			</p>
			<div className="rack rack-slant mt-3 w-full max-w-md text-primary-ink" aria-hidden="true"></div>

			<h1 id="hero-title" className="mt-6 max-w-[17ch] text-[clamp(1.6rem,5.6vw,4.4rem)] leading-[1.04] font-extrabold text-balance text-fg lg:max-w-[20ch]">
				{t('landing.hero.h1a')} <span className="text-primary-ink">{t('landing.hero.h1b')}</span>
			</h1>

			<div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
				<p className="max-w-xl text-lg leading-relaxed text-fg lg:col-span-6">{t('landing.hero.lead')}</p>
				<div className="lg:col-span-5 lg:col-start-8">
					<p className="label text-muted">{t('landing.hero.scaleLabel')}</p>
					<ol className="mt-2 grid grid-cols-4 gap-1" aria-label={t('landing.hero.scaleLabel')}>
						{scale.map((s, i) => (
							<li key={s} className="min-w-0">
								<span className="block h-5" style={{ background: `var(--h${i + 1})`, clipPath: 'polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)' }} />
								<span className={`mt-1.5 block text-xs leading-tight ${i === 2 ? 'font-extrabold text-fg underline decoration-2 underline-offset-4' : 'font-medium text-muted'}`}>{s}</span>
							</li>
						))}
					</ol>
					<p className="mt-2 text-xs font-semibold text-muted">{t('landing.hero.scaleNote')}</p>
				</div>
			</div>

			<div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
				{/* A: blok harga oranye */}
				<div className="cut cut-lg flex flex-col justify-between bg-primary p-6 text-primary-fg sm:p-8 md:col-span-6 lg:col-span-4 lg:min-h-[34rem]">
					<div>
						<p className="label">{t('landing.hero.porsi')}</p>
						<p className="mt-2 flex items-end gap-3">
							<span className="font-display text-[clamp(6rem,16vw,11rem)] lg:text-[clamp(6rem,9vw,9rem)] leading-[0.8] font-black tracking-tighter">10</span>
							<span className="pb-2 font-display text-lg leading-tight font-extrabold sm:text-xl lg:text-lg xl:text-xl">{t('landing.hero.tusuk')}</span>
						</p>
						<p className="num mt-6 font-display text-2xl font-extrabold sm:text-3xl">{t('landing.hero.price')}</p>
						<p className="mt-1 max-w-[26ch] text-base font-medium">{t('landing.hero.priceNote')}</p>
					</div>
					<div className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col xl:flex-row">
						<Button href="#menu" variant="ink" size="lg">
							{t('landing.hero.cta')}
						</Button>
						<Button href="#menu" variant="outline" size="lg" className="[--frame-fill:var(--primary)] text-primary-fg [--frame-ink:var(--primary-fg)] hover:[--frame-fill:var(--color-primary-400)]">
							{t('landing.hero.cta2')}
						</Button>
					</div>
				</div>

				{/* B: panggung 3D */}
				<div className="cut cut-lg relative min-h-[22rem] overflow-hidden bg-stage md:col-span-6 lg:col-span-5 lg:min-h-[34rem]">
					<div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px)', backgroundSize: '44px 44px', backgroundPosition: '-1px -1px', opacity: 0.12 }} aria-hidden="true"></div>
					<ThreeCanvas load={loadWrap} data={{ wrap }} label={t('landing.hero.visualLabel')} fallback={<WrapFallback />} className="absolute inset-0 size-full" />
					<p className="label absolute top-4 left-4 bg-ink px-2.5 py-1.5 text-page">{t('landing.hero.stageTag')}</p>
				</div>

				{/* C: foto + jam */}
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-12 lg:col-span-3 lg:grid-cols-1 lg:gap-5">
					<div className="cut relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[14rem] lg:aspect-[4/4.2] lg:min-h-0" style={{ rotate: '-1.2deg' }}>
						<Photo name="foto-02" alt={t('landing.hero.photoAlt')} sizes="(min-width: 1024px) 25vw, 100vw" eager />
					</div>
					<div className="frame flex flex-col justify-between p-5 lg:flex-1">
						<p className="label text-muted">{t('landing.hero.hoursLabel')}</p>
						<p className="num mt-2 font-display text-2xl font-extrabold">{t('landing.hero.hours')}</p>
						<p className="mt-1 text-sm font-semibold text-primary-ink">{t('landing.hero.closed')}</p>
						<p className="mt-3 text-sm text-muted">{t('landing.hero.addr')}</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function tmScale() {
	return [t('landing.hero.s1'), t('landing.hero.s2'), t('landing.hero.s3'), t('landing.hero.s4')];
}
