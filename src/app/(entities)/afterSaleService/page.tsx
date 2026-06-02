
import { getAfterSaleService } from "@/lib/data";
import { Metadata } from "next";
import { cache } from 'react'

const cachedGetProjects = cache(getAfterSaleService)

export async function generateMetadata({ searchParams }: { searchParams?: { page?: string } }): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams?.page || 1)
  const { afterSaleService } = await cachedGetProjects(page)
  const keywords = afterSaleService.map((p: any) => p.title)
  const description =
  afterSaleService.length > 0
      ? ` خدمات پس از فروش ${afterSaleService.map((d) => d.title).join(', ')}`
      : 'منتشر شده.'

  return {
    title: 'خدمات پس از فروش | شرکت پیشرو انرژی بهار',
    description,
    keywords,
    alternates: { canonical: '/projectAndCustomer' },
  }
}
export default async function afterSaleService({ searchParams }: { searchParams?: { page?: string } }) {
    const resolvedSearchParams = await searchParams;
    const page = Number(resolvedSearchParams?.page || 1)
    const {afterSaleService, totalPages, currentPage } = await cachedGetProjects(page)
    
    return(
        <main className="p-8 max-w-6xl mx-auto" dir="rtl">
        {afterSaleService.length > 0 ? (
        <>
        <section className="flex flex-col lg:flex-row gap-4">
         <div className="w-full ">
        {afterSaleService.map((p: any) => (
                <div
                key={p.id.toString()}
                className="bg-white shadow-md mt-6 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                {/* Header با تاریخ */}
                <div className="bg-gray-100 text-gray-600 text-xs px-4 py-2 border-b">
                    تاریخ انتشار: {new Date(p.createdDate).toLocaleDateString('fa-IR')}
                </div>

                {/* محتوای کارت */}
                <div className="flex flex-col sm:flex-row">
                    <div className="flex flex-col justify-between p-4 w-full">
                    <div>
                        <h2 className="text-lg font-bold mb-2">{p.title}</h2>
                        <p className="text-gray-700 text-sm mb-2">{p.description}</p>
                        <div className="relative w-full sm:w-100 h-48 sm:h-auto mr-auto ml-auto" style={{justifyContent:'center',display:'flex'}}>
                        <img
                            src={`/images/afterSaleService/${p.photo}`}
                            alt=''
                            className="rounded-r-lg sm:rounded-none"
                        />
                       </div>
                    </div>
                    </div>
                </div>
                </div>
            ))}
            </div>
        
        </section>
        {totalPages > 1 && (
        <div className="flex justify-center mt-10 space-x-2">
            {currentPage > 1 && (
              <a
                href={`?page=${currentPage - 1}`}
                className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                قبلی
              </a>
            )}

            <span className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 rounded-md">
              صفحه {currentPage} از {totalPages}
            </span>

            {currentPage < totalPages && (
              <a
                href={`?page=${currentPage + 1}`}
                className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                بعدی
              </a>
            )}
          </div>
        )}
        </>
        ):(
          <section className="flex flex-col lg:flex-row gap-4">
          <div style={{width:'100%'}} className="text-center  text-gray-500 p-6 bg-white rounded shadow">
                      هیچ معلومات یافت نشد
         </div>
         </section>
        )}
        </main>
    )
}