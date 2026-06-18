import AppLayout from '@/Layouts/AppLayout';
import { Badge, EmptyState, PageHeader, RowActions, TableCard } from '@/Components/UI';

interface Classroom {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
  teachers_count: number;
  students_count: number;
}

interface Props {
  classrooms: Classroom[];
}

export default function ClassroomsIndex({ classrooms }: Props) {
  return (
    <AppLayout title="الصفوف الدراسية">
      <PageHeader
        title="الصفوف الدراسية"
        subtitle={`${classrooms.length} صف مسجّل`}
        action={{ label: 'إضافة صف', href: '/classrooms/create' }}
      />

      <TableCard>
        {classrooms.length === 0 ? (
          <EmptyState label="إضافة صف جديد" href="/classrooms/create" />
        ) : (
          <table className="w-full text-sm" dir="rtl">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">#</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">اسم الصف</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">الوصف</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">السعة</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">الطلاب</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">المعلمون</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {classrooms.map((cls, idx) => (
                <tr
                  key={cls.id}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-5 py-3.5 text-gray-300 text-xs">{idx + 1}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-800">{cls.name}</td>
                  <td className="px-5 py-3.5 text-gray-400 max-w-[200px] truncate">
                    {cls.description ?? '—'}
                  </td>
                  <td className="px-5 py-3.5 text-gray-600">{cls.capacity}</td>
                  <td className="px-5 py-3.5">
                    <Badge color="blue">{cls.students_count} طالب</Badge>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge color="amber">{cls.teachers_count} معلم</Badge>
                  </td>
                  <td className="px-5 py-3.5">
                    <RowActions
                      showHref={`/classrooms/${cls.id}`}
                      editHref={`/classrooms/${cls.id}/edit`}
                      deleteHref={`/classrooms/${cls.id}`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </TableCard>
    </AppLayout>
  );
}
