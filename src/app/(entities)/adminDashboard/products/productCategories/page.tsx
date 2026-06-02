'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCategories } from './action';
interface Category {
  id: BigInt;
  name: string;
  image: string;
}
export default function UserList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    (async () => {
      const { productCategories, total } = await getCategories(search, page, pageSize);
      setCategories(productCategories);
      setTotal(total);
    })();
  }, [search, page]);

  return (
    <main className="container mx-auto p-4 mt-8">
    <div className="p-8">
      <div className="flex justify-between mb-4">
        <input
          placeholder="Search..."
          className="border p-2 rounded w-64"
          onChange={(e) => setSearch(e.target.value)}
        />
        <Link
          href="/adminDashboard/products/productCategories/new"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + ایجاد کتیگوری
        </Link>
      </div>

      <table className="w-full border shadow" >
        <thead className="bg-gray-100">
          <tr style={{display:'flext',justifyContent:'center',textAlign:'center'}}>
            <th className=" p-2">نام</th>
            <th className="p-2">عکس</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat: any) => (
            <tr key={cat.id} className="border-t text-center">
              <td className="p-2">{cat.name || '-'}</td>
              <td className="p-2"><img className="product-thumbnail max-h-20 max-w-20"  src={`/images/productCategory/${cat.image}`}/></td>
              <td className="p-2">
                <Link
                  href={`/adminDashboard/products/productCategories/${cat.id}`}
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
