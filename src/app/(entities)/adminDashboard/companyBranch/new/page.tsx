'use client';

import { useRouter } from 'next/navigation';
import CompanyBranchForm from '@/components/entities/companyBranch/companyBranchForm';

export default function NewCompanyBranch() {
  const router = useRouter();

  const handleSubmit = async (formData: FormData) => {
    const res = await fetch('/api/companyBranch', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      router.push('/adminDashboard/companyBranch');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to create company branch');
    }
  };

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8 max-w-xl mx-auto">
        <h1 className="text-2xl mb-4">ایجاد شعبه جدید</h1>
        <CompanyBranchForm submitLabel="ایجاد" onSubmit={handleSubmit} />
      </div>
    </main>
  );
}
