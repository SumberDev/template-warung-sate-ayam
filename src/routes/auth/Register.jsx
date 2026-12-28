import { useState } from 'react';
import { User, Mail, Lock } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Checkbox from '../../lib/components/Checkbox.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useGoto } from '../../lib/utils/navigation.js';

export default function Register() {
	const goto = useGoto();
	const [form, setForm] = useState({ name: '', role: 'pembakar', email: '', password: '' });
	const [agree, setAgree] = useState(false);
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	/** @param {keyof typeof form} key */
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

	/** @param {import('react').FormEvent} e */
	async function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 3) next.name = t('validation.required');
		if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = t('validation.email');
		if (form.password.length < 8) next.password = t('validation.minPassword', { min: 8 });
		if (!agree) next.agree = t('validation.agree');
		setErrors(next);
		if (Object.keys(next).length) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 700));
		setLoading(false);
		toast.success(t('auth.register.success'));
		goto(link('/dashboard'));
	}

	return (
		<>
			<title>{`${t('auth.register.title')} · ${t('brand.name')}`}</title>
			<p className="label text-primary-ink">{t('auth.register.label')}</p>
			<h1 className="mt-1 text-2xl font-extrabold text-fg">{t('auth.register.title')}</h1>
			<p className="mt-2 text-sm text-muted">{t('auth.register.subtitle')}</p>

			<form className="mt-6 grid grid-cols-1 gap-4" onSubmit={submit} noValidate>
				<Input label={t('form.fullName')} icon={User} {...field('name')} autoComplete="name" required error={errors.name} />
				<Select label={t('form.role')} options={[{ value: 'pembakar', label: t('role.pembakar') }, { value: 'kasir', label: t('role.kasir') }, { value: 'pemilik', label: t('role.pemilik') }]} {...field('role')} />
				<Input label={t('form.email')} type="email" icon={Mail} {...field('email')} autoComplete="email" required error={errors.email} />
				<Input label={t('form.password')} type="password" icon={Lock} {...field('password')} autoComplete="new-password" required hint={t('auth.register.passwordHint')} error={errors.password} />
				<div>
					<Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)} label={t('auth.register.agree')} />
					{errors.agree && <p className="mt-1 text-xs font-semibold text-bad">{errors.agree}</p>}
				</div>
				<Button type="submit" size="lg" block loading={loading}>
					{t('auth.register.submit')}
				</Button>
			</form>

			<p className="mt-6 text-center text-sm text-muted">
				{t('auth.register.haveAccount')}{' '}
				<AppLink href={link('/login')} className="inline-flex min-h-11 items-center font-bold text-primary-ink underline underline-offset-4">
					{t('auth.register.login')}
				</AppLink>
			</p>
		</>
	);
}
