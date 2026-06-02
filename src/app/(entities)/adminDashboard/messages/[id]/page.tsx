'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getMessage } from '../action';

export default function EditUser() {
  const { id } = useParams();
  const router = useRouter();
  const [message, setMessages] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const m = await getMessage(id as string);
      setMessages(m);
    })();
  }, [id]);


  const deleteMessage = async(id:any)=>{
    const res = await fetch(`/api/message`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: message.id.toString() }),
    });
    if (res.ok) {
      router.push('/adminDashboard/messages');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete messages');
    }
  }

  return (
        <main className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full border border-[#1c2e5b] bg-white rounded-xl shadow-lg p-6">
            <div className="flex flex-col gap-4 text-sm">
            <div>
                <span className="font-semibold text-[#1c2e5b]">نام:</span>{' '}
                {message?.name}
            </div>
            <div>
                <span className="font-semibold text-[#1c2e5b]">نام خانوادگی:</span>{' '}
                {message?.lastName || '-'}
            </div>
            <div>
                <span className="font-semibold text-[#1c2e5b]">ایمیل:</span>{' '}
                {message?.email || '-'}
            </div>
              <div>
                <span className="font-semibold text-[#1c2e5b]">شماره تلفن:</span>{' '}
                {message?.phone || '-'}
            </div>
            <div>
                <span className="font-semibold text-[#1c2e5b]">پیام:</span>
                <div className="whitespace-pre-line text-gray-700 mt-1 bg-gray-50 p-2 rounded">
                {message?.message || '-'}
                </div>
            </div>
            <div>
                <span className="font-semibold text-[#1c2e5b]">تاریخ دریافت:</span>{' '}
                {new Date(message?.receivedDate).toLocaleDateString('fa-IR')}
            </div>

            {/* ✅ دکمه حذف */}
            <button
                onClick={() => {
                const confirmed = window.confirm('آیا مطمئن هستید که می‌خواهید این پیام را حذف کنید؟');
                if (confirmed) {
                    deleteMessage(message.id); // تابع حذف را خودتان تعریف کنید
                }
                }}
                className="mt-4 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition"
            >
                حذف پیام
            </button>
            </div>
        </div>
        </main>
  );
}
