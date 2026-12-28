"use client";
import React from "react";
import { useMedia } from "react-use";
import ArtProjectsCard from "./artProjectsCard";

const FolderTheArtSide = () => {
  const isMobile = useMedia("(max-width: 1024px)", false);
  return isMobile ? (
    <div className="w-full sticky top-0 -mt-12 z-20">
      <div
        className="relative h-10 w-45 bg-[#4a2e27] flex border-2 border-[#4a2e27] rounded-t-md ml-2 items-center justify-start"
        style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute h-8 py-2 px-4 flex w-full">
          <p className="text-light font-roboto-slab text-[14px]  pr-3">03</p>
          <p className="text-light font-roboto-slab text-[14px]">TheAtrSide</p>
        </div>
      </div>
      <div className="bg-[#4a2e27] flex flex-col md:flex-row items-start min-h-[450]">
        <div className="bg-[#4a2e27] flex-1 flex-col  p-6 md:p-12 min-h-[450]">
          <h2 className="text-lg font-semibold text-background font-montserrat mb-6">
            &#40; The Art Side &#41;
          </h2>

          <p className="text-light text-[14px] font-montserrat font-light">
            <span className="text-lg">&#123; </span>
            I started exploring art and drawing at the age of 12, initially
            drawn to realism and the challenge of capturing things as they are.
            Over time, I found myself wanting something more personal, creating
            characters with their own identities, experimenting with visual
            storytelling, and developing an artistic style of my own. <br />
            I&#39;m still exploring, evolving, and refining that style. With a
            background in Graphic Design, I've also grown familiar with a wide
            range of creative tools and techniques, from illustration and motion
            graphics to animation and 3D design using Blender and After Effects.{" "}
            <br />
            For me, art is an ongoing process of experimentation, discovery, and
            finding new ways to express ideas.
            <span className="text-lg">&#125; </span>
          </p>
        </div>
        <div className="flex items-center justify-center mx-12 my-16 md:my-auto">
          <ArtProjectsCard />
        </div>
      </div>
    </div>
  ) : (
    <div className="w-full sticky top-0 z-10 -mt-10">
      <div
        className="relative h-10 w-70 bg-[#4a2e27] flex border-2 border-[#4a2e27] rounded-t-md ml-128 items-center justify-start"
        style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute h-10 py-2 px-4 flex w-full">
          <p className="text-light font-roboto-slab text-[16px]  pr-10">03</p>
          <p className="text-light font-roboto-slab text-[16px]">TheArtSide</p>
        </div>
      </div>
      <div className="bg-[#4a2e27] flex flex-row p-14 items-start pl-0 min-h-[450]">
        <div className="bg-[#4a2e27] flex-1 flex-col p-14 items-start pl-140 min-h-[450]">
          <h2 className="text-xl font-semibold text-background font-montserrat mb-10">
            &#40; The Art Side &#41;
          </h2>

          <p className="text-light text-[18px] font-montserrat font-light">
            <span className="text-xl">&#123; </span>
            I started exploring art and drawing at the age of 12, initially
            drawn to realism and the challenge of capturing things as they are.
            Over time, I found myself wanting something more personal, creating
            characters with their own identities, experimenting with visual
            storytelling, and developing an artistic style of my own. <br />
            I&#39;m still exploring, evolving, and refining that style. With a
            background in Graphic Design, I've also grown familiar with a wide
            range of creative tools and techniques, from illustration and motion
            graphics to animation and 3D design using Blender and After Effects.{" "}
            <br />
            For me, art is an ongoing process of experimentation, discovery, and
            finding new ways to express ideas.
            <span className="text-xl">&#125; </span>
          </p>
        </div>
        <div className="min-h-[450] flex items-center justify-center mx-14 my-auto">
          <ArtProjectsCard />
        </div>
      </div>
    </div>
  );
};

export default FolderTheArtSide;
