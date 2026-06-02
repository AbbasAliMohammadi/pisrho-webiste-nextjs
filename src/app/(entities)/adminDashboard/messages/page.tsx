'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getMessages } from './action';

export default function MessagesList() {
  const [messages, setMessages] = useState<any>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize =10;

  useEffect(() => {
    (async () => {
      const { messages, total } = await getMessages(search, page, pageSize);
      setMessages(messages);
      setTotal(total);
    })();
  }, [search, page]);

  return (
    <main className="container mx-auto p-4 mt-8">
    <section>
    <div className="p-8">
      <table className="w-full border shadow" >
        <thead className="bg-gray-100">
          <tr style={{display:'flext',justifyContent:'center',textAlign:'center'}}>
            <th className=" p-2">نام</th>
            <th className="p-2">نام فاملی</th>
            <th className="p-2">ایمیل</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((m: any) => (
            <tr key={m.id} className="border-t text-center">
              <td className="p-2">{m.name || '-'}</td>
              <td className="p-2">{m.lastName || '-'}</td>
              <td className="p-2">{m.email}</td>
              <td className="p-2">
                <Link
                  href={`/adminDashboard/messages/${m.id}`}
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
    </section>
    </main>
  );
}
