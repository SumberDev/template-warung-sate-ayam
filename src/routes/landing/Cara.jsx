import Photo from '../../lib/ui/Photo.jsx';
import { t, tm } from '../../lib/i18n/index.js';

export default function Cara() {
	const steps = tm('landing.cara.steps');
	return (
		<section id="cara" className="border-t-2 border-ink bg-surface-2" aria-labelledby="cara-title">
			<div className="mx-auto max-w-[84rem] px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
				<header className="grid grid-cols-1 gap-4 lg:grid-cols-12">
					<p className="label text-primary-ink lg:col-span-12">{t('landing.cara.label')}</p>
					<h2 id="cara-title" className="max-w-[20ch] text-[clamp(1.5rem,4vw,3rem)] leading-[1.08] font-extrabold text-balance lg:col-span-8">
						{t('landing.cara.title')}
					</h2>
				</header>

				<div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12">
					<figure className="md:col-span-7">
						<div className="cut cut-lg aspect-[3/2] overflow-hidden">
							<Photo name="foto-04" alt={t('landing.cara.alt1')} sizes="(min-width: 768px) 58vw, 100vw" />
						</div>
						<figcaption className="relative z-10 -mt-8 mr-6 max-w-sm bg-ink px-4 py-3 text-sm font-semibold text-page sm:mr-0 sm:ml-6">{t('landing.cara.cap1')}</figcaption>
					</figure>

					<div className="md:col-span-5 md:pt-10">
						<p className="text-lg leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[3.4rem] first-letter:leading-[0.8] first-letter:font-black first-letter:text-primary-ink">
							{t('landing.cara.p1')}
						</p>
						<dl className="mt-8 grid grid-cols-1 border-t-2 border-ink">
							{steps.map((s) => (
								<div key={s.k} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-4">
									<dt className="label pt-0.5 text-primary-ink">{s.k}</dt>
									<dd className="text-base">{s.v}</dd>
								</div>
							))}
						</dl>
					</div>

					<figure className="md:col-span-5 md:col-start-2" style={{ rotate: '-1.2deg' }}>
						<div className="cut aspect-[4/3] overflow-hidden">
							<Photo name="foto-05" alt={t('landing.cara.alt2')} sizes="(min-width: 768px) 40vw, 100vw" />
						</div>
						<figcaption className="mt-3 text-sm font-semibold">{t('landing.cara.cap2')}</figcaption>
					</figure>

					<figure className="md:col-span-5 md:col-start-8 md:mt-16" style={{ rotate: '1.4deg' }}>
						<div className="cut aspect-[3/2] overflow-hidden">
							<Photo name="foto-03" alt={t('landing.cara.alt3')} sizes="(min-width: 768px) 40vw, 100vw" />
						</div>
						<figcaption className="mt-3 text-sm font-semibold">{t('landing.cara.cap3')}</figcaption>
					</figure>
				</div>
			</div>
		</section>
	);
}
