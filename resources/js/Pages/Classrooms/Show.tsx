import AppLayout from '@/Layouts/AppLayout';
import { Badge, PageHeader, TableCard } from '@/Components/UI';
import { Link } from '@inertiajs/react';

interface Teacher {
  id: number;
  name: string;
  specialization: string | null;
  email: string;
}

interface Student {
  id: number;
  name: string;
  email: string;
  birth_date: string | null;
}

interface Classroom {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
  teachers: Teacher[];
  students: Student[];
}

interface Props {
  classroom: Classroom;
}

export default function ClassroomsShow({ classroom }: Props) {
  return (
    <AppLayout title={classroom.name}>
      <PageHeader
        title={classroom.name}
        subtitle={classroom.description ?? undefined}
      />

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'السعة الاستيعابية', value: classroom.capacity },
          { label: 'عدد الطلاب',        value: classroom.students.length },
          { label: 'عدد المعلمين',      value: classroom.teachers.length },
        ].map(s => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl px-5 py-4">
            <p className="text-xs text-gray-400 mb-1">{s.label}</p>
            <p className="text-2xl font-semibold text-gray-800">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Teachers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-700">المعلمون</h3>
            <Badge color="amber">{classroom.teachers.length}</Badge>
          </div>
          <TableCard>
            {classroom.teachers.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-gray-400">لا يوجد معلمون مضافون.</p>
            ) : (
              <table className="w-full text-sm" dir="rtl">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-right px-4 py-2.5 text-xs font-medium text-gray-400">الاسم</th>
                    <th className="text-right px-4 py-2.5 text-xs font-medium text-gray-400">التخصص</th>
                  </tr>
                </thead>
                <tbody>
                  {classroom.teachers.map(t => (
                    <tr key={t.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-800">{t.name}</td>
                      <td className="px-4 py-3">
                        <Badge color="amber">{t.specialization ?? '—'}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </TableCard>
        </div>

        {/* Students */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-700">الطلاب</h3>
            <Badge color="blue">{classroom.students.length}</Badge>
          </div>
          <TableCard>
            {classroom.students.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-gray-400">لا يوجد طلاب مضافون.</p>
            ) : (
              <table className="w-full text-sm" dir="rtl">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-right px-4 py-2.5 text-xs font-medium text-gray-400">الاسم</th>
                    <th className="text-right px-4 py-2.5 text-xs font-medium text-gray-400">تاريخ الميلاد</th>
                  </tr>
                </thead>
                <tbody>
                  {classroom.students.map(s => (
                    <tr key={s.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-800">{s.name}</td>
                      <td className="px-4 py-3 text-gray-400">{s.birth_date ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </TableCard>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/classrooms"
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          ← العودة إلى الصفوف
        </Link>
      </div>
    </AppLayout>
  );
}
