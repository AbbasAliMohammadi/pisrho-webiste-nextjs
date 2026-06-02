'use client';

import { useState } from 'react';
import { useRouter,useParams } from 'next/navigation';

export default function CreateSubCategory() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState('');
   const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
   const [loading, setLoading] = useState(false);

  const handleSubmit =  async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !imageFile) return alert('Please fill all fields');
    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', imageFile);
    formData.append('description', description);
    formData.append('categoryId', id as string);

    
    setLoading(true);
    const res = await fetch('/api/productSubCategory', {
      method: 'POST',
      body: formData,
    });
    console.log(res);

    setLoading(false);

    if (res.ok) {
      router.push(`/adminDashboard/products/productCategories/${id}`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create sub category');
    }
  };

  return (
     <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ایجاد کتیگوری جدید</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
       <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="نام کتیگوری"
            required
          />
        <input
            type="text"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="تشریحات"
            required
          />
        <div className="mb-4">
          <label className="block font-medium mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setImageFile(e.target.files?.[0] || null)}
            required
          />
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
