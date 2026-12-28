/** Tombol terang/gelap. data-testid="theme-toggle" WAJIB dipertahankan (dipakai QA). */
import { Sun, Moon } from 'lucide-react';
import { theme, useTheme } from '../stores/theme.js';
import { t } from '../i18n/index.js';

/** @param {{ className?: string }} props */
export default function ThemeToggle({ className = '' }) {
	const { dark } = useTheme();
	const label = dark ? t('theme.toLight') : t('theme.toDark');
	return (
		<button
			type="button"
			data-testid="theme-toggle"
			className={`tactile grid size-11 shrink-0 place-items-center text-fg hover:bg-surface-2 ${className}`}
			aria-label={label}
			title={label}
			onClick={() => theme.toggle()}
		>
			<Sun className="size-5 dark:hidden" aria-hidden="true" />
			<Moon className="hidden size-5 dark:block" aria-hidden="true" />
		</button>
	);
}
