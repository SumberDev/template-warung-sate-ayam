/**
 * Sidebar panel admin: pemilih cabang + pencarian (Ctrl K), menu teks bernomor dengan hitungan di kanan.
 * Desktop: bisa diciutkan (tampil nomor saja). Mobile/tablet (< 1024px): drawer.
 * data-testid="sidebar" + data-state WAJIB dipertahankan (dipakai QA).
 */
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { X, Search } from 'lucide-react';
import Logo from './Logo.jsx';
import AppLink from '../components/AppLink.jsx';
import { NAV, BRANCHES } from '../config/nav.js';
import { ui, useUi } from '../stores/ui.js';
import { toast } from '../stores/toast.js';
import { t } from '../i18n/index.js';
import { useGoto } from '../utils/navigation.js';
import { link, stripBase } from '../utils/paths.js';

export default function Sidebar() {
	const { pathname } = useLocation();
	const goto = useGoto();
	const { desktop, mobileOpen, sidebarState } = useUi();
	const current = stripBase(pathname);
	const [q, setQ] = useState('');
	const [branch, setBranch] = useState(BRANCHES[0].id);
	const searchRef = useRef(/** @type {HTMLInputElement | null} */ (null));
	const isActive = (href) => (href === '/dashboard' ? current === href : current === href || current.startsWith(`${href}/`));
	const items = NAV.filter((i) => t(i.label).toLowerCase().includes(q.trim().toLowerCase()));

	useEffect(() => {
		const onKey = (e) => {
			if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				if (!ui.desktop) ui.store.set((s) => ({ ...s, mobileOpen: true }));
				else if (ui.collapsed) ui.setCollapsed(false);
				setTimeout(() => searchRef.current?.focus(), 60);
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, []);

	return (
		<>
			{mobileOpen && !desktop && <button type="button" className="fixed inset-0 z-40 bg-black/55 lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}></button>}

			<aside
				id="app-sidebar"
				data-testid="sidebar"
				data-state={sidebarState}
				inert={!desktop && !mobileOpen}
				aria-label={t('a11y.sidebar')}
				className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[88vw] flex-col border-r-2 border-ink bg-page transition-[translate,width] duration-200 ease-out ${
					mobileOpen ? 'translate-x-0' : '-translate-x-full'
				} lg:sticky lg:top-0 lg:z-30 lg:h-dvh lg:w-64 lg:translate-x-0 lg:sidebar-collapsed:w-[4.5rem]`}
			>
				<div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b-2 border-ink px-4 lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0">
					<Logo href={link('/dashboard')} className="lg:sidebar-collapsed:[&>span:last-child]:sr-only" nameClass="text-[0.8rem]" wrap />
					<button type="button" className="grid size-11 place-items-center text-fg hover:bg-surface-2 lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}>
						<X className="size-5" aria-hidden="true" />
					</button>
				</div>

				<div className="grid grid-cols-1 gap-3 border-b border-line p-4 lg:sidebar-collapsed:hidden">
					<div>
						<label htmlFor="branch" className="label text-muted">
							{t('shell.branch')}
						</label>
						<select
							id="branch"
							value={branch}
							onChange={(e) => {
								setBranch(e.target.value);
								toast.info(t('shell.branchChanged', { name: BRANCHES.find((b) => b.id === e.target.value)?.name ?? '' }));
							}}
							className="mt-1 h-11 w-full border-2 border-ink bg-page px-2 text-sm font-bold text-fg"
						>
							{BRANCHES.map((b) => (
								<option key={b.id} value={b.id}>
									{b.name}
								</option>
							))}
						</select>
					</div>
					<div className="relative">
						<label htmlFor="menu-search" className="sr-only">
							{t('shell.search')}
						</label>
						<Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
						<input
							id="menu-search"
							ref={searchRef}
							type="search"
							value={q}
							placeholder={t('shell.search')}
							onChange={(e) => setQ(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === 'Enter' && items[0]) {
									goto(link(items[0].href));
									setQ('');
								}
								if (e.key === 'Escape') setQ('');
							}}
							className="h-11 w-full border-2 border-line bg-page pr-14 pl-9 text-sm text-fg placeholder:text-muted outline-none focus:border-ink"
						/>
						<kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 bg-surface-2 px-1.5 py-0.5 text-[11px] font-bold text-muted">{t('kbd.search')}</kbd>
					</div>
				</div>

				<nav className="flex-1 overflow-y-auto py-2" aria-label={t('a11y.mainNav')}>
					<ul className="grid grid-cols-1">
						{items.map((item) => {
							const active = isActive(item.href);
							return (
								<li key={item.href}>
									<AppLink
										href={link(item.href)}
										title={t(item.label)}
										aria-current={active ? 'page' : undefined}
										className={`flex min-h-12 items-center gap-3 border-l-4 px-4 text-[0.95rem] font-bold transition lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0 ${
											active ? 'border-primary bg-surface-2 text-fg' : 'border-transparent text-muted hover:bg-surface-2 hover:text-fg'
										}`}
									>
										<span className="num hidden w-6 text-xs opacity-70 lg:sidebar-collapsed:inline">{item.short}</span>
										<span className="min-w-0 flex-1 truncate lg:sidebar-collapsed:sr-only">{t(item.label)}</span>
										<span className={`num min-w-7 px-1.5 py-0.5 text-center text-xs font-extrabold lg:sidebar-collapsed:hidden ${active ? 'bg-primary text-primary-fg' : 'bg-surface-2 text-fg'}`}>{item.count}</span>
									</AppLink>
								</li>
							);
						})}
						{items.length === 0 && <li className="px-4 py-3 text-sm text-muted">{t('shell.noMatch')}</li>}
					</ul>
				</nav>

				<div className="shrink-0 border-t-2 border-ink p-4 lg:sidebar-collapsed:hidden">
					<p className="text-sm font-extrabold">{t('shell.user')}</p>
					<p className="text-xs text-muted">{t('shell.role')}</p>
					<p className="mt-2 flex gap-4 text-sm font-bold">
						<AppLink href={link('/')} className="inline-flex min-h-9 items-center underline underline-offset-4">
							{t('shell.website')}
						</AppLink>
						<AppLink href={link('/login')} className="inline-flex min-h-9 items-center underline underline-offset-4">
							{t('shell.logout')}
						</AppLink>
					</p>
				</div>
			</aside>
		</>
	);
}
