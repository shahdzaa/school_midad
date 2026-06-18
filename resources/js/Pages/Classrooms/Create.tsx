import AppLayout from '@/Layouts/AppLayout';
import { Field, FormActions, FormCard, Input, PageHeader, Textarea } from '@/Components/UI';
import { useForm } from '@inertiajs/react';

export default function ClassroomsCreate() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    description: '',
    capacity: 30,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post('/classrooms');
  }

  return (
    <AppLayout title="إضافة صف دراسي">
      <PageHeader title="إضافة صف دراسي" />

      <FormCard>
        <form onSubmit={submit}>
          <Field label="اسم الصف" error={errors.name}>
            <Input
              value={data.name}
              onChange={e => setData('name', e.target.value)}
              placeholder="مثال: الصف الأول أ"
              required
            />
          </Field>

          <Field label="الوصف (اختياري)" error={errors.description}>
            <Textarea
              value={data.description}
              onChange={e => setData('description', e.target.value)}
              placeholder="وصف مختصر للصف..."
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
