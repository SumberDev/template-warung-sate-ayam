import Logo from '../../lib/layout/Logo.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import Button from '../../lib/components/Button.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const LINKS = [
	['#menu', 'landing.nav.menu'],
	['#cara', 'landing.nav.cara'],
	['#acara', 'landing.nav.acara'],
	['#ulasan', 'landing.nav.ulasan'],
	['#lokasi', 'landing.nav.lokasi'],
	['#tanya', 'landing.nav.tanya']
];

export default function Nav() {
	return (
		<header className="sticky top-0 z-40 border-b-2 border-ink bg-page/95 backdrop-blur-sm">
			<div className="mx-auto flex h-16 max-w-[84rem] items-center gap-1 px-3 sm:gap-2 sm:px-6 lg:px-10">
				<Logo nameClass="hidden min-[440px]:inline" className="mr-auto lg:mr-6" />
				<nav aria-label={t('a11y.mainNav')} className="mr-auto hidden items-center lg:flex">
					{LINKS.map(([href, key]) => (
						<a key={href} href={href} className="inline-flex h-11 items-center px-3 text-sm font-semibold text-fg hover:bg-surface-2 hover:underline hover:decoration-2 hover:underline-offset-8">
							{t(key)}
						</a>
					))}
				</nav>
				<LangToggle />
				<ThemeToggle />
				<AppLink href={link('/login')} className="inline-flex h-11 items-center px-1.5 text-xs font-bold text-muted underline decoration-2 underline-offset-4 hover:text-fg sm:px-2.5 sm:text-sm">
					{t('landing.nav.staff')}
				</AppLink>
				<Button href="#menu" size="sm" className="ml-0.5">
					{t('landing.nav.order')}
				</Button>
			</div>
		</header>
	);
}
