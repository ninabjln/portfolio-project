"use client";
import { useState, useEffect, useRef } from "react";

import { useMedia } from "react-use";
// import Link from "next/link";
import MenuButton from "./nav-button";
import { usePathname } from "next/navigation";
import { IoClose } from "react-icons/io5";
import { FiMenu } from "react-icons/fi";

const routes = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "#",
    label: "Projects",
    children: [
      {
        href: "/projects/nextjs",
        label: "Next.js",
      },
      {
        href: "/projects/reactjs",
        label: "React.js",
      },
      {
        href: "/projects/javascript",
        label: "JavaScript",
      },
      {
        href: "/projects/html-css",
        label: "HTML/CSS",
      },
    ],
  },
  {
    href: "/about-me",
    label: "About",
  },
  {
    href: "/contact-me",
    label: "Contact",
  },
];

const NavigationContent = () => {
  const mobileMenuRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isMobile = useMedia("(max-width: 1024px)", false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsProjectsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isMobile || !isMenuOpen) return;

    const handleMobileClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
        setIsProjectsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMobileClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleMobileClickOutside);
    };
  }, [isMobile, isMenuOpen]);

  if (isMobile) {
    return (
      <nav
        ref={mobileMenuRef}
        className={`w-1/2
    relative flex flex-col
    p-4 lg:p-12
    ${isMenuOpen ? "" : "bg-transparent"}
  `}
      >
        <div
          className="relative z-[60] cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <IoClose className="text-primary" size={35} />
          ) : (
            <FiMenu size={35} className="font-bold text-primary" />
          )}
        </div>
        <div
          className={`
    absolute left-0 top-0 z-50
    flex h-screen w-full flex-col items-start
     pt-16 pl-6
    transition-all duration-300 ease-in-out  bg-background/65 backdrop-blur-lg shadow-[0_2px_12px_rgba(0,0,0,0.25)]
    ${
      isMenuOpen
        ? "visible translate-y-0 opacity-100 "
        : "invisible -translate-y-2 opacity-0 pointer-events-none"
    }
  `}
        >
          {routes.map((route) => (
            <div key={route.href}>
              {route.children ? (
                <>
                  <div onClick={() => setIsProjectsOpen(!isProjectsOpen)}>
                    <MenuButton href={route.href} label={route.label} />
                  </div>

                  {isProjectsOpen && (
                    <div className="flex flex-col pl-4">
                      {route.children.map((child) => (
                        <MenuButton
                          key={child.href}
                          href={child.href}
                          label={child.label}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <MenuButton href={route.href} label={route.label} />
              )}
            </div>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <nav className="flex flex-row p-4 lg:p-8">
      {routes.map((route) => (
        <div className="mx-8 relative" key={route.href}>
          {route.children ? (
            <>
              <div onClick={() => setIsProjectsOpen(!isProjectsOpen)}>
                <MenuButton href={route.href} label={route.label} />
              </div>

              {isProjectsOpen && (
                <div
                  key={route.href}
                  ref={route.children ? menuRef : null}
                  className="absolute w-max left-0 pt-6 px-4 mx-6 top-full z-50 flex flex-col bg-background/65 backdrop-blur-lg shadow-[6px_6px_6px_rgba(0,0,0,0.25)] items-start "
                >
                  {route.children.map((child) => (
                    <MenuButton
                      key={child.href}
                      href={child.href}
                      label={child.label}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <MenuButton href={route.href} label={route.label} />
          )}
        </div>
      ))}
    </nav>
  );
};

export const Navigation = () => {
  const pathname = usePathname();

  return <NavigationContent key={pathname} />;
};
