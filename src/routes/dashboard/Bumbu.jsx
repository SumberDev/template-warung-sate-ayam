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
import { StickBar, HBars } from '../../lib/charts/kit.jsx';
import { makeStock } from '../../lib/data/sate.js';
import { formatRupiah, formatNumber } from '../../lib/utils/format.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const initial = makeStock();
const empty = () => ({ label: '', unit: 'kg', stock: '', min: '', price: '', perPortion: '0', supplier: 'Pasar Songgolangit' });
const stateOf = (stock, min) => (stock <= 0 ? 'habis' : stock < min ? 'menipis' : stock <= min * 1.25 ? 'pas' : 'aman');
const UNITS = ['kg', 'liter', 'karung', 'ikat', 'pak', 'bal'];
const SUPPLIERS = ['Pasar Songgolangit', 'Toko Sumber Rejeki', 'Pak Darmo Tani', 'Bu Lasmi Grosir'];

export default function Bumbu() {
	const c = useCrud(initial, empty);
	const nameOf = (r) => r.label || t(`stock.${r.key}`);
	const low = c.rows.filter((r) => r.state === 'menipis' || r.state === 'habis');
	const kacang = c.rows.find((r) => r.key === 'kacang');
	const arang = c.rows.find((r) => r.key === 'arang');
	const portions = kacang ? Math.round((kacang.stock * 1000) / kacang.perPortion) : 0;
	const tightest = [...c.rows]
		.filter((r) => r.min > 0)
		.sort((a, b) => a.stock / a.min - b.stock / b.min)
		.slice(0, 4)
		.map((r) => ({ label: nameOf(r), value: Math.round((r.stock / r.min) * 100) }));

	function save(e) {
		e.preventDefault();
		const n = {};
		if (c.editingId === null && c.form.label.trim().length < 2) n.label = t('validation.required');
		if (c.form.stock === '' || !(Number(c.form.stock) >= 0)) n.stock = t('validation.positive');
		if (c.form.min === '' || !(Number(c.form.min) >= 0)) n.min = t('validation.positive');
		if (c.form.price === '' || !(Number(c.form.price) >= 0)) n.price = t('validation.positive');
		c.setErrors(n);
		if (Object.keys(n).length) return;
		const stock = Number(c.form.stock);
		const min = Number(c.form.min);
		const patch = { unit: c.form.unit, stock, min, price: Number(c.form.price), perPortion: Number(c.form.perPortion) || 0, supplier: c.form.supplier, state: stateOf(stock, min), updated: new Date('2026-12-28T19:10:00+07:00').toISOString() };
		if (c.editingId) {
			c.setRows((l) => l.map((r) => (r.id === c.editingId ? { ...r, ...patch } : r)));
			toast.success(t('toast.updated'));
		} else {
			c.setRows((l) => [{ id: `BHN-${String(l.length + 1).padStart(2, '0')}`, key: 'custom', label: c.form.label.trim(), ...patch }, ...l]);
			toast.success(t('toast.created'));
		}
		c.close();
	}

	const columns = [
		{ key: 'name', label: t('bumbu.col.name'), sortable: true },
		{ key: 'stock', label: t('bumbu.col.stock'), sortable: true, align: 'right' },
		{ key: 'level', label: t('bumbu.col.level'), hideBelow: 'md' },
		{ key: 'perPortion', label: t('bumbu.col.portion'), sortable: true, align: 'right', hideBelow: 'lg' },
		{ key: 'price', label: t('bumbu.col.price'), sortable: true, align: 'right', hideBelow: 'sm' },
		{ key: 'supplier', label: t('bumbu.col.supplier'), hideBelow: 'lg' },
		{ key: 'state', label: t('bumbu.col.state'), sortable: true }
	];
	const rows = c.rows.filter((r) => !c.filter || r.state === c.filter).map((r) => ({ ...r, name: nameOf(r) }));

	return (
		<>
			<title>{`${t('nav.bumbu')} · ${t('brand.name')}`}</title>
			<PageHeader
				label={t('bumbu.label')}
				title={t('nav.bumbu')}
				actions={
					<Button onClick={c.openNew} data-testid="open-modal">
						<Plus className="size-4" aria-hidden="true" />
						{t('bumbu.add')}
					</Button>
				}
			/>
			<div className="mb-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3">
				<Indicator label={t('bumbu.ind.low')} value={t('bumbu.ind.lowN', { n: low.length })} sub={t('bumbu.ind.of', { n: c.rows.length })}>
					<StickBar value={low.length / Math.max(1, c.rows.length)} total={20} color="var(--h3)" className="mt-5" />
				</Indicator>
				<Indicator label={t('bumbu.ind.portions')} value={formatNumber(portions, i18n.intl)} sub={t('bumbu.ind.portionsSub')}>
					<p className="mt-4 text-xs font-semibold text-muted">{t('bumbu.ind.arang', { n: arang?.stock ?? 0 })}</p>
				</Indicator>
				<Indicator label={t('bumbu.ind.tight')} value="" sub="">
					<HBars data={tightest} fmt={(v) => `${v}%`} />
				</Indicator>
			</div>
			<DataTable
				rows={rows}
				columns={columns}
				searchKeys={['name', 'supplier', 'id']}
				pageSize={9}
				toolbar={<Select aria-label={t('bumbu.col.state')} value={c.filter} onChange={(e) => c.setFilter(e.target.value)} options={[{ value: '', label: t('table.allStates') }, ...['aman', 'pas', 'menipis', 'habis'].map((s) => ({ value: s, label: t(`status.${s}`) }))]} />}
				cell={(r, col) => {
					switch (col.key) {
						case 'name':
							return <span className="font-bold">{r.name}</span>;
						case 'stock':
							return (
								<span className="num font-bold">
									{formatNumber(r.stock, i18n.intl)} <span className="font-medium text-muted">{t(`unit.${r.unit}`)}</span>
								</span>
							);
						case 'level':
							return r.min > 0 ? <StickBar value={Math.min(1, r.stock / (r.min * 2))} total={10} className="w-28" color={r.state === 'menipis' || r.state === 'habis' ? 'var(--h3)' : 'var(--ink)'} /> : <span className="text-muted">{t('bumbu.noMin')}</span>;
						case 'perPortion':
							return <span className="num">{r.perPortion ? `${r.perPortion} g` : t('bumbu.none')}</span>;
						case 'price':
							return <span className="num">{formatRupiah(r.price)}</span>;
						case 'state':
							return <Badge tone={STATUS_TONE[r.state]}>{t(`status.${r.state}`)}</Badge>;
						default:
							return r[col.key];
					}
				}}
				actions={(r) => (
					<>
						<button type="button" className="inline-grid size-11 place-items-center hover:bg-surface-2" aria-label={t('table.editRow', { id: r.name })} onClick={() => c.openEdit(r, (x) => ({ label: x.label ?? '', unit: x.unit, stock: String(x.stock), min: String(x.min), price: String(x.price), perPortion: String(x.perPortion), supplier: x.supplier }))}>
							<Pencil className="size-4" aria-hidden="true" />
						</button>
						<button type="button" className="inline-grid size-11 place-items-center text-bad hover:bg-surface-2" aria-label={t('table.deleteRow', { id: r.name })} onClick={() => c.setConfirmId(r.id)}>
							<Trash2 className="size-4" aria-hidden="true" />
						</button>
					</>
				)}
			/>
			<Modal
				open={c.open}
				onClose={c.close}
				title={c.editingId ? t('bumbu.edit') : t('bumbu.add')}
				footer={
					<>
						<Button variant="ghost" onClick={c.close}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="bumbu-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="bumbu-form" onSubmit={save} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					{!c.editingId && <Input className="sm:col-span-2" label={t('bumbu.col.name')} error={c.errors.label} required {...c.field('label')} />}
					<Input label={t('bumbu.col.stock')} type="number" min="0" step="0.5" inputMode="decimal" error={c.errors.stock} {...c.field('stock')} />
					<Select label={t('bumbu.unit')} options={UNITS.map((u) => ({ value: u, label: t(`unit.${u}`) }))} {...c.field('unit')} />
					<Input label={t('bumbu.min')} type="number" min="0" step="0.5" inputMode="decimal" error={c.errors.min} {...c.field('min')} />
					<Input label={t('bumbu.col.price')} type="number" min="0" step="500" inputMode="numeric" error={c.errors.price} {...c.field('price')} />
					<Input label={t('bumbu.col.portion')} type="number" min="0" inputMode="numeric" {...c.field('perPortion')} />
					<Select label={t('bumbu.col.supplier')} options={SUPPLIERS.map((s) => ({ value: s, label: s }))} {...c.field('supplier')} />
				</form>
			</Modal>
			<ConfirmDelete crud={c} />
		</>
	);
}
