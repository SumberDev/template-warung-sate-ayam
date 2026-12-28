import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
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
import { Spark, MATURITY } from '../../lib/charts/kit.jsx';
import { makeSales, TODAY } from '../../lib/data/sate.js';
import { formatRupiah, formatDateTime, formatNumber } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const initial = makeSales();
const empty = () => ({ customer: '', sticks: '10', lontong: '2', sauce: 'kacang', payment: 'tunai', kind: 'dine', total: '35000' });
const same = (iso) => new Date(iso).toDateString() === TODAY.toDateString();

export default function Penjualan() {
	const c = useCrud(initial, empty);
	const [params, setParams] = useSearchParams();
	useEffect(() => {
		if (params.get('baru')) {
			c.openNew();
			setParams({}, { replace: true });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [params]);

	const todayRows = c.rows.filter((r) => same(r.time));
	const revenue = todayRows.reduce((s, r) => s + r.total, 0);
	const sticks = todayRows.reduce((s, r) => s + r.sticks, 0);
	const pay = ['tunai', 'qris', 'transfer'].map((k) => ({ k, v: c.rows.filter((r) => r.payment === k).reduce((s, r) => s + r.total, 0) }));
	const payTotal = pay.reduce((s, p) => s + p.v, 0) || 1;
	const spark = [...c.rows].slice(0, 22).reverse().map((r) => r.total / 1000);

	const autoTotal = () => String(Math.round(Number(c.form.sticks || 0) * 3500 + Number(c.form.lontong || 0) * 4000));
	function save(e) {
		e.preventDefault();
		const n = {};
		if (!(Number(c.form.sticks) > 0)) n.sticks = t('validation.positive');
		if (!(Number(c.form.total) > 0)) n.total = t('validation.positive');
		c.setErrors(n);
		if (Object.keys(n).length) return;
		const patch = { customer: c.form.customer.trim(), sticks: Number(c.form.sticks), lontong: Number(c.form.lontong) || 0, sauce: c.form.sauce, payment: c.form.payment, kind: c.form.kind, total: Number(c.form.total) };
		if (c.editingId) {
			c.setRows((l) => l.map((r) => (r.id === c.editingId ? { ...r, ...patch } : r)));
			toast.success(t('toast.updated'));
		} else {
			c.setRows((l) => [{ id: `TRX-${4201 + l.length - 64}`, time: TODAY.toISOString(), skin: 0, ...patch }, ...l]);
			toast.success(t('toast.created'));
		}
		c.close();
	}

	const columns = [
		{ key: 'id', label: t('jual.col.id'), sortable: true },
		{ key: 'time', label: t('jual.col.time'), sortable: true, hideBelow: 'sm' },
		{ key: 'customer', label: t('jual.col.customer'), sortable: true, hideBelow: 'md' },
		{ key: 'sticks', label: t('jual.col.sticks'), sortable: true, align: 'right' },
		{ key: 'lontong', label: t('jual.col.lontong'), align: 'right', hideBelow: 'lg' },
		{ key: 'sauce', label: t('jual.col.sauce'), hideBelow: 'lg' },
		{ key: 'payment', label: t('jual.col.payment'), hideBelow: 'md' },
		{ key: 'total', label: t('jual.col.total'), sortable: true, align: 'right' }
	];
	const rows = c.rows.filter((r) => !c.filter || r.payment === c.filter);

	return (
		<>
			<title>{`${t('nav.penjualan')} · ${t('brand.name')}`}</title>
			<PageHeader
				label={t('jual.label')}
				title={t('nav.penjualan')}
				actions={
					<Button onClick={c.openNew} data-testid="open-modal">
						<Plus className="size-4" aria-hidden="true" />
						{t('jual.add')}
					</Button>
				}
			/>
			<div className="mb-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3">
				<Indicator label={t('jual.ind.revenue')} value={formatRupiah(revenue)} sub={t('jual.ind.trx', { n: todayRows.length })}>
					<Spark data={spark} height={48} />
				</Indicator>
				<Indicator label={t('jual.ind.sticks')} value={formatNumber(sticks, i18n.intl)} sub={t('jual.ind.per10', { n: Math.round(sticks / 10) })}>
					<div className="mt-1 h-3 w-full bg-surface-2">
						<div className="h-full" style={{ width: `${Math.min(100, (sticks / 600) * 100)}%`, background: 'var(--h3)' }} />
					</div>
					<p className="mt-1 text-xs font-semibold text-muted">{t('jual.ind.goal')}</p>
				</Indicator>
				<Indicator label={t('jual.ind.pay')} value={`${Math.round((pay[1].v / payTotal) * 100)}% QRIS`}>
					<div className="flex h-5 w-full" role="img" aria-label={t('jual.ind.payChart')}>
						{pay.map((p, i) => (
							<span key={p.k} className="h-full" style={{ width: `${(p.v / payTotal) * 100}%`, background: MATURITY[i + 1] }} title={`${t(`pay.${p.k}`)} ${Math.round((p.v / payTotal) * 100)}%`} />
						))}
					</div>
					<p className="mt-2 flex flex-wrap gap-x-3 text-xs font-semibold text-muted">
						{pay.map((p, i) => (
							<span key={p.k} className="inline-flex items-center gap-1.5">
								<span className="size-2.5" style={{ background: MATURITY[i + 1] }} />
								{t(`pay.${p.k}`)}
							</span>
						))}
					</p>
				</Indicator>
			</div>
			<DataTable
				rows={rows.map((r) => ({ ...r, customerName: r.customer || t('jual.walkin') }))}
				columns={columns}
				searchKeys={['id', 'customerName']}
				pageSize={8}
				toolbar={<Select aria-label={t('jual.col.payment')} value={c.filter} onChange={(e) => c.setFilter(e.target.value)} options={[{ value: '', label: t('table.allPay') }, ...['tunai', 'qris', 'transfer'].map((k) => ({ value: k, label: t(`pay.${k}`) }))]} />}
				cell={(r, col) => {
					switch (col.key) {
						case 'id':
							return <span className="num text-xs font-extrabold text-primary-ink">{r.id}</span>;
						case 'time':
							return <span className="num text-muted">{formatDateTime(r.time, i18n.intl)}</span>;
						case 'customer':
							return r.customerName;
						case 'sticks':
							return <span className="num font-bold">{r.sticks}</span>;
						case 'lontong':
							return <span className="num">{r.lontong}</span>;
						case 'sauce':
							return <Badge tone="neutral">{t(`sauce.${r.sauce}`)}</Badge>;
						case 'payment':
							return t(`pay.${r.payment}`);
						case 'total':
							return <span className="num font-extrabold">{formatRupiah(r.total)}</span>;
						default:
							return r[col.key];
					}
				}}
				actions={(r) => (
					<>
						<button type="button" className="inline-grid size-11 place-items-center hover:bg-surface-2" aria-label={t('table.editRow', { id: r.id })} onClick={() => c.openEdit(r, (x) => ({ customer: x.customer, sticks: String(x.sticks), lontong: String(x.lontong), sauce: x.sauce, payment: x.payment, kind: x.kind, total: String(x.total) }))}>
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
				title={c.editingId ? t('jual.edit') : t('jual.add')}
				footer={
					<>
						<Button variant="ghost" onClick={c.close}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="jual-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="jual-form" onSubmit={save} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<Input className="sm:col-span-2" label={t('jual.col.customer')} placeholder={t('jual.walkin')} {...c.field('customer')} />
					<Input label={t('jual.col.sticks')} type="number" min="1" inputMode="numeric" error={c.errors.sticks} {...c.field('sticks')} />
					<Input label={t('jual.col.lontong')} type="number" min="0" inputMode="numeric" {...c.field('lontong')} />
					<Select label={t('jual.col.sauce')} options={['kacang', 'kecap'].map((k) => ({ value: k, label: t(`sauce.${k}`) }))} {...c.field('sauce')} />
					<Select label={t('jual.col.payment')} options={['tunai', 'qris', 'transfer'].map((k) => ({ value: k, label: t(`pay.${k}`) }))} {...c.field('payment')} />
					<Select label={t('jual.col.kind')} options={['dine', 'bungkus', 'antar'].map((k) => ({ value: k, label: t(`kind.${k}`) }))} {...c.field('kind')} />
					<Input label={t('jual.col.total')} type="number" min="0" step="500" inputMode="numeric" error={c.errors.total} hint={t('jual.autoHint', { v: formatRupiah(Number(autoTotal())) })} {...c.field('total')} />
				</form>
			</Modal>
			<ConfirmDelete crud={c} />
		</>
	);
}
