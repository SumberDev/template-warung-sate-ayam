/** Pasang anak hanya saat wadah terlihat; dilepas lagi (dispose) saat keluar layar. */
import { useEffect, useRef, useState } from 'react';

/** @param {{ className?: string, margin?: string, children: import(...).ReactNode, placeholder?: import('react').ReactNode }} props */
export default function LazyMount({ className = '', margin = '120px', children, placeholder = null }) {
	const ref = useRef(/** @type {HTMLDivElement | null} */ (null));
	const [on, setOn] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
		io.observe(el);
		return () => io.disconnect();
	}, [margin]);
	return (
		<div ref={ref} className={className}>
			{on ? children : placeholder}
		</div>
	);
}
