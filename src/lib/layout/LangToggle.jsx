/** Tombol ID/EN. data-testid="lang-toggle" WAJIB dipertahankan (dipakai QA). */
import { i18n, t } from '../i18n/index.js';

/** @param {{ className?: string }} props */
export default function LangToggle({ className = '' }) {
	const en = i18n.locale === 'en';
	return (
		<button
			type="button"
			data-testid="lang-toggle"
			className={`tactile inline-flex h-11 min-w-11 shrink-0 items-center justify-center px-2 text-sm font-extrabold tracking-wider text-fg hover:bg-surface-2 ${className}`}
			aria-label={t('lang.switch')}
			title={t('lang.switch')}
			onClick={() => i18n.toggle()}
		>
			<span className={en ? 'text-muted' : ''}>ID</span>
			<span className="mx-0.5 opacity-40" aria-hidden="true">/</span>
			<span className={en ? '' : 'text-muted'}>EN</span>
		</button>
	);
}
