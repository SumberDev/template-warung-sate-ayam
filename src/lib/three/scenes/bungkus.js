/**
 * Hero: bungkus kertas cokelat berisi sepuluh tusuk sate di atas podium.
 * Satu subjek + podium + bayangan kontak. Kamera mengikuti pointer dengan damping, loop tidur saat diam.
 * Hanya file di folder ini yang boleh mengimpor 'three'.
 */
import {
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	Group,
	Mesh,
	InstancedMesh,
	PlaneGeometry,
	CylinderGeometry,
	SphereGeometry,
	LatheGeometry,
	CircleGeometry,
	Vector2,
	Matrix4,
	Quaternion,
	Vector3,
	Euler,
	Color,
	MeshLambertMaterial,
	MeshPhongMaterial,
	HemisphereLight,
	MeshBasicMaterial,
	DirectionalLight,
	CanvasTexture,
	SRGBColorSpace,
	ACESFilmicToneMapping,
	DoubleSide
} from 'three';

/** Tekstur cetak bungkus (kanvas 2D), teks dari i18n lewat data. */
function paintWrap(ctx, w, h, txt) {
	ctx.fillStyle = '#c99b63';
	ctx.fillRect(0, 0, w, h);
	// serat kertas
	for (let i = 0; i < 900; i++) {
		ctx.strokeStyle = `rgba(${90 + (i % 40)},${60 + (i % 30)},30,${0.04 + (i % 7) * 0.008})`;
		ctx.lineWidth = 1;
		const x = (i * 97) % w;
		const y = (i * 53) % h;
		ctx.beginPath();
		ctx.moveTo(x, y);
		ctx.lineTo(x + 40 + (i % 60), y + ((i % 5) - 2));
		ctx.stroke();
	}
	const ink = '#2a1608';
	ctx.fillStyle = ink;
	ctx.textBaseline = 'alphabetic';
	const disp = "800 {s}px 'Unbounded Variable', 'Arial Black', sans-serif";
	const sans = "700 {s}px 'Outfit Variable', Arial, sans-serif";
	ctx.font = sans.replace('{s}', '44');
	ctx.fillText(txt.kicker, 70, 120);
	ctx.font = disp.replace('{s}', '118');
	ctx.fillText(txt.l1, 64, 260);
	ctx.font = disp.replace('{s}', '118');
	ctx.fillText(txt.l2, 64, 390);
	ctx.fillRect(70, 430, w - 140, 8);
	// batang tusuk bergambar
	for (let i = 0; i < 10; i++) {
		ctx.save();
		ctx.translate(86 + i * 78, 640);
		ctx.rotate(-0.12 + i * 0.027);
		ctx.fillRect(-4, -170, 8, 340);
		ctx.fillStyle = '#7a3a12';
		ctx.beginPath();
		ctx.ellipse(0, -100, 22, 30, 0, 0, Math.PI * 2);
		ctx.ellipse(0, -30, 22, 30, 0, 0, Math.PI * 2);
		ctx.ellipse(0, 40, 22, 30, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = ink;
		ctx.restore();
	}
	// cap bulat
	ctx.save();
	ctx.translate(w - 250, h - 280);
	ctx.rotate(-0.2);
	ctx.strokeStyle = '#c4431a';
	ctx.fillStyle = '#c4431a';
	ctx.lineWidth = 10;
	ctx.beginPath();
	ctx.arc(0, 0, 118, 0, Math.PI * 2);
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(0, 0, 98, 0, Math.PI * 2);
	ctx.lineWidth = 3;
	ctx.stroke();
	ctx.textAlign = 'center';
	ctx.font = disp.replace('{s}', '40');
	ctx.fillText(txt.stamp1, 0, -6);
	ctx.font = sans.replace('{s}', '34');
	ctx.fillText(txt.stamp2, 0, 42);
	ctx.restore();
	ctx.textAlign = 'left';
	ctx.fillStyle = ink;
	ctx.font = sans.replace('{s}', '40');
	ctx.fillText(txt.foot, 70, h - 70);
}

/** Bentuk kertas: bidang dilengkungkan seperti kantong, tepi atas bergelombang halus. */
function wrapSheet(width, height, bend, seed, flip) {
	const g = new PlaneGeometry(width, height, 30, 20);
	const pos = g.attributes.position;
	for (let i = 0; i < pos.count; i++) {
		const u = pos.getX(i) / (width / 2);
		const v = pos.getY(i) / height + 0.5;
		const taper = 1 - 0.1 * v;
		const th = u * bend;
		const R = width / 2 / Math.sin(bend);
		const x = R * Math.sin(th) * taper;
		let z = R * (1 - Math.cos(th)) * (flip ? -1 : 1) * 0.9;
		z += 0.025 * Math.sin(v * 9 + u * 4 + seed) * (0.4 + v) + 0.02 * Math.sin(u * 14 + seed * 2) * v;
		pos.setXYZ(i, x, pos.getY(i) + height / 2, z);
	}
	g.computeVertexNormals();
	return g;
}

export default function createScene(canvas, { context, width, height, dpr, colors, reducedMotion, data }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(dpr, 1.5));
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.05;

	const scene = new Scene();

	const camera = new PerspectiveCamera(28, width / Math.max(1, height), 0.1, 60);

	const root = new Group();
	scene.add(root);

	// Podium (bubut): silinder pendek dengan bevel dan alur tipis.
	const profile = [
		[0, -0.5],
		[1.78, -0.5],
		[1.84, -0.46],
		[1.84, -0.08],
		[1.78, -0.02],
		[1.7, 0],
		[0, 0]
	].map(([x, y]) => new Vector2(x, y));
	const podiumMat = new MeshPhongMaterial({ color: colors.fg, shininess: 70, specular: 0x555555 });
	const podium = new Mesh(new LatheGeometry(profile, 72), podiumMat);
	root.add(podium);
	const rimMat = new MeshPhongMaterial({ color: colors.primary, shininess: 40, specular: 0x333333 });
	const rim = new Mesh(new CylinderGeometry(1.855, 1.855, 0.07, 72, 1, true), rimMat);
	rim.position.y = -0.27;
	root.add(rim);

	// Bayangan kontak.
	const sc = document.createElement('canvas');
	sc.width = sc.height = 128;
	const sx = sc.getContext('2d');
	const grad = sx.createRadialGradient(64, 64, 6, 64, 64, 62);
	grad.addColorStop(0, 'rgba(0,0,0,0.5)');
	grad.addColorStop(1, 'rgba(0,0,0,0)');
	sx.fillStyle = grad;
	sx.fillRect(0, 0, 128, 128);
	const shadowTex = new CanvasTexture(sc);
	const shadow = new Mesh(new CircleGeometry(2.9, 40), new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 }));
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.y = -0.5;
	root.add(shadow);

	// Bungkus kertas.
	const tc = document.createElement('canvas');
	tc.width = 1024;
	tc.height = 1280;
	const tctx = tc.getContext('2d');
	const wrapTex = new CanvasTexture(tc);
	wrapTex.colorSpace = SRGBColorSpace;
	wrapTex.anisotropy = 4;
	const draw = () => {
		paintWrap(tctx, 1024, 1280, data?.wrap ?? { kicker: '', l1: '', l2: '', stamp1: '', stamp2: '', foot: '' });
		wrapTex.needsUpdate = true;
	};
	draw();
	if (document.fonts?.ready) document.fonts.ready.then(() => { draw(); needs = 3; }).catch(() => {});

	const wrap = new Group();
	const front = new Mesh(wrapSheet(2.7, 2.25, 0.82, 1, false), new MeshLambertMaterial({ map: wrapTex, side: DoubleSide }));
	front.position.set(0, 0, 0.55);
	const back = new Mesh(wrapSheet(2.7, 2.25, 0.82, 4, true), new MeshLambertMaterial({ color: 0xa97a45, side: DoubleSide }));
	back.position.set(0, 0.04, -0.52);
	wrap.add(front, back);
	wrap.position.y = 0.01;
	root.add(wrap);

	// Sepuluh tusuk + potongan ayam di ujungnya.
	const stickGeo = new CylinderGeometry(0.022, 0.016, 3.1, 6);
	const stickMat = new MeshLambertMaterial({ color: 0xe2c48b });
	const meatGeo = new SphereGeometry(0.115, 14, 10);
	const meatMat = new MeshLambertMaterial({ color: 0xffffff });
	const meat = new InstancedMesh(meatGeo, meatMat, 40);
	const m4 = new Matrix4();
	const q = new Quaternion();
	const e = new Euler();
	const sticks = new Group();
	let mi = 0;
	const tints = [0x8a4313, 0x7a3a10, 0x9c4f17, 0x6b320d, 0x8f4a15];
	for (let i = 0; i < 10; i++) {
		const f = (i - 4.5) / 4.5;
		const stick = new Mesh(stickGeo, stickMat);
		const tiltZ = -f * 0.27;
		const tiltX = ((i % 3) - 1) * 0.1;
		stick.position.set(f * 0.52, 1.5 + (i % 2) * 0.05, ((i % 3) - 1) * 0.1);
		stick.rotation.set(tiltX, 0, tiltZ);
		sticks.add(stick);
		// potongan: sepanjang sumbu tusuk, bagian atas
		for (let k = 0; k < 4; k++) {
			const along = 0.74 + k * 0.17 + ((i * 7) % 4) * 0.05;
			const local = new Vector3(0, along, 0).applyEuler(stick.rotation).add(stick.position);
			e.set(tiltX, 0.4 * i, tiltZ);
			q.setFromEuler(e);
			m4.compose(local, q, new Vector3(1.0 + (k % 2) * 0.12, 0.72, 1.0));
			meat.setMatrixAt(mi, m4);
			meat.setColorAt(mi, new Color(tints[(i + k) % tints.length]));
			mi++;
		}
	}
	sticks.add(meat);
	root.add(sticks);

	scene.add(new HemisphereLight(0xfff4e6, 0x6b5a48, 1.35));
	const sun = new DirectionalLight(0xffffff, 1.7);
	sun.position.set(3, 6, 5);
	scene.add(sun);
	const rimLight = new DirectionalLight(colors.accent, 0.9);
	rimLight.position.set(-5, 3, -4);
	scene.add(rimLight);

	// Keadaan gerak.
	let w = width;
	let h = height;
	let targetY = 0;
	let targetX = 0;
	let curY = reducedMotion ? 0 : -0.7;
	let curX = 0;
	let lastMove = 0;
	let needs = 3;
	let nowT = 0;

	function frame() {
		const aspect = w / Math.max(1, h);
		camera.aspect = aspect;
		const dist = Math.max(9.2, 3.9 / (2 * Math.tan((28 * Math.PI) / 360) * aspect));
		camera.position.set(0, 2.4, dist);
		camera.lookAt(0, 1.15, 0);
		camera.updateProjectionMatrix();
	}
	frame();

	return {
		render(t) {
			nowT = t;
			const idle = t - lastMove > 2;
			const ty = idle ? 0 : targetY;
			const tx = idle ? 0 : targetX;
			const dy = ty - curY;
			const dx = tx - curX;
			curY += dy * 0.07;
			curX += dx * 0.07;
			root.rotation.y = curY;
			root.rotation.x = curX;
			renderer.render(scene, camera);
			const moving = Math.abs(dy) > 0.002 || Math.abs(dx) > 0.002;
			if (needs > 0) needs--;
			return moving || needs > 0 || (!idle && !reducedMotion);
		},
		resize(nw, nh) {
			w = nw;
			h = nh;
			renderer.setSize(nw, nh, false);
			frame();
			needs = 2;
		},
		setColors(c) {
			podiumMat.color.setHex(c.fg);
			rimMat.color.setHex(c.primary);
			rimLight.color.setHex(c.accent);
			needs = 2;
		},
		pointer(x, y) {
			targetY = Math.max(-1, Math.min(1, x)) * 0.55;
			targetX = Math.max(-1, Math.min(1, y)) * 0.1;
			lastMove = nowT;
		},
		dispose() {
			[podium.geometry, rim.geometry, shadow.geometry, front.geometry, back.geometry, stickGeo, meatGeo].forEach((g) => g.dispose());
			[podiumMat, rimMat, front.material, back.material, stickMat, meatMat, shadow.material].forEach((m) => m.dispose());
			[wrapTex, shadowTex].forEach((tx) => tx.dispose());
			meat.dispose();
			renderer.dispose();
		}
	};
}
