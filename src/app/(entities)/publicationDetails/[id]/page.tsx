import { Metadata } from 'next';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CommentForm from '@/components/entities/publication/commentForm';
import PublicationViewCounter from '@/components/entities/publication/PublicationViewCounter';

interface Params {
  params: { id: string };
  searchParams?: { page?: string };
}

const COMMENTS_PER_PAGE = 3;

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const id = BigInt(params.id);
  const publication = await prisma.publication.findUnique({
    where: { id },
    select: {
      title: true,
      description: true,
      photo: true,
    },
  });

  if (!publication) {
    return {
      title: 'مقاله یافت نشد',
      description: '',
    };
  }

  return {
    title: publication.title,
    description: publication.description?.slice(0, 160) || '',
    openGraph: {
      title: publication.title,
      description: publication.description?.slice(0, 160) || '',
      images: publication.photo ? [publication.photo] : [],
    },
  };
}

export default async function PublicationPage({ params, searchParams }: Readonly<Params>) {
  const id = BigInt(params.id);
  const currentPage = Number.parseInt(searchParams?.page || '1', 10);
  const skip = (currentPage - 1) * COMMENTS_PER_PAGE;

  const publication = await prisma.publication.findUnique({
    where: { id },
    include: {
      publicationTitles: true,
      publicationComments: {
        orderBy: { createdDate: 'desc' },
        skip,
        take: COMMENTS_PER_PAGE,
      },
      _count: {
        select: { publicationComments: true },
      },
    },
  });

  if (!publication) return notFound();

  const totalPages = Math.ceil(publication._count.publicationComments / COMMENTS_PER_PAGE);

  return (
    <main className="container mx-auto p-8" dir="rtl">
      <PublicationViewCounter publicationId={publication.id.toString()} />
      <section className="flex flex-col lg:flex-col gap-4">
            <h1 className="text-3xl font-bold text-gray-800 ">{publication.title}</h1>
            {publication.description && (
                <p className="text-gray-700 text-base leading-relaxed whitespace-pre-line mb-4">
                {publication.description}
                </p>
            )}
                {publication.photo ? (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img
                    src={`/images/publication/${publication.photo}`}
                    alt=""
                    style={{ objectFit: 'cover' }}
                    />
                </div>
                 ) : (null)} 
            {publication.publicationTitles.map((title) => (
                <div key={title.id}>
                    <h2 className="text-2xl font-semibold mb-2">{title.title}</h2>
                    <p className="text-gray-700 whitespace-pre-line">{title.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                    {title.photo && (
                        <img
                        src={`/images/publicationTitle/${title.photo}`}
                        alt=""
                        style={{ objectFit: 'cover' }}
                        />
                     )}
                </div>
                    
                </div>
                
        ))}
    </section>

      {/* بخش نظرات و فرم */}
      <section className="flex flex-col lg:flex-row gap-8">
        {/* کامنت‌ها سمت چپ */}
        <div className="lg:w-1/2 w-full bg-white rounded shadow p-6">
          <h2 className="text-xl font-bold mb-4">نظرات کاربران ({publication._count.publicationComments})</h2>
          {publication.publicationComments.length === 0 ? (
            <p className="text-gray-500">نظری برای این مقاله ثبت نشده است.</p>
          ) : (
            <ul className="space-y-6 overflow-scroll" style={{maxHeight:'400px'}}>
              {publication.publicationComments.map((comment) => (
                <li key={comment.id} className="border-b border-gray-200 pb-4 last:border-none">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">{comment.name}</span>
                    <time className="text-xs text-gray-400">
                      {comment.createdDate
                        ? new Date(comment.createdDate).toLocaleDateString('fa-IR')
                        : ''}
                    </time>
                  </div>
                  <p className="text-gray-700 whitespace-pre-line">{comment.comment}</p>
                </li>
              ))}
            </ul>
          )}

          {/* pagination با دیزاین دلخواه شما */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-10 items-center gap-4" dir="rtl">
              {currentPage > 1 && (
                <Link
                  href={`?page=${currentPage - 1}`}
                  className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  قبلی
                </Link>
              )}

              <span className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 rounded-md">
                صفحه {currentPage} از {totalPages}
              </span>

              {currentPage < totalPages && (
                <Link
                  href={`?page=${currentPage + 1}`}
                  className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  بعدی
                </Link>
              )}
            </div>
          )}
        </div>

        {/* فرم ثبت نظر سمت راست */}
        <div className="lg:w-1/2 w-full bg-gray-50 rounded shadow p-6" style={{maxHeight:'400px'}}>
          <h2 className="text-xl font-bold mb-4">ثبت نظر جدید</h2>
          <CommentForm publicationId={publication.id} />
        </div>
      </section>
    </main>
  );
}
