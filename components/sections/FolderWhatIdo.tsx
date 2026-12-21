"use client";
import React from "react";
import { useMedia } from "react-use";

const FolderWhatIdo = () => {
  const isMobile = useMedia("(max-width: 1024px)", false);
  return isMobile ? (
    <div className="w-full sticky top-0 -mt-12 z-20">
      <div
        className="relative h-10 w-45 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-2 items-center justify-start"
        style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute h-8 py-2 px-4 flex w-full">
          <p className="text-primary font-roboto-slab text-[14px]  pr-10">02</p>
          <p className="text-primary font-roboto-slab text-[14px]">whatIDo?</p>
        </div>
      </div>
      <div className="bg-[#a5bcd6] flex flex-col p-6 md:p-12 min-h-[450]">
        <h2 className="text-lg font-semibold text-secondary font-montserrat mb-6">
          &#40; What I do &#41;
        </h2>

        <p className="text-primary text-[14px] font-montserrat font-light">
          <span className="text-lg">&#123; </span>
          I build websites where design meets functionality. With a background
          in graphic design, I work with frontend technologies and WordPress to
          bring ideas to life on the web.
          <br />
          I&#39;m drawn to interactive experiences, subtle animations, and
          motion that makes digital interfaces feel more alive.
          <br />I love exploring the space between design and development,
          turning visual ideas into engaging experiences that are not only
          functional but also enjoyable to explore.
          <span className="text-lg">&#125; </span>
        </p>
      </div>
    </div>
  ) : (
    <div className="w-full sticky top-0 z-10 -mt-10">
      <div
        className="relative h-10 w-70 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-62 items-center justify-start"
        style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute h-10 py-2 px-4 flex w-full">
          <p className="text-primary font-roboto-slab text-[16px]  pr-10">02</p>
          <p className="text-primary font-roboto-slab text-[16px]">whatIDo?</p>
        </div>
      </div>
      <div className="bg-[#a5bcd6] flex flex-col p-14 items-start pl-40 min-h-[450]">
        <h2 className="text-xl font-semibold text-secondary font-montserrat mb-10">
          &#40; What I do &#41;
        </h2>

        <p className="text-primary text-[18px] font-montserrat font-light w-200">
          <span className="text-xl">&#123; </span>
          I build websites where design meets functionality. With a background
          in graphic design, I work with frontend technologies and WordPress to
          bring ideas to life on the web.
          <br />
          I&#39;m drawn to interactive experiences, subtle animations, and
          motion that makes digital interfaces feel more alive.
          <br />I love exploring the space between design and development,
          turning visual ideas into engaging experiences that are not only
          functional but also enjoyable to explore.
          <span className="text-xl">&#125; </span>
        </p>
      </div>
    </div>
  );
};

export default FolderWhatIdo;
