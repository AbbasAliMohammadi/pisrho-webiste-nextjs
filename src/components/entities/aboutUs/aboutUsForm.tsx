'use client';

import { useState } from 'react';

type AboutUsFormProps = Readonly<{
  initialTitle?: string;
  initialDescription?: string;
  initialFileName?: string | null;
  submitLabel: string;
  onSubmit: (formData: FormData) => Promise<void>;
  onDelete?: () => Promise<void>;
}>;

export default function AboutUsForm({
  initialTitle = '',
  initialDescription = '',
  initialFileName = null,
  submitLabel,
  onSubmit,
  onDelete,
}: AboutUsFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [photo, setPhoto] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      return alert('لطفا همه فیلدها را تکمیل کنید');
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    if (photo) {
      formData.append('photo', photo);
    }

    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoto(e.target.files?.[0] || null);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        className="w-full border px-3 py-2 rounded"
        placeholder="عنوان"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="w-full border px-3 py-2 rounded h-32"
        placeholder="توضیحات"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div>
        <label htmlFor="aboutus-photo" className="block font-medium mb-1">عکس (اختیاری)</label>
        <input id="aboutus-photo" type="file" accept="image/*" onChange={handleFileChange} />
        {initialFileName ? (
          <p className="text-sm text-gray-600 mt-2">فایل فعلی: {initialFileName}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-4 items-center">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {loading ? 'در حال ارسال...' : submitLabel}
        </button>

        {onDelete ? (
          <button
            type="button"
            onClick={async () => {
              const confirmed = globalThis.confirm('آیا از حذف این آیتم مطمئن هستید؟');
              if (confirmed && onDelete) {
                await onDelete();
              }
            }}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            حذف
          </button>
        ) : null}
      </div>
    </form>
  );
}
