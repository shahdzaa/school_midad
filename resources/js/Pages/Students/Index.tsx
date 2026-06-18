import AppLayout from '@/Layouts/AppLayout';
import { Badge, EmptyState, PageHeader, RowActions, TableCard } from '@/Components/UI';

interface Classroom {
  id: number;
  name: string;
}

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  birth_date: string | null;
  classroom: Classroom | null;
}

interface Props {
  students: Student[];
}

export default function StudentsIndex({ students }: Props) {
  return (
    <AppLayout title="الطلاب">
      <PageHeader
        title="الطلاب"
        subtitle={`${students.length} طالب مسجّل`}
        action={{ label: 'إضافة طالب', href: '/students/create' }}
      />

      <TableCard>
        {students.length === 0 ? (
          <EmptyState label="إضافة طالب جديد" href="/students/create" />
        ) : (
          <table className="w-full text-sm" dir="rtl">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">#</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">الاسم</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">البريد الإلكتروني</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">الهاتف</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">تاريخ الميلاد</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">الصف</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {students.map((s, idx) => (
                <tr
                  key={s.id}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-5 py-3.5 text-gray-300 text-xs">{idx + 1}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-800">{s.name}</td>
                  <td className="px-5 py-3.5 text-gray-400">{s.email}</td>
                  <td className="px-5 py-3.5 text-gray-400">{s.phone ?? '—'}</td>
                  <td className="px-5 py-3.5 text-gray-400">{s.birth_date ?? '—'}</td>
                  <td className="px-5 py-3.5">
                    {s.classroom
                      ? <Badge color="green">{s.classroom.name}</Badge>
                      : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-5 py-3.5">
                    <RowActions
                      editHref={`/students/${s.id}/edit`}
                      deleteHref={`/students/${s.id}`}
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
