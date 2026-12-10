import { ChevronUp, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function Footer() {
  return (
    <footer className="relative flex flex-row flex w-screen h-[50vh] lg:h-[40vh] w-screen overflow-hidden items-start justify-between font-montserrat-alternates">
      <div className="relative w-screen h-full">
        <Image src="/assets/wallpaper/4k_rooftop_webBG.webp" 
            fill
            priority 
            alt="Rooftop BG" 
            className="object-cover object-[5%_40%] " />
      </div>

      <div className="
        absolute
        inset-0
        w-screen h-full
        bg-linear-to-t 
        from-[#7D7D7D]/70 
        via-[#D9D9D9]/85 
        to-[#FAFAF8] to-80%
      " />

      <div className="absolute z-20 h-full w-screen flex flex-col justify-between px-[3vw] pt-[15vh] pb-[5vh] font-montserrat">
        <div className="flex flex-col lg:flex-row w-full items-start lg:justify-between gap-y-6">
          <Image src="/assets/logo/rooftop_logo_black.webp" width={120} height={60} className="w-auto h-auto" alt="Rooftop Logo" />
          <div className="flex flex-row md:items-end lg:items-end gap-x-20">
            <div className="flex flex-col items-start gap-y-2 mt-[8px]">
              <p className="leading-6 text-[3vw] md:text-[1.7vw] lg:text-[1vw] font-semibold">Work</p>
              <Link href="" className="text-[3vw] md:text-[1.7vw] lg:text-[0.8vw] transition-all duration-300 hover:text-[#bababa]">Albums</Link>
              <Link href="" className="text-[3vw] md:text-[1.7vw] lg:text-[0.8vw] transition-all duration-300 hover:text-[#bababa]">Send Demo</Link>
            </div>
            <div className="flex flex-col items-start gap-y-2 mt-[8px]">
              <p className="leading-6 text-[3vw] md:text-[1.7vw] lg:text-[1vw] font-semibold">Connect</p>
              <Link href="https://forms.gle/vZgzJkznxrdG4iYs6" target="_blank" className="text-[3vw] md:text-[1.7vw] lg:text-[0.8vw] transition-all duration-300 hover:text-[#bababa]">Recruitment</Link>
              <Link href="mailto:rftpofficial@proton.me" target="_blank" className="text-[3vw] md:text-[1.7vw] lg:text-[0.8vw] transition-all duration-300 hover:text-[#bababa]">Contact</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row w-full items-start lg:justify-between gap-y-3">
          <p className="leading-3 text-[2vw] md:text-[1.5vw] lg:text-[0.8vw] font-regular text-gray-700">© 2023 Rooftop. All rights reserved.</p>
          <p className="leading-3 text-[2vw] md:text-[1.5vw] lg:text-[0.8vw] font-regular text-gray-700">NO SPACE FROM HERE ON.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
