/** Peta status -> warna Badge. Label diambil dari i18n `status.<kode>`. */
/** @type {Record<string, 'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
export const STATUS_TONE = {
	selesai: 'success',
	berjalan: 'primary',
	libur: 'neutral',
	sisa: 'warning',
	lunas: 'success',
	aman: 'success',
	pas: 'info',
	menipis: 'warning',
	habis: 'danger',
	menunggu: 'warning',
	dp: 'info',
	dibakar: 'primary',
	diantar: 'accent',
	batal: 'danger'
};
