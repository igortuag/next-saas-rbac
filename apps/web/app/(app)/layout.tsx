import { isAuthenticated } from '@/auth/auth';
import Header from '@/components/header';
import { redirect } from 'next/navigation';

export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (!(await isAuthenticated())) {
    redirect('/auth/sign-in');
  }

  return (
    <div className="py-4 space-y-4">
      <Header />
      <main className="w-full max-w-[1200px] mx-auto">{children}</main>
    </div>
  );
}
