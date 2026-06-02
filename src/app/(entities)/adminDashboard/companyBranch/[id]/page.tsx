'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import CompanyBranchForm from '@/components/entities/companyBranch/companyBranchForm';
import AddressForm from '@/components/entities/companyBranch/addressForm';
import { getCompanyBranchById } from '../action';

export default function CompanyBranchDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [branch, setBranch] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const data = await getCompanyBranchById(id);
      setBranch(data);
    })();
  }, [id]);

  const handleBranchSubmit = async (formData: FormData) => {
    if (!id) return;
    formData.append('id', id);

    const res = await fetch('/api/companyBranch', {
      method: 'PUT',
      body: formData,
    });

    if (res.ok) {
      router.push('/adminDashboard/companyBranch');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to update company branch');
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    const confirmed = globalThis.confirm('آیا از حذف این شعبه مطمئن هستید؟');
    if (!confirmed) return;

    const res = await fetch('/api/companyBranch', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      router.push('/adminDashboard/companyBranch');
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete company branch');
    }
  };

  const handleAddAddress = async (formData: FormData) => {
    const res = await fetch('/api/address', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      const data = await getCompanyBranchById(id);
      setBranch(data);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to add address');
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    const confirmed = globalThis.confirm('آیا از حذف این آدرس مطمئن هستید؟');
    if (!confirmed) return;

    const res = await fetch('/api/address', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: addressId }),
    });

    if (res.ok) {
      const data = await getCompanyBranchById(id);
      setBranch(data);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to delete address');
    }
  };

  if (!branch) {
    return (
      <main className="container mx-auto p-4 mt-8">
        <div className="p-8 max-w-xl mx-auto">در حال بارگذاری...</div>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-4 mt-8">
      <div className="p-8 max-w-3xl mx-auto space-y-8">
        <div className="bg-white border rounded p-6">
          <h1 className="text-2xl mb-4">ویرایش شعبه</h1>
          <CompanyBranchForm
            initialName={branch.name}
            submitLabel="ذخیره"
            onSubmit={handleBranchSubmit}
            onDelete={handleDelete}
          />
        </div>

        <div className="bg-white border rounded p-6">
          <AddressForm branchId={branch.id} onSubmit={handleAddAddress} />
        </div>

        <div className="bg-white border rounded p-6">
          <h2 className="text-xl mb-4">آدرس‌های شعبه</h2>
          <div className="space-y-4">
            {branch.addresses.length === 0 ? (
              <p>فعلا آدرسی ثبت نشده است.</p>
            ) : (
              branch.addresses.map((address: any) => (
                <div key={address.id} className="border rounded p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="font-semibold">{address.address}</p>
                    <p className="text-sm text-gray-600">ایمیل: {address.email}</p>
                    <p className="text-sm text-gray-600">تلفن: {address.phone}</p>
                    {address.latitude || address.longitude ? (
                      <p className="text-sm text-gray-600">
                        مختصات: {address.latitude || '-'} ، {address.longitude || '-'}
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(address.id)}
                    className="self-start bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    حذف
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
