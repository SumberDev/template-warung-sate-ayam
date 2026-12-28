/**
 * Daftar rute aplikasi (React Router, mode deklaratif).
 * Path ABSOLUT literal; vite.config.js membaca atribut path="/..." untuk membuat build/<rute>/index.html.
 * Landing eager; halaman lain lazy supaya JS awal kecil.
 */
import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import Landing from './routes/Landing.jsx';
import AuthLayout from './routes/auth/AuthLayout.jsx';
import AppShell from './lib/layout/AppShell.jsx';
import Toaster from './lib/components/Toaster.jsx';
import { i18n, t, useI18n } from './lib/i18n/index.js';

const Login = lazy(() => import('./routes/auth/Login.jsx'));
const Register = lazy(() => import('./routes/auth/Register.jsx'));
const ForgotPassword = lazy(() => import('./routes/auth/ForgotPassword.jsx'));
const Dashboard = lazy(() => import('./routes/dashboard/Dashboard.jsx'));
const Tusukan = lazy(() => import('./routes/dashboard/Tusukan.jsx'));
const Penjualan = lazy(() => import('./routes/dashboard/Penjualan.jsx'));
const Bumbu = lazy(() => import('./routes/dashboard/Bumbu.jsx'));
const PesananAcara = lazy(() => import('./routes/dashboard/PesananAcara.jsx'));
const Laporan = lazy(() => import('./routes/dashboard/Laporan.jsx'));
const NotFound = lazy(() => import('./routes/NotFound.jsx'));

export default function App() {
	useI18n();
	const { pathname } = useLocation();
	useEffect(() => {
		i18n.ready();
	}, []);
	const kind = /\/dashboard/.test(pathname) ? 'dashboard' : /\/(login|register|forgot-password)/.test(pathname) ? 'auth' : 'landing';
	return (
		<>
			<meta name="description" content={t(`meta.description.${kind}`)} />
			<Suspense fallback={null}>
				<Routes>
					<Route path="/" element={<Landing />} />
					<Route element={<AuthLayout />}>
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />
						<Route path="/forgot-password" element={<ForgotPassword />} />
					</Route>
					<Route path="/dashboard" element={<AppShell />}>
						<Route index element={<Dashboard />} />
						<Route path="/dashboard/tusukan" element={<Tusukan />} />
						<Route path="/dashboard/penjualan" element={<Penjualan />} />
						<Route path="/dashboard/bumbu" element={<Bumbu />} />
						<Route path="/dashboard/pesanan-acara" element={<PesananAcara />} />
						<Route path="/dashboard/laporan" element={<Laporan />} />
					</Route>
					<Route path="*" element={<NotFound />} />
				</Routes>
			</Suspense>
			<Toaster />
		</>
	);
}
