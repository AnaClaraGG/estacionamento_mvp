import { useEffect, useRef } from 'react';
import { AlertIcon, CheckIcon, TrashIcon } from './Icons';

const ICONES = {
  sucesso: CheckIcon,
  erro: AlertIcon,
  perigo: TrashIcon,
  info: AlertIcon,
};

export default function Modal({
  open,
  variant = 'info',
  title,
  message,
  onClose,
  children,
}) {
  const dialogRef = useRef(null);
  const Icone = ICONES[variant] || ICONES.info;

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    document.body.classList.add('modal-aberto');

    const aoPressionarTecla = (evento) => {
      if (evento.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('keydown', aoPressionarTecla);
    dialogRef.current?.querySelector('button')?.focus();

    return () => {
      document.body.classList.remove('modal-aberto');
      document.removeEventListener('keydown', aoPressionarTecla);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal__overlay" onClick={onClose} />
      <div className="modal__dialog" ref={dialogRef}>
        <div className={`modal__icon modal__icon--${variant}`}>
          <Icone />
        </div>
        <h2 className="modal__title" id="modal-title">
          {title}
        </h2>
        <p className="modal__message">{message}</p>
        <div className="modal__actions">{children}</div>
      </div>
    </div>
  );
}
