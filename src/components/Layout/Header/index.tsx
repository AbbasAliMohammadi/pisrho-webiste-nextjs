"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { headerData } from "../Header/Navigation/menuData";
import Logo from "./Logo";
import Image from "next/image";
import HeaderLink from "../Header/Navigation/HeaderLink";
import MobileHeaderLink from "../Header/Navigation/MobileHeaderLink";
import { useTheme } from "next-themes";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useSession, signIn, signOut } from 'next-auth/react';

const Header: React.FC = () => {
  const pathUrl = usePathname();
  const { theme, setTheme } = useTheme();
   const { data: session } = useSession();
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  const navbarRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    setSticky(window.scrollY >= 80);
  };

  const handleClickOutside = (event: MouseEvent) => {

    if (
      mobileMenuRef.current &&
      !mobileMenuRef.current.contains(event.target as Node) &&
      navbarOpen
    ) {
      setNavbarOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [navbarOpen]);


  return (
    <header
    style={{backgroundColor:'#1c2e5b'}}
    className={`fixed top-0 z-40 w-full text-white/70 transition-all duration-300 ${sticky ? "shadow-g py-1" : "shadow-none py-1"}`}
    >
    <div className="lg:py-0 py-0 text-white/70">
      <div
        className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md flex items-center justify-between px-4"
      >
        <Logo />
        <nav className="hidden lg:flex flex-grow items-center gap-8 justify-center">
          {headerData.map((item, index) => (
            <HeaderLink key={index} item={item} />
          ))}
        </nav>
        {session ? (
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="text-white hover:text-gray-300 text-lg"
        >
          خروج
        </button>
      ) : 
      ''}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setNavbarOpen(!navbarOpen)}
            className="block lg:hidden p-2 rounded-lg bg"
            aria-label="Toggle mobile menu"
          >
            <span className="block w-6 h-0.5 bg-white/70"></span>
            <span className="block w-6 h-0.5 bg-white/70 mt-1.5"></span>
            <span className="block w-6 h-0.5 bg-white/70 mt-1.5"></span>
          </button>
        </div>
      </div>
  
      {navbarOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40" />
      )}
  
      <div
        ref={mobileMenuRef}
        style={{backgroundColor:'#1c2e5b'}}
        className={`lg:hidden fixed top-0 right-0 h-full w-full bg-darkmode shadow-lg transform transition-transform duration-300 max-w-xs ${navbarOpen ? "translate-x-0" : "translate-x-full"} z-50`}
      >
        <div className="flex items-center justify-between p-4">
          <h2 className="text-lg font-bold text-midnight_text dark:text-midnight_text">
            <Logo />
          </h2>
          <button
            onClick={() => setNavbarOpen(false)}
            className="bg-[url('/images/close.png')] bg-no-repeat bg-contain w-5 h-5 absolute top-0 right-0 top-4 mr-8 mt-8 dark:invert"
            aria-label="Close menu Modal"
          ></button>
        </div>
        <nav className="flex flex-col items-start p-4">
          {headerData.map((item, index) => (
            <MobileHeaderLink key={index} item={item} />
          ))}
        </nav>
      </div>
    </div>
  </header>
  
  );
};

export default Header;
