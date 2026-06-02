
import Link from "next/link";
import '@/style/css/AnimatedCard.css';
import { Metadata } from "next";
import React from 'react';
import '@/style/css/category.css';
import prisma from "@/lib/prisma";

export async function generateMetadata(
  { params}: { params: { id: string }}
): Promise<Metadata> {
 
  const resolvedParams = await params;
  const id = await resolvedParams.id
  const cat = await prisma.productCategory.findUnique({
    where:{
      id:BigInt(id)
    }
  })
  
  if (!cat) {
        return {
          title: 'محصول یافت نشد | شرکت ما',
          description: 'محصول مورد نظر در سیستم موجود نمی‌باشد.',
        };
  }
   const keywords = [
        cat.name
      ];


  return {
        title: `${cat.name}`,
        description: cat.name,
        keywords,
        openGraph: {
          title: cat.name
        }
      };
}
export default async function ProductCategory( { params}: { params: { id: string } }) {
  const resolvedParams = await params;
  const id = await resolvedParams.id
  const subCategory = await prisma.productSubCategory.findMany({where:{categoryId:BigInt(id)}});
  return (
    <main className="container">
    <section id="courses">
    <div className='container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4'>
           <div>
            <div className="card-container">
                {subCategory.length > 0 ? (
                  subCategory.map(element => (
                    <div className="card" key={element.id} style={{ padding: '0px' }}>
                      <Link href={`/productSubCategory/${element.id}`}>
                        <div className="flex flex-row card-link" style={{ padding: '0px' }}>
                          <div className="flex justify-center items-center w-1/2 p-4">
                            <h5 className="text-lg font-bold text-center">{element.name}</h5>
                          </div>
                          <div className="flex justify-center items-center w-1/2 p-4">
                            {element.image && (
                              <div className="flex justify-center items-center w-full h-full">
                                <img
                                  src={`/images/productSubCategory/${element.image}`}
                                  className="product-thumbnail"
                                  alt=""
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))
                ) : (
                  <div style={{ width: '100%' }} className="text-center text-gray-500 p-6 bg-white rounded shadow">
                    هیچ معلومات یافت نشد
                  </div>
                )}
              </div>
  
          </div>
      </div>
    </section>
    </main>
  );
}