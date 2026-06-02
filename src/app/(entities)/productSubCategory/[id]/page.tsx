import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Metadata } from 'next'
import { cache } from 'react'
import "@/style/css/products.css"

const pageSize = 9

// Wrap prisma call with cache to avoid duplicate fetches per request
const cachedFetchDocuments = cache(async (id: string, page: number, query: string) => {
  const subCatId = BigInt(await id)
  const q = await query
  const p = await page

  const [product, totalCount] = await Promise.all([
    prisma.product.findMany({
      where: {
        subCategoryId: subCatId,
        name: {
          contains: q,
          mode: 'insensitive',
        },
      },
      include: {
        subCategory: true,
        document: true,
      },
      skip: (p - 1) * pageSize,
      take: pageSize,
      orderBy: {
        createdDate: 'desc',
      },
    }),
    prisma.product.count({
      where: {
        subCategoryId: subCatId,
        name: {
          contains: q,
          mode: 'insensitive',
        },
      },
    }),
  ])

  return { product, totalCount }
})

export async function generateMetadata(
  { params,searchParams}: { params: { id: string },searchParams: { page?: string, query?: string }}
): Promise<Metadata> {
 
  const resolvedParams = await params;
  const id = resolvedParams.id
  
  const subcat = await prisma.productSubCategory.findUnique({
    where:{
      id:BigInt(id)
    }
  })
  
  if (!subcat) {
        return {
          title: 'محصول یافت نشد | شرکت ما',
          description: 'محصول مورد نظر در سیستم موجود نمی‌باشد.',
        };
  }
   const keywords = [
        subcat.name
      ];

  return {
        title: `${subcat.name}`,
        description: subcat.description?.slice(0, 150) || `جزئیات محصول ${subcat.name}`,
        keywords,
        openGraph: {
          title: subcat.name
        }
      };
}

export default async function SubCategoryPage(
  { params, searchParams }: { params: { id: string }, searchParams: { page?: string, query?: string } }
) {
  const resolvedParams = await params;
  const id = await resolvedParams.id
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams.page) || 1
  const query = resolvedSearchParams.query || ''

  const { product, totalCount } = await cachedFetchDocuments(id, page, query)
  const totalPages = Math.ceil(totalCount / pageSize)

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <section id="projectAndCustomer" aria-labelledby="projects-heading">
         <div className='mb-5'>
          <h1 className="text-3xl font-bold mb-6">{product[0]?.subCategory?.name}</h1>
          <p>{product[0]?.subCategory?.description}</p>
         </div>
        <h2 className="text-3xl font-bold mb-6">محصولات</h2>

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
              href={`?`}
              className="p-2 px-4 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
            >
              پاک کردن
            </a>
          )}
        </form>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {product.map((p) => (
            <Link key={p.id.toString()} href={`/product/${p.id}`}>
              <div className="product-card  mr-auto ">
                <div className="card-image-container relative" style={{ justifyContent: 'center', display: 'flex' }}>
                  {<img src={`/images/product/${p.photo}`} className="product-thumbnail" />}
                  <div
                      style={{ backgroundColor: '#1c2e5b' }}
                      className="absolute right-5 -bottom-2 rounded-full p-2 animate-bounce"
                    >
                      <h6 className="text-white uppercase text-center text-sm font-medium">
                        پیشرو<br />انرژی بهار
                      </h6>
                    </div>
                </div>
             <div className="card-body flex flex-col items-center justify-center bg-white">
              <div className="product-row flex w-full mb-2 text-sm text-gray-700">
                <span className="product-label min-w-[60px] font-semibold">
                  نام:
                </span>
                <span className="product-value flex-1 overflow-hidden">
                  {p.name}
                </span>
              </div>
              <div className="product-row flex w-full text-sm text-gray-700">
                <span className="product-label min-w-[60px] font-semibold">
                  مدل:
                </span>
                <span className="product-value flex-1 overflow-hidden">
                  {p.model}
                </span>
              </div>
            </div>

              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-10 space-x-2">
            {page > 1 && (
              <a
                href={`?page=${page - 1}${query ? `&query=${encodeURIComponent(query)}` : ''}`}
                className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700"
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
                className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700"
              >
                بعدی
              </a>
            )}
          </div>
        )}
      </section>
    </main>
  )
}
