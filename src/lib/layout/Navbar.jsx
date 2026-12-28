/** Topbar panel admin: tanggal/shift + aksi cepat. data-testid="sidebar-toggle" WAJIB dipertahankan. */
import { Menu, PanelLeftClose, PanelLeftOpen, Plus } from 'lucide-react';
import Breadcrumb from './Breadcrumb.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import LangToggle from './LangToggle.jsx';
import Button from '../components/Button.jsx';
import { ui, useUi } from '../stores/ui.js';
import { i18n, t } from '../i18n/index.js';
import { link } from '../utils/paths.js';
import { formatDate } from '../utils/format.js';
import { TODAY } from '../data/sate.js';

export default function Navbar() {
	const { desktop, collapsed, mobileOpen } = useUi();
	return (
		<header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-1 border-b-2 border-ink bg-page/95 px-2 backdrop-blur-sm sm:gap-2 sm:px-4 lg:px-6">
			<button
				type="button"
				data-testid="sidebar-toggle"
				className="tactile grid size-11 shrink-0 place-items-center text-fg hover:bg-surface-2"
				aria-controls="app-sidebar"
				aria-expanded={desktop ? !collapsed : mobileOpen}
				aria-label={t('a11y.toggleSidebar')}
				onClick={() => ui.toggleSidebar()}
			>
				<Menu className="size-5 lg:hidden" aria-hidden="true" />
				<PanelLeftClose className="hidden size-5 lg:block lg:sidebar-collapsed:hidden" aria-hidden="true" />
				<PanelLeftOpen className="hidden size-5 lg:sidebar-collapsed:block" aria-hidden="true" />
			</button>

			<Breadcrumb className="hidden min-w-0 flex-1 sm:block" />
			<p className="min-w-0 flex-1 truncate text-sm font-extrabold sm:hidden">{t('shell.shift')}</p>

			<p className="num hidden shrink-0 text-right text-xs leading-tight font-bold lg:block">
				<span className="block">{formatDate(TODAY, 'long', i18n.intl)}</span>
				<span className="block text-muted">{t('shell.shiftFull')}</span>
			</p>

			<LangToggle />
			<ThemeToggle />
			<Button href={`${link('/dashboard/penjualan')}?baru=1`} size="sm" className="shrink-0">
				<Plus className="size-4" aria-hidden="true" />
				<span className="hidden min-[420px]:inline">{t('shell.quickSale')}</span>
				<span className="min-[420px]:hidden">{t('shell.quickSaleShort')}</span>
			</Button>
		</header>
	);
}
