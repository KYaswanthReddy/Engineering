import { CheckCircle2, AlertCircle } from 'lucide-react';

export function ToastBanner({ toasts }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast is-${toast.type || 'success'}`}>
          {toast.type === 'error' ? (
            <AlertCircle size={16} color="#f87171" />
          ) : (
            <CheckCircle2 size={16} color="#14d9a2" />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
