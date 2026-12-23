import Footer from "@/components/footer/Footer";
import KeyboardKeys from "@/components/Home/Keyboared";
import FolderNewWorks from "@/components/Home/sections/FolderNewWorks";
import FolderMyTechStack from "@/components/Home/sections/FolderMyTechStack";
import FolderAboutMe from "@/components/Home/sections/FolderAboutMe";
// import React from "react";

const Home = () => {
  return (
    <main>
      <div className="h-full lg:flex-row flex  w-full">
        <div className="flex w-full flex-col items-start justify-center lg:p-0 lg:px-2 my-28 px-2 md:p-10">
          <div>
            <p className="border-b-2 mx-3 pl-4 border-primary lg:pt-0 md:pt-0 text-[50px] md:text-[100px] lg:text-[120px] text-primary font-semibold font-montserrat">
              Hello World!
            </p>
          </div>
          <div>
            <KeyboardKeys />
          </div>
        </div>
      </div>
      <div className="relative">
        <FolderAboutMe/>
        <FolderMyTechStack />
        <FolderNewWorks />
      </div>
      <Footer />
    </main>
  );
};

export default Home;
