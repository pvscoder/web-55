"use client";
// AOS
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import OnlyPhotosTen from "../components/home/10";




export default function Home() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <section className="bg-[#2F2F2F] font-poppins">
        <div className="container py-16">
          <div className="flex flex-col lg:flex-row justify-center items-center gap-10 ">
            <div>
              <div
                className="font-bold text-3xl flex flex-row lg:flex-col lg:text-[72px]"
                data-aos="fade-down"
                data-aos-duration="1000"
              >
                <div className="text-[#FEC3C7]">Design.</div>
                <div className="text-[#9AD7F3]">Create.</div>
                <div className="text-[#6BDFDA]">Inspire.</div>
              </div>
              <div
                className="font-normal text-base text-white my-6 lg:text-2xl"
                data-aos="fade-right"
                data-aos-duration="1000"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Faucibus in libero risus semper habitant arcu eget. Et integer
                facilisi eget.
              </div>
              <button className="font-normal text-2xl bg-black text-white rounded-full py-6 px-12 hover:bg-primary hover:text-black ">
                Explore
              </button>
            </div>

            <div className="mt-3  gap-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full">
                {[
                {photo: "/img/10/1.png" },
                {photo: "/img/10/2.png" },
                {photo: "/img/10/3.png" },
                {photo: "/img/10/4.png" },
                {photo: "/img/10/5.png" },
                {photo: "/img/10/6.png" },
                {photo: "/img/10/7.png" },
                {photo: "/img/10/8.png" },
                {photo: "/img/10/9.png" },
                {photo: "/img/10/10.png" },
                {photo: "/img/10/11.png" },
                {photo: "/img/10/12.png" },
                {photo: "/img/10/13.png" },
                {photo: "/img/10/14.png" },
                {photo: "/img/10/15.png" },
                {photo: "/img/10/16.png" },
              ].map((item) => (
                <OnlyPhotosTen
                  key={item.photo}
                  photo={item.photo}
                  
                />
              ))}


            </div>
          </div>
        </div>
      </section>
    </>
  );
}
