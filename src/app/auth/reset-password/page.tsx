'use client'
import { useSearchParams } from 'next/navigation'

export default function ResetPassword() {
  const params = useSearchParams();
  const token = params.get("token");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const password = e.target.password.value;
    await fetch("/api/reset-password", {
      method: "PUT",
      body: JSON.stringify({ token, password })
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="password" type="password" placeholder="New password" required />
      <button type="submit">Reset</button>
    </form>
  );
}
