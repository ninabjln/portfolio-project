"use client";
import React from "react";
import { useMedia } from "react-use";

const FolderAbout = () => {
  const isMobile = useMedia("(max-width: 1024px)", false);
  return isMobile ? (
    <div className="w-full sticky top-0 z-10 ">
      <div
        className="relative h-10 w-45 bg-[#4d0e12] flex border-2 border-[#4d0e12] rounded-t-md ml-2 items-center justify-start"
        style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute h-8 py-2 px-4 flex w-full">
          <p className="text-background font-roboto-slab text-[14px]  pr-10">
            01
          </p>
          <p className="text-background font-roboto-slab text-[14px]">
            whoAmI?
          </p>
        </div>
      </div>
      <div className="bg-[#4d0e12] flex flex-col p-6 md:p-12 min-h-[450]">
        <h2 className="text-lg font-semibold text-background font-montserrat mb-6">
          &#40; About Me &#41;
        </h2>

        <p className="text-light text-[14px] font-montserrat font-light">
          <span className="text-lg">&#123; </span>
          Hi, I&#39;m Nina, a frontend developer with a background in graphic
          design.
          <br />
          I enjoy bringing ideas to life through code, creating interactive web
          experiences, and exploring the balance between visual design and
          functionality. <br />
          My design background has shaped the way I approach development, paying
          attention not only to how things work, but also to how they look and
          feel. <br />
          I&#39;m always curious to learn, experiment with new ideas, and find
          creative ways to make the web a more engaging place.{" "}
          <span className="text-lg">&#125; </span>
        </p>
      </div>
    </div>
  ) : (
    <div className="w-full sticky top-0 z-10 ">
      <div
        className="relative h-10 w-70 bg-[#4d0e12] flex border-2 border-[#4d0e12] rounded-t-md ml-2 items-center justify-start"
        style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute h-10 py-2 px-4 flex w-full">
          <p className="text-background font-roboto-slab text-[16px]  pr-10">
            01
          </p>
          <p className="text-background font-roboto-slab text-[16px]">
            whoAmI?
          </p>
        </div>
      </div>
      <div className="bg-[#4d0e12] flex flex-col p-14 items-start pl-20 min-h-[450]">
        <h2 className="text-xl font-semibold text-background font-montserrat mb-10">
          &#40; About Me &#41;
        </h2>

        <p className="text-light text-[18px] font-montserrat font-light w-200">
          <span className="text-xl">&#123; </span>
          Hi, I&#39;m Nina, a frontend developer with a background in graphic
          design.
          <br />
          I enjoy bringing ideas to life through code, creating interactive web
          experiences, and exploring the balance between visual design and
          functionality. <br />
          My design background has shaped the way I approach development, paying
          attention not only to how things work, but also to how they look and
          feel. <br />
          I&#39;m always curious to learn, experiment with new ideas, and find
          creative ways to make the web a more engaging place.{" "}
          <span className="text-xl">&#125; </span>
        </p>
      </div>
    </div>
  );
};

export default FolderAbout;
