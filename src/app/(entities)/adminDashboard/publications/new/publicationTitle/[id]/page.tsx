'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function CreateUser() {
   const { id } = useParams();
   const router = useRouter();
   const [title, setTitle] = useState('');
   const [description, setDescription] = useState('');
   const [photo, setPhoto] = useState<File | null>(null);
   const [loading, setLoading] = useState(false);


  const handleSubmit =  async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !photo || !description) return alert('Please fill all fields');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('photo', photo);
    formData.append('publicationId', id as string);

    
    setLoading(true);
    const res = await fetch('/api/publicationTitle', {
      method: 'POST',
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      router.push(`/adminDashboard/publications/${id}`);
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
            onChange={e => setTitle(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="عنوان"
            required
          />
      <input
            type="text"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="توضیحات" 
            required
          />
        <div className="mb-4">
          <label className="block font-medium mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setPhoto(e.target.files?.[0] || null)}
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
