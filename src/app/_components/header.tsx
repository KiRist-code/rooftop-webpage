"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {LiquidGlassCard} from "./ui/liquid-glass";
import { Menu, X, ArrowUpFromLine } from "lucide-react";
import { useClickOutside } from "@/hooks/useClickOutside";

const navItems = [
  { id:"1", label: "Discography", href: "/#discography" },
  { id:"2", label: "About", href: "/#about" },
  { id:"3", label: "Staff", href: "/#staff" },
];

function Header() {
  const [isOnHome, setIsOnHome] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside(dropdownRef, closeDropdown);
  
  useEffect(() => {
    const home = document.getElementById("home");

    if (!home) return;

    const handleScroll = () => {
      const rect = home.getBoundingClientRect();

      // Header 높이가 60px이므로 Home의 아래쪽 경계가 Header 아래에 있는지 확인
      setIsOnHome(rect.bottom > 60);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });

  return (
    <header className="fixed top-0 z-10 flex h-[60px] w-screen items-center justify-between bg-transparent px-4 font-montserrat-alternates">
      
      <div className="flex flex-none items-center text-2xl font-semibold">
        <Link className={`transition-colors duration-300 ${isOnHome ? "text-white" : "text-black"}`} href="/">
          Rooftop
        </Link>
      </div>
      <div className="flex items-center hidden md:inline">
        <LiquidGlassCard glowIntensity='sm' shadowIntensity='sm' borderRadius='999px' blurIntensity='sm' className="h-full w-[35vw] md:w-[30vw] lg:w-[19vw] flex items-center justify-center"> 
          <nav className="h-full relative z-30">
            <ul className="flex h-[42px] list-none items-center gap-3 rounded-full px-7 text-black">
              {navItems.map((item) => (
                <li key={item.id} className="flex h-full items-center p-2.5 text-base pl-2 pr-2">
                  <Link
                    className="text-black transition-all duration-300 hover:text-[#bababa] text-[2vw] md:text-[1.5vw] lg:text-[0.9vw]"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </LiquidGlassCard>
      </div>
      <div className="hidden lg:inline">
        <LiquidGlassCard glowIntensity='sm' shadowIntensity='sm' borderRadius='25px' blurIntensity='sm'draggable className="h-[42px]  w-[18vw] md:w-[13vw] lg:w-[9vw] flex items-center justify-center content-center">
          <Link
            className="flex flex-row items-center gap-1 ml-[0px] md:ml-[20px] lg:ml-[0px] text-base text-black z-30 text-[2.5vw]/[1.0] md:text-[1.5vw]/[1.0] lg:text-[0.9vw] text-black transition-all duration-300 hover:text-[#bababa]"
            href="https://forms.gle/fqqYwGZTEd6hv2tE9"
            target="_blank"
          >
            <ArrowUpFromLine className="size-[16px] z-30 mr-[5px]" />
            Send Demo
          </Link>
        </LiquidGlassCard>
      </div>
      <div ref={dropdownRef} className="relative inline lg:hidden">
        <LiquidGlassCard
            glowIntensity="sm" shadowIntensity="sm" borderRadius="999px" blurIntensity="sm"
            className="flex h-[42px] w-[42px] items-center justify-center"
        >
            <button type="button" onClick={() => setIsOpen((prev) => !prev)} aria-expanded={isOpen} aria-haspopup="menu" className="flex h-full w-full items-center justify-center z-30">
              {isOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
        </LiquidGlassCard>
        <div
          className={`absolute right-0 top-[calc(100%+10px)] w-[220px] origin-top-right transition-all duration-200
            ${
              isOpen
                ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                : "pointer-events-none -translate-y-2 scale-95 opacity-0"
            }
          `}
        >
          <LiquidGlassCard glowIntensity="sm" shadowIntensity="md" borderRadius="20px" blurIntensity="md" className="w-full p-2">
            <nav>
              <ul className="flex flex-col justify-start gap-2 text-black z-30">
                <li className="">
                  <div className="flex flex-row items-center gap-2 mx-[15px] rounded-xl hover:bg-white/20 z-30">
                    <ArrowUpFromLine className="size-[16px] z-30" />
                    <Link href="https://forms.gle/fqqYwGZTEd6hv2tE9" className="block px-4 py-2 hover:bg-white/20 z-30 text-[4vw] md:text-[1.7vw] lg:text-[1.2vw] font-montserrat" target="_blank">
                      Send Demo
                    </Link>
                  </div>
                </li>
                <li className="">
                  <div className="flex flex-row items-center gap-2 mx-[15px] rounded-xl hover:bg-white/20 z-30">
                    <Image src="/assets/logo/x_black_logo.svg" width={16} height={16} alt="X logo" className="z-30" />
                    <Link href="https://x.com/rftpofficial" className="block px-4 py-2 hover:bg-white/20 z-30 text-[4vw] md:text-[1.7vw] lg:text-[1.2vw] font-montserrat" target="_blank">
                      X(twitter)
                    </Link>
                  </div>
                </li>
                <li className="">
                  <div className="flex flex-row items-center gap-2 mx-[15px] rounded-xl hover:bg-white/20 z-30">
                    <Image src="/assets/logo/youtube_black_logo.svg" width={16} height={16} alt="youtube logo" className="z-30" />
                    <Link href="https://www.youtube.com/@rftp_official" className="block px-4 py-2 hover:bg-white/20 z-30 text-[4vw] md:text-[1.7vw] lg:text-[1.2vw] font-montserrat" target="_blank">
                      YouTube
                    </Link>
                  </div>
                </li>
                <li className="">
                  <div className="flex flex-row items-center gap-2 mx-[15px] rounded-xl hover:bg-white/20 z-30">
                    <Image src="/assets/logo/soundcloud_black_logo.svg" width={16} height={16} alt="soundcloud logo" className="z-30" />
                    <Link href="https://soundcloud.com/official-rooftop" className="block px-4 py-2 hover:bg-white/20 z-30 text-[4vw] md:text-[1.7vw] lg:text-[1.2vw] font-montserrat" target="_blank">
                      SoundCloud
                    </Link>
                  </div>
                </li>
                <li className="">
                  <div className="flex flex-row items-center gap-2 mx-[15px] rounded-xl hover:bg-white/20 z-30">
                    <Image src="/assets/logo/bandcamp_black_logo.svg" width={16} height={16} alt="bandcamp logo" className="z-30" />
                    <Link href="https://rooftop-official.bandcamp.com/" className="block px-4 py-2 hover:bg-white/20 z-30 text-[4vw] md:text-[1.7vw] lg:text-[1.2vw] font-montserrat" target="_blank">
                      Bandcamp
                    </Link>
                  </div>
                </li>
              </ul>
            </nav>
          </LiquidGlassCard>
        </div>
      </div>
    </header>
  );
}

export default Header;
