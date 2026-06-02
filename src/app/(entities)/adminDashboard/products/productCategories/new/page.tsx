'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createProductCategory } from '../action';

export default function CreateCategory() {
  const router = useRouter();
   const [name, setName] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
   const [loading, setLoading] = useState(false);

  const handleSubmit =  async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !imageFile) return alert('Please fill all fields');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', imageFile);

    
    setLoading(true);
    const res = await fetch('/api/productCategory', {
      method: 'POST',
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      router.push('/adminDashboard/products/productCategories');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create category');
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
