'use client'
import { useSession } from "next-auth/react";

export default function ChangePassword() {
  const { data: session } = useSession();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const password = e.target.password.value;
    await fetch("/api/change-password", {
      method: "PUT",
      body: JSON.stringify({ email: session?.user?.email, password })
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="password" type="password" placeholder="New password" required />
      <button type="submit">Change Password</button>
    </form>
  );
}
