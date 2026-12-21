import Footer from "@/components/footer/Footer";
import KeyboardKeys from "@/components/Home/Keyboared";
import FolderAbout from "@/components/sections/FolderAbout";
import FolderNewWorks from "@/components/sections/FolderNewWorks";
import FolderWhatIdo from "@/components/sections/FolderWhatIdo";
import React from "react";

const Home = () => {
  return (
    <main>
      <div className="h-full lg:flex-row flex  w-screen">
        <div className="flex w-full flex-col items-start justify-center lg:p-0 lg:px-5 my-28 px-1 md:p-10">
          <div>
            <p className="border-b-2 mx-4 pl-3 border-primary lg:pt-0 md:pt-0 text-[50px] md:text-[100px] lg:text-[130px] text-primary font-semibold font-montserrat">
              Hello World!
            </p>
          </div>
          <div>
            <KeyboardKeys />
          </div>
        </div>
      </div>
      <div className="relative">
        <FolderAbout />
        <FolderWhatIdo />
        <FolderNewWorks />
      </div>
      <Footer />
    </main>
  );
};

export default Home;
