import { getProjects } from '@/lib/projects'
import Image from 'next/image'
import { Metadata } from 'next'
import { cache } from 'react'
import "@/style/css/projectAndCustomer.css"

// Wrap getProjects with cache 
const cachedGetProjects = cache(getProjects)

export async function generateMetadata({ searchParams }: { searchParams?: { page?: string } }): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams?.page || 1)
  const { projects } = await cachedGetProjects(page)
  const keywords = projects.map((p: any) => p.title)
  const description =
  projects.length > 0
      ? `پروژه‌ها و مشتریان شامل: ${projects.map((d) => d.title).join(', ')}`
      : 'لیستی منتشر شده.'

  return {
    title: 'پروژه و مشتریان | شرکت پیشرو انرژی بهار',
    description,
    keywords,
    alternates: { canonical: '/projectAndCustomer' },
  }
}

export default async function ProjectsPage({ searchParams }: { searchParams?: { page?: string } }) {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams?.page || 1)
  const { projects, totalPages, currentPage } = await cachedGetProjects(page)

  return (
    <main className="container">
      <section id="projectAndCustomer" aria-labelledby="projects-heading">
        {projects.length > 0 ? (
          <>
        <div className="max-w-6xl mx-auto p-4">
          <h1 id="projects-heading" className="text-3xl font-bold mb-6">
            پروژه و مشتریان
          </h1> 

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {projects.map((project) => (
              <div className="product-card  mr-auto ">
                <div className="card-image-container relative" style={{ justifyContent: 'center', display: 'flex' }}>
                  {<img src={`/images/product/${project.photo}`} className="product-thumbnail" />}
                    <div
                      style={{ backgroundColor: '#1c2e5b' }}
                      className="absolute right-5 -bottom-2 rounded-full p-2 animate-bounce"
                    >
                      <h6 className="text-white uppercase text-center text-sm font-medium">
                        پیشرو<br />انرژی بهار
                      </h6>
                    </div>
                </div>
             <div className="card-body flex flex-col overflow-scroll items-center justify-center bg-white">
              <div className="product-row flex w-full mb-1 text-sm text-gray-700">
                <span className="product-value flex-1">
                  abbas
                  <b>{project.title}</b>
                </span>
              </div>
              <div className="product-row flex w-full text-sm text-gray-700">
                <span className="product-value flex-1">
                  {project.description}
                </span>
              </div>
            </div>

              </div>
            ))}
          </div>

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
                className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b]rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                بعدی
              </a>
            )}
          </div>
        </div>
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
