import RouteBreadcrumb from '@/components/Common/RouteBreadcrumb';

export default function EntitiesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <RouteBreadcrumb />
      {children}
    </>
  );
}
