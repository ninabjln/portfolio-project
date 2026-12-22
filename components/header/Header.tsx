import React from "react";
import { Navigation } from "./Navigation";
import Logo from "./Logo";

const Header = () => {
  return (
    <header className="flex w-full justify-between">
      <Navigation />
      <Logo />
    </header>
  );
};

export default Header;
