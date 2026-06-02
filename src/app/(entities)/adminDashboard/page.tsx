
import Link from 'next/link'
export default async function DocumentsPage() {

  return (
    <main className="p-8 max-w-6xl mx-auto">
       <section id="projectAndCustomer" aria-labelledby="projects-heading">
   

      {/* Document Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
            <Link href={`/adminDashboard/users`}>
            <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                ⚙️
                </div>
                <h2 className="text-lg font-semibold">مدیریت کابر</h2>
            </div>
            </Link>
            </div>
             <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
                <Link href={`/adminDashboard/products`}>
                <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                    ⚙️
                    </div>
                     <h2 className="text-lg font-semibold">مدیریت محصولات</h2>
                </div>
                </Link>
             </div>
              <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
                <Link href={`/adminDashboard/publications`}>
                <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                    ⚙️
                    </div>
                     <h2 className="text-lg font-semibold">مدیریت انتشارات</h2>
                </div>
                </Link>
             </div>
              <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
                <Link href={`/adminDashboard/projectAndCustomer`}>
                <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                    ⚙️
                    </div>
                     <h2 className="text-lg font-semibold">مدیریت پروژه و مشتریان</h2>
                </div>
                </Link>
             </div>
              <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
                <Link href={`/adminDashboard/messages`}>
                <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                    ⚙️
                    </div>
                     <h2 className="text-lg font-semibold">مدیریت پیام‌ها</h2>
                </div>
                </Link>
             </div>
             <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
                <Link href={`/adminDashboard/aboutUs`}>
                <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                    ⚙️
                    </div>
                     <h2 className="text-lg font-semibold">مدیریت درباره ما</h2>
                </div>
                </Link>
             </div>
             <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
                <Link href={`/adminDashboard/companyBranch`}>
                <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                    ⚙️
                    </div>
                     <h2 className="text-lg font-semibold">مدیریت شعبه‌ها</h2>
                </div>
                </Link>
             </div>
             <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
                <Link href={`/adminDashboard/afterSalesService`}>
                <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center animate-bounce text-2xl">
                    ⚙️
                    </div>
                     <h2 className="text-lg font-semibold">مدیریت خدمات پس از فروش</h2>
                </div>
                </Link>
             </div>
      </div>
      </section>
    </main>
  )
}
