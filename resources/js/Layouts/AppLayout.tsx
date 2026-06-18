import { Link, usePage } from '@inertiajs/react';
import { ReactNode } from 'react';
import { PageProps } from '@/types';

interface Props {
  children: ReactNode;
  title?: string;
}
 
const navItems = [
  { href: '/dashboard',   label: 'لوحة التحكم',    icon: '🏠' },
  { href: '/classrooms',  label: 'الصفوف الدراسية', icon: '🚪' },
  { href: '/teachers',    label: 'المعلمون',         icon: '👨‍🏫' },
  { href: '/students',    label: 'الطلاب',           icon: '👨‍🎓' },
];

export default function AppLayout({ children, title }: Props) {
  const { url, props } = usePage<PageProps>();
  const user = props.auth.user;

  return (
    <div className="flex h-screen bg-gray-50 font-sans" dir="rtl">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-l border-gray-200 flex flex-col shrink-0">
        <div className="px-5 py-5 border-b border-gray-100">
          <h1 className="text-sm font-semibold text-gray-800">🏫 المدرسة الذكية</h1>
          <p className="text-xs text-gray-400 mt-0.5">نظام إدارة المدرسة</p>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {navItems.map(item => {
            const active = url.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                  active
                    ? 'bg-emerald-50 text-emerald-700 font-medium'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-semibold text-emerald-700">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-xs font-medium text-gray-800">{user.name}</p>
              <Link
                href="/logout"
                method="post"
                as="button"
                className="text-xs text-gray-400 hover:text-red-500 transition-colors"
              >
                تسجيل الخروج
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {title && (
          <header className="px-8 py-4 bg-white border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-800">{title}</h2>
          </header>
        )}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
