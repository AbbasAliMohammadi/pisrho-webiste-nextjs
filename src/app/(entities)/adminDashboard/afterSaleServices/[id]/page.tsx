'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getAfterSaleService } from '../action';
import Link from 'next/link';
import { Eye } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState<any>(null);
  const [description, setDescription] = useState<any>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [afid,setAfid]=useState<any>();
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    (async () => {
      const s = await getAfterSaleService(id as string);
      setTitle(s.title);
      setAfid(s.id);
      setDescription(s.description);
    })();
  }, [id]);

  const deleteProduct = async()=>{

    const res = await fetch('/api/afterSaleService', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: afid }),
    });
    if (res.ok) {
      router.push('/adminDashboard/afterSaleServices');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete afterSaleService');
    }
  }
  const handleUpdate = async (e: any) => {
    e.preventDefault();
    if (!title || !photo || !description) return alert('Please fill all fields');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('photo', photo);
    formData.append('description', description);
    formData.append('id',afid);
    const res = await fetch('/api/afterSaleService', {
      method: 'PUT',
      body: formData,
    });
    if (res.ok) {
      router.push('/adminDashboard/afterSaleServices');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create after sale service');
    }
  };


  return (
    <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ویرایش خدمات پس از فروش</h1>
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
         <label className="block font-medium mb-1">عکس</label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setPhoto(e.target.files?.[0] || null)}
          />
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
                  deleteProduct();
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
