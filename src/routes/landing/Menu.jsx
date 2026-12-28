import { useState, useRef } from 'react';
import { Plus, Minus } from 'lucide-react';
import Photo from '../../lib/ui/Photo.jsx';
import { MENU, MENU_TABS } from '../../lib/data/sate.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { t } from '../../lib/i18n/index.js';

const PHOTO_FOR_TAB = { sate: 'foto-01', paket: 'foto-03', tambah: 'foto-02' };

/** @param {{ tray: Record<string, number>, add: (id: string, d: number) => void }} props */
export default function Menu({ tray, add }) {
	const [tab, setTab] = useState('sate');
	const tabsRef = useRef(/** @type {HTMLDivElement | null} */ (null));

	/** @param {import('react').KeyboardEvent} e */
	function onKey(e) {
		const i = MENU_TABS.indexOf(tab);
		let n = i;
		if (e.key === 'ArrowRight') n = (i + 1) % MENU_TABS.length;
		else if (e.key === 'ArrowLeft') n = (i + MENU_TABS.length - 1) % MENU_TABS.length;
		else return;
		e.preventDefault();
		setTab(MENU_TABS[n]);
		tabsRef.current?.querySelectorAll('button')[n]?.focus();
	}

	return (
		<section id="menu" className="border-t-2 border-ink" aria-labelledby="menu-title">
			<div className="mx-auto max-w-[84rem] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
				<div className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12">
					<header className="lg:col-span-12">
						<p className="label text-primary-ink">{t('landing.menu.label')}</p>
						<h2 id="menu-title" className="mt-2 max-w-[22ch] text-[clamp(1.5rem,4vw,3rem)] leading-[1.08] font-extrabold text-balance">
							{t('landing.menu.title')}
						</h2>
					</header>

					<div className="lg:col-span-5">
						<div className="cut cut-lg relative aspect-[4/3] overflow-hidden lg:sticky lg:top-24">
							{MENU_TABS.map((k) => (
								<div key={k} className={`absolute inset-0 transition-opacity duration-300 ${tab === k ? 'opacity-100' : 'opacity-0'}`} aria-hidden={tab !== k}>
									<Photo name={PHOTO_FOR_TAB[k]} alt={t(`landing.menu.photoAlt.${k}`)} sizes="(min-width: 1024px) 40vw, 100vw" />
								</div>
							))}
							<p className="absolute bottom-0 left-0 max-w-[85%] bg-ink px-4 py-3 text-sm font-semibold text-page">{t(`landing.menu.caption.${tab}`)}</p>
						</div>
					</div>

					<div className="lg:col-span-7">
						<div ref={tabsRef} role="tablist" aria-label={t('landing.menu.tabs')} className="flex flex-wrap gap-2" onKeyDown={onKey}>
							{MENU_TABS.map((k) => (
								<button
									key={k}
									type="button"
									role="tab"
									id={`tab-${k}`}
									aria-selected={tab === k}
									aria-controls={`panel-${k}`}
									tabIndex={tab === k ? 0 : -1}
									onClick={() => setTab(k)}
									className={`cut tactile h-11 px-5 text-sm font-bold [--cut:10px] ${tab === k ? 'bg-ink text-page' : 'bg-surface-2 text-fg hover:bg-line'}`}
								>
									{t(`landing.menu.tab.${k}`)}
								</button>
							))}
						</div>

						{MENU_TABS.map((k) => (
							<div key={k} role="tabpanel" id={`panel-${k}`} aria-labelledby={`tab-${k}`} hidden={tab !== k}>
						<ul className="mt-4 grid grid-cols-1 border-t-2 border-ink">
								{MENU[k].map((it) => {
									const qty = tray[it.id] ?? 0;
									return (
										<li key={it.id} className="flex items-center gap-3 border-b border-line py-4">
											<div className="min-w-0 flex-1">
												<div className="flex items-end gap-2">
													<p className="min-w-0 text-lg leading-tight font-bold">{t(`menu.items.${it.id}.name`)}</p>
													<span className="leader hidden sm:block" aria-hidden="true"></span>
												</div>
												<p className="mt-1 text-sm text-muted">{t(`menu.items.${it.id}.note`)}</p>
											</div>
											<p className="num shrink-0 font-display text-base font-extrabold sm:text-lg">{formatRupiah(it.price)}</p>
											<div className="flex shrink-0 items-center">
												{qty > 0 && (
													<>
														<button type="button" className="tactile grid size-11 place-items-center hover:bg-surface-2" aria-label={t('landing.menu.less', { name: t(`menu.items.${it.id}.name`) })} onClick={() => add(it.id, -1)}>
															<Minus className="size-4" aria-hidden="true" />
														</button>
														<span className="num w-6 text-center text-base font-extrabold" aria-live="polite">
															{qty}
														</span>
													</>
												)}
												<button
													type="button"
													className="cut tactile grid size-11 place-items-center bg-primary text-primary-fg [--cut:8px]"
													aria-label={t('landing.menu.more', { name: t(`menu.items.${it.id}.name`) })}
													onClick={() => add(it.id, 1)}
												>
													<Plus className="size-5" aria-hidden="true" />
												</button>
											</div>
										</li>
									);
								})}
							</ul>
						</div>
						))}
						<p className="mt-5 text-sm font-medium text-muted">{t('landing.menu.foot')}</p>
					</div>
				</div>
			</div>
		</section>
	);
}
