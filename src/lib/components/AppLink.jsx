/**
 * Link internal yang menerima href hasil link() (sudah berisi base path) dan bernavigasi tanpa reload
 * lewat React Router. Href non-internal ("#faq", mailto:, https://sumberdev.com) dirender sebagai <a> biasa.
 *   <AppLink href={link('/dashboard/orders')} className="...">{t(...)}</AppLink>
 */
import { Link, useNavigate } from 'react-router';
import { toRoute } from '../utils/paths.js';

export default function AppLink({ href, children, onClick, ...rest }) {
	const navigate = useNavigate();
	const to = toRoute(href);
	if (to == null) {
		return (
			<a href={href} {...rest}>
				{children}
			</a>
		);
	}
	// Beranda: Link mencetak href tanpa garis miring akhir, jadi pakai <a> asli + navigasi router.
	if (to === '/') {
		return (
			<a
				href={href}
				{...rest}
				onClick={(e) => {
					onClick?.(e);
					if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
					e.preventDefault();
					navigate('/');
				}}
			>
				{children}
			</a>
		);
	}
	return (
		<Link to={to} onClick={onClick} {...rest}>
			{children}
		</Link>
	);
}
