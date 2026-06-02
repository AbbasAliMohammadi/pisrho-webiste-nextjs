
"use client";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react/dist/iconify.js";
import { courseData } from "@/app/api/data";
// import '/public/css/homeIndex.css';

const Courses = (props:any) => {

    const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 2,
        arrows: false,
        autoplay: true,
        speed: 500,
        cssEase: "linear",
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: false
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: false
                }
            }
        ]
    };

    const renderStars = (rating: number) => {
        const fullStars = Math.floor(rating);
        const halfStars = rating % 1 >= 0.5 ? 1 : 0;
        const emptyStars = 5 - fullStars - halfStars;

        return (
            <>
                {Array(fullStars).fill(<Icon icon="tabler:star-filled" className="text-yellow-500 text-xl inline-block" />)}
                {halfStars > 0 && <Icon icon="tabler:star-half-filled" className="text-yellow-500 text-xl inline-block" />}
                {Array(emptyStars).fill(<Icon icon="tabler:star-filled" className="text-gray-400 text-xl inline-block" />)}
            </>
        );
    };

    return (
        <section id="courses">
            <div className='container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4'>
                <div className="sm:flex justify-between items-center mb-20">
                    <h2 className="text-midnight_text text-4xl lg:text-5xl font-semibold mb-5 sm:mb-0">Popular courses.</h2>
                    <Link href={'/'} className="text-primary text-lg font-medium hover:tracking-widest duration-500">Explore courses&nbsp;&gt;&nbsp;</Link>
                </div>
                <Slider {...settings}>
                    {props.props.map((item:any, i:any) => (
                        <div key={i}>
                            <div className='bg-white m-3 mb-12 px-3 pt-3 pb-12 shadow-course-shadow rounded-2xl h-full'>
                                {/* <div className="relative rounded-3xl">
                                    <Image src={"/images/productCategory/"+item.image} alt="course-image" width={389} height={262} className="m-auto clipPath" />
                                </div>

                                <div className="px-3 pt-6">
                                   <h3 className='text-base font-normal pt-6 text-black/75'>{item.name}</h3>
                                 
                                </div> */}
                                   <div style={{ height: '80px', display: 'flex', overflow: 'auto', justifyContent: 'center', paddingTop: '9px', margin: '5px' }}>
              <span className="font-semibold"> {item.name}</span>
            </div>
            <div className="flex-row align-items-center">
            <img
      src={`public/images/productCategory/${item.image}`}
      style={{ borderRadius: "8px", maxWidth: "maxHeight", height: "250px", width: "100%" }}
      className="w-12 gap-1"
      alt="Loading..."
    />
              {/* {<ImageComponent borderRadius="8px" imageName={data.photo} className="w-12 gap-1" width="100%" height="250px" />} */}
            </div>
                            </div>
                            <div className="card" style={{ padding: '0px' }}>
          <div   className="card-link" style={{ padding: '0px' }}>
            <div style={{ margin: '0px', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <h5 className="card-title">{item.name}</h5>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {item.image ? (
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
                    {/* {<ImageComponent className="product-thumbnail" imageName={item.image} />} */}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    );
}

export default Courses;
