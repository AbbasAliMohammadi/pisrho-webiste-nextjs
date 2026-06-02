import React from "react";
import Video from "@/components/Home/Video";
import Project from "@/components/Home/Project";
import AboutUs from "@/components/Home/AboutUs";
import ProductSubCategory from "@/components/Home/ProductSubCategory";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "پیشرو انرژی بهار |Pishro Energy Bahar",
};

export default async function Home() {


  return (
    <main>
      <Video />
      <AboutUs />
      <ProductSubCategory/>
      <Project />
    </main>
  );
}