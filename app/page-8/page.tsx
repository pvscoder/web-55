"use client";
// AOS
import AOS from "aos";
import "aos/dist/aos.css";
import { Component, useEffect } from "react";




export default function Home() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <section>
        <div className="font-worksans flex flex-col py-5 lg:py-0 lg:flex-row items-center bg-[#8B2E14] px-16 pt-16 gap-42">
          <div className="w-full">
            <img
              src="img/8/Hero.png"
              alt=""
              data-aos="fade-right"
              data-aos-duration="1000"
            />
          </div>
          <div className=" gap-10 items-start flex flex-col">
            <div
              className="font-bold text-[88px] text-white"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              Take your designs to the next level
            </div>
            <div
              className="font-light text-2xl text-white"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus
              in libero risus semper habitant arcu.
            </div>

            <div className="items-left">
              <button className="font-medium text-3xl py-8 px-14 rounded-full bg-[#E5B94B] hover:bg-primary hover:text-black">
                Explore
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
