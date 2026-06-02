'use client';

import { useEffect, useState } from 'react';
import { getProductCategory, updateUser } from '../action';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSubCategories } from '../../productSubCategories/action';

export default function CategoryDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState<any>('');
  const [pid,setPId] = useState<any>();
  const [imageFile, setImageFile] = useState<File | null>(null);

  // ============ sub category =================
  const [subCategories, setSubCategories] = useState<any>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

   useEffect(() => {
      (async () => {
        const { productSubCategories, total } = await getSubCategories(search, page, pageSize,id as string);
        setSubCategories(productSubCategories);
        setTotal(total);
      })();
    }, [search, page]);


  // ================ end of sub category =================

  useEffect(() => {
    (async () => {
      const u = await getProductCategory(id as string);
      setName(u.name);
      setPId(u.id);
    })();
  }, [id]);

  const deleteCategory = async()=>{
    
    const res = await fetch(`/api/productCategory`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: pid }),
    });
    if (res.ok) {
      router.push('/adminDashboard/products/productCategories');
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
    formData.append('id',pid);
    const res = await fetch('/api/productCategory', {
      method: 'PUT',
      body: formData,
    });
    if (res.ok) {
      router.push('/adminDashboard/products/productCategories');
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
    <div className="p-8">
      <div className="flex justify-between mb-4">
        <input
          placeholder="Search..."
          className="border p-2 rounded w-64"
          onChange={(e) => setSearch(e.target.value)}
        />
        <Link
          href={`/adminDashboard/products/productCategories/new/subCategory/${id}`}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + ایجاد کتیگوری
        </Link>
      </div>

      <table className="w-full border shadow" >
        <thead className="bg-gray-100">
          <tr style={{display:'flext',justifyContent:'center',textAlign:'center'}}>
            <th className=" p-2">نام</th>
            <th className=" p-2">تشریحات</th>
            <th className="p-2">عکس</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {subCategories.map((cat: any) => (
            <tr key={cat.id} className="border-t text-center">
              <td className="p-2">{cat.name || '-'}</td>
              <td className="p-2">{cat.description || '-'}</td>
              <td className="p-2"><img className="product-thumbnail max-h-20 max-w-20"  src={`/images/productSubCategory/${cat.image}`}/></td>
              <td className="p-2">
                <Link
                  href={`/adminDashboard/products/productSubCategories/${cat.id}`}
                  className="text-blue-500 underline"
                >
                  بازدید/ویرایش
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-center mt-4 gap-2">
        {Array.from({ length: Math.ceil(total / pageSize) }, (_, i) => (
          <button
            key={i}
            className={`px-3 py-1 rounded ${
              page === i + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'
            }`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
    </main>
  );
}
