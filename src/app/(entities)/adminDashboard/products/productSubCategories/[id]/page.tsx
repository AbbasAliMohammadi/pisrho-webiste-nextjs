'use client';

import { useEffect, useState } from 'react';
import { getProductSubCategory} from '../action';
import { useParams, useRouter } from 'next/navigation';

export default function EditUser() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState<any>('');
  const [description, setDescription] = useState<any>('');
  const [pid,setPId] = useState<any>();
  const [categoryId,setCategoryId] = useState<any>();
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    (async () => {
      const u = await getProductSubCategory(id as string);
      setName(u.name);
      setPId(u.id);
      setCategoryId(u.categoryId);
      setDescription(u.description);
    })();
  }, [id]);

  const deleteCategory = async()=>{
    
    const res = await fetch(`/api/productSubCategory`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: pid }),
    });
    if (res.ok) {
      router.push(`/adminDashboard/products/productCategories/${categoryId}`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete category');
    }
  }
  const handleUpdate = async (e: any) => {
    e.preventDefault();
    if (!name || !imageFile) return alert('Please fill all fields');
    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', imageFile);
    formData.append('description', description);
    formData.append('id',pid);
    const res = await fetch('/api/productSubCategory', {
      method: 'PUT',
      body: formData,
    });
    if (res.ok) {
       router.push(`/adminDashboard/products/productCategories/${categoryId}`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create category');
    }
  };


  return (
    <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ویرایش کتیگوری</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          className="border p-2 w-full"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="نام"
        />
        <input
          className="border p-2 w-full"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="نام"
        />
         <label className="block font-medium mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setImageFile(e.target.files?.[0] || null)}
          />
          <br/>
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
          ذخیره
        </button>
         <button
          onClick={(e) => {
            e.preventDefault();
            const confirmed = window.confirm("آیا مطمئین هستید میخواهید حذف کنید؟");
            if (confirmed) {
              deleteCategory();
            }
          }}
          className="bg-red-500 m-1 text-white px-4 py-2 rounded"
        >
          حذف
        </button>
      </form>
      
    </div>
    </main>
  );
}
