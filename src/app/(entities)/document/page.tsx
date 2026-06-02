import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Metadata } from 'next'
import { cache } from 'react'

const pageSize = 10

// Wrap prisma call with cache to avoid duplicate fetches per request
const cachedFetchDocuments = cache(async (page: number, query: string) => {
  const [documents, totalCount] = await Promise.all([
    prisma.document.findMany({
      where: {
        title: {
          contains: query,
          mode: 'insensitive',
        },
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: {
        createdDate: 'desc',
      },
    }),
    prisma.document.count({
      where: {
        title: {
          contains: query,
          mode: 'insensitive',
        },
        isPublished: true,
      },
    }),
  ])

  return { documents, totalCount }
})

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { page?: string; query?: string }
}): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams.page) || 1
  const query = resolvedSearchParams.query || ''

  const { documents, totalCount } = await cachedFetchDocuments(page, query)

  // Extract document titles for keywords
  const keywords = documents.map((doc) => doc.title)

  // Create description from titles or fallback
  const description =
    documents.length > 0
      ? `اسناد شامل: ${documents.map((d) => d.title).join(', ')}`
      : 'لیستی از اسناد منتشر شده.'

  return {
    title: 'کاتالوگ | شرکت پیشرو انرژی بهار',
    description,
    keywords,
    alternates: { canonical: `/document${query ? `?query=${encodeURIComponent(query)}` : ''}` },
  }
}

export default async function DocumentsPage({
  searchParams,
}: {
  searchParams: { page?: string; query?: string }
}) {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams.page) || 1
  const query = resolvedSearchParams.query || ''

  const { documents, totalCount } = await cachedFetchDocuments(page, query)
  const totalPages = Math.ceil(totalCount / pageSize)

  return (
    <main className="p-8 max-w-6xl mx-auto">
       <section id="projectAndCustomer" aria-labelledby="projects-heading">
      {documents.length > 0 ? (
      <>
      <h1 className="text-3xl font-bold mb-6">کاتالوگ‌ها</h1>

      {/* Search Form */}
      <form method="get" className="flex gap-2 mb-6">
        <input
          type="search"
          name="query"
          defaultValue={query}
          placeholder="جستجو به اساس عنوان"
          className="border border-gray-300 p-2 rounded w-full"
        />
        <button
          type="submit"
          className="p-2 px-4 bg-[#1c2e5b] text-white rounded hover:bg-blue-700"
        >
          جستجو
        </button>

        {query && (
          <a
            href="/document"
            className="p-2 px-4 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
          >
            پاک کردن
          </a>
        )}
      </form>

      {/* Document Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                📄
              </div>
              <span className="text-sm text-gray-400">
                {new Date(doc.createdDate).toLocaleDateString()}
              </span>
            </div>
            <h2 className="text-lg font-semibold mb-4 max-h-30 overflow-hidden" >{doc.title}</h2>
            <a
              href={`/images/document/${doc.file}`}
              download
              className="inline-block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              دانلود
            </a>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-10 space-x-2">
          {page > 1 && (
            <a
              href={`?page=${page - 1}${query ? `&query=${encodeURIComponent(query)}` : ''}`}
              className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              قبلی
            </a>
          )}

          <span className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 rounded-md">
            صفحه {page} از {totalPages}
          </span>

          {page < totalPages && (
            <a
              href={`?page=${page + 1}${query ? `&query=${encodeURIComponent(query)}` : ''}`}
              className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              بعدی
            </a>
          )}
        </div>
      )}
      </>
     ):(
        <div style={{width:'100%'}} className="text-center  text-gray-500 p-6 bg-white rounded shadow">
                      هیچ معلومات یافت نشد
         </div>
     )}
      </section>
    </main>
  )
}
