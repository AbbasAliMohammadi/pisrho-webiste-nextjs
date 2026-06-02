'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function createDocument() {
  const {id} = useParams();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit =  async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !file) return alert('Please fill all fields');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('file', file);
    formData.append('productId', id as string);
    
    setLoading(true);
    const res = await fetch('/api/document', {
      method: 'POST',
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      router.push(`/adminDashboard/products/documents/${id}`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create document');
    }
  };

  return (
     <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ثبت کاتالوگ جدید</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
       <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="نام کتیگوری"
            required
          />
        <div className="mb-4">
          <label className="block font-medium mb-1">file</label>
          <input
            type="file"
            onChange={e => setFile(e.target.files?.[0] || null)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {loading ? 'درحال ثبت...' : 'ثبت'}
        </button>
      </form>
    </div>
    </main>
  );
}
