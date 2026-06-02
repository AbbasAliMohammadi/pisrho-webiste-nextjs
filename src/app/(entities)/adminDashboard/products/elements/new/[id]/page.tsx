'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function createElement() {
  const { id } = useParams();
  const router = useRouter();
   const [title, setTitle] = useState('');
   const [loading, setLoading] = useState(false);

  const handleSubmit =  async (e:React.FormEvent) => {
    e.preventDefault();
    if (!title) return alert('Please fill title');
    setLoading(true);
     const res = await fetch('/api/productElement', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, productId:id }),
    });

    setLoading(false);

    if (res.ok) {
      router.push(`/adminDashboard/products/products/${id}`);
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
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="نام عنصر"
            required
          />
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
