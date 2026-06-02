'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getUsers } from './action';
interface User {
  id: string;
  name: string | null;
  email: string;
  password: string;
  emailVerified: Date | null;
}
export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 5;

  useEffect(() => {
    (async () => {
      const { users, total } = await getUsers(search, page, pageSize);
      setUsers(users);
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
          href="/adminDashboard/users/new"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + ایجاد کاربر
        </Link>
      </div>

      <table className="w-full border shadow" >
        <thead className="bg-gray-100">
          <tr style={{display:'flext',justifyContent:'center',textAlign:'center'}}>
            <th className=" p-2">نام</th>
            <th className="p-2">ایمیل</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user: any) => (
            <tr key={user.id} className="border-t text-center">
              <td className="p-2">{user.name || '-'}</td>
              <td className="p-2">{user.email}</td>
              <td className="p-2">
                <Link
                  href={`/adminDashboard/users/${user.id}`}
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
