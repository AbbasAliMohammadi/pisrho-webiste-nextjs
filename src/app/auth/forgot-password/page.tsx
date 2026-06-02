'use client'
export default function ForgotPassword() {
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const email = e.target.email.value;
    await fetch('/api/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" placeholder="Enter your email" required />
      <button type="submit">Send reset link</button>
    </form>
  );
}
