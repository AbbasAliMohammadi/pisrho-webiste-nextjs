'use client';

import { useState } from 'react';

type AddressFormProps = Readonly<{
  branchId: string;
  onSubmit: (formData: FormData) => Promise<void>;
}>;

export default function AddressForm({ branchId, onSubmit }: AddressFormProps) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !phone.trim() || !address.trim()) {
      return alert('لطفا ایمیل، تلفن و آدرس را وارد کنید');
    }

    const formData = new FormData();
    formData.append('branchId', branchId);
    formData.append('email', email.trim());
    formData.append('phone', phone.trim());
    formData.append('address', address.trim());
    if (latitude.trim()) {
      formData.append('latitude', latitude.trim());
    }
    if (longitude.trim()) {
      formData.append('longitude', longitude.trim());
    }

    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
    setEmail('');
    setPhone('');
    setAddress('');
    setLatitude('');
    setLongitude('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border rounded p-4 bg-white">
      <h2 className="text-lg font-semibold">افزودن آدرس جدید</h2>
      <input
        type="email"
        className="w-full border px-3 py-2 rounded"
        placeholder="ایمیل"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        className="w-full border px-3 py-2 rounded"
        placeholder="تلفن"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <textarea
        className="w-full border px-3 py-2 rounded h-24"
        placeholder="آدرس"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          className="w-full border px-3 py-2 rounded"
          placeholder="عرض جغرافیایی"
          value={latitude}
          onChange={(e) => setLatitude(e.target.value)}
        />
        <input
          type="text"
          className="w-full border px-3 py-2 rounded"
          placeholder="طول جغرافیایی"
          value={longitude}
          onChange={(e) => setLongitude(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        {loading ? 'در حال ذخیره...' : 'افزودن آدرس'}
      </button>
    </form>
  );
}
