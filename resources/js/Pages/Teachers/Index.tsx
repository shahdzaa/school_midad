import AppLayout from '@/Layouts/AppLayout';
import { Badge, EmptyState, PageHeader, RowActions, TableCard } from '@/Components/UI';

interface Classroom {
  id: number;
  name: string;
}

interface Teacher {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  specialization: string | null;
  classroom: Classroom | null;
}

interface Props {
  teachers: Teacher[];
}

export default function TeachersIndex({ teachers }: Props) {
  return (
    <AppLayout title="المعلمون">
      <PageHeader
        title="المعلمون"
        subtitle={`${teachers.length} معلم مسجّل`}
        action={{ label: 'إضافة معلم', href: '/teachers/create' }}
      />

      <TableCard>
        {teachers.length === 0 ? (
          <EmptyState label="إضافة معلم جديد" href="/teachers/create" />
        ) : (
          <table className="w-full text-sm" dir="rtl">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">#</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">الاسم</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">البريد الإلكتروني</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">الهاتف</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">التخصص</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400">الصف</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {teachers.map((t, idx) => (
                <tr
                  key={t.id}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-5 py-3.5 text-gray-300 text-xs">{idx + 1}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-800">{t.name}</td>
                  <td className="px-5 py-3.5 text-gray-400">{t.email}</td>
                  <td className="px-5 py-3.5 text-gray-400">{t.phone ?? '—'}</td>
                  <td className="px-5 py-3.5">
                    {t.specialization
                      ? <Badge color="amber">{t.specialization}</Badge>
                      : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-5 py-3.5">
                    {t.classroom
                      ? <Badge color="green">{t.classroom.name}</Badge>
                      : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-5 py-3.5">
                    <RowActions
                      editHref={`/teachers/${t.id}/edit`}
                      deleteHref={`/teachers/${t.id}`}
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
