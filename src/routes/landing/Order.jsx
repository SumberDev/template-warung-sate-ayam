/** Baki pesanan (lengket) + modal pesan demo + modal pesanan acara. */
import { useState } from 'react';
import { ShoppingBasket, Minus, Plus } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import Modal from '../../lib/components/Modal.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Textarea from '../../lib/components/Textarea.jsx';
import { MENU, PICKUP_SLOTS } from '../../lib/data/sate.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';

const ALL = Object.values(MENU).flat();
const phoneOk = (v) => /^08\d{8,11}$/.test(v.replace(/[\s-]/g, ''));

export function trayStats(tray) {
	let items = 0;
	let sticks = 0;
	let total = 0;
	for (const [id, q] of Object.entries(tray)) {
		const it = ALL.find((x) => x.id === id);
		if (!it || q <= 0) continue;
		items += q;
		sticks += it.sticks * q;
		total += it.price * q;
	}
	return { items, sticks, total };
}

export function Tray({ tray, onOpen }) {
	const s = trayStats(tray);
	if (s.items === 0) return null;
	return (
		<div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 p-3 sm:p-5">
			<div className="frame pointer-events-auto mx-auto flex max-w-xl items-center gap-3 p-3 pl-4 [--cut:12px] [--frame-fill:var(--page)] sm:mr-0 sm:ml-auto">
				<ShoppingBasket className="size-6 shrink-0 text-primary-ink" aria-hidden="true" />
				<div className="min-w-0 flex-1">
					<p className="label text-muted">{t('order.tray')}</p>
					<p className="num truncate text-sm font-bold">{t('order.trayLine', { items: s.items, sticks: s.sticks, total: formatRupiah(s.total) })}</p>
				</div>
				<Button onClick={onOpen} size="sm" data-testid="open-order">
					{t('order.open')}
				</Button>
			</div>
		</div>
	);
}

export function OrderModal({ open, onClose, tray, add, clear }) {
	const [form, setForm] = useState({ name: '', phone: '', slot: PICKUP_SLOTS[2], doneness: 'matang', sauce: 'kacang', note: '' });
	const [errors, setErrors] = useState(/** @type {Record<string,string>} */ ({}));
	const [loading, setLoading] = useState(false);
	const s = trayStats(tray);
	const rows = ALL.filter((it) => (tray[it.id] ?? 0) > 0);
	const f = (k) => ({ value: form[k], onChange: (e) => setForm((o) => ({ ...o, [k]: e.target.value })) });

	async function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 2) next.name = t('validation.name');
		if (!phoneOk(form.phone)) next.phone = t('validation.phone');
		if (s.items === 0) next.items = t('order.emptyError');
		setErrors(next);
		if (Object.keys(next).length) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 500));
		setLoading(false);
		toast.success(t('order.success', { slot: form.slot }));
		clear();
		onClose();
	}

	return (
		<Modal
			open={open}
			onClose={onClose}
			title={t('order.title')}
			description={t('order.demoNote')}
			footer={
				<>
					<Button variant="ghost" onClick={onClose}>
						{t('action.cancel')}
					</Button>
					<Button type="submit" form="order-form" loading={loading}>
						{t('order.submit')}
					</Button>
				</>
			}
		>
			<form id="order-form" onSubmit={submit} noValidate className="grid grid-cols-1 gap-4">
				<ul className="grid grid-cols-1 border-t-2 border-ink" aria-label={t('order.tray')}>
					{rows.length === 0 && <li className="py-4 text-sm text-muted">{t('order.empty')}</li>}
					{rows.map((it) => (
						<li key={it.id} className="flex items-center gap-2 border-b border-line py-2">
							<span className="min-w-0 flex-1 text-sm font-semibold">{t(`menu.items.${it.id}.name`)}</span>
							<button type="button" className="grid size-10 place-items-center hover:bg-surface-2" aria-label={t('landing.menu.less', { name: t(`menu.items.${it.id}.name`) })} onClick={() => add(it.id, -1)}>
								<Minus className="size-4" aria-hidden="true" />
							</button>
							<span className="num w-5 text-center font-extrabold">{tray[it.id]}</span>
							<button type="button" className="grid size-10 place-items-center hover:bg-surface-2" aria-label={t('landing.menu.more', { name: t(`menu.items.${it.id}.name`) })} onClick={() => add(it.id, 1)}>
								<Plus className="size-4" aria-hidden="true" />
							</button>
							<span className="num w-24 text-right text-sm font-bold">{formatRupiah(it.price * tray[it.id])}</span>
						</li>
					))}
				</ul>
				{errors.items && <p className="text-xs font-semibold text-bad">{errors.items}</p>}
				<p className="num flex justify-between font-display text-lg font-extrabold">
					<span>{t('order.total')}</span>
					<span>{formatRupiah(s.total)}</span>
				</p>
				<Input label={t('form.name')} autoComplete="name" required error={errors.name} {...f('name')} />
				<Input label={t('form.phone')} type="tel" inputMode="tel" placeholder={t('form.phonePlaceholder')} autoComplete="tel" required error={errors.phone} {...f('phone')} />
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
					<Select label={t('order.slot')} options={PICKUP_SLOTS.map((v) => ({ value: v, label: v }))} {...f('slot')} />
					<Select label={t('order.doneness')} options={[{ value: 'matang', label: t('order.opt.matang') }, { value: 'gosong', label: t('order.opt.gosong') }]} {...f('doneness')} />
					<Select label={t('order.sauce')} options={[{ value: 'kacang', label: t('order.opt.kacang') }, { value: 'kecap', label: t('order.opt.kecap') }]} {...f('sauce')} />
				</div>
				<Textarea label={t('form.note')} rows={2} placeholder={t('order.notePh')} {...f('note')} />
			</form>
		</Modal>
	);
}

export function EventModal({ open, onClose }) {
	const [form, setForm] = useState({ name: '', phone: '', date: '', sticks: '200', note: '' });
	const [errors, setErrors] = useState(/** @type {Record<string,string>} */ ({}));
	const f = (k) => ({ value: form[k], onChange: (e) => setForm((o) => ({ ...o, [k]: e.target.value })) });
	function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 2) next.name = t('validation.name');
		if (!phoneOk(form.phone)) next.phone = t('validation.phone');
		if (!form.date) next.date = t('validation.required');
		if (!(Number(form.sticks) >= 100)) next.sticks = t('event.minError');
		setErrors(next);
		if (Object.keys(next).length) return;
		toast.success(t('event.success'));
		onClose();
	}
	return (
		<Modal
			open={open}
			onClose={onClose}
			title={t('event.title')}
			description={t('order.demoNote')}
			footer={
				<>
					<Button variant="ghost" onClick={onClose}>
						{t('action.cancel')}
					</Button>
					<Button type="submit" form="event-form">
						{t('event.submit')}
					</Button>
				</>
			}
		>
			<form id="event-form" onSubmit={submit} noValidate className="grid grid-cols-1 gap-4">
				<Input label={t('form.name')} autoComplete="name" required error={errors.name} {...f('name')} />
				<Input label={t('form.phone')} type="tel" inputMode="tel" placeholder={t('form.phonePlaceholder')} required error={errors.phone} {...f('phone')} />
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<Input label={t('event.date')} type="date" required error={errors.date} {...f('date')} />
					<Input label={t('event.sticks')} type="number" min="100" step="50" inputMode="numeric" required error={errors.sticks} hint={t('event.sticksHint')} {...f('sticks')} />
				</div>
				<Textarea label={t('form.note')} rows={3} placeholder={t('event.notePh')} {...f('note')} />
			</form>
		</Modal>
	);
}
