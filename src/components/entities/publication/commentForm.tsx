'use client';

import { useState } from 'react';

export default function CommentForm({ publicationId }: { publicationId: bigint }) {
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const pid = publicationId.toString();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const res = await fetch(`/api/publicationComment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, comment,pid }),
    });

    if (res.ok) {
      setName('');
      setComment('');
      setMessage('✅ نظر شما با موفقیت ثبت شد.');
    } else {
      setMessage('❌ خطا در ثبت نظر.');
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="نام شما"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full p-3 border border-gray-300 rounded"
      />
      <textarea
        placeholder="نظر شما"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={5}
        required
        className="w-full p-3 border border-gray-300 rounded"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-[#1c2e5b] text-white py-2 px-4 rounded hover:bg-[#1c2e5b] transition"
      >
        {loading ? 'در حال ارسال...' : 'ارسال نظر'}
      </button>
      {message && <p className="text-sm text-gray-600">{message}</p>}
    </form>
  );
}
