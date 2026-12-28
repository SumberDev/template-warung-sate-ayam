/**
 * Menu sidebar panel admin. `label` = KUNCI i18n. `href` tanpa base path.
 * `short` = nomor yang tampil saat sidebar diciutkan. `count` dihitung dari data dummy.
 */
import { makeStock, makeEvents, makeQueue, makeSales, TODAY } from '../data/sate.js';

const stock = makeStock();
const events = makeEvents();
const queue = makeQueue();
const sales = makeSales();
const sameDay = (iso) => new Date(iso).toDateString() === TODAY.toDateString();

/** @typedef {{ href: string, label: string, short: string, count: number }} NavItem */
/** @type {NavItem[]} */
export const NAV = [
	{ href: '/dashboard', label: 'nav.dashboard', short: '01', count: queue.filter((q) => q.col !== 'selesai').length },
	{ href: '/dashboard/tusukan', label: 'nav.tusukan', short: '02', count: 1 },
	{ href: '/dashboard/penjualan', label: 'nav.penjualan', short: '03', count: sales.filter((s) => sameDay(s.time)).length },
	{ href: '/dashboard/bumbu', label: 'nav.bumbu', short: '04', count: stock.filter((s) => s.state === 'menipis' || s.state === 'habis').length },
	{ href: '/dashboard/pesanan-acara', label: 'nav.acara', short: '05', count: events.filter((e) => new Date(e.date) > TODAY && e.state !== 'batal').length },
	{ href: '/dashboard/laporan', label: 'nav.laporan', short: '06', count: 4 }
];

/** Peta href -> kunci label, dipakai breadcrumb. */
export const NAV_LABELS = Object.fromEntries(NAV.map((i) => [i.href, i.label]));
export const BRANCHES = [
	{ id: 'kauman', name: 'Gempol Kauman' },
	{ id: 'alun', name: 'Gempol Alun-alun' },
	{ id: 'pasar', name: 'Gempol Pasar Songgolangit' }
];
