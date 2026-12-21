import Link from "next/link";
import React from "react";

const Logo = () => {
  return (
    <div className="pr-4 pt-4 lg:pr-12 lg:pt-8">
      <Link href="/">
        <p className="font-roboto-slab text-[22px] lg:text-2xl lg:font-bold font-semibold tracking-wide text-primary ">
          ․NINABJLN
        </p>
      </Link>
    </div>
  );
};

export default Logo;
