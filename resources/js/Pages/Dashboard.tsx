import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';

const cards = [
  { label: 'الصفوف الدراسية', href: '/classrooms', icon: '🚪', desc: 'إدارة الصفوف والشعب' },
  { label: 'المعلمون',         href: '/teachers',   icon: '👨‍🏫', desc: 'إدارة بيانات المعلمين' },
  { label: 'الطلاب',           href: '/students',   icon: '👨‍🎓', desc: 'إدارة بيانات الطلاب' },
];

export default function Dashboard() {
  return (
    <AppLayout title="لوحة التحكم">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">أهلاً بك 👋</h1>
        <p className="text-sm text-gray-500 mt-1">اختر أحد الأقسام للبدء</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {cards.map(card => (
          <Link
            key={card.href}
            href={card.href}
            className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-sm hover:border-emerald-200 transition-all"
          >
            <div className="text-3xl mb-3">{card.icon}</div>
            <p className="text-sm font-semibold text-gray-800">{card.label}</p>
            <p className="text-xs text-gray-400 mt-1">{card.desc}</p>
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}
