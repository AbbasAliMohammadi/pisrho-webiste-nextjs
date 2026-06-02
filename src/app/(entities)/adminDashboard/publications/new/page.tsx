'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getPublicationCategories } from '../action';

export default function CreatePublication() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [categoryId, setCategoryId] = useState<string>('');
  const [categories, setCategories] = useState<any>([]);

  useEffect(() => {
    (async () => {
      const cat = await getPublicationCategories();
      setCategories(cat.categories ?? cat);
    })();

    const preselected = searchParams.get('categoryId');
    if (preselected) {
      setCategoryId(preselected);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !photo || !description || !categoryId) return alert('Please fill all fields');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('photo', photo);
    formData.append('publicationCategoryId', categoryId);

    setLoading(true);
    const res = await fetch('/api/publication', {
      method: 'POST',
      body: formData,
    });
    setLoading(false);

    if (res.ok) {
      router.push('/adminDashboard/publications');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create publication');
    }
  };

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8 max-w-xl mx-auto">
        <h1 className="text-2xl mb-4">ثبت انتشارات جدید</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="عنوان"
            required
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="توضیحات"
            required
          />
          <div className="mb-4">
            <label htmlFor="publication-photo" className="block font-medium mb-1">Image</label>
            <input
              id="publication-photo"
              type="file"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files?.[0] || null)}
              required
            />
          </div>
          <div>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">انتخاب کتیگوری...</option>
              {categories.map((sub: any) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {loading ? 'درحال ایجاد...' : 'ایجاد'}
          </button>
        </form>
      </div>
    </main>
  );
}
