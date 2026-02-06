"use client";
// AOS
import AOS from "aos";
import "aos/dist/aos.css";
import { Component, useEffect } from "react";
import ProJects from "../components/home/4";


export default function Home() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <section>
        <div className="container my-16">
          <div
            className="text-[88px] font-medium"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            Projects and <br className="hidden md:block" /> practice
          </div>

          <div>
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                  { number: "01", photo: "img/5/Frame.png" },
                  { number: "02", photo: "img/5/Frame1.png" },
                  { number: "03", photo: "img/5/Frame2.png" },
                ].map((item, index) => (
                  <ProJects
                    key={index}
                    number={item.number}
                    photo={item.photo}
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget. Et integer facilisi eget."
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
