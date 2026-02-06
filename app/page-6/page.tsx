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
        <div className="container my-16">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="w-full lg:w-1/2">
              <div data-aos="flip-left" data-aos-duration="1000">
                <img src="img/6/logo.png" alt="" />
              </div>

              <div className="flex flex-col gap-8 pl-6 mt-14">
                <div className="font-bold text-[60px] font-playfair" data-aos="fade-right" data-aos-duration="1000">
                  THE eWatch with the newest microchip technology
                </div>
                <div className="font-normal text-2xl text-[#333333] font-worksans" data-aos="fade-right" data-aos-duration="1000">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget. Et integer facilisi eget diam.
                </div>
                <div className="font-worksans font-normal text-2xl gap-8 flex flex-col md:flex-row">
                  <button className="px-12 py-6 bg-black text-white rounded-2xl hover:bg-primary hover:text-black ">
                    Order now
                  </button>
                  <button className="px-12 py-6 border rounded-2xl hover:bg-primary hover:text-black ">
                    Explore more
                  </button>
                </div>
              </div>

              <div className="font-worksans grid grid-cols-2 lg:grid-cols-4 lg:flex-row p-6 gap-20 border rounded-3xl mt-17" data-aos="fade-right" data-aos-duration="300" >

                <div data-aos="fade-right" data-aos-duration="1000">
                  <div>
                    <img src="img/6/1.png" alt="" className="w-6 h-6" />
                  </div>
                  <div className="font-normal text-base pt-2">
                    Lorem ipsu dolor amet
                  </div>
                </div>
                <div data-aos="fade-right" data-aos-duration="1000">
                  <div>
                    <img src="img/6/2.png" alt="" className="w-6 h-6" />
                  </div>
                  <div className="font-normal text-base pt-2">
                    Lorem ipsu dolor amet
                  </div>
                </div>
                <div data-aos="fade-right" data-aos-duration="1000">
                  <div>
                    <img src="img/6/3.png" alt="" className="w-6 h-6" />
                  </div>
                  <div className="font-normal text-base pt-2">
                    Lorem ipsu dolor amet
                  </div>
                </div>
                <div data-aos="fade-right" data-aos-duration="1000">
                  <div>
                    <img src="img/6/4.png" alt="" className="w-6 h-6" />
                  </div>
                  <div className="font-normal text-base pt-2">
                    Lorem ipsu dolor amet
                  </div>
                </div>

              </div>
            </div>

            <div className="w-full  lg:w-1/2 mt-16" data-aos="flip-left" data-aos-duration="1000">
              <img src="img/6/6.png" alt="" />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
