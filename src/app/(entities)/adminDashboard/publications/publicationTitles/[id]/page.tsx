'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getPublicationTitle } from './action';

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState<any>('');
  const [description, setDescription] = useState<any>('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [pid,setPid] = useState<any>();
  

  useEffect(() => {
    (async () => {
      const p = await getPublicationTitle(id as string);
      setTitle(p.title);
      setDescription(p.description);
      setPid(p.publicationId);
    })();
  }, [id]);

  const deletePublicationTitle = async()=>{

    const res = await fetch('/api/publicationTitle', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      router.push(`/adminDashboard/publications/${pid}`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete publication');
    }
  }
  const handleUpdate = async (e: any) => {
    e.preventDefault();
    if (!title || !photo || !description) return alert('Please fill all fields');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('photo', photo);
    formData.append('description', description);
    formData.append('publicationCategoryId',pid);
    formData.append('id',id as string);
    const res = await fetch('/api/publicationTitle', {
      method: 'PUT',
      body: formData,
    });
    if (res.ok) {
      router.push(`/adminDashboard/publications/${pid}`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create publication');
    }
  };


  return (
    <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ویرایش عنوان انتشار</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          className="border p-2 w-full"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="عنوان"
        />
         <input
          className="border p-2 w-full"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="توضیحات"
        />
         <label className="block font-medium mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setPhoto(e.target.files?.[0] || null)}
          />
          <div>
          
        </div>
          <br/>
       
        <div className="flex items-center space-x-4">
           <button type="submit" className="bg-green-500 text-white m-2 px-4 py-2 rounded">
            ذخیره
          </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                const confirmed = window.confirm("آیا مطمئین هستید میخواهید حذف کنید؟");
                if (confirmed) {
                  deletePublicationTitle();
                }
              }}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              حذف
            </button>
        </div>
      </form>
      
    </div>
    </main>
  );
}
