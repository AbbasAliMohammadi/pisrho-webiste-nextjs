'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAllSubCategories} from '../../productSubCategories/action';

export default function CreateUser() {
  const router = useRouter();
   const [name, setName] = useState('');
   const [model, setModel] = useState('');
   const [description, setDescription] = useState('');
   const [photo, setPhoto] = useState<File | null>(null);
   const [loading, setLoading] = useState(false);
   const [subCategoryId, setSubCategoryId] = useState<string>('');
   const [subCategories, setSubCategories] = useState<any>([]);

   useEffect(() => {
   (async () => {
        const subCat = await getAllSubCategories();
        setSubCategories(subCat);
      })();
   }, []);


  const handleSubmit =  async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !photo || !model) return alert('Please fill all fields');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('model', model);
    formData.append('description', description);
    formData.append('photo', photo);
    formData.append('subCategoryId', subCategoryId);

    
    setLoading(true);
    const res = await fetch('/api/product', {
      method: 'POST',
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      router.push('/adminDashboard/products/products');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create category');
    }
  };

  return (
     <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ایجاد محصول جدید</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
       <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="نام"
            required
          />
       <input
            type="text"
            value={model}
            onChange={e => setModel(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="مدل"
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
        <div>
            <select
              value={subCategoryId}
              onChange={(e) => setSubCategoryId(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">انتخاب کتیگوری...</option>
              {subCategories.map((sub:any) => (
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
