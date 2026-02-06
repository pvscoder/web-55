// "use client";
// // AOS
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { Component, useEffect } from "react";

import type { Metadata } from 'next'
 
export const metadata: Metadata = {
  title: 'Page Four',
  description: 'Exploration and inspiration',
 
}


export default function Home() {
  // useEffect(() => {
  //   AOS.init();
  // }, []);
  return (
    <>
      <section>
        <div className=" mt-30 mb-14">
          <div className="flex flex-col lg:flex-row gap-28">
            <div className="w-full lg:w-1/2">
              <img
                src="img/4/1.svg"
                alt=""
                className="w-full  h-full"
                data-aos="flip-left"
                data-aos-duration="1000"
              />
            </div>

            <div className="w-full lg:w-1/2 flex flex-col gap-22">
              <div className="flex flex-col gap-8">
                <div
                  className=" font-medium text-[64px]"
                  data-aos="flip-left"
                  data-aos-duration="1000"
                >
                  Exploration and inspiration
                </div>
                <div className="font-normal text-[26px] text-secondary" data-aos="fade-right" data-aos-duration="1000">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Faucibus in libero risus semper habitant arcu eget. Et integer
                  facilisi eget diam.
                </div>
                <div>
                  <button className="text-lg font-medium px-12 py-5  bg-black text-white rounded-2xl hover:bg-primary hover:text-black">
                    Explora
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-10">
                <div
                  data-aos="fade-down-right"
                  data-aos-duration="1000"
                  className="flex flex-col gap-4"
                >
                  <div className="text-primary font-bold text-[32px]">01</div>
                  <div className="text-2xl font-normal">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Faucibus in libero risus semper habitant arcu eget. Et
                    integer facilisi eget.
                  </div>
                </div>

                <div data-aos="fade-down-right" data-aos-duration="1000">
                  <div className="text-primary font-bold text-[32px]">02</div>
                  <div className="text-2xl font-normal">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Faucibus in libero risus semper habitant arcu eget. Et
                    integer facilisi eget.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
