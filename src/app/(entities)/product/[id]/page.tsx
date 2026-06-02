import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '@/style/css/productDetails.css';
import { faDownload,faFileAlt } from '@fortawesome/free-solid-svg-icons';
import prisma from '@/lib/prisma';
import { Metadata } from 'next';
import Link from 'next/link';

export async function generateMetadata(
  { params }: { params: { id: string } }
): Promise<Metadata> {
      const id = await params
      const product = await prisma.product.findUnique({
        where: {
          id: BigInt(id.id),
        },
        include: {
          document: true,
        },
      });

      if (!product) {
        return {
          title: 'محصول یافت نشد | شرکت ما',
          description: 'محصول مورد نظر در سیستم موجود نمی‌باشد.',
        };
      }

      const keywords = [
        product.name,
        product.model,
        ...product.document.map((doc) => doc.title),
      ];

      return {
        title: `${product.name}`,
        description: product.description?.slice(0, 150) || `جزئیات محصول ${product.name}`,
        keywords,
        openGraph: {
          title: product.name
        },
      };
}

export const ProductDetails = async ({ params }: { params: { id: string } }) => {

     const id = await params
    const product = await prisma.product.findUnique({
        where:{
          id:BigInt(id.id)
        },
        include:{
            document:true,
            productElements:{
                include:{productFeatures:true}
            }
        }
    });

    const chunkArray = (array:any, chunkSize:any) => {
        const result = [];
        for (let i = 0; i < array?.length; i += chunkSize) {
        result.push(array.slice(i, i + chunkSize));
        }
        return result;
    };

  const chf = (productFeatures:any) => {
    return chunkArray(productFeatures, 3);
  };

  return (
    <main className="container">
    <section id="product">
    <div>
      <div className="container">
        <div className="product-container">
          <h2 className="product-title">
            محصول
          </h2>
          <div className="product-details">
            <div className="product-info">
              <div className="product-row">
                <span className="product-label" style={{ minWidth: '90px' }}>
                 Name:
                </span>
                <span className="product-value">{product?.name}</span>
              </div>
              <div className="product-row">
                <span className="product-label" style={{ minWidth: '90px' }}>
                 Model:
                </span>
                <span className="product-value">{product?.model}</span>
              </div>
              <div className="product-row">
                <span className="product-label" style={{ minWidth: '90px' }}>
                  Description:
                </span>
                <span className="product-value">{product?.description}</span>
              </div>
              {product?.document.map((doc:any) => {
                return (
                  <div style={{ display: 'flex', margin: '5px', justifyContent: 'center' }}>
                    <span
                      className="file">
                       <Link
                        href={`/images/document/${doc.file}`}
                        className='flex'
                        >
                         <FontAwesomeIcon className='h-4' icon={faFileAlt} style={{ margin: '5px' }} />
                          {doc.title.slice(0, 50)}...
                          <FontAwesomeIcon className='h-4' icon={faDownload} style={{ margin: '5px' }} />
                        </Link>
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="product-image">
              {product?.photo ? (
                <div>
                  <img src={`/images/product/${product.photo}`} className="product-thumbnail" alt="Loading..." />
                </div>
              ) : null}
            </div>
          </div>

          {
          product?.productElements &&
            product?.productElements.map((element:any) => {
                function chunkedFeatures(productFeatures: any) {
                    throw new Error('Function not implemented.');
                }

              return (
                <div className="features-section" key={element.id}>
                  <h2 className="features-title">
                    <b>{element.title}</b>
                  </h2>
                  <div className="features-list">
                    {chf(element.productFeatures).map((chunk:any, rowIndex:any) => (
                      <div className="features-row" key={rowIndex}>
                        {chunk.map((featureElement:any, colIndex:any) => (
                          <div className="feature-item m-1" key={colIndex}>
                            <h5 className="feature-name" >{featureElement.featureName} :</h5>
                            <span className="feature-value m-2">{featureElement.value}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
    </section>
    </main>
  );
};

export default ProductDetails;
