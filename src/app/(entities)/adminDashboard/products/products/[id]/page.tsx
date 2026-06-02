'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getProduct } from '../action';
import { getAllSubCategories } from '../../productSubCategories/action';
import Link from 'next/link';
import { Eye } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState<any>('');
  const [description, setDescription] = useState<any>('');
  const [model, setModel] = useState<any>('');
  const [subCategoryId, setSubCategoryId] = useState<any>('');
  const [pid,setPId] = useState<any>();
  const [photo, setPhoto] = useState<File | null>(null);
  const [subCategories, setSubCategories] = useState<any>([]);
  const [elements, setElements] = useState<any>([]);

  useEffect(() => {
    (async () => {
      const p = await getProduct(id as string);
      setName(p.name);
      setDescription(p.description); 
      setModel(p.model);
      setSubCategoryId(p.subCategoryId);
      setPId(p.id);
      setElements(p.productElements);
      const subCat = await getAllSubCategories();
      setSubCategories(subCat);
    })();
  }, [id]);

  const deleteProduct = async()=>{

    const res = await fetch('/api/product', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: pid }),
    });
    if (res.ok) {
      router.push('/adminDashboard/products/products');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete product');
    }
  }
  const handleUpdate = async (e: any) => {
    e.preventDefault();
    if (!name || !photo || !model) return alert('Please fill all fields');
    const formData = new FormData();
    formData.append('name', name);
    formData.append('photo', photo);
    formData.append('model', model);
    formData.append('description', description);
    formData.append('subCategoryId', subCategoryId);
    formData.append('id',pid);
    const res = await fetch('/api/product', {
      method: 'PUT',
      body: formData,
    });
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
          value={model}
          onChange={e => setModel(e.target.value)}
          placeholder="مدل"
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
            value={subCategoryId}
            onChange={(e) => setSubCategoryId(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          >
            <option value="">انتخاب کتیگوری...</option>
            {subCategories.map((sub:any) => (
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
                  deleteProduct();
                }
              }}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              حذف
            </button>

            <Link href={`/adminDashboard/products/documents/${pid}`} className="flex items-center space-x-2 text-blue-600 hover:underline">
              <Eye className="w-5 h-5" />
              <span className="font-medium">کاتالوگ</span>
            </Link>
        </div>
      </form>
      
    </div>
     <div className="p-8">
      <div className="flex justify-between mb-4">
        <Link
          href={`/adminDashboard/products/elements/new/${id}`}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + ایجاد عنصر جدید
        </Link>
      </div>

      <table className="w-full border shadow" >
        <thead className="bg-gray-100">
          <tr style={{display:'flext',justifyContent:'center',textAlign:'center'}}>
            <th className=" p-2">عنوان</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {elements.map((e: any) => (
            <tr key={e.id} className="border-t text-center">
              <td className="p-2">{e.title || '-'}</td>
              <td className="p-2">
                <Link
                  href={`/adminDashboard/products/elements/${e.id}`}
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
