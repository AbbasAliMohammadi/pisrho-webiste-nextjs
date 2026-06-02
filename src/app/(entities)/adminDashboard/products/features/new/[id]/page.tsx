'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function createElement() {
  const { id } = useParams();
  const router = useRouter();
   const [featureName, setFeatureName] = useState('');
   const [value,setValue] = useState('');
   const [loading, setLoading] = useState(false);

  const handleSubmit =  async (e:React.FormEvent) => {
    e.preventDefault();
    if (!featureName) return alert('Please fill feature name');
    if (!value) return alert('Please fill value');
    setLoading(true);
     const res = await fetch('/api/productFeature', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ featureName,value, productElementId:id }),
    });

    setLoading(false);

    if (res.ok) {
      router.push(`/adminDashboard/products/elements/${id}`);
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
            value={featureName}
            onChange={e => setFeatureName(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="نام ویژگی"
            required
          />
        <input
            type="text"
            value={value}
            onChange={e => setValue(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="ویژگی "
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
