'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const labelMap: Record<string, string> = {
  adminDashboard: 'داشبورد مدیریت',
  publications: 'انتشارات',
  category: 'دسته‌بندی',
  publicationTitles: 'عناوین انتشار',
  publicationTitle: 'عنوان انتشار',
  product: 'محصول',
  productCategory: 'دسته‌بندی محصول',
  productSubCategory: 'زیر دسته‌بندی محصول',
  publicationDetails: 'جزئیات انتشار',
  document: 'مدارک',
  contactUs: 'تماس با ما',
  afterSaleService: 'خدمات پس از فروش',
  projectAndCustomer: 'پروژه و مشتری',
  documentation: 'مستندات',
  auth: 'احراز هویت',
  register: 'ثبت نام',
  'reset-password': 'بازیابی رمز عبور',
  'change-password': 'تغییر رمز عبور',
  forgot: 'فراموشی',
  new: 'جدید',
  admin: 'مدیریت',
};

const getLabel = (segment: string) => {
  if (labelMap[segment]) {
    return labelMap[segment];
  }

  const numeric = !Number.isNaN(Number(segment));
  if (numeric) {
    return 'جزئیات';
  }

  return segment
    .replaceAll('-', ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/(^|\s)\S/g, (t) => t.toUpperCase());
};

const RouteBreadcrumb = () => {
  const pathname = usePathname();
  const [customCrumbs, setCustomCrumbs] = useState<any[]>([]);

  useEffect(() => {
    if (!pathname || pathname === '/') {
      setCustomCrumbs([]);
      return;
    }

    const productSubCategoryMatch = /^\/productSubCategory\/(\d+)$/.exec(pathname);
    const productMatch = /^\/product\/(\d+)$/.exec(pathname);
    const publicationDetailsMatch = /^\/publicationDetails\/(\d+)$/.exec(pathname);
    const publicationsCategoryMatch = /^\/publications\/(\d+)$/.exec(pathname);
    const adminPublicationCategoryMatch = /^\/adminDashboard\/publications\/category\/(\d+)$/.exec(pathname);
    const adminPublicationMatch = /^\/adminDashboard\/publications\/(\d+)$/.exec(pathname);
    const adminPublicationTitleMatch = /^\/adminDashboard\/publications\/publicationTitles\/(\d+)$/.exec(pathname);
    const adminNewPublicationTitleMatch = /^\/adminDashboard\/publications\/new\/publicationTitle\/(\d+)$/.exec(pathname);

    let type: string | null = null;
    let id: string | null = null;

    if (productSubCategoryMatch) {
      type = 'productSubCategory';
      id = productSubCategoryMatch[1];
    } else if (productMatch) {
      type = 'product';
      id = productMatch[1];
    } else if (publicationDetailsMatch) {
      type = 'publicationDetails';
      id = publicationDetailsMatch[1];
    } else if (publicationsCategoryMatch) {
      type = 'publicationCategory';
      id = publicationsCategoryMatch[1];
    } else if (adminPublicationCategoryMatch) {
      type = 'adminPublicationCategory';
      id = adminPublicationCategoryMatch[1];
    } else if (adminPublicationMatch) {
      type = 'adminPublication';
      id = adminPublicationMatch[1];
    } else if (adminPublicationTitleMatch) {
      type = 'adminPublicationTitle';
      id = adminPublicationTitleMatch[1];
    } else if (adminNewPublicationTitleMatch) {
      type = 'adminNewPublicationTitle';
      id = adminNewPublicationTitleMatch[1];
    }

    if (!type || !id) {
      setCustomCrumbs([]);
      return;
    }

    fetch(`/api/breadcrumb?type=${type}&id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.crumbs?.length) {
          setCustomCrumbs(data.crumbs);
        } else {
          setCustomCrumbs([]);
        }
      })
      .catch(() => {
        setCustomCrumbs([]);
      });
  }, [pathname]);

  if (!pathname || pathname === '/') return null;

  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return null;

  const defaultCrumbs = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/');
    return {
      segment,
      href,
      label: getLabel(segment),
    };
  });

  const crumbs = customCrumbs.length > 0 ? customCrumbs : defaultCrumbs;

  return (
    <div className="bg-gray-100 px-4 py-3 rtl">
      <nav aria-label="breadcrumb" className="container mx-auto">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
          <li>
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              خانه
            </Link>
          </li>
          {crumbs.map((crumb, index) => (
            <li key={crumb.href} className="flex items-center gap-2">
              <span className="text-gray-400">/</span>
              {index + 1 === crumbs.length ? (
                <span className="font-semibold text-gray-900">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="text-blue-600 hover:text-blue-800">
                  {crumb.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
};

export default RouteBreadcrumb;
