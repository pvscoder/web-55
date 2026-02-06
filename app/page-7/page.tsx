"use client";
// AOS
import AOS from "aos";
import "aos/dist/aos.css";
import { Component, useEffect } from "react";
import FeeLings from "../components/home/7";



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
            Design is the way how <br className="hidden md:block" /> you express
            the feelings
          </div>

          <div>
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { number: "01", photo: "img/7/rame.png" },
                  { number: "02", photo: "img/7/rame1.png" },
                  { number: "03", photo: "img/7/rame2.png" },
                  { number: "04", photo: "img/7/rame3.png" },
                ].map((item, index) => (
                  <FeeLings
                    key={index}
                    number={item.number}
                    photo={item.photo}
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
