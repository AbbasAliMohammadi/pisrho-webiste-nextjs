'use client';

import { useRouter } from 'next/navigation';
import AboutUsForm from '@/components/entities/aboutUs/aboutUsForm';

export default function NewAboutUs() {
  const router = useRouter();

  const handleSubmit = async (formData: FormData) => {
    const res = await fetch('/api/aboutUs', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      router.push('/adminDashboard/aboutUs');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create About Us item');
    }
  };

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8 max-w-xl mx-auto">
        <h1 className="text-2xl mb-4">ایجاد درباره ما</h1>
        <AboutUsForm submitLabel="ایجاد" onSubmit={handleSubmit} />
      </div>
    </main>
  );
}
