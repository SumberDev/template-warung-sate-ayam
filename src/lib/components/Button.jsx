/**
 * Tombol bersudut terpotong. Dengan `href` dirender sebagai link (pakai link() untuk href internal).
 * <Button variant="primary" size="md" onClick={...}>{t(...)}</Button>
 */
import { LoaderCircle } from 'lucide-react';
import AppLink from './AppLink.jsx';

const variants = {
	primary: 'cut bg-primary text-primary-fg hover:brightness-105',
	accent: 'cut bg-accent text-accent-fg hover:brightness-105',
	ink: 'cut bg-ink text-page hover:opacity-90',
	secondary: 'cut bg-surface-2 text-fg hover:bg-line',
	outline: 'frame text-fg hover:[--frame-fill:var(--surface-2)]',
	ghost: 'text-fg hover:bg-surface-2',
	danger: 'cut bg-bad text-page hover:brightness-110'
};
const sizes = {
	sm: 'h-10 gap-1.5 px-4 text-sm [--cut:8px]',
	md: 'h-11 gap-2 px-5 text-sm [--cut:10px]',
	lg: 'h-14 gap-2.5 px-7 text-base [--cut:14px]',
	icon: 'size-11 [--cut:8px]'
};

/**
 * @param {{ variant?: keyof typeof variants, size?: keyof typeof sizes, href?: string, type?: 'button'|'submit'|'reset', loading?: boolean, disabled?: boolean, block?: boolean, className?: string, children?: import(...).ReactNode, [key: string]: any }} props
 */
export default function Button({ variant = 'primary', size = 'md', href, type = 'button', loading = false, disabled = false, block = false, className = '', children, ...rest }) {
	const display = /(^|\s)hidden(\s|$)/.test(className) ? '' : 'inline-flex';
	const classes = [
		display,
		'tactile shrink-0 items-center justify-center font-bold tracking-tight whitespace-nowrap select-none',
		'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50',
		variants[variant],
		sizes[size],
		block ? 'w-full' : '',
		className
	].join(' ');

	if (href) {
		return (
			<AppLink href={href} className={classes} aria-disabled={disabled || undefined} {...rest}>
				{children}
			</AppLink>
		);
	}
	return (
		<button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
			{loading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
			{children}
		</button>
	);
}
