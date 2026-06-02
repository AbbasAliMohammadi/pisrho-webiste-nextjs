
import Image from 'next/image';
import { Metadata } from 'next';
import Link from 'next/link';
import prisma from '@/lib/prisma';


export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const resolvedParams = await params;
  const id = BigInt(resolvedParams.id);

  const pcat = await prisma.publicationCategory.findUnique({
    where: { id }
  });

  if (!pcat) {
    return {
      title: 'یافت نشد',
      description: '',
    };
  }

  return {
    title: pcat.name,
    description: pcat.name,
    openGraph: {
      title: pcat.name
    },
  };
}

export default async function Page({
    params,
    searchParams,
  }: {
    params: { id: string };
    searchParams: { page?: string };
  }) {
  const resolvedSearchParams = await searchParams;
  const page = parseInt(resolvedSearchParams.page || '1');
  const limit = 6;
  const skip = (page - 1) * limit;

  const resolvedParams = await params;
  const categoryId = parseInt(resolvedParams.id);


  const [publications, total] = await Promise.all([
    prisma.publication.findMany({
      where: {
        publicationCategoryId: categoryId, // فیلتر بر اساس آیدی دسته‌بندی
      },
      skip,
      take: limit,
      orderBy: { createdDate: 'desc' },
      include: {
        publicationComments: true,
      },
    }),
    prisma.publication.count({
      where: {
        publicationCategoryId: categoryId,
      },
    }),
  ]);
  const [latestPosts, mostViewedPosts] = await Promise.all([
    prisma.publication.findMany({
      where: {
            publicationCategoryId: categoryId,
          },
      take: 3,
      orderBy: { createdDate: 'desc' },
    }),
    prisma.publication.findMany({
      where: {
            publicationCategoryId: categoryId,
          },
      take: 3,
      orderBy: { views: 'desc' },
    }),
  ]);

  const totalPages = Math.ceil(total / limit);

  return (
    <main className="container mx-auto p-4" dir="rtl">
      <section className="flex flex-col lg:flex-row gap-4">
       {publications.length>0?(
        <>
         <div className="lg:w-2/3 w-full flex flex-col gap-4">
        {publications.map((p: any) => (
                <div
                key={p.id.toString()}
                className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                {/* Header با تاریخ */}
                <div className="bg-gray-100 text-gray-600 text-xs px-4 py-2 border-b">
                    تاریخ انتشار: {new Date(p.createdDate).toLocaleDateString('fa-IR')}
                </div>

                {/* محتوای کارت */}
                <div className="flex flex-col sm:flex-row">
                    {/* تصویر سمت چپ */}
                    <div className="relative w-full sm:w-48 h-48 sm:h-auto">
                    <Image
                        src={`/images/publication/${p.photo}`}
                        alt=""
                        fill
                        objectFit="cover"
                        className="rounded-r-lg sm:rounded-none"
                    />
                    </div>

                    {/* محتوا سمت راست */}
                    <div className="flex flex-col justify-between p-4 w-full">
                    <div>
                        <h2 className="text-lg font-bold mb-2">{p.title}</h2>
                        <p className="text-gray-700 text-sm mb-2">{p.description?.slice(0, 120) || ''}...</p>
                    </div>

                    <div className="flex justify-between items-center mt-4 text-xs text-gray-600">
                        <div>
                        <span>👁 {p.views || 0} بازدید</span> |{' '}
                        <span>💬 {p.publicationComments.length} نظر</span>
                        </div>

                        {/* لینک دیدن بیشتر */}
                        <Link
                        href={`/publicationDetails/${p.id}`}
                        className="text-blue-600 hover:underline font-medium"
                        >
                        دیدن بیشتر →
                        </Link>
                    </div>
                    </div>
                </div>
                </div>
            ))}
            </div>

        {/* Left side (30%) */}
        <div className="lg:w-1/3 w-full space-y-6">
            {/* بیشترین بازدید */}
            <div className="bg-white p-4 shadow rounded-md">
                <h3 className="font-bold text-lg mb-4 border-b pb-2">📊 پربازدیدترین انتشارات</h3>
                <div className="space-y-4">
                {mostViewedPosts.map((p: any) => (
                    <Link
                    key={p.id}
                    href={`/publicationDetails/${p.id}`}
                    className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded transition"
                    >
                    <div className="relative w-16 h-16 rounded ">
                        <Image
                        src={`/images/publication/${p.photo}`}
                        alt=""
                        fill
                        className="product-thumbnail"
                        />
                    </div>
                    <div className="flex-1">
                        <h4 className="text-sm font-semibold leading-snug line-clamp-2">{p.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">👁 {p.views || 0} بازدید</p>
                    </div>
                    </Link>
                ))}
                </div>
            </div>

            {/* جدیدترین */}
            <div className="bg-white p-4 shadow rounded-md">
                <h3 className="font-bold text-lg mb-4 border-b pb-2">🆕 جدیدترین انتشارات</h3>
                <div className="space-y-4">
                {latestPosts.map((p: any) => (
                    <Link
                    key={p.id}
                    href={`/publicationDetails/${p.id}`}
                    className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded transition"
                    >
                    <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                        <Image
                        src={`/images/publication/${p.photo}`}
                        alt=""
                        fill
                        objectFit="cover"
                        />
                    </div>
                    <div className="flex-1">
                        <h4 className="text-sm font-semibold leading-snug line-clamp-2">{p.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">
                         {new Date(p.createdDate).toLocaleDateString('fa-IR')}
                        </p>
                    </div>
                    </Link>
                ))}
                </div>
            </div>
            </div>
        </>
        )
       :
       (  <div style={{width:'100%'}} className="text-center  text-gray-500 p-6 bg-white rounded shadow">
         هیچ معلومات یافت نشد
      </div>
      )
      }
      </section>

      {/* Pagination */}
      

    </main>
  );
}
