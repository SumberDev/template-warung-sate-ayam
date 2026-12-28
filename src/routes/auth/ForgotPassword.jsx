import { useState } from 'react';
import { Mail, ArrowLeft } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [sent, setSent] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	/** @param {import('react').FormEvent} e */
	async function submit(e) {
		e.preventDefault();
		const err = /^\S+@\S+\.\S+$/.test(email) ? '' : t('validation.email');
		setError(err);
		if (err) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 600));
		setLoading(false);
		setSent(true);
	}

	return (
		<>
			<title>{`${t('auth.forgot.title')} · ${t('brand.name')}`}</title>
			<p className="label text-primary-ink">{t('auth.forgot.label')}</p>
			{sent ? (
				<>
					<h1 className="mt-1 text-2xl font-extrabold text-fg">{t('auth.forgot.sentTitle')}</h1>
					<p className="mt-2 text-sm text-muted">{t('auth.forgot.sentText', { email })}</p>
					<Button href={link('/login')} variant="outline" block className="mt-6">
						{t('auth.forgot.back')}
					</Button>
				</>
			) : (
				<>
					<h1 className="mt-1 text-2xl font-extrabold text-fg">{t('auth.forgot.title')}</h1>
					<p className="mt-2 text-sm text-muted">{t('auth.forgot.subtitle')}</p>
					<form className="mt-6 grid grid-cols-1 gap-4" onSubmit={submit} noValidate>
						<Input label={t('form.email')} type="email" icon={Mail} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required error={error} />
						<Button type="submit" size="lg" block loading={loading}>
							{t('auth.forgot.submit')}
						</Button>
					</form>
					<AppLink href={link('/login')} className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-muted hover:text-fg">
						<ArrowLeft className="size-4" aria-hidden="true" />
						{t('auth.forgot.back')}
					</AppLink>
				</>
			)}
		</>
	);
}
