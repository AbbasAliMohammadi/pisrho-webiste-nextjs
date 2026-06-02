'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getPublication, getPublicationCategories } from '../action';
import Link from 'next/link';
import { Eye } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState<any>('');
  const [description, setDescription] = useState<any>('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [titles, setTitles] = useState<any>([]);
  const [pid,setPid] = useState<any>();
  const [categoryId, setCategoryId] = useState<any>('');
  const [categories, setCategories] = useState<any>([]);
  

  useEffect(() => {
    (async () => {
      const p = await getPublication(id as string);
      setTitle(p.title);
      setDescription(p.description);
      setPid(p.id);
      setCategoryId(p.categoryId);
      setTitles(p.publicationTitles);
      const cat = await getPublicationCategories();
      setCategories(cat.categories ?? cat);
    })();
  }, [id]);

  const deletePublication = async()=>{

    const res = await fetch('/api/publication', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      router.push('/adminDashboard/publications');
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
    formData.append('publicationCategoryId',categoryId);
    formData.append('id',pid);
    const res = await fetch('/api/publication', {
      method: 'PUT',
      body: formData,
    });
    if (res.ok) {
      router.push('/adminDashboard/publications');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create publication');
    }
  };


  return (
    <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ویرایش کتیگوری</h1>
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
          <label className="block mb-1">کتیگوری</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          >
            <option value="">انتخاب کتیگوری...</option>
            {categories.map((sub:any) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>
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
                  deletePublication();
                }
              }}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              حذف
            </button>
        </div>
      </form>
      
    </div>
     <div className="p-8">
      <div className="flex justify-between mb-4">
        <Link
          href={`/adminDashboard/publications/new/publicationTitle/${id}`}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + ایجاد عنوان جدید
        </Link>
      </div>

      <table className="w-full border shadow" >
        <thead className="bg-gray-100">
          <tr style={{display:'flext',justifyContent:'center',textAlign:'center'}}>
            <th className=" p-2">عنوان</th>
            <th className=" p-2">عکس</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {titles.map((e: any) => (
            <tr key={e.id} className="border-t text-center">
              <td className="p-2">{e.title || '-'}</td>
              <td className="p-2"><img className="product-thumbnail h-20 w-20 mr-auto ml-auto"  src={`/images/publicationTitle/${e.photo}`}/></td>
              <td className="p-2">
                <Link
                  href={`/adminDashboard/publications/publicationTitles/${e.id}`}
                  className="text-blue-500 underline"
                >
                  بازدید/ویرایش
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </main>
  );
}
