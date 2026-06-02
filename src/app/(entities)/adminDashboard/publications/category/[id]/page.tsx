'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getPublicationCategory, getPublicationsByCategory } from '../../action';

export default function PublicationCategoryDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState('');
  const [publications, setPublications] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    if (!id) return;

    (async () => {
      const categoryData = await getPublicationCategory(id);
      if (categoryData) {
        setName(categoryData.name);
      }

      const { publications, total } = await getPublicationsByCategory(
        id,
        page,
        pageSize,
        search,
      );

      setPublications(publications);
      setTotal(total);
    })();
  }, [id, search, page]);

  const handleUpdate = async (e: any) => {
    e.preventDefault();
    if (!name.trim()) return alert('نام دسته‌بندی را وارد کنید');

    const res = await fetch('/api/publicationCategory', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, name: name.trim() }),
    });

    if (res.ok) {
      alert('دسته‌بندی با موفقیت به‌روز شد');
      router.refresh();
    } else {
      const err = await res.json();
      alert(err.error || 'به‌روزرسانی دسته‌بندی ناموفق بود');
    }
  };

  const handleDelete = async () => {
    const confirmed = globalThis.confirm('آیا از حذف این دسته‌بندی مطمئن هستید؟');
    if (!confirmed || !id) return;

    const res = await fetch('/api/publicationCategory', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      router.push('/adminDashboard/publications');
    } else {
      const err = await res.json();
      alert(err.error || 'حذف دسته‌بندی ناموفق بود');
    }
  };

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8 max-w-2xl mx-auto">
        <h1 className="text-2xl mb-4">مدیریت دسته‌بندی انتشارات</h1>
        <form onSubmit={handleUpdate} className="space-y-4 mb-8">
          <input
            className="border p-2 w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="نام دسته‌بندی"
          />
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
              ذخیره
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              حذف دسته‌بندی
            </button>
            <Link
              href="/adminDashboard/publications"
              className="bg-gray-300 text-gray-800 px-4 py-2 rounded"
            >
              بازگشت به فهرست دسته‌بندی‌ها
            </Link>
          </div>
        </form>

        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-xl font-semibold">انتشارات مربوط به این دسته</h2>
          <Link
            href={`/adminDashboard/publications/new?categoryId=${id}`}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            + ایجاد انتشارات جدید
          </Link>
        </div>

        <div className="mb-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو در انتشارات..."
            className="border p-2 rounded w-full"
          />
        </div>

        <table className="w-full border shadow">
          <thead className="bg-gray-100">
            <tr className="text-center">
              <th className="p-2">عنوان</th>
              <th className="p-2">عکس</th>
              <th className="p-2">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {publications.map((publication: any) => (
              <tr key={publication.id} className="border-t text-center">
                <td className="p-2">{publication.title || '-'}</td>
                <td className="p-2">
                  {publication.photo ? (
                    <img
                      className="product-thumbnail max-h-20 max-w-20 mr-auto ml-auto"
                      src={`/images/publication/${publication.photo}`}
                      alt={publication.title}
                    />
                  ) : (
                    '-'
                  )}
                </td>
                <td className="p-2">
                  <Link
                    href={`/adminDashboard/publications/${publication.id}`}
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
