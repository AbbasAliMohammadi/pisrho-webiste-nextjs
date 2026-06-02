'use client';
import { useState } from 'react';
export default function ContactForm() {
  const [formData, setFormData] = useState({ 
    name: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.message) newErrors.message = 'Message is required';
    return newErrors;
  };
  

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const { name,lastName,email,phone,message } = Object.fromEntries(formData.entries()) as {
      name: string,
      lastName: string,
      email: string,
      phone: string,
      message: string
    };
    
    try {
      const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name,lastName,email,phone,message }),
      });

      if (res.ok) {
        setSubmitted(true);
        setErrors({})
        setFormData({ name: '', lastName: '', phone: '', email: '', message: '' });
      } else {
        setSubmitted(false);
        setErrors({ form:'ارسال نگردید لطفا بعدا کوشش نمائید'});
      }
    } catch (error) {
      setErrors({ form: 'ارسال نگردید لطفا بعدا کوشش نمائید'});
    }

  
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-3xl" style={{marginRight:'auto',marginLeft:'auto'}}>
      {submitted && <p className="text-green-600 font-medium">پیام شما موفقانه ارسال گردید</p>}
      {errors.form && <p className="text-red-600">{errors.form}</p>}

      <div >
        <label className="block text-sm font-medium mb-1">نام</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">نام فاملی</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
        {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">شماره موبایل</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">ایمیل</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">پیام</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
      </div>

      <button
        type="submit"
        style={{backgroundColor:'#1c2e5b'}}
        className="text-white px-6 py-2 rounded hover:bg-blue-700 transition"
      >
        ارسال
      </button>
    </form>
  );
}
