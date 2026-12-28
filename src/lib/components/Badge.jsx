/** <Badge tone="success">{t(...)}</Badge> */
const tones = {
	neutral: 'bg-surface-2 text-muted',
	primary: 'bg-primary-soft text-primary-soft-fg',
	accent: 'bg-accent text-accent-fg',
	success: 'bg-ok-bg text-ok',
	warning: 'bg-warn-bg text-warn',
	danger: 'bg-bad-bg text-bad',
	info: 'bg-info-bg text-info'
};

/** @param {{ tone?: keyof typeof tones, dot?: boolean, className?: string, children?: import(...).ReactNode }} props */
export default function Badge({ tone = 'neutral', dot = false, className = '', children }) {
	return (
		<span className={`cut cut-sm inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold whitespace-nowrap [--cut:6px] ${tones[tone]} ${className}`}>
			{dot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true"></span>}
			{children}
		</span>
	);
}
