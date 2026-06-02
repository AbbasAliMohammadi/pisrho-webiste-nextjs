
import prisma from "@/lib/prisma";
import React from "react";

const AboutUs = async () => {
 const aboutUs = await prisma.aboutUs.findMany({
        orderBy: {
            createdDate: 'desc',
        },

    });
    return (
        <section className="bg-deepSlate" id="mentor" style={{padding: '20px'}} >
            <div className='container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4 relative'>
                <h3 className="text-midnight_text text-3xl font-semibold">درباره ما<br /></h3>

        {aboutUs.map((aboutUs, i) => (
          <div className="col-12" key={i}>
            <div className="after-sales-container d-flex flex-column flex-lg-row p-4 gap-4" style={{ width: '100%', overflow: 'hidden' }}>
              <div
                className="d-flex flex-column flex-lg-row justify-content-between align-items-center flex-1 gap-4"
                style={{ width: '100%' }}
              >
                <div className="d-flex flex-column" style={{ width: '100%' }}>
                  <div className="product-details d-flex flex-column">
                    <div className="product-info">
                      <div className="product-row">
                        <span className="product-label">{aboutUs.title}</span>
                      </div>
                      <div>
                        <span className="product-label">{aboutUs.description}</span>
                      </div>
                    </div>

                    <div
                      className="product-image"
                      style={{ marginRight: 'auto', marginLeft: 'auto', width: '100%', maxWidth: '550px', overflow: 'hidden' }}
                    >
                      {aboutUs.file && (
                        <div>
                        <img
                            src={`/images/aboutUs/${aboutUs.file}`}
                            alt=''
                            className="rounded-r-lg sm:rounded-none"
                        />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
            </div>
        </section>
    );
}

export default AboutUs