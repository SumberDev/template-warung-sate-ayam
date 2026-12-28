/**
 * Data dummy Sate Ayam Gempol (seeded, deterministik). Teks label diambil dari i18n lewat kode;
 * di sini hanya angka, nama orang, dan kode.
 */
import { createRng, FIRST_NAMES, LAST_NAMES } from './dummy.js';

export const TODAY = new Date('2026-12-28T19:10:00+07:00');
const DAY = 86400000;
const iso = (d) => d.toISOString();
const dayAt = (back, h = 0, m = 0) => {
	const d = new Date(TODAY.getTime() - back * DAY);
	d.setHours(h, m, 0, 0);
	return d;
};
const fullName = (rng) => `${rng.pick(FIRST_NAMES)} ${rng.pick(LAST_NAMES)}`;
const pad = (n, w = 3) => String(n).padStart(w, '0');

/** Menu etalase landing. name/desc dicari di i18n `menu.items.<id>`. */
export const MENU = {
	sate: [
		{ id: 'sate10', price: 35000, sticks: 10, photo: 'foto-01' },
		{ id: 'sate5', price: 20000, sticks: 5 },
		{ id: 'ati5', price: 18000, sticks: 5 },
		{ id: 'kulit5', price: 15000, sticks: 5 },
		{ id: 'puyuh3', price: 12000, sticks: 3 }
	],
	paket: [
		{ id: 'piring', price: 40000, sticks: 10, photo: 'foto-03' },
		{ id: 'hemat', price: 26000, sticks: 5 },
		{ id: 'keluarga', price: 150000, sticks: 40 },
		{ id: 'lontong', price: 4000, sticks: 0 },
		{ id: 'nasi', price: 5000, sticks: 0 }
	],
	tambah: [
		{ id: 'kecap10', price: 36000, sticks: 10, photo: 'foto-02' },
		{ id: 'esteh', price: 5000, sticks: 0 },
		{ id: 'poci', price: 6000, sticks: 0 },
		{ id: 'kerupuk', price: 3000, sticks: 0 },
		{ id: 'kacangx', price: 4000, sticks: 0 }
	]
};
export const MENU_TABS = ['sate', 'paket', 'tambah'];
export const PICKUP_SLOTS = ['16.30', '17.00', '17.30', '18.00', '18.30', '19.00', '19.30', '20.00', '20.30', '21.00'];

/** Ulasan landing: nama + ulasan di i18n `reviews.items[i]`. */
export const REVIEW_NAMES = ['Bu Wahyuni', 'Mas Dedi Prasetyo', 'Pak Haji Slamet', 'Mbak Rini Kusumawati'];

// ---------------- Dashboard: papan antrean ----------------
export const QUEUE_COLS = ['masuk', 'dibakar', 'menunggu', 'selesai'];
export function makeQueue() {
	const rng = createRng(2812);
	const kinds = ['dine', 'bungkus', 'antar'];
	const rows = [];
	const spec = [
		['masuk', 4],
		['dibakar', 4],
		['menunggu', 3],
		['selesai', 5]
	];
	let n = 187;
	for (const [col, count] of spec) {
		for (let i = 0; i < count; i++) {
			const sticks = rng.pick([5, 10, 10, 10, 15, 20, 30]);
			rows.push({
				id: `A${n++}`,
				col,
				name: fullName(rng),
				sticks,
				sauce: rng.pick(['kacang', 'kacang', 'kecap']),
				kind: rng.pick(kinds),
				time: `${rng.int(17, 19)}.${pad(rng.int(0, 59), 2)}`,
				lontong: rng.int(0, 4),
				note: rng.bool(0.4) ? rng.pick(['pedas', 'tanpa lontong', 'kulit renyah', 'bumbu dipisah']) : ''
			});
		}
	}
	return rows;
}
export const QUEUE_PER_HOUR = { labels: ['16', '17', '18', '19', '20', '21', '22'], data: [3, 7, 11, 14, 9, 5, 2], hi: 3 };
export const WAIT_TREND = [14, 12, 15, 18, 16, 13, 11, 12, 14, 17, 15, 12];
export const VALUE_TREND = [41, 43, 40, 46, 48, 45, 49, 52, 47, 51, 54, 53];
export const DONE_TODAY = { done: 38, target: 50 };

// 7 hari: tusuk terjual (x100) minggu ini vs minggu lalu
export const WEEK_DAYS = ['sen', 'sel', 'rab', 'kam', 'jum', 'sab', 'min'];
export const WEEK_NOW = [430, 0, 445, 470, 590, 710, 575];
export const WEEK_PREV = [412, 0, 428, 451, 566, 688, 552];
// heatmap hari x jam (16-22)
export const HEAT_HOURS = ['16', '17', '18', '19', '20', '21', '22'];
export const HEAT = [
	[2, 5, 9, 11, 8, 3, 1],
	[0, 0, 0, 0, 0, 0, 0],
	[2, 5, 10, 12, 8, 4, 1],
	[2, 6, 10, 13, 9, 4, 1],
	[3, 8, 14, 17, 13, 7, 2],
	[4, 10, 18, 22, 17, 9, 3],
	[4, 9, 17, 21, 16, 8, 3]
];
export const MIX = { sate: 61, kulit: 14, ati: 9, lontong: 16 };
export const TOP_ITEMS = [
	{ id: 'sate10', value: 412 },
	{ id: 'sate5', value: 268 },
	{ id: 'kulit5', value: 190 },
	{ id: 'ati5', value: 144 },
	{ id: 'kecap10', value: 121 },
	{ id: 'puyuh3', value: 64 }
];

// ---------------- Produksi tusukan ----------------
export function makeProduction() {
	const rng = createRng(4401);
	const crew = ['Pak Gempol', 'Mas Wahyu', 'Bu Sri', 'Mas Tejo'];
	return Array.from({ length: 30 }, (_, i) => {
		const d = dayAt(i, 14, 0);
		const closed = d.getDay() === 2;
		const kg = closed ? 0 : rng.int(14, 26) + (d.getDay() >= 5 || d.getDay() === 0 ? 8 : 0);
		const sticks = Math.round(kg * 27.5 + rng.int(-10, 10));
		return {
			id: `PRD-${pad(300 - i)}`,
			date: iso(d),
			chickenKg: kg,
			sticks: closed ? 0 : sticks,
			skinKg: closed ? 0 : +(kg * 0.1).toFixed(1),
			liverKg: closed ? 0 : +(kg * 0.06).toFixed(1),
			freezer: closed ? 0 : rng.int(0, 90),
			crew: rng.pick(crew),
			state: i === 0 ? 'berjalan' : closed ? 'libur' : rng.bool(0.1) ? 'sisa' : 'selesai'
		};
	});
}

// ---------------- Penjualan harian ----------------
export function makePayments() {
	return ['tunai', 'qris', 'transfer'];
}
export function makeSales() {
	const rng = createRng(7712);
	return Array.from({ length: 64 }, (_, i) => {
		const sticks10 = rng.pick([0, 1, 1, 1, 2, 3]);
		const sticks5 = sticks10 === 0 ? rng.int(1, 3) : rng.pick([0, 0, 1]);
		const skin = rng.pick([0, 0, 1, 1, 2]);
		const lontong = sticks10 * 2 + sticks5 + rng.int(0, 2);
		const total = sticks10 * 35000 + sticks5 * 20000 + skin * 15000 + lontong * 4000;
		const when = new Date(dayAt(Math.floor(i / 22), 16, 0).getTime() + rng.int(0, 400) * 60000);
		return {
			id: `TRX-${pad(4200 - i, 4)}`,
			time: iso(when),
			customer: rng.bool(0.35) ? '' : fullName(rng),
			sticks: sticks10 * 10 + sticks5 * 5 + skin * 5,
			lontong,
			skin: skin * 5,
			sauce: rng.pick(['kacang', 'kacang', 'kacang', 'kecap']),
			payment: rng.pick(['tunai', 'tunai', 'qris', 'qris', 'transfer']),
			total,
			kind: rng.pick(['dine', 'dine', 'bungkus', 'antar'])
		};
	}).filter((r) => r.total > 0);
}

// ---------------- Stok bumbu ----------------
const STOCK_SEED = [
	['kacang', 'kg', 38, 15, 28500, 70],
	['kecap', 'liter', 22, 10, 31000, 20],
	['bawangMerah', 'kg', 9, 8, 38000, 25],
	['bawangPutih', 'kg', 6, 4, 36000, 12],
	['cabaiRawit', 'kg', 3, 4, 62000, 18],
	['cabaiMerah', 'kg', 5, 3, 44000, 8],
	['gulaMerah', 'kg', 12, 6, 19500, 40],
	['garam', 'kg', 8, 3, 9000, 4],
	['terasi', 'kg', 2, 1, 55000, 3],
	['jeruk', 'kg', 4, 3, 24000, 5],
	['kemiri', 'kg', 3, 2, 52000, 15],
	['merica', 'kg', 1, 1, 96000, 2],
	['ketumbar', 'kg', 2, 1, 48000, 2],
	['minyak', 'liter', 30, 12, 17500, 12],
	['arang', 'karung', 7, 5, 78000, 0],
	['bambu', 'ikat', 24, 10, 14000, 0],
	['daun', 'ikat', 5, 4, 12000, 0],
	['kertasBungkus', 'pak', 6, 3, 21000, 0],
	['karet', 'pak', 2, 1, 6000, 0],
	['plastikBumbu', 'pak', 11, 5, 15000, 0],
	['lontongBeras', 'kg', 25, 12, 14500, 0],
	['beras', 'kg', 40, 20, 13800, 0],
	['kerupuk', 'bal', 4, 3, 38000, 0],
	['teh', 'kg', 3, 2, 72000, 0],
	['gulaPasir', 'kg', 18, 8, 17500, 0],
	['tomat', 'kg', 3, 2, 18000, 6],
	['kangkung', 'ikat', 0, 0, 0, 0],
	['acar', 'kg', 4, 2, 21000, 0]
];
export function makeStock() {
	const rng = createRng(913);
	return STOCK_SEED.filter((r) => r[0] !== 'kangkung').map(([key, unit, stock, min, price, perPortion], i) => {
		const real = key === 'cabaiRawit' ? 3 : stock;
		return {
			id: `BHN-${pad(i + 1, 2)}`,
			key,
			unit,
			stock: real,
			min,
			price,
			perPortion,
			supplier: rng.pick(['Pasar Songgolangit', 'Toko Sumber Rejeki', 'Pak Darmo Tani', 'Bu Lasmi Grosir']),
			updated: iso(dayAt(rng.int(0, 5), 10, 0)),
			state: real <= 0 ? 'habis' : real < min ? 'menipis' : real <= min * 1.25 ? 'pas' : 'aman'
		};
	});
}

// ---------------- Pesanan acara ----------------
export function makeEvents() {
	const rng = createRng(5521);
	const kinds = ['hajatan', 'arisan', 'kantor', 'pengajian', 'ulangtahun', 'reuni'];
	const places = ['Kauman', 'Setono', 'Nologaten', 'Keniten', 'Sukorejo', 'Babadan', 'Jetis', 'Mlarak', 'Ronowijayan', 'Tonatan'];
	const states = ['menunggu', 'dp', 'dp', 'dibakar', 'diantar', 'selesai', 'selesai', 'selesai', 'batal'];
	return Array.from({ length: 28 }, (_, i) => {
		const offset = i - 9;
		const date = new Date(TODAY.getTime() + offset * 2.3 * DAY);
		date.setHours(rng.pick([10, 11, 12, 16, 17, 18, 19]), rng.pick([0, 30]), 0, 0);
		const sticks = rng.pick([100, 150, 200, 250, 300, 400, 500, 800]);
		const total = sticks * 3300 + rng.pick([0, 50000, 100000]);
		let state = offset > 6 ? rng.pick(['menunggu', 'dp']) : offset > 0 ? rng.pick(['dp', 'dp', 'dibakar']) : rng.pick(['selesai', 'selesai', 'selesai', 'batal']);
		if (offset === 0) state = 'dibakar';
		return {
			id: `ACR-${pad(80 + i)}`,
			name: fullName(rng),
			kind: rng.pick(kinds),
			place: `${rng.pick(places)}, Ponorogo`,
			date: iso(date),
			sticks,
			total,
			deposit: state === 'menunggu' ? 0 : Math.round(total * 0.3),
			state,
			phone: `0${rng.pick(['812', '813', '857', '821', '877'])}-${rng.digits(4)}-${rng.digits(4)}`,
			_s: states[i % states.length]
		};
	});
}

// ---------------- Laporan harian (28 hari) ----------------
export function makeDaily() {
	const rng = createRng(3300);
	return Array.from({ length: 28 }, (_, i) => {
		const d = dayAt(i, 12, 0);
		const dow = d.getDay();
		const closed = dow === 2;
		const base = dow === 6 ? 700 : dow === 5 || dow === 0 ? 580 : 430;
		const sticks = closed ? 0 : base + rng.int(-40, 50);
		const revenue = Math.round(sticks * 3500 * 0.96 / 1000) * 1000;
		const purchase = closed ? 0 : Math.round((sticks / 27.5) * 38000 / 1000) * 1000 + rng.int(60, 120) * 1000;
		return {
			id: `LPR-${pad(100 - i)}`,
			date: iso(d),
			week: i < 7 ? 1 : i < 14 ? 2 : i < 21 ? 3 : 4,
			sticks,
			revenue,
			purchase,
			profit: closed ? 0 : revenue - purchase - Math.round(revenue * 0.18),
			dow
		};
	});
}
