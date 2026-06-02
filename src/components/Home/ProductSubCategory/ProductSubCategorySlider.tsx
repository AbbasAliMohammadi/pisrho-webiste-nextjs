"use client"
import Slider from "react-slick";
import React from "react";
import Image from "next/image";
import Link from "next/link";

interface Item {
    id: bigint;
    name: string;
    image: string;
    description: string;
}

const ProductSubCategorySlider = ({ data }: { data: Item[] }) => {
     const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        cssEase: "linear",
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 1000,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 530,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    };

    return (
        <section className="bg-deepSlate" id="mentor" style={{padding: '20px'}}>
            <div className='container mx-auto lg:max-w-screen-xl md:max-w-screen-md relative'>
                <h5 className="text-midnight_text text-3xl font-semibold">محصولات جدید<br /></h5>

                <Slider {...settings}>
                    {data.map((items, i) => (
                        <div key={i}>
                            <Link href={`/productSubCategory/${items.id}`} >
                            <div className='m-3 py-14 md:my-1 text-center'>
                                <div className="relative">
                                    <Image 
                                        src={`${items.image}`} 
                                        alt="user-image" 
                                        width={200} 
                                        height={0} 
                                        className="inline-block m-auto"
                                    />
                                </div>
                                <div>
                                    <h3 className='text-2xl font-semibold text-lightblack'>{items.name}</h3>
                                   <h4 className='text-lg font-normal text-lightblack pt-2 opacity-50 max-h-[150px] overflow-hidden'>
                                        {items.description}
                                    </h4>
                                </div>
                            </div>
                            </Link>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    );
}

export default ProductSubCategorySlider;