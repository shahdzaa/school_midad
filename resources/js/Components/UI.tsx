import { Link } from '@inertiajs/react';
import { ReactNode } from 'react';

/* ── Badge ── */
type BadgeColor = 'green' | 'blue' | 'amber' | 'gray' | 'red';

const badgeStyles: Record<BadgeColor, string> = {
  green: 'bg-emerald-50 text-emerald-700',
  blue:  'bg-blue-50 text-blue-700',
  amber: 'bg-amber-50 text-amber-700',
  gray:  'bg-gray-100 text-gray-600',
  red:   'bg-red-50 text-red-600',
};

export function Badge({ children, color = 'gray' }: { children: ReactNode; color?: BadgeColor }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeStyles[color]}`}>
      {children}
    </span>
  );
}

/* ── PageHeader ── */
export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
        >
          + {action.label}
        </Link>
      )}
    </div>
  );
}

/* ── Table wrapper ── */
export function TableCard({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      {children}
    </div>
  );
}

/* ── EmptyState ── */
export function EmptyState({ label, href }: { label: string; href: string }) {
  return (
    <div className="py-16 flex flex-col items-center gap-3 text-center">
      <p className="text-gray-400 text-sm">لا توجد بيانات بعد.</p>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors"
      >
        + {label}
      </Link>
    </div>
  );
}

/* ── Row action buttons ── */
export function RowActions({
  editHref,
  deleteHref,
  showHref,
}: {
  editHref: string;
  deleteHref: string;
  showHref?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      {showHref && (
        <Link
          href={showHref}
          className="px-2.5 py-1 text-xs border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50 transition-colors"
        >
          عرض
        </Link>
      )}
      <Link
        href={editHref}
        className="px-2.5 py-1 text-xs border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50 transition-colors"
      >
        تعديل
      </Link>
      <Link
        href={deleteHref}
        method="delete"
        as="button"
        onBefore={() => confirm('هل أنت متأكد من الحذف؟')}
        className="px-2.5 py-1 text-xs border border-red-200 rounded-md text-red-500 hover:bg-red-50 transition-colors"
      >
        حذف
      </Link>
    </div>
  );
}

/* ── Form card wrapper ── */
export function FormCard({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-lg bg-white border border-gray-200 rounded-xl p-6">
      {children}
    </div>
  );
}

/* ── Form field ── */
export function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-5">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

/* ── Input ── */
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 bg-white placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition
        ${props.className ?? ''}`}
    />
  );
}

/* ── Textarea ── */
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 bg-white placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition resize-none
        ${props.className ?? ''}`}
    />
  );
}

/* ── Select ── */
export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 bg-white
        focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition
        ${props.className ?? ''}`}
    />
  );
}

/* ── Form actions ── */
export function FormActions({ cancelHref }: { cancelHref: string }) {
  return (
    <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
      <button
        type="submit"
        className="px-5 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
      >
        حفظ
      </button>
      <Link
        href={cancelHref}
        className="px-5 py-2 text-sm text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        إلغاء
      </Link>
    </div>
  );
}
