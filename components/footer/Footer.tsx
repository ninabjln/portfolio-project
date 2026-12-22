import React from "react";
import { SocialButtons } from "@/components/footer/SocialButtons";
import GetInTouch from "./GetInTouch";
const Footer = () => {
  return (
    <div className="max-h-60 flex flex-col justify-center items-center">
      <div className="flex flex-col items-center justify-center relative z-10 my-6">
        <div>
          <GetInTouch />
        </div>
        <div className=" flex gap-3 -mt-2">
          <SocialButtons />
        </div>
      </div>
      <div className="mb-2 mt-8">
        <p className="relative z-10 text-center text-secondary lg:text-md text-[10px] font-roboto-slab md:text-sm ">
          © {new Date().getFullYear()} OCHORROW — Designed & Developed by{" "}
          <a
            href="https://ochorrow.ir"
            className="font-semibold hover:text-foreground transition-colors "
          >
            ochorrow.ir
          </a>
        </p>
      </div>
      {/* <div>
        <p className=" md:pt-0 md:-mt-24 md:-ml-6 lg:-mt-46 lg:-ml-1 text-[40px] md:text-[120px] lg:text-[200px] shadow- text-light font-extrabold font-montserrat">
          OCHORROW
        </p>
      </div> */}
    </div>
  );
};

export default Footer;
