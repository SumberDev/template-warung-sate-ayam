/**
 * Tabel data dengan cari, urut, dan paginasi (sisi klien).
 *
 * <DataTable
 *   rows={orders}
 *   columns={[
 *     { key: 'id', label: t(...), sortable: true },
 *     { key: 'total', label: t(...), sortable: true, align: 'right' },
 *     { key: 'city', label: t(...), hideBelow: 'md' }
 *   ]}
 *   searchKeys={['id', 'customer']}
 *   cell={(row, col) => ...}      // render khusus per sel (opsional; default row[col.key])
 *   toolbar={<Select ... />}      // filter tambahan (opsional)
 *   actions={(row) => <Button ... />} // tombol per baris (opsional)
 * />
 *
 * Tabel melebar di dalam wadahnya sendiri (overflow-x-auto), halaman tidak ikut melebar.
 * Halaman tabel kembali ke 1 saat kata kunci berubah; bila `rows` menyusut, halaman otomatis dijepit.
 */
import { useMemo, useState } from 'react';
import { Search, ArrowUp, ArrowDown, ChevronsUpDown, Inbox } from 'lucide-react';
import Pagination from './Pagination.jsx';
import { t } from '../i18n/index.js';

/** @typedef {{ key: string, label: string, sortable?: boolean, align?: 'left'|'right'|'center', hideBelow?: 'sm'|'md'|'lg', className?: string }} Column */

const hide = { sm: 'hidden sm:table-cell', md: 'hidden md:table-cell', lg: 'hidden lg:table-cell' };
const alignCls = { left: 'text-left', right: 'text-right', center: 'text-center' };
/** @param {Column} col */
const colCls = (col) => `${col.hideBelow ? hide[col.hideBelow] : ''} ${alignCls[col.align ?? 'left']} ${col.className ?? ''}`;

/**
 * @param {{ rows: any[], columns: Column[], searchKeys?: string[], pageSize?: number, searchPlaceholder?: string, emptyText?: string, rowKey?: string,
 *   cell?: (row: any, col: Column) => import(...).ReactNode, toolbar?: import('react').ReactNode, actions?: (row: any) => import('react').ReactNode, className?: string }} props
 */
export default function DataTable({ rows, columns, searchKeys = [], pageSize = 10, searchPlaceholder, emptyText, rowKey = 'id', cell, toolbar, actions, className = '' }) {
	const [query, setQuery] = useState('');
	const [page, setPage] = useState(1);
	const [sortKey, setSortKey] = useState(/** @type {string | null} */ (null));
	const [sortDir, setSortDir] = useState(/** @type {1 | -1} */ (1));

	const keys = searchKeys.join('|');
	const sorted = useMemo(() => {
		const searchIn = keys ? keys.split('|') : [];
		const q = query.trim().toLowerCase();
		const filtered = !q || searchIn.length === 0 ? rows : rows.filter((r) => searchIn.some((k) => String(r[k] ?? '').toLowerCase().includes(q)));
		if (!sortKey) return filtered;
		return [...filtered].sort((a, b) => {
			const x = a[sortKey];
			const y = b[sortKey];
			if (typeof x === 'number' && typeof y === 'number') return (x - y) * sortDir;
			return String(x ?? '').localeCompare(String(y ?? ''), 'id') * sortDir;
		});
	}, [rows, query, sortKey, sortDir, keys]);

	const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
	const current = Math.min(page, pages);
	const visible = sorted.slice((current - 1) * pageSize, current * pageSize);

	/** @param {string} key */
	function sortBy(key) {
		if (sortKey === key) setSortDir((d) => (d === 1 ? -1 : 1));
		else {
			setSortKey(key);
			setSortDir(1);
		}
	}

	return (
		<div className={`flex flex-col gap-4 ${className}`}>
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				{searchKeys.length > 0 && (
					<div className="relative w-full sm:max-w-xs">
						<Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
						<input
							type="search"
							value={query}
							onChange={(e) => {
								setQuery(e.target.value);
								setPage(1);
							}}
							placeholder={searchPlaceholder ?? t('table.search')}
							aria-label={searchPlaceholder ?? t('table.search')}
							className="h-11 w-full border-2 border-line bg-page pr-3 pl-9 text-sm text-fg placeholder:text-muted outline-none focus:border-ink"
						/>
					</div>
				)}
				{toolbar && <div className="flex flex-wrap items-center gap-2">{toolbar}</div>}
			</div>

			<div className="relative overflow-x-auto border-t-2 border-b border-ink border-b-line">
				<table className="w-full min-w-[34rem] border-collapse text-sm">
					<thead>
						<tr className="bg-surface-2 text-[11px] tracking-[0.12em] text-muted uppercase">
							{columns.map((col) => (
								<th
									key={col.key}
									scope="col"
									className={`px-3 py-3 font-bold whitespace-nowrap first:pl-3 last:pr-3 ${colCls(col)}`}
									aria-sort={sortKey === col.key ? (sortDir === 1 ? 'ascending' : 'descending') : undefined}
								>
									{col.sortable ? (
										<button type="button" className="-my-2 inline-flex min-h-11 items-center gap-1 uppercase hover:text-fg" onClick={() => sortBy(col.key)}>
											{col.label}
											{sortKey === col.key ? (
												sortDir === 1 ? (
													<ArrowUp className="size-3.5" aria-hidden="true" />
												) : (
													<ArrowDown className="size-3.5" aria-hidden="true" />
												)
											) : (
												<ChevronsUpDown className="size-3.5 opacity-50" aria-hidden="true" />
											)}
										</button>
									) : (
										col.label
									)}
								</th>
							))}
							{actions && (
								<th scope="col" className="px-3 py-3 pr-3 text-right">
									<span className="sr-only">{t('table.actions')}</span>
								</th>
							)}
						</tr>
					</thead>
					<tbody>
						{visible.length === 0 ? (
							<tr>
								<td colSpan={columns.length + (actions ? 1 : 0)} className="px-5 py-12 text-center">
									<Inbox className="mx-auto mb-2 size-8 text-muted/60" aria-hidden="true" />
									<p className="text-sm text-muted">{emptyText ?? t('table.empty')}</p>
								</td>
							</tr>
						) : (
							visible.map((row) => (
								<tr key={row[rowKey]} className="border-b border-line last:border-b-0 hover:bg-surface-2">
									{columns.map((col) => (
										<td key={col.key} className={`px-3 py-3 align-middle first:pl-3 last:pr-3 ${colCls(col)}`}>
											{cell ? cell(row, col) : row[col.key]}
										</td>
									))}
									{actions && <td className="px-3 py-1 pr-3 text-right whitespace-nowrap">{actions(row)}</td>}
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>

			<Pagination page={current} onPageChange={setPage} total={sorted.length} pageSize={pageSize} />
		</div>
	);
}
