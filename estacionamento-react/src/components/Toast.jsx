import { useEffect } from 'react';
import { CheckIcon } from './Icons';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) {
      return undefined;
    }

    const temporizador = window.setTimeout(() => {
      onClose();
    }, 4000);

    return () => window.clearTimeout(temporizador);
  }, [message, onClose]);

  if (!message) {
    return null;
  }

  return (
    <div className="toast" role="status" aria-live="polite">
      <CheckIcon />
      <span>{message}</span>
    </div>
  );
}
