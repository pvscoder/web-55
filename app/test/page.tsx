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
    </>
  );
}
