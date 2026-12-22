"use client";
import React from "react";
import { useMedia } from "react-use";
import ScrolingIcons from "./scrolingIcons";
import HorizontalScrollingIcons from "./horizontaScrollingIcons";
const FolderMyTechStack = () => {
  const isMobile = useMedia("(max-width: 1024px)", false);
  return isMobile ? (
    <div className="w-full sticky top-0 -mt-12 z-20">
      <div
        className="relative h-10 w-45 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-2 items-center justify-start"
        style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute h-8 py-2 px-4 flex w-full">
          <p className="text-primary font-roboto-slab text-[14px]  pr-3">02</p>
          <p className="text-primary font-roboto-slab text-[14px]">
            MyTechStack
          </p>
        </div>
      </div>
      <div className="bg-[#a5bcd6] flex flex-col min-h-150 md:min-h-137.5 w-full min-w-0">
        <div className="bg-[#a5bcd6] flex flex-col p-6 md:p-12">
          <h2 className="text-lg font-semibold text-secondary font-montserrat mb-6">
            &#40; My tech Stack &#41;
          </h2>

          <p className="text-primary text-[14px] font-montserrat font-light w-full max-w-full min-w-0 wrap-break-word">
            <span className="text-lg">&#123; </span>
            I have a strong foundation in HTML, CSS, JavaScript, and TypeScript,
            and enjoy building clean, responsive, and interactive user
            interfaces using Tailwind CSS, React, and Next.js. <br />
            I&#39;m comfortable working with modern frontend workflows,
            component-based architecture, and API integration. Beyond frontend
            development, I&#39;m also exploring backend technologies and
            expanding my experience with Node.js, Python, Hono, and Drizzle ORM,{" "}
            <br />
            learning more about server-side development, database management,
            and building APIs. I&#39;m always curious about how things work
            under the hood and enjoy experimenting with new tools and
            technologies to grow as a developer.
            <span className="text-lg"> &#125;</span>
          </p>
        </div>
        <div className="my-4 md:my-2">
        <HorizontalScrollingIcons/>
      </div>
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
          <p className="text-primary font-roboto-slab text-[16px]">
            MyTechStack
          </p>
        </div>
      </div>
      <div className="bg-[#a5bcd6] flex flex-row p-14 items-start pl-40 min-h-[450]">
        <div className="bg-[#a5bcd6] flex flex-col p-14 items-start pl-40 min-h-[450]">
          <h2 className="text-xl font-semibold text-secondary font-montserrat mb-10">
            &#40; My tech Stack &#41;
          </h2>

          <p className="text-primary text-[18px] font-montserrat font-light w-200">
            <span className="text-xl">&#123; </span>
            I have a strong foundation in HTML, CSS, JavaScript, and TypeScript,
            and enjoy building clean, responsive, and interactive user
            interfaces using Tailwind CSS, React, and Next.js. <br />
            I&#39;m comfortable working with modern frontend workflows,
            component-based architecture, and API integration. Beyond frontend
            development, I&#39;m also exploring backend technologies and
            expanding my experience with Node.js, Python, Hono, and Drizzle ORM,{" "}
            <br />
            learning more about server-side development, database management,
            and building APIs. I&#39;m always curious about how things work
            under the hood and enjoy experimenting with new tools and
            technologies to grow as a developer.
            <span className="text-xl"> &#125;</span>
          </p>
        </div>
        <div className="pt-20">
          <ScrolingIcons />
        </div>
      </div>
    </div>
  );
};

export default FolderMyTechStack;
