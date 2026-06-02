
import Link from "next/link";
import '@/style/css/AnimatedCard.css';
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "کتیگوری محصولات | product category",
};

import '@/style/css/category.css';
import prisma from "@/lib/prisma";
import Head from "next/head";
export default async function ProductCategory() {

  const category = await prisma.productCategory.findMany();
  return (
    <>
    <main className="container">
    <section id="productCategory">
    <div className='container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4'>
           <div>
             <div className="card-container">
                {category.length > 0 ? (
                  category.map(element => (
                    <div className="card" key={element.id} style={{ padding: '0px' }}>
                      <Link href={`/productCategory/${element.id}`}>
                        <div className="flex flex-row card-link" style={{ padding: '0px' }}>
                          <div className="flex justify-center items-center w-1/2 p-4">
                            <h5 className="text-lg font-bold text-center">{element.name}</h5>
                          </div>
                          <div className="flex justify-center items-center w-1/2 p-4">
                            {element.image && (
                              <div className="flex justify-center items-center w-full h-full">
                                <img
                                  src={`/images/product/${element.image}`}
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
    </>
  );
}