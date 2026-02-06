"use client";
// AOS
import AOS from "aos";
import "aos/dist/aos.css";
import { Component, useEffect } from "react";
import ProJectsNine from "../components/home/9";




export default function Home() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <section className="my-5 font-poppins">
        <div className="bg-[url('/img/9/9.png')] bg-cover bg-center  h-full">
          <div className="flex justify-center pt-16">
              <div className="gap-4 flex flex-col w-1/2">
                <div className="font-bold text-[#363830] text-[88px]" data-aos="fade-right" data-aos-duration="1000">
                  Interior design
                </div>
                <div className="font-normal text-2xl text-[#363830]" data-aos="fade-right" data-aos-duration="1000">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget. Et integer facilisi eget.
                </div>
                <div>
                  <button className="font-normal text-2xl py-6 px-12 bg-[#363830] text-white rounded-full hover:bg-primary hover:text-black">
                    Explore
                  </button>
                </div>

              </div>
          </div>

          <div className="flex justify-start lg:justify-end pr-16 pb-16 mt-10 lg:mt-55">
            <div className="w-full flex flex-col lg:flex-row gap-20 py-10 px-22  rounded-full lg:w-2/3 lg:bg-white/20 lg:backdrop-blur-lg" data-aos="fade-right" data-aos-duration="500">
              {[
                { number: 5.8 },
                { number: 99, title: "+" },
                { number: 110, title: "K" },

              ].map((item, index) => (
                <ProJectsNine key={index} number={item.number} title={item.title} />
              ))}

            </div>

          </div>
        
        </div>
      </section>
    </>
  );
}
