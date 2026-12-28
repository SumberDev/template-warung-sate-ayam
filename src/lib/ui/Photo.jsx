/** Foto dari static/photos dengan srcset 800/1600, rasio asli, dan redup halus di mode gelap. */
import { asset } from '../utils/paths.js';

const SIZE = { 'foto-05': [1280, 848] };

/** @param {{ name: string, alt: string, sizes?: string, eager?: boolean, className?: string }} props */
export default function Photo({ name, alt, sizes = '(min-width: 1024px) 50vw, 100vw', eager = false, className = '' }) {
	const [w, h] = SIZE[name] ?? [1280, 853];
	return (
		<img
			className={`photo size-full object-cover ${className}`}
			src={asset(`/photos/${name}.webp`)}
			srcSet={`${asset(`/photos/${name}-800.webp`)} 800w, ${asset(`/photos/${name}.webp`)} 1280w`}
			sizes={sizes}
			width={w}
			height={h}
			alt={alt}
			loading={eager ? 'eager' : 'lazy'}
			decoding="async"
			fetchPriority={eager ? 'high' : undefined}
		/>
	);
}
