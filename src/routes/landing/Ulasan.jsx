import { useEffect, useState } from 'react';
import { REVIEW_NAMES } from '../../lib/data/sate.js';
import { t, tm } from '../../lib/i18n/index.js';

export default function Ulasan() {
	const items = tm('landing.reviews.items');
	const [i, setI] = useState(0);
	const [paused, setPaused] = useState(false);
	const n = REVIEW_NAMES.length;

	useEffect(() => {
		if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const id = setInterval(() => setI((x) => (x + 1) % n), 7000);
		return () => clearInterval(id);
	}, [paused, n]);

	const cur = items[i] ?? items[0];
	return (
		<section id="ulasan" className="border-t-2 border-ink bg-ink text-page" aria-labelledby="ulasan-title" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
			<div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-x-10 gap-y-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-24">
				<div className="lg:col-span-9">
					<h2 id="ulasan-title" className="label text-accent dark:text-accent-800">
						{t('landing.reviews.label')}
					</h2>
					<blockquote className="mt-6 min-h-[15rem] sm:min-h-[13rem]">
						<p key={i} className="tilt-in max-w-[26ch] font-display text-[clamp(1.35rem,3.4vw,2.6rem)] leading-[1.2] font-bold text-balance">
							{cur?.text}
						</p>
						<footer className="mt-5 text-base font-semibold text-page/80">
							{REVIEW_NAMES[i]}, {cur?.who}
						</footer>
					</blockquote>
				</div>
				<div className="lg:col-span-3 lg:pt-12">
					<div role="group" aria-label={t('landing.reviews.pick')} className="grid grid-cols-1 border-t border-page/30">
						{REVIEW_NAMES.map((name, k) => (
							<button
								key={name}
								type="button"
								onClick={() => setI(k)}
								aria-pressed={i === k}
								className={`flex min-h-12 items-center gap-3 border-b border-page/30 px-1 py-2 text-left text-sm font-bold transition ${i === k ? "text-accent dark:text-accent-800" : "text-page/75 hover:text-page"}`}
							>
								<span className="inline-block h-3 w-8 shrink-0" style={{ background: i === k ? 'var(--accent)' : 'currentColor', clipPath: 'polygon(0 0, 78% 0, 100% 50%, 78% 100%, 0 100%)', opacity: i === k ? 1 : 0.4 }} aria-hidden="true"></span>
								{name}
							</button>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
