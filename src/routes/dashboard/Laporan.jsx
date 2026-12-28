import { Plus, Download } from 'lucide-react';
import { useState } from 'react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import DataTable from '../../lib/components/DataTable.jsx';
import Badge from '../../lib/components/Badge.jsx';
import Button from '../../lib/components/Button.jsx';
import Modal from '../../lib/components/Modal.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Card from '../../lib/components/Card.jsx';
import Indicator from '../../lib/ui/Indicator.jsx';
import { MiniBars, Spark, AreaCompare } from '../../lib/charts/kit.jsx';
import { makeDaily } from '../../lib/data/sate.js';
import { formatRupiah, formatRupiahShort, formatDate, formatNumber } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const initial = makeDaily();
const DOW = ['min', 'sen', 'sel', 'rab', 'kam', 'jum', 'sab'];

export default function Laporan() {
	const [week, setWeek] = useState('1');
	const [open, setOpen] = useState(false);
	const [note, setNote] = useState({ title: '', text: '' });
	const [err, setErr] = useState('');
	const rows = week === 'all' ? initial : initial.filter((r) => r.week === Number(week));
	const cur = initial.filter((r) => r.week === (week === 'all' ? 1 : Number(week))).reverse();
	const prevW = initial.filter((r) => r.week === (week === 'all' ? 2 : Math.min(4, Number(week) + 1))).reverse();
	const open6 = cur.filter((r) => r.sticks > 0);
	const profit = cur.reduce((s, r) => s + r.profit, 0);
	const revenue = cur.reduce((s, r) => s + r.revenue, 0);
	const best = [...cur].sort((a, b) => b.sticks - a.sticks)[0];
	const lab = (r) => t(`day.${DOW[r.dow]}`);

	function submit(e) {
		e.preventDefault();
		if (note.title.trim().length < 3) return setErr(t('validation.required'));
		setErr('');
		toast.success(t('lap.noteSaved'));
		setNote({ title: '', text: '' });
		setOpen(false);
	}

	const columns = [
		{ key: 'date', label: t('lap.col.date'), sortable: true },
		{ key: 'sticks', label: t('lap.col.sticks'), sortable: true, align: 'right' },
		{ key: 'revenue', label: t('lap.col.revenue'), sortable: true, align: 'right' },
		{ key: 'purchase', label: t('lap.col.purchase'), sortable: true, align: 'right', hideBelow: 'md' },
		{ key: 'profit', label: t('lap.col.profit'), sortable: true, align: 'right' },
		{ key: 'flag', label: t('lap.col.flag'), hideBelow: 'sm' }
	];

	return (
		<>
			<title>{`${t('nav.laporan')} · ${t('brand.name')}`}</title>
			<PageHeader
				label={t('lap.label')}
				title={t('nav.laporan')}
				actions={
					<>
						<Button variant="outline" onClick={() => toast.info(t('lap.exportInfo'))}>
							<Download className="size-4" aria-hidden="true" />
							{t('lap.export')}
						</Button>
						<Button onClick={() => setOpen(true)} data-testid="open-modal">
							<Plus className="size-4" aria-hidden="true" />
							{t('lap.add')}
						</Button>
					</>
				}
			/>
			<div className="mb-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3">
				<Indicator label={t('lap.ind.revenue')} value={formatRupiahShort(revenue, i18n.intl)} sub={t('lap.ind.profit', { v: formatRupiahShort(profit, i18n.intl) })}>
					<Spark data={open6.map((r) => r.revenue / 1000)} height={48} />
				</Indicator>
				<Indicator label={t('lap.ind.sticks')} value={formatNumber(cur.reduce((s, r) => s + r.sticks, 0), i18n.intl)} sub={t('lap.ind.days', { n: open6.length })}>
					<MiniBars data={cur.map((r) => r.sticks)} labels={cur.map(lab)} hi={cur.indexOf(best)} height={48} label={t('lap.ind.sticksChart')} fmt={(v) => t('dash.sticksN', { n: v })} />
				</Indicator>
				<Indicator label={t('lap.ind.best')} value={best ? lab(best) : t('bumbu.none')} sub={best ? t('dash.sticksN', { n: formatNumber(best.sticks, i18n.intl) }) : ''}>
					<p className="mt-3 text-sm font-semibold text-muted">{best ? formatDate(best.date, 'long', i18n.intl) : ''}</p>
				</Indicator>
			</div>
			<Card title={t('lap.chart')} label={t('lap.chartUnit')} className="mb-8">
				<AreaCompare
					labels={cur.map(lab)}
					now={cur.map((r) => r.sticks)}
					prev={prevW.map((r) => r.sticks)}
					label={t('lap.chartLabel')}
					legend={[t('lap.chartNow'), t('lap.chartPrev')]}
				/>
			</Card>
			<DataTable
				rows={rows}
				columns={columns}
				searchKeys={['id']}
				pageSize={8}
				searchPlaceholder={t('lap.searchPh')}
				toolbar={<Select aria-label={t('lap.week')} value={week} onChange={(e) => setWeek(e.target.value)} options={[{ value: '1', label: t('lap.w1') }, { value: '2', label: t('lap.w2') }, { value: '3', label: t('lap.w3') }, { value: '4', label: t('lap.w4') }, { value: 'all', label: t('lap.wAll') }]} />}
				cell={(r, col) => {
					switch (col.key) {
						case 'date':
							return (
								<span className="font-semibold">
									{lab(r)}, {formatDate(r.date, 'medium', i18n.intl)}
								</span>
							);
						case 'sticks':
							return <span className="num font-bold">{formatNumber(r.sticks, i18n.intl)}</span>;
						case 'revenue':
						case 'purchase':
							return <span className="num">{formatRupiah(r[col.key])}</span>;
						case 'profit':
							return <span className="num font-extrabold">{formatRupiah(r.profit)}</span>;
						case 'flag':
							return r.sticks === 0 ? <Badge tone="neutral">{t('status.libur')}</Badge> : r === best ? <Badge tone="primary">{t('lap.busiest')}</Badge> : r.sticks > 560 ? <Badge tone="accent">{t('lap.busy')}</Badge> : <span className="text-muted">{t('lap.normal')}</span>;
						default:
							return r[col.key];
					}
				}}
			/>
			<Modal
				open={open}
				onClose={() => setOpen(false)}
				title={t('lap.add')}
				footer={
					<>
						<Button variant="ghost" onClick={() => setOpen(false)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="lap-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="lap-form" onSubmit={submit} noValidate className="grid grid-cols-1 gap-4">
					<Input label={t('lap.noteTitle')} value={note.title} onChange={(e) => setNote((n) => ({ ...n, title: e.target.value }))} error={err} required />
					<Input label={t('form.note')} value={note.text} onChange={(e) => setNote((n) => ({ ...n, text: e.target.value }))} />
				</form>
			</Modal>
		</>
	);
}
