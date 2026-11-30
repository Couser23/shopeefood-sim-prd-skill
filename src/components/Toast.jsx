import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;

  const styles = {
    success: 'bg-slate-900 text-white border-emerald-500/30',
    info: 'bg-slate-900 text-white border-slate-700',
    warning: 'bg-amber-950 text-amber-50 border-amber-500/40',
  };

  const Icon =
    toast.type === 'warning'
      ? AlertTriangle
      : toast.type === 'info'
        ? Info
        : CheckCircle2;

  const iconColor =
    toast.type === 'warning'
      ? 'text-amber-400'
      : toast.type === 'info'
        ? 'text-sky-400'
        : 'text-emerald-400';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-toast fixed top-4 left-1/2 z-50 flex w-[calc(100%-32px)] max-w-[388px] items-center gap-2.5 rounded-xl border px-4 py-3 shadow-lg ${styles[toast.type] || styles.success}`}
    >
      <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} />
      <p className="text-xs font-medium leading-snug">{toast.message}</p>
    </div>
  );
}
