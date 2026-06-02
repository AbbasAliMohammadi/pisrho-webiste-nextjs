'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getProjetAndCustomer } from "../action";

export default function editProject() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTile] = useState<any>('');
  const [description, setDescription] = useState<any>('');
  const [pid,setPId] = useState<any>();
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    (async () => {
      const p = await getProjetAndCustomer(id as string);
      setTile(p.title);
      setPId(p.id);
      setDescription(p.description);
    })();
  }, [id]);

  
  const handleUpdate = async (e: any) => {
    e.preventDefault();
    if (!title || !imageFile || !description) return alert('Please fill all fields');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('photo', imageFile);
    formData.append('description', description);
    formData.append('id',pid);
    const res = await fetch('/api/projectAndCustomer', {
      method: 'PUT',
      body: formData,
    });
    if (res.ok) {
       router.push(`/adminDashboard/projectAndCustomer`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create projectAndCustomer');
    }
  };

   const deleteProject = async()=>{
    
    const res = await fetch(`/api/projectAndCustomer`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: pid }),
    });
    if (res.ok) {
      router.push(`/adminDashboard/projectAndCustomer`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete category');
    }
  }


  return (
    <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ویرایش کتیگوری</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          className="border p-2 w-full"
          value={title}
          onChange={e => setTile(e.target.value)}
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
              deleteProject();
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
