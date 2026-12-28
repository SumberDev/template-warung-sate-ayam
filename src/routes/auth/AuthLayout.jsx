/** Halaman auth: satu kartu di tengah di atas latar pola tusuk dan bara. Tampilan saja, tanpa backend. */
import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import Logo from '../../lib/layout/Logo.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

function SkewerPattern() {
	return (
		<svg className="absolute inset-0 size-full text-line" aria-hidden="true" focusable="false">
			<defs>
				<pattern id="auth-skewers" width="132" height="58" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
					<line x1="0" y1="29" x2="132" y2="29" stroke="currentColor" strokeWidth="3" />
					<g style={{ fill: 'var(--primary-soft)' }} stroke="currentColor" strokeWidth="2">
						<ellipse cx="34" cy="29" rx="12" ry="9" />
						<ellipse cx="60" cy="29" rx="12" ry="9" />
						<ellipse cx="86" cy="29" rx="12" ry="9" />
						<ellipse cx="112" cy="29" rx="12" ry="9" />
					</g>
				</pattern>
			</defs>
			<rect width="100%" height="100%" fill="url(#auth-skewers)" />
		</svg>
	);
}

export default function AuthLayout() {
	return (
		<div className="relative flex min-h-dvh flex-col overflow-hidden bg-page">
			<SkewerPattern />
			<div className="cut cut-lg absolute -top-10 -left-10 hidden h-52 w-72 bg-primary sm:block" aria-hidden="true"></div>
			<header className="relative z-10 flex items-center justify-between gap-2 px-3 py-3 sm:px-6">
				<AppLink href={link('/')} className="tactile inline-flex min-h-11 items-center gap-2 bg-page px-3 text-sm font-extrabold text-fg sm:ml-6">
					<ArrowLeft className="size-4" aria-hidden="true" />
					{t('auth.back')}
				</AppLink>
				<div className="flex items-center bg-page">
					<LangToggle />
					<ThemeToggle />
				</div>
			</header>
			<main id="main" className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 pt-2 pb-10">
				<div className="mb-5 flex items-center gap-3">
					<Logo nameClass="text-base" />
				</div>
				<div className="frame [--cut:22px] [--frame-fill:var(--page)]">
					<div className="p-6 sm:p-8">
						<Suspense fallback={null}>
							<Outlet />
						</Suspense>
						<p className="mt-6 border-t border-line pt-3 text-xs font-semibold text-muted">{t('auth.demoNote')}</p>
					</div>
				</div>
			</main>
		</div>
	);
}
