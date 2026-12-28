import Modal from '../components/Modal.jsx';
import Button from '../components/Button.jsx';
import { toast } from '../stores/toast.js';
import { t } from '../i18n/index.js';

/** Konfirmasi hapus. Tampil bila `crud.confirmId` terisi. */
export default function ConfirmDelete({ crud }) {
	return (
		<Modal
			open={!!crud.confirmId}
			onClose={() => crud.setConfirmId(null)}
			title={t('confirm.title')}
			size="sm"
			footer={
				<>
					<Button variant="ghost" onClick={() => crud.setConfirmId(null)}>
						{t('action.cancel')}
					</Button>
					<Button
						variant="danger"
						onClick={() => {
							crud.remove();
							toast.success(t('toast.deleted'));
						}}
					>
						{t('action.delete')}
					</Button>
				</>
			}
		>
			<p className="text-sm">{t('confirm.text', { id: crud.confirmId ?? '' })}</p>
		</Modal>
	);
}
