'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewPublicationCategory() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return alert('نام دسته‌بندی را وارد کنید');

    setLoading(true);
    const res = await fetch('/api/publicationCategory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim() }),
    });
    setLoading(false);

    if (res.ok) {
      router.push('/adminDashboard/publications');
    } else {
      const err = await res.json();
      alert(err.error || 'ثبت دسته‌بندی انجام نشد');
    }
  };

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8 max-w-xl mx-auto">
        <h1 className="text-2xl mb-4">ایجاد دسته‌بندی جدید انتشارات</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="نام دسته‌بندی"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {loading ? 'در حال ذخیره...' : 'ثبت دسته‌بندی'}
          </button>
        </form>
      </div>
    </main>
  );
}
