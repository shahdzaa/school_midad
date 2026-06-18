import AppLayout from '@/Layouts/AppLayout';
import { Field, FormActions, FormCard, Input, PageHeader, Textarea } from '@/Components/UI';
import { useForm } from '@inertiajs/react';

interface Classroom {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
}

interface Props {
  classroom: Classroom;
}

export default function ClassroomsEdit({ classroom }: Props) {
  const { data, setData, put, processing, errors } = useForm({
    name: classroom.name,
    description: classroom.description ?? '',
    capacity: classroom.capacity,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    put(`/classrooms/${classroom.id}`);
  }

  return (
    <AppLayout title="تعديل صف دراسي">
      <PageHeader title={`تعديل: ${classroom.name}`} />

      <FormCard>
        <form onSubmit={submit}>
          <Field label="اسم الصف" error={errors.name}>
            <Input
              value={data.name}
              onChange={e => setData('name', e.target.value)}
              required
            />
          </Field>

          <Field label="الوصف (اختياري)" error={errors.description}>
            <Textarea
              value={data.description}
              onChange={e => setData('description', e.target.value)}
              rows={3}
            />
          </Field>

          <Field label="السعة الاستيعابية" error={errors.capacity}>
            <Input
              type="number"
              value={data.capacity}
              onChange={e => setData('capacity', Number(e.target.value))}
              min={1}
              max={100}
            />
          </Field>

          <FormActions cancelHref="/classrooms" />
        </form>
      </FormCard>
    </AppLayout>
  );
}
