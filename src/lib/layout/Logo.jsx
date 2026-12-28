/** Logo + nama usaha (teks dari i18n `brand.name`). Tanda: tiga tusuk miring di dalam kotak bersudut terpotong. */
import AppLink from '../components/AppLink.jsx';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

export function Mark({ className = 'size-10' }) {
	return (
		<svg viewBox="0 0 40 40" className={`${className} shrink-0`} aria-hidden="true">
			<path d="M0 0H28L40 12V40H12L0 28Z" style={{ fill: 'var(--primary)' }} />
			<g style={{ stroke: 'var(--primary-fg)' }} strokeWidth="2.6" strokeLinecap="butt">
				<path d="M9 31 29 9" />
				<path d="M14 34 33 13" />
				<path d="M7 25 22 8" />
			</g>
			<g style={{ fill: 'var(--primary-fg)' }}>
				<circle cx="21" cy="19" r="3.4" />
				<circle cx="26" cy="14" r="3.4" />
				<circle cx="16" cy="24" r="3.4" />
			</g>
		</svg>
	);
}

/** @param {{ href?: string, compact?: boolean, className?: string, nameClass?: string }} props */
export default function Logo({ href = link('/'), compact = false, className = '', nameClass = '', wrap = false }) {
	return (
		<AppLink href={href} className={`flex min-w-0 items-center gap-2.5 text-fg ${className}`} aria-label={t('brand.name')}>
			<Mark />
			<span className={`${wrap ? 'leading-tight' : 'truncate'} font-display text-[0.95rem] font-extrabold ${wrap ? '' : 'leading-none'} tracking-tight ${compact ? 'sr-only' : ''} ${nameClass}`}>{t('brand.name')}</span>
		</AppLink>
	);
}
