'use client';

import { useState } from 'react';

type CompanyBranchFormProps = Readonly<{
  initialName?: string;
  submitLabel: string;
  onSubmit: (formData: FormData) => Promise<void>;
  onDelete?: () => Promise<void>;
}>;

export default function CompanyBranchForm({
  initialName = '',
  submitLabel,
  onSubmit,
  onDelete,
}: CompanyBranchFormProps) {
  const [name, setName] = useState(initialName);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      return alert('نام شعبه را وارد کنید');
    }

    const formData = new FormData();
    formData.append('name', name.trim());

    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        className="w-full border px-3 py-2 rounded"
        placeholder="نام شعبه"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="flex flex-wrap gap-3 items-center">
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
              const confirmed = globalThis.confirm('آیا از حذف این شعبه مطمئن هستید؟');
              if (confirmed) {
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
