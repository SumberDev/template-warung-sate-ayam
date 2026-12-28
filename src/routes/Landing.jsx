/** Website usaha untuk pelanggan: Sate Ayam Gempol. */
import { useState } from 'react';
import Nav from './landing/Nav.jsx';
import Hero from './landing/Hero.jsx';
import Menu from './landing/Menu.jsx';
import Cara from './landing/Cara.jsx';
import Acara from './landing/Acara.jsx';
import Ulasan from './landing/Ulasan.jsx';
import Lokasi from './landing/Lokasi.jsx';
import Faq from './landing/Faq.jsx';
import Footer from './landing/Footer.jsx';
import { Tray, OrderModal, EventModal } from './landing/Order.jsx';
import { t } from '../lib/i18n/index.js';

export default function Landing() {
	const [tray, setTray] = useState(/** @type {Record<string, number>} */ ({}));
	const [orderOpen, setOrderOpen] = useState(false);
	const [eventOpen, setEventOpen] = useState(false);

	/** @param {string} id @param {number} d */
	const add = (id, d) =>
		setTray((cur) => {
			const next = Math.max(0, (cur[id] ?? 0) + d);
			const copy = { ...cur, [id]: next };
			if (next === 0) delete copy[id];
			return copy;
		});

	return (
		<>
			<title>{t('meta.title.landing')}</title>
			<a href="#main" className="sr-only z-[60] bg-ink text-fg focus:text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-2">
				{t('a11y.skipToContent')}
			</a>
			<Nav />
			<main id="main">
				<Hero />
				<Menu tray={tray} add={add} />
				<Cara />
				<Acara onAsk={() => setEventOpen(true)} />
				<Ulasan />
				<Lokasi />
				<Faq />
			</main>
			<Footer />
			<Tray tray={tray} onOpen={() => setOrderOpen(true)} />
			<OrderModal open={orderOpen} onClose={() => setOrderOpen(false)} tray={tray} add={add} clear={() => setTray({})} />
			<EventModal open={eventOpen} onClose={() => setEventOpen(false)} />
		</>
	);
}
