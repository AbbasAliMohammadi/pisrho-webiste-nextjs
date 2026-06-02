'use client';

import { useEffect, useState } from 'react';
import { getUser, updateUser } from '../action';
import { useParams, useRouter } from 'next/navigation';

export default function EditUser() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const u = await getUser(id as string);
      setUser(u);
    })();
  }, [id]);

  const handleUpdate = async (e: any) => {
    e.preventDefault();
    await updateUser(id as string, user);
    router.push('/users');
  };

  const deleteUser = async()=>{
    const res = await fetch(`/api/users`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: user.id }),
    });
    if (res.ok) {
      router.push('/adminDashboard/users');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete user');
    }
  }


  return (
     <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ویرایش کاربر</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        {user?.name && (
         <input
          className="border p-2 w-full"
          value={user.name ?? ''}
          placeholder="Name"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        )}
          {user?.name && (
        <input
          className="border p-2 w-full"
          value={user.email}
          placeholder="Email"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
         )}
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
          ذخیره
        </button>
          <button
          onClick={(e) => {
            e.preventDefault();
            const confirmed = window.confirm("آیا مطمئین هستید میخواهید حذف کنید؟");
            if (confirmed) {
              deleteUser();
            }
          }}
          className="bg-red-500 m-1 text-white px-4 py-2 rounded"
        >
          حذف
        </button>
      </form>
    </div>
    </main>
  );
}
