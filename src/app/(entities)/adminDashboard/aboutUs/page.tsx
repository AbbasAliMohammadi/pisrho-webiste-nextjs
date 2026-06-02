'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getAboutUsEntries } from './action';

export default function AboutUsList() {
  const [entries, setEntries] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    (async () => {
      const { aboutUsEntries, total } = await getAboutUsEntries(search, page, pageSize);
      setEntries(aboutUsEntries);
      setTotal(total);
    })();
  }, [search, page]);

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <input
            placeholder="Search..."
            className="border p-2 rounded w-full md:w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link
            href="/adminDashboard/aboutUs/new"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            + ایجاد درباره ما
          </Link>
        </div>

        <table className="w-full border shadow">
          <thead className="bg-gray-100">
            <tr className="text-center">
              <th className="p-2">عنوان</th>
              <th className="p-2">توضیحات</th>
              <th className="p-2">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((item) => (
              <tr key={item.id} className="border-t text-center">
                <td className="p-2">{item.title || '-'}</td>
                <td className="p-2">{item.description?.slice(0, 80) || '-'}</td>
                <td className="p-2">
                  <Link
                    href={`/adminDashboard/aboutUs/${item.id}`}
                    className="text-blue-500 underline"
                  >
                    بازدید/ویرایش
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
