import RouteBreadcrumb from '@/components/Common/RouteBreadcrumb';

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <RouteBreadcrumb />
      {children}
    </>
  );
}
