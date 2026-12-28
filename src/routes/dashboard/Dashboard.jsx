/** Beranda panel admin: Papan Antrean (kolom alur kerja) + grafik. */
import { useState } from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import Card from '../../lib/components/Card.jsx';
import Button from '../../lib/components/Button.jsx';
import Badge from '../../lib/components/Badge.jsx';
import Drawer from '../../lib/components/Drawer.jsx';
import Modal from '../../lib/components/Modal.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Indicator from '../../lib/ui/Indicator.jsx';
import { MiniBars, Spark, Ring, StickBar, AreaCompare, Heat, Donut, HBars } from '../../lib/charts/kit.jsx';
import { makeQueue, QUEUE_COLS, QUEUE_PER_HOUR, WAIT_TREND, VALUE_TREND, DONE_TODAY, WEEK_DAYS, WEEK_NOW, WEEK_PREV, HEAT, HEAT_HOURS, MIX, TOP_ITEMS } from '../../lib/data/sate.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';

const initial = makeQueue();
const TONE = { masuk: 'warning', dibakar: 'primary', menunggu: 'accent', selesai: 'success' };

export default function Dashboard() {
	const [cards, setCards] = useState(initial);
	const [sel, setSel] = useState(/** @type {string | null} */ (null));
	const [dragId, setDragId] = useState(/** @type {string | null} */ (null));
	const [over, setOver] = useState(/** @type {string | null} */ (null));
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState({ name: '', sticks: '10', sauce: 'kacang', kind: 'dine' });
	const [err, setErr] = useState('');
	const current = cards.find((c) => c.id === sel) ?? null;

	const move = (id, col) => {
		setCards((l) => l.map((c) => (c.id === id ? { ...c, col } : c)));
		toast.success(t('dash.moved', { col: t(`dash.col.${col}`) }));
	};
	const next = (col) => QUEUE_COLS[Math.min(QUEUE_COLS.length - 1, QUEUE_COLS.indexOf(col) + 1)];

	function add(e) {
		e.preventDefault();
		if (form.name.trim().length < 2) return setErr(t('validation.name'));
		if (!(Number(form.sticks) > 0)) return setErr(t('validation.positive'));
		setErr('');
		setCards((l) => [{ id: `A${187 + l.length}`, col: 'masuk', name: form.name.trim(), sticks: Number(form.sticks), sauce: form.sauce, kind: form.kind, time: '19.12', lontong: 2, note: '' }, ...l]);
		setOpen(false);
		setForm({ name: '', sticks: '10', sauce: 'kacang', kind: 'dine' });
		toast.success(t('dash.added'));
	}

	return (
		<>
			<title>{`${t('nav.dashboard')} · ${t('brand.name')}`}</title>
			<PageHeader
				label={t('dash.label')}
				title={t('dash.title')}
				actions={
					<Button onClick={() => setOpen(true)} data-testid="open-modal">
						<Plus className="size-4" aria-hidden="true" />
						{t('dash.new')}
					</Button>
				}
			/>

			<div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
				<Indicator label={t('dash.kpi.perHour')} value={QUEUE_PER_HOUR.data.reduce((a, b) => a + b, 0)} sub={t('dash.kpi.peak')}>
					<MiniBars data={QUEUE_PER_HOUR.data} labels={QUEUE_PER_HOUR.labels.map((h) => `${h}.00`)} hi={QUEUE_PER_HOUR.hi} label={t('dash.kpi.perHourChart')} fmt={(v) => t('dash.orders', { n: v })} />
					<p className="num mt-1 flex justify-between text-[11px] font-semibold text-muted">
						<span>16</span>
						<span>19</span>
						<span>22</span>
					</p>
				</Indicator>
				<Indicator label={t('dash.kpi.wait')} value={t('dash.minutes', { n: 12 })} sub={t('dash.kpi.waitDelta')}>
					<Spark data={WAIT_TREND} color="var(--h3)" height={52} />
				</Indicator>
				<Indicator label={t('dash.kpi.target')} value={`${DONE_TODAY.done}/${DONE_TODAY.target}`} sub={t('dash.kpi.targetSub')}>
					<div className="flex items-center gap-4">
						<Ring value={DONE_TODAY.done} target={DONE_TODAY.target} label={t('dash.kpi.targetChart')} center={`${Math.round((DONE_TODAY.done / DONE_TODAY.target) * 100)}%`} />
						<div className="min-w-0 flex-1">
							<StickBar value={DONE_TODAY.done / DONE_TODAY.target} total={12} />
							<p className="mt-2 text-xs font-semibold text-muted">{t('dash.kpi.targetLeft', { n: DONE_TODAY.target - DONE_TODAY.done })}</p>
						</div>
					</div>
				</Indicator>
				<Indicator label={t('dash.kpi.value')} value={formatRupiah(48000)} sub={t('dash.kpi.valueDelta')}>
					<Spark data={VALUE_TREND} color="var(--h2)" height={52} />
				</Indicator>
			</div>

			<h2 className="mt-10 mb-3 flex items-baseline gap-3 border-t-2 border-ink pt-3 font-display text-sm font-bold">
				{t('dash.board')}
				<span className="label font-sans text-muted">{t('dash.boardHint')}</span>
			</h2>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{QUEUE_COLS.map((col) => {
					const list = cards.filter((c) => c.col === col);
					return (
						<section
							key={col}
							aria-label={t(`dash.col.${col}`)}
							onDragOver={(e) => {
								e.preventDefault();
								setOver(col);
							}}
							onDragLeave={() => setOver(null)}
							onDrop={() => {
								if (dragId) move(dragId, col);
								setDragId(null);
								setOver(null);
							}}
							className={`min-w-0 p-2 transition ${over === col ? 'bg-primary-soft' : 'bg-surface-2'}`}
						>
							<header className="flex items-center justify-between gap-2 px-1 pt-1 pb-3">
								<h3 className="font-display text-sm font-bold">{t(`dash.col.${col}`)}</h3>
								<Badge tone={TONE[col]}>{list.length}</Badge>
							</header>
							<ul className="grid grid-cols-1 gap-2">
								{list.map((c) => (
									<li key={c.id} draggable onDragStart={() => setDragId(c.id)} onDragEnd={() => setDragId(null)} className="cut flex bg-page [--cut:10px]">
										<button type="button" onClick={() => setSel(c.id)} className="min-h-[4.5rem] min-w-0 flex-1 px-3 py-2.5 text-left hover:bg-surface-2">
											<span className="flex items-baseline justify-between gap-2">
												<span className="num text-xs font-extrabold text-primary-ink">{c.id}</span>
												<span className="num text-xs font-bold text-muted">{c.time}</span>
											</span>
											<span className="mt-0.5 block truncate text-sm font-bold">{c.name}</span>
											<span className="mt-0.5 block truncate text-xs text-muted">{t('dash.cardLine', { n: c.sticks, sauce: t(`sauce.${c.sauce}`), kind: t(`kind.${c.kind}`) })}</span>
										</button>
										{col !== 'selesai' && (
											<button type="button" className="grid w-11 shrink-0 place-items-center border-l border-line hover:bg-primary hover:text-primary-fg" aria-label={t('dash.advance', { id: c.id, col: t(`dash.col.${next(col)}`) })} onClick={() => move(c.id, next(col))}>
												<ChevronRight className="size-5" aria-hidden="true" />
											</button>
										)}
									</li>
								))}
								{list.length === 0 && <li className="px-2 py-6 text-center text-sm text-muted">{t('dash.emptyCol')}</li>}
							</ul>
						</section>
					);
				})}
			</div>

			<div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 xl:grid-cols-3">
				<Card title={t('dash.trend')} label={t('dash.trendUnit')} className="xl:col-span-2">
					<AreaCompare labels={WEEK_DAYS.map((d) => t(`day.${d}`))} now={WEEK_NOW} prev={WEEK_PREV} label={t('dash.trendChart')} legend={[t('dash.thisWeek'), t('dash.lastWeek')]} />
				</Card>
				<Card title={t('dash.mix')} label={t('dash.mixUnit')}>
					<Donut
						data={[
							{ label: t('dash.mixSate'), value: MIX.sate },
							{ label: t('dash.mixKulit'), value: MIX.kulit },
							{ label: t('dash.mixAti'), value: MIX.ati },
							{ label: t('dash.mixLontong'), value: MIX.lontong }
						]}
						center="100%"
						centerLabel={t('dash.mixCenter')}
						label={t('dash.mixChart')}
						fmt={(v) => `${v}%`}
					/>
				</Card>
				<Card title={t('dash.heat')} label={t('dash.heatUnit')} className="xl:col-span-2">
					<Heat rows={WEEK_DAYS.map((d) => t(`day.${d}`))} cols={HEAT_HOURS} values={HEAT} label={t('dash.heatChart')} fmt={(v) => t('dash.orders', { n: v })} />
				</Card>
				<Card title={t('dash.top')} label={t('dash.topUnit')}>
					<HBars data={TOP_ITEMS.map((i) => ({ label: t(`menu.items.${i.id}.name`), value: i.value }))} />
				</Card>
			</div>

			<Drawer
				open={!!current}
				onClose={() => setSel(null)}
				label={current ? t(`dash.col.${current.col}`) : ''}
				title={current ? `${current.id} · ${current.name}` : ''}
				footer={
					current && (
						<>
							{QUEUE_COLS.filter((c) => c !== current.col).map((c) => (
								<Button key={c} size="sm" variant="outline" onClick={() => move(current.id, c)}>
									{t('dash.moveTo', { col: t(`dash.col.${c}`) })}
								</Button>
							))}
						</>
					)
				}
			>
				{current && (
					<dl className="grid grid-cols-1 border-t-2 border-ink">
						{[
							[t('dash.d.sticks'), t('dash.sticksN', { n: current.sticks })],
							[t('dash.d.lontong'), String(current.lontong)],
							[t('dash.d.sauce'), t(`sauce.${current.sauce}`)],
							[t('dash.d.kind'), t(`kind.${current.kind}`)],
							[t('dash.d.time'), current.time],
							[t('dash.d.note'), current.note ? t(`note.${current.note.replaceAll(' ', '_')}`) : t('dash.noNote')]
						].map(([k, v]) => (
							<div key={k} className="flex justify-between gap-4 border-b border-line py-3">
								<dt className="text-sm font-semibold text-muted">{k}</dt>
								<dd className="num text-right font-bold">{v}</dd>
							</div>
						))}
					</dl>
				)}
			</Drawer>

			<Modal
				open={open}
				onClose={() => setOpen(false)}
				title={t('dash.new')}
				footer={
					<>
						<Button variant="ghost" onClick={() => setOpen(false)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="queue-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="queue-form" onSubmit={add} noValidate className="grid grid-cols-1 gap-4">
					<Input label={t('form.name')} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} error={err && form.name.trim().length < 2 ? err : ''} required />
					<Input label={t('dash.d.sticks')} type="number" min="1" inputMode="numeric" value={form.sticks} onChange={(e) => setForm((f) => ({ ...f, sticks: e.target.value }))} error={err && !(Number(form.sticks) > 0) ? err : ''} />
					<div className="grid grid-cols-2 gap-4">
						<Select label={t('dash.d.sauce')} value={form.sauce} onChange={(e) => setForm((f) => ({ ...f, sauce: e.target.value }))} options={[{ value: 'kacang', label: t('sauce.kacang') }, { value: 'kecap', label: t('sauce.kecap') }]} />
						<Select label={t('dash.d.kind')} value={form.kind} onChange={(e) => setForm((f) => ({ ...f, kind: e.target.value }))} options={['dine', 'bungkus', 'antar'].map((k) => ({ value: k, label: t(`kind.${k}`) }))} />
					</div>
				</form>
			</Modal>
		</>
	);
}
