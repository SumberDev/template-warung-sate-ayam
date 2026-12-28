/** <Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} label={t(...)} /> : label boleh diganti children. */
import { useId } from 'react';

/** @param {{ checked?: boolean, label?: string, id?: string, className?: string, children?: import(...).ReactNode, [key: string]: any }} props */
export default function Checkbox({ label, id: idProp, className = '', children, ...rest }) {
	const uid = useId();
	const id = idProp ?? uid;
	return (
		<label htmlFor={id} className={`inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-fg ${className}`}>
			<input id={id} type="checkbox" className="size-5 shrink-0 cursor-pointer border-line accent-[var(--primary)]" {...rest} />
			<span>{children ?? label}</span>
		</label>
	);
}
