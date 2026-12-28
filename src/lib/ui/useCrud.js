import { useState } from 'react';

/** State umum halaman manajemen: daftar, modal tambah/ubah, konfirmasi hapus. */
export function useCrud(initialRows, makeEmpty) {
	const [rows, setRows] = useState(initialRows);
	const [open, setOpen] = useState(false);
	const [editingId, setEditingId] = useState(/** @type {string | null} */ (null));
	const [form, setForm] = useState(makeEmpty);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const [filter, setFilter] = useState('');
	const [confirmId, setConfirmId] = useState(/** @type {string | null} */ (null));
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });
	return {
		rows,
		setRows,
		open,
		editingId,
		form,
		setForm,
		errors,
		setErrors,
		filter,
		setFilter,
		confirmId,
		setConfirmId,
		field,
		openNew() {
			setEditingId(null);
			setForm(makeEmpty());
			setErrors({});
			setOpen(true);
		},
		openEdit(row, toForm) {
			setEditingId(row.id);
			setForm(toForm(row));
			setErrors({});
			setOpen(true);
		},
		close: () => setOpen(false),
		remove() {
			setRows((l) => l.filter((r) => r.id !== confirmId));
			setConfirmId(null);
		}
	};
}
