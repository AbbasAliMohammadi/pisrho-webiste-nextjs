'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getElement} from '../action';

export default function elementDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState<any>('');
  const [eid,setEid] = useState<any>();
  const [productId, setProductId] = useState<any>('');

  // ============ sub category =================
  const [features, setFeatures] = useState<any>([]);

   useEffect(() => {
      (async () => {
        const  element = await getElement(id as string);
        setTitle(element.name);
        setEid(element.id);
        setProductId(element.productId);
        setFeatures(element.productFeatures);
      })();
    },[id]);



  const deleteElement = async()=>{
    
    const res = await fetch(`/api/productElement`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: eid }),
    });
    if (res.ok) {
      router.push(`/adminDashboard/products/products/${productId}`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete category');
    }
  }
  const handleUpdate = async (e: any) => {
    e.preventDefault();

    const res = await fetch('/api/productElement', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({id:eid, title}),
    });
    if (res.ok) {
       router.push(`/adminDashboard/products/products/${productId}`);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create category');
    }
  };
  const deleteFeature = async (featureId: string) => {
    const res = await fetch('/api/productFeature', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: featureId }),
    });

    if (res.ok) {
        router.push(`/adminDashboard/products/elements/${id}`);
        window.location.reload(); // This forces a full page refresh
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete feature');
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
          onChange={e => setTitle(e.target.value)}
          placeholder="نام"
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
              deleteElement();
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
        <Link
          href={`/adminDashboard/products/features/new/${id}`}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + ایجاد ویژگی
        </Link>
      </div>

      <table className="w-full border shadow" >
        <thead className="bg-gray-100">
          <tr style={{display:'flext',justifyContent:'center',textAlign:'center'}}>
            <th className=" p-2">نان ویژگی</th>
            <th className=" p-2">مشخصه</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {features.map((f: any) => (
            <tr key={f.id} className="border-t text-center">
              <td className="p-2">{f.featureName || '-'}</td>
              <td className="p-2">{f.value || '-'}</td>
              <td className="p-2">
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        const confirmed = window.confirm("آیا مطمئین هستید میخواهید حذف کنید؟");
                        if (confirmed) {
                        deleteFeature(f.id);
                        }
                    }}
                    className="bg-red-500 m-1 text-white px-4 py-2 rounded"
                    >
                    حذف
                    </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </main>
  );
}
