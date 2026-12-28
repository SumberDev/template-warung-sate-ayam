/**
 * Spanduk kain berkibar: bidang bergelombang di tiang. Bereaksi pada pointer. Hidup hanya saat terlihat (wrapper).
 * Hanya file di folder ini yang boleh mengimpor 'three'.
 */
import {
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	Mesh,
	Group,
	PlaneGeometry,
	CylinderGeometry,
	SphereGeometry,
	MeshLambertMaterial,
	MeshPhongMaterial,
	AmbientLight,
	DirectionalLight,
	CanvasTexture,
	SRGBColorSpace,
	ACESFilmicToneMapping,
	DoubleSide
} from 'three';

const W = 3.6;
const H = 2.1;
const SX = 36;
const SY = 20;

function paint(ctx, w, h, c, txt) {
	ctx.fillStyle = c.bg;
	ctx.fillRect(0, 0, w, h);
	// rak tusuk sebagai pola
	ctx.fillStyle = c.pattern;
	for (let i = 0; i < 40; i++) {
		ctx.save();
		ctx.translate(i * 40 - 40, 0);
		ctx.rotate(0.2);
		ctx.fillRect(0, -40, 8, h + 100);
		ctx.restore();
	}
	ctx.fillStyle = c.ink;
	ctx.fillRect(40, 40, w - 80, 8);
	ctx.fillRect(40, h - 48, w - 80, 8);
	ctx.textBaseline = 'alphabetic';
	ctx.font = "700 40px 'Outfit Variable', Arial, sans-serif";
	ctx.fillText(txt.top, 64, 120);
	ctx.font = "800 250px 'Unbounded Variable', 'Arial Black', sans-serif";
	ctx.fillText(txt.big, 56, 370);
	ctx.font = "800 70px 'Unbounded Variable', 'Arial Black', sans-serif";
	ctx.fillText(txt.mid, 64, 470);
	ctx.font = "700 40px 'Outfit Variable', Arial, sans-serif";
	ctx.fillText(txt.low, 64, h - 80);
}

export default function createScene(canvas, { context, width, height, dpr, colors, reducedMotion, data }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(dpr, 1.5));
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = ACESFilmicToneMapping;

	const scene = new Scene();
	const camera = new PerspectiveCamera(30, width / Math.max(1, height), 0.1, 50);
	scene.add(new AmbientLight(0xffffff, 1.55));
	const sun = new DirectionalLight(0xffffff, 1.5);
	sun.position.set(-2, 3, 6);
	scene.add(sun);

	const tc = document.createElement('canvas');
	tc.width = 1280;
	tc.height = 750;
	const tctx = tc.getContext('2d');
	const tex = new CanvasTexture(tc);
	tex.colorSpace = SRGBColorSpace;
	const texts = data?.flag ?? { top: '', big: '', mid: '', low: '' };
	const redraw = (c) => {
		paint(tctx, 1280, 750, { bg: '#f08a24', ink: '#2a1608', pattern: 'rgba(255,255,255,0.16)' }, texts);
		tex.needsUpdate = true;
	};
	redraw();
	if (document.fonts?.ready) document.fonts.ready.then(() => { redraw(); needs = 3; }).catch(() => {});

	const geo = new PlaneGeometry(W, H, SX, SY);
	const base = geo.attributes.position.array.slice();
	const mat = new MeshLambertMaterial({ map: tex, side: DoubleSide });
	const cloth = new Mesh(geo, mat);
	const g = new Group();
	g.add(cloth);
	cloth.position.set(W / 2 + 0.06, 0, 0);

	const poleMat = new MeshPhongMaterial({ color: colors.fg, shininess: 60 });
	const pole = new Mesh(new CylinderGeometry(0.06, 0.06, H + 1.2, 14), poleMat);
	pole.position.set(0, -0.3, 0);
	const knob = new Mesh(new SphereGeometry(0.11, 16, 12), new MeshPhongMaterial({ color: colors.accent, shininess: 50 }));
	knob.position.set(0, H / 2 + 0.38, 0);
	g.add(pole, knob);
	g.position.set(-W / 2 - 0.1, 0, 0);
	scene.add(g);

	let needs = 2;
	let amp = 0.22;
	let ampTarget = 0.22;
	let w = width;
	let h = height;
	function fit() {
		const aspect = w / Math.max(1, h);
		camera.aspect = aspect;
		const dist = Math.max(6.4, (W + 0.7) / 2 / (Math.tan((30 * Math.PI) / 360) * aspect));
		camera.position.set(0, 0.1, dist);
		camera.lookAt(0, 0, 0);
		camera.updateProjectionMatrix();
	}
	fit();

	function wave(t) {
		const p = geo.attributes.position.array;
		for (let i = 0; i < p.length; i += 3) {
			const x = base[i];
			const y = base[i + 1];
			const k = (x + W / 2) / W; // 0 di tiang, 1 di ujung
			const s = k * k * 0.6 + k * 0.4;
			p[i + 2] = amp * s * (Math.sin(x * 2.4 - t * 2.4 + y * 0.8) * 0.7 + Math.sin(x * 4.6 - t * 3.1 + y * 1.7) * 0.3);
			p[i + 1] = y - 0.06 * k * k + 0.03 * Math.sin(x * 2.4 - t * 2.4) * k;
		}
		geo.attributes.position.needsUpdate = true;
		geo.computeVertexNormals();
	}

	return {
		render(t) {
			amp += (ampTarget - amp) * 0.06;
			ampTarget += (0.22 - ampTarget) * 0.02;
			wave(reducedMotion ? 0.6 : t);
			renderer.render(scene, camera);
			if (needs > 0) needs--;
			return !reducedMotion || needs > 0;
		},
		resize(nw, nh) {
			w = nw;
			h = nh;
			renderer.setSize(nw, nh, false);
			fit();
		},
		setColors(c) {
			poleMat.color.setHex(c.fg);
			needs = 2;
		},
		pointer(x, y) {
			ampTarget = 0.22 + Math.min(0.28, Math.hypot(x, y) * 0.2 + (1 - Math.abs(y)) * 0.1);
		},
		dispose() {
			geo.dispose();
			pole.geometry.dispose();
			knob.geometry.dispose();
			[mat, poleMat, knob.material].forEach((m) => m.dispose());
			tex.dispose();
			renderer.dispose();
		}
	};
}
