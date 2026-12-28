import { useState } from 'react';
import { Plus } from 'lucide-react';
import { t, tm } from '../../lib/i18n/index.js';

export default function Faq() {
	const items = tm('landing.faq.items');
	const [open, setOpen] = useState(0);
	return (
		<section id="tanya" className="border-t-2 border-ink bg-surface-2" aria-labelledby="tanya-title">
			<div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-x-10 gap-y-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-20">
				<div className="lg:col-span-4">
					<p className="label text-primary-ink">{t('landing.faq.label')}</p>
					<h2 id="tanya-title" className="mt-2 text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.1] font-extrabold text-balance">
						{t('landing.faq.title')}
					</h2>
				</div>
				<ul className="grid grid-cols-1 border-t-2 border-ink lg:col-span-8">
					{items.map((it, i) => {
						const isOpen = open === i;
						return (
							<li key={it.q} className="border-b border-line">
								<h3>
									<button
										type="button"
										className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-sans text-lg font-bold tracking-normal"
										aria-expanded={isOpen}
										aria-controls={`faq-${i}`}
										id={`faq-btn-${i}`}
										onClick={() => setOpen(isOpen ? -1 : i)}
									>
										<span className="min-w-0">{it.q}</span>
										<Plus className={`size-5 shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
									</button>
								</h3>
								<div id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!isOpen} className="pb-5 text-base leading-relaxed text-muted">
									{it.a}
								</div>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
