import { Pencil, Trash2, Plus } from 'lucide-react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import DataTable from '../../lib/components/DataTable.jsx';
import Badge from '../../lib/components/Badge.jsx';
import Button from '../../lib/components/Button.jsx';
import Modal from '../../lib/components/Modal.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Indicator from '../../lib/ui/Indicator.jsx';
import ConfirmDelete from '../../lib/ui/ConfirmDelete.jsx';
import { useCrud } from '../../lib/ui/useCrud.js';
import { MiniBars, StickBar } from '../../lib/charts/kit.jsx';
import { makeEvents, TODAY } from '../../lib/data/sate.js';
import { formatRupiah, formatRupiahShort, formatDateTime, formatDate, formatNumber } from '../../lib/utils/format.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const initial = makeEvents();
const KINDS = ['hajatan', 'arisan', 'kantor', 'pengajian', 'ulangtahun', 'reuni'];
const STATES = ['menunggu', 'dp', 'dibakar', 'diantar', 'selesai', 'batal'];
const empty = () => ({ name: '', kind: 'hajatan', place: '', date: '2026-12-31', time: '17:00', sticks: '200', deposit: '', state: 'menunggu', phone: '' });
const DAY = 86400000;

export default function PesananAcara() {
	const c = useCrud(initial, empty);
	const upcoming = c.rows.filter((r) => new Date(r.date) > TODAY && r.state !== 'batal');
	const days = Array.from({ length: 14 }, (_, i) => {
		const d0 = new Date(TODAY.getTime() + i * DAY).toDateString();
		return upcoming.filter((r) => new Date(r.date).toDateString() === d0).reduce((s, r) => s + r.sticks, 0);
	});
	const totalDue = upcoming.reduce((s, r) => s + r.total, 0);
	const totalDp = upcoming.reduce((s, r) => s + r.deposit, 0);
	const next = [...upcoming].sort((a, b) => new Date(a.date) - new Date(b.date))[0];

	function save(e) {
		e.preventDefault();
		const n = {};
		if (c.form.name.trim().length < 2) n.name = t('validation.name');
		if (!c.form.date) n.date = t('validation.required');
		if (!(Number(c.form.sticks) >= 100)) n.sticks = t('event.minError');
		if (c.form.place.trim().length < 3) n.place = t('validation.required');
		c.setErrors(n);
		if (Object.keys(n).length) return;
		const sticks = Number(c.form.sticks);
		const total = sticks * 3300;
		const patch = { name: c.form.name.trim(), kind: c.form.kind, place: c.form.place.trim(), date: new Date(`${c.form.date}T${c.form.time}:00+07:00`).toISOString(), sticks, total, deposit: Number(c.form.deposit) || 0, state: c.form.state, phone: c.form.phone };
		if (c.editingId) {
			c.setRows((l) => l.map((r) => (r.id === c.editingId ? { ...r, ...patch } : r)));
			toast.success(t('toast.updated'));
		} else {
			c.setRows((l) => [{ id: `ACR-${String(108 + l.length - 28)}`, ...patch }, ...l]);
			toast.success(t('toast.created'));
		}
		c.close();
	}

	const columns = [
		{ key: 'id', label: t('acara.col.id'), sortable: true, hideBelow: 'md' },
		{ key: 'name', label: t('acara.col.name'), sortable: true },
		{ key: 'date', label: t('acara.col.date'), sortable: true },
		{ key: 'sticks', label: t('acara.col.sticks'), sortable: true, align: 'right' },
		{ key: 'total', label: t('acara.col.total'), sortable: true, align: 'right', hideBelow: 'md' },
		{ key: 'deposit', label: t('acara.col.dp'), sortable: true, align: 'right', hideBelow: 'lg' },
		{ key: 'state', label: t('acara.col.state'), sortable: true }
	];
	const rows = c.rows.filter((r) => !c.filter || r.state === c.filter);

	return (
		<>
			<title>{`${t('nav.acara')} · ${t('brand.name')}`}</title>
			<PageHeader
				label={t('acara.label')}
				title={t('nav.acara')}
				actions={
					<Button onClick={c.openNew} data-testid="open-modal">
						<Plus className="size-4" aria-hidden="true" />
						{t('acara.add')}
					</Button>
				}
			/>
			<div className="mb-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3">
				<Indicator label={t('acara.ind.cal')} value={t('dash.sticksN', { n: formatNumber(days.reduce((a, b) => a + b, 0), i18n.intl) })} sub={t('acara.ind.days')}>
					<MiniBars data={days} labels={days.map((_, i) => formatDate(new Date(TODAY.getTime() + i * DAY), 'medium', i18n.intl))} height={48} label={t('acara.ind.calChart')} fmt={(v) => t('dash.sticksN', { n: v })} />
				</Indicator>
				<Indicator label={t('acara.ind.dp')} value={formatRupiahShort(totalDp, i18n.intl)} sub={t('acara.ind.of', { v: formatRupiahShort(totalDue, i18n.intl) })}>
					<StickBar value={totalDp / Math.max(1, totalDue)} total={20} className="mt-5" />
				</Indicator>
				<Indicator label={t('acara.ind.next')} value={next ? next.name : t('acara.ind.none')} sub="">
					{next && (
						<p className="num text-sm font-semibold text-muted">
							{formatDateTime(next.date, i18n.intl)} · {t('dash.sticksN', { n: next.sticks })}
						</p>
					)}
				</Indicator>
			</div>
			<DataTable
				rows={rows}
				columns={columns}
				searchKeys={['id', 'name', 'place']}
				pageSize={8}
				toolbar={<Select aria-label={t('acara.col.state')} value={c.filter} onChange={(e) => c.setFilter(e.target.value)} options={[{ value: '', label: t('table.allStates') }, ...STATES.map((s) => ({ value: s, label: t(`status.${s}`) }))]} />}
				cell={(r, col) => {
					switch (col.key) {
						case 'id':
							return <span className="num text-xs font-extrabold text-primary-ink">{r.id}</span>;
						case 'name':
							return (
								<>
									<span className="block font-bold">{r.name}</span>
									<span className="block text-xs text-muted">
										{t(`kindEvent.${r.kind}`)} · {r.place}
									</span>
								</>
							);
						case 'date':
							return <span className="num">{formatDateTime(r.date, i18n.intl)}</span>;
						case 'sticks':
							return <span className="num font-bold">{formatNumber(r.sticks, i18n.intl)}</span>;
						case 'total':
							return <span className="num">{formatRupiah(r.total)}</span>;
						case 'deposit':
							return <span className="num text-muted">{formatRupiah(r.deposit)}</span>;
						case 'state':
							return <Badge tone={STATUS_TONE[r.state]}>{t(`status.${r.state}`)}</Badge>;
						default:
							return r[col.key];
					}
				}}
				actions={(r) => (
					<>
						<button type="button" className="inline-grid size-11 place-items-center hover:bg-surface-2" aria-label={t('table.editRow', { id: r.id })} onClick={() => c.openEdit(r, (x) => ({ name: x.name, kind: x.kind, place: x.place, date: x.date.slice(0, 10), time: '17:00', sticks: String(x.sticks), deposit: String(x.deposit), state: x.state, phone: x.phone }))}>
							<Pencil className="size-4" aria-hidden="true" />
						</button>
						<button type="button" className="inline-grid size-11 place-items-center text-bad hover:bg-surface-2" aria-label={t('table.deleteRow', { id: r.id })} onClick={() => c.setConfirmId(r.id)}>
							<Trash2 className="size-4" aria-hidden="true" />
						</button>
					</>
				)}
			/>
			<Modal
				open={c.open}
				onClose={c.close}
				title={c.editingId ? t('acara.edit') : t('acara.add')}
				footer={
					<>
						<Button variant="ghost" onClick={c.close}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="acara-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="acara-form" onSubmit={save} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<Input label={t('acara.col.name')} required error={c.errors.name} {...c.field('name')} />
					<Input label={t('form.phone')} type="tel" inputMode="tel" placeholder={t('form.phonePlaceholder')} {...c.field('phone')} />
					<Select label={t('acara.kind')} options={KINDS.map((k) => ({ value: k, label: t(`kindEvent.${k}`) }))} {...c.field('kind')} />
					<Input label={t('acara.place')} error={c.errors.place} {...c.field('place')} />
					<Input label={t('acara.col.date')} type="date" error={c.errors.date} {...c.field('date')} />
					<Input label={t('acara.time')} type="time" {...c.field('time')} />
					<Input label={t('acara.col.sticks')} type="number" min="100" step="50" inputMode="numeric" error={c.errors.sticks} {...c.field('sticks')} />
					<Input label={t('acara.col.dp')} type="number" min="0" step="10000" inputMode="numeric" {...c.field('deposit')} />
					<Select className="sm:col-span-2" label={t('acara.col.state')} options={STATES.map((s) => ({ value: s, label: t(`status.${s}`) }))} {...c.field('state')} />
				</form>
			</Modal>
			<ConfirmDelete crud={c} />
		</>
	);
}
