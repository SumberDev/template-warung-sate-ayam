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
import { MiniBars, Spark, StickBar } from '../../lib/charts/kit.jsx';
import { makeProduction } from '../../lib/data/sate.js';
import { formatDate, formatNumber } from '../../lib/utils/format.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const initial = makeProduction();
const CREW = ['Pak Gempol', 'Mas Wahyu', 'Bu Sri', 'Mas Tejo'];
const empty = () => ({ date: '2026-12-28', chickenKg: '20', sticks: '550', skinKg: '2', liverKg: '1.2', freezer: '0', crew: CREW[0], state: 'berjalan' });

export default function Tusukan() {
	const c = useCrud(initial, empty);
	const last14 = initial.slice(0, 14).reverse();
	const today = initial[0];

	function save(e) {
		e.preventDefault();
		const n = {};
		if (!(Number(c.form.chickenKg) >= 0) || c.form.chickenKg === '') n.chickenKg = t('validation.positive');
		if (!(Number(c.form.sticks) >= 0) || c.form.sticks === '') n.sticks = t('validation.positive');
		if (!c.form.date) n.date = t('validation.required');
		c.setErrors(n);
		if (Object.keys(n).length) return;
		const patch = {
			date: new Date(`${c.form.date}T14:00:00+07:00`).toISOString(),
			chickenKg: Number(c.form.chickenKg),
			sticks: Number(c.form.sticks),
			skinKg: Number(c.form.skinKg) || 0,
			liverKg: Number(c.form.liverKg) || 0,
			freezer: Number(c.form.freezer) || 0,
			crew: c.form.crew,
			state: c.form.state
		};
		if (c.editingId) {
			c.setRows((l) => l.map((r) => (r.id === c.editingId ? { ...r, ...patch } : r)));
			toast.success(t('toast.updated'));
		} else {
			c.setRows((l) => [{ id: `PRD-${301 + l.length - 30}`, ...patch }, ...l]);
			toast.success(t('toast.created'));
		}
		c.close();
	}

	const columns = [
		{ key: 'date', label: t('tusuk.col.date'), sortable: true },
		{ key: 'chickenKg', label: t('tusuk.col.kg'), sortable: true, align: 'right' },
		{ key: 'sticks', label: t('tusuk.col.sticks'), sortable: true, align: 'right' },
		{ key: 'skinKg', label: t('tusuk.col.skin'), align: 'right', hideBelow: 'md' },
		{ key: 'liverKg', label: t('tusuk.col.liver'), align: 'right', hideBelow: 'md' },
		{ key: 'freezer', label: t('tusuk.col.freezer'), sortable: true, align: 'right', hideBelow: 'sm' },
		{ key: 'crew', label: t('tusuk.col.crew'), hideBelow: 'lg' },
		{ key: 'state', label: t('tusuk.col.state'), sortable: true }
	];
	const rows = c.rows.filter((r) => !c.filter || r.state === c.filter);

	return (
		<>
			<title>{`${t('nav.tusukan')} · ${t('brand.name')}`}</title>
			<PageHeader
				label={t('tusuk.label')}
				title={t('nav.tusukan')}
				actions={
					<Button onClick={c.openNew} data-testid="open-modal">
						<Plus className="size-4" aria-hidden="true" />
						{t('tusuk.add')}
					</Button>
				}
			/>
			<div className="mb-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3">
				<Indicator label={t('tusuk.ind.sticks')} value={formatNumber(today.sticks, i18n.intl)} sub={t('tusuk.ind.today')}>
					<MiniBars data={last14.map((r) => r.sticks)} labels={last14.map((r) => formatDate(r.date, 'short', i18n.intl))} hi={13} label={t('tusuk.ind.sticksChart')} fmt={(v) => t('dash.sticksN', { n: v })} height={48} />
				</Indicator>
				<Indicator label={t('tusuk.ind.kg')} value={`${today.chickenKg} kg`} sub={t('tusuk.ind.perKg')}>
					<Spark data={last14.map((r) => r.chickenKg)} height={48} />
				</Indicator>
				<Indicator label={t('tusuk.ind.freezer')} value={t('dash.sticksN', { n: today.freezer })} sub={t('tusuk.ind.cap')}>
					<StickBar value={today.freezer / 120} total={20} className="mt-5" />
				</Indicator>
			</div>
			<DataTable
				rows={rows}
				columns={columns}
				searchKeys={['id', 'crew']}
				pageSize={8}
				searchPlaceholder={t('table.search')}
				toolbar={<Select aria-label={t('table.filterState')} value={c.filter ?? ''} onChange={(e) => c.setFilter(e.target.value)} options={[{ value: '', label: t('table.allStates') }, ...['berjalan', 'selesai', 'sisa', 'libur'].map((s) => ({ value: s, label: t(`status.${s}`) }))]} />}
				cell={(r, col) => {
					switch (col.key) {
						case 'date':
							return <span className="font-semibold">{formatDate(r.date, 'medium', i18n.intl)}</span>;
						case 'chickenKg':
							return <span className="num">{r.chickenKg} {t('unit.kg')}</span>;
						case 'sticks':
						case 'freezer':
							return <span className="num font-bold">{formatNumber(r[col.key], i18n.intl)}</span>;
						case 'skinKg':
						case 'liverKg':
							return <span className="num text-muted">{r[col.key]} {t('unit.kg')}</span>;
						case 'state':
							return <Badge tone={STATUS_TONE[r.state]}>{t(`status.${r.state}`)}</Badge>;
						default:
							return r[col.key];
					}
				}}
				actions={(r) => (
					<>
						<button type="button" className="inline-grid size-11 place-items-center hover:bg-surface-2" aria-label={t('table.editRow', { id: r.id })} onClick={() => c.openEdit(r, (x) => ({ date: x.date.slice(0, 10), chickenKg: String(x.chickenKg), sticks: String(x.sticks), skinKg: String(x.skinKg), liverKg: String(x.liverKg), freezer: String(x.freezer), crew: x.crew, state: x.state }))}>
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
				title={c.editingId ? t('tusuk.edit') : t('tusuk.add')}
				footer={
					<>
						<Button variant="ghost" onClick={c.close}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="tusuk-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="tusuk-form" onSubmit={save} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<Input label={t('tusuk.col.date')} type="date" required error={c.errors.date} {...c.field('date')} />
					<Select label={t('tusuk.col.crew')} options={CREW.map((x) => ({ value: x, label: x }))} {...c.field('crew')} />
					<Input label={t('tusuk.col.kg')} type="number" step="0.5" min="0" inputMode="decimal" error={c.errors.chickenKg} {...c.field('chickenKg')} />
					<Input label={t('tusuk.col.sticks')} type="number" min="0" inputMode="numeric" error={c.errors.sticks} {...c.field('sticks')} />
					<Input label={t('tusuk.col.skin')} type="number" step="0.1" min="0" inputMode="decimal" {...c.field('skinKg')} />
					<Input label={t('tusuk.col.liver')} type="number" step="0.1" min="0" inputMode="decimal" {...c.field('liverKg')} />
					<Input label={t('tusuk.col.freezer')} type="number" min="0" inputMode="numeric" {...c.field('freezer')} />
					<Select label={t('tusuk.col.state')} options={['berjalan', 'selesai', 'sisa', 'libur'].map((s) => ({ value: s, label: t(`status.${s}`) }))} {...c.field('state')} />
				</form>
			</Modal>
			<ConfirmDelete crud={c} />
		</>
	);
}
