import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const styles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />,
    error: <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />,
    warning: <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />,
    info: <Info className="h-5 w-5 text-blue-500 shrink-0" />,
  };

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 border rounded-xl shadow-lg animate-fade-in-up max-w-sm w-full ${styles[type]}`}
      role="alert"
      id="toast-notification"
    >
      {icons[type]}
      <div className="flex-1 text-sm font-semibold leading-relaxed">{message}</div>
      <button
        onClick={onClose}
        className="p-1 hover:bg-black/5 rounded-lg text-gray-500 hover:text-gray-800 transition"
        aria-label="Dismiss toast"
        id="toast-close"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Toast;
