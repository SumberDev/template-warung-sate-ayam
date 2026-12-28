import AppLink from '../../lib/components/AppLink.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function Footer() {
	const social = tm('landing.footer.social');
	return (
		<footer className="bg-ink text-page">
			<div className="rack rack-slant w-full text-primary" aria-hidden="true"></div>
			<div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-x-10 gap-y-8 px-4 pt-12 pb-8 sm:px-6 md:grid-cols-12 lg:px-10">
				<div className="md:col-span-6">
					<p className="font-display text-[clamp(1.6rem,4.4vw,3.4rem)] leading-[1.05] font-black">{t('brand.name')}</p>
					<p className="mt-3 max-w-sm text-base text-page/80">{t('brand.tagline')}</p>
				</div>
				<div className="md:col-span-3">
					<p className="label text-primary dark:text-primary-700">{t('landing.footer.visit')}</p>
					<address className="mt-3 text-base leading-relaxed not-italic">{t('landing.loc.addrFull')}</address>
					<p className="num mt-2 text-base font-semibold">{t('landing.footer.hours')}</p>
				</div>
				<div className="md:col-span-3">
					<p className="label text-primary dark:text-primary-700">{t('landing.footer.contact')}</p>
					<p className="num mt-3 text-base font-semibold">{t('landing.loc.phone')}</p>
					<ul className="mt-2 grid grid-cols-1 gap-1 text-base text-page/80">
						{social.map((s) => (
							<li key={s}>{s}</li>
						))}
					</ul>
				</div>
			</div>
			<div className="mx-auto flex max-w-[84rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-page/25 px-4 py-5 text-sm sm:px-6 lg:px-10">
				<p className="text-page/80">{t('landing.footer.rights')}</p>
				<p className="flex flex-wrap items-center gap-x-5">
					<AppLink href={link('/login')} className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4">
						{t('landing.footer.staff')}
					</AppLink>
					<a href="https://sumberdev.com" className="inline-flex min-h-11 items-center text-page/80 underline underline-offset-4 hover:text-page">
						{t('landing.footer.credit')}
					</a>
				</p>
			</div>
		</footer>
	);
}
