'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getPublicationCategories } from './action';

export default function PublicationCategories() {
  const [categories, setCategories] = useState<any>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    (async () => {
      const { categories, total } = await getPublicationCategories(page, pageSize, search);
      setCategories(categories);
      setTotal(total);
    })();
  }, [search, page]);

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
          <div className="flex gap-2 items-center">
            <input
              placeholder="جستجوی دسته‌بندی..."
              className="border p-2 rounded w-full md:w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Link
            href="/adminDashboard/publications/category/new"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            + ایجاد دسته‌بندی انتشارات
          </Link>
        </div>

        <table className="w-full border shadow">
          <thead className="bg-gray-100">
            <tr className="text-center">
              <th className="p-2">نام دسته‌بندی</th>
              <th className="p-2">تعداد انتشارات</th>
              <th className="p-2">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category: any) => (
              <tr key={category.id} className="border-t text-center">
                <td className="p-2">{category.name || '-'}</td>
                <td className="p-2">{category._count?.publication ?? 0}</td>
                <td className="p-2">
                  <Link
                    href={`/adminDashboard/publications/category/${category.id}`}
                    className="text-blue-500 underline"
                  >
                    بازدید / ویرایش
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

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
