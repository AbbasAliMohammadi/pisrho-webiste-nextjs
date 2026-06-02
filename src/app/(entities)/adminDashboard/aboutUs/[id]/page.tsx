'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import AboutUsForm from '@/components/entities/aboutUs/aboutUsForm';
import { getAboutUsById } from '../action';

export default function AboutUsEdit() {
  const { id } = useParams();
  const router = useRouter();
  const [initialData, setInitialData] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const item = await getAboutUsById(id);
      setInitialData(item);
    })();
  }, [id]);

  const handleSubmit = async (formData: FormData) => {
    if (!id) return;
    formData.append('id', id as string);
    const res = await fetch('/api/aboutUs', {
      method: 'PUT',
      body: formData,
    });

    if (res.ok) {
      router.push('/adminDashboard/aboutUs');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to update About Us item');
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    const confirmed = globalThis.confirm('آیا مطمئن هستید میخواهید حذف کنید؟');
    if (!confirmed) return;

    const res = await fetch('/api/aboutUs', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      router.push('/adminDashboard/aboutUs');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete About Us item');
    }
  };

  if (!initialData) {
    return (
      <main className="container mx-auto p-4 mt-8">
        <div className="p-8 max-w-xl mx-auto">در حال بارگذاری...</div>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8 max-w-xl mx-auto">
        <h1 className="text-2xl mb-4">ویرایش درباره ما</h1>
        <AboutUsForm
          initialTitle={initialData.title}
          initialDescription={initialData.description}
          initialFileName={initialData.file}
          submitLabel="ذخیره"
          onSubmit={handleSubmit}
          onDelete={handleDelete}
        />
      </div>
    </main>
  );
}
