import Image from "next/image";
import Link from "next/link";
import Header from "./_components/header";
import Footer from "./_components/footer";
import AlbumList from "./_components/ui/Album/AlbumList";
import StaffList from "./_components/ui/StaffList";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex h-auto w-screen min-h-[calc(100%-60px)] flex-col bg-[#FAFAF8]">

        {/* Main Landing Page*/}

        <section className="relative h-screen w-screen min-h-[600px] overflow-hidden" id="home">
          <Image
            className="object-cover object-[25%_75%]"
            src="/assets/wallpaper/4k_rooftop_webBG.webp"
            fill
            priority
            alt=""
          />
          <div className="absolute top-[40vh] right-[3%] z-[2] text-right font-montserrat text-[8vw]/[1.2] md:text-[8vw]/[1.0] lg:text-[5vw]/[1.2] font-semibold text-white text-shadow-[0_0_10px_rgba(0,0,0,0.3)]">
            <h1>Make music, <br/>Live in music.</h1>
          </div>
        </section>

        {/* Discography Section*/}

        <section className="py-[13vh] w-screen" id="discography">
          <h2 className="mb-[30px] ml-[8vw] text-left font-montserrat text-[7vw] md:text-[4vw] lg:text-[2vw] font-semibold">
            Discography
          </h2>
          <AlbumList/> 
        </section>

        {/* About Section*/}

        <section className="relative flex pt-[13vh] w-80% justify-center overflow-hidden" id="about">
          <Image className="hidden md:block absolute z--1 left-[52vw] opacity-40 w-[513px] h-[685px]" src="/assets/wallpaper/AboutBackground.webp" width={1087} height={1446} alt="/" />
          <div className="mb-[30px] ml-[8vw] w-full font-montserrat-alternates z-1">
            <h1 className="text-[7vw] md:text-[4vw] lg:text-[2vw] font-semibold">About</h1>
            <div className="" id="slogan">
              <span className="block w-fit h-fit leading-5 mt-[24px] bg-black text-[3vw] md:text-[2vw] lg:text-[1vw] text-[#F5F5F5] font-semibold">We create our music.</span>
              <span className="block w-fit h-fit leading-5 mt-[8px] bg-black text-[3vw] md:text-[2vw] lg:text-[1vw] text-[#F5F5F5] font-semibold">We live inside our music world.</span>
            </div>
            <div className="w-[60vw] mt-[16px] text-[3vw] md:text-[2vw] lg:text-[1vw] text-[#000000] font-montserrat font-regular">
              <p>Rooftop is a net-based music Label creating genre-fluid albums, seasonal compilations, and youthful releases.</p>
            </div>
            <div className="w-[60vw] mt-[16px] text-[3vw] md:text-[2vw] lg:text-[1vw] text-[#000000] font-montserrat font-regular">
              <p>Starting with the creation of a "Recall of Winter" compilation album led by KiRist in the winter of 2022, MAIWEI, Levid, and LeeSaM have joined the label to cast various artists, produce compilation albums with various themes, and release singles. We aim for youthful music nurd.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 w-full justify-center pt-[60px] gap-y-5 gap-x-2 font-montserrat-alternates z-1 flex-wrap" >
              <div className="w-[60vw] md:w-[60vw] lg:w-[30vw]">
                <p className="w-full font-medium text-[4vw] md:text-[2vw] lg:text-[1.1vw]">Create Genre-fluid Songs</p>
                <p className="font-regular text-[3vw] md:text-[1.5vw] lg:text-[0.8vw] font-montserrat"> We are trying different genres, not just one genre. We aim to capture people with various compilations and moods.</p>
              </div>
              <div className="w-[60vw] md:w-[60vw] lg:w-[30vw]">
                <p className="w-full font-medium text-[4vw] md:text-[2vw] lg:text-[1.1vw]">Build Our Unique Stories</p>
                <p className="font-regular text-[3vw] md:text-[1.5vw] lg:text-[0.8vw] font-montserrat">We invite you to the unique world view of Rooftop. We do run various seasonal compilations, several themed albums, and story-based compilations albums.</p>
              </div>
            </div>
          </div>
        </section>

       {/* Staff Section*/}

        <section className="py-[13vh] w-screen" id="staff">
          <div className="flex flex-row items-baseline text-center ml-[8vw] font-montserrat-alternates z-1">
            <h1 className="text-[7vw] md:text-[4vw] lg:text-[2vw] font-semibold">Staff</h1>
            <p className="ml-[20px]"> we work in Rooftop.</p>
          </div>
          <StaffList />
        </section>

        {/* Contact Section*/}

        <section className="h-[580px] py-[16vh] w-screen overflow-hidden" id="contact">
          <div className="flex flex-col gap-y-6 flex-warp items-baseline text-start ml-[8vw] font-montserrat-alternates z-1"> 
            <h2 className="text-[6vw] md:text-[4vw] lg:text-[1.7vw] font-semibold font-montserrat">We are still looking for you</h2>
            <p className="w-[60vw] font-regular text-[3vw] md:text-[2.5vw] lg:text-[1vw]/2 font-montserrat">We're looking for crew members or artists to go on this bumpy ride. Feel free to submit your demo.</p>
            <div>
              <Link href="https://forms.gle/4TNRc6KAegnHKwNF6" target="_blank" className="flex flex-row items-center text-black font-semibold text-[3vw] md:text-[1.7vw] lg:text-[0.8vw] transition-all duration-300 hover:text-[#bababa]">
              <p>Submit Demo</p>
              <ChevronRight />
              </Link>
              <Link href="https://forms.gle/vZgzJkznxrdG4iYs6" target="_blank" className="flex flex-row items-center text-black font-semibold text-[3vw] md:text-[1.7vw] lg:text-[0.8vw] transition-all duration-300 hover:text-[#bababa]">
                <p>Recuritment</p>
                <ChevronRight />
              </Link>
              <Link href="mailto:rftpofficial@proton.me" target="_blank" className="flex flex-row items-center text-black font-semibold text-[3vw] md:text-[1.7vw] lg:text-[0.8vw] transition-all duration-300 hover:text-[#bababa]">
                <p>Contact</p>
                <ChevronRight />
              </Link>
            </div>
            <div className="lg:flex flex flex-row mt-3 gap-x-4 justify-center items-baseline">
              <Link href="https://x.com/rftpofficial" target="_blank">
                <Image src="/assets/logo/x_black_logo.svg" width={25} height={25} className="w-25px h-25px" alt="X logo" />
              </Link>
              <Link href="https://www.youtube.com/@rftp_official" target="_blank">
                <Image src="/assets/logo/youtube_black_logo.svg" width={25} height={25} className="w-25px h-25px" alt="youtube logo" />
              </Link>
              <Link href="https://soundcloud.com/official-rooftop" target="_blank">
                <Image src="/assets/logo/soundcloud_black_logo.svg" width={25} height={25} className="w-25px h-25px"alt="soundcloud logo" />
              </Link>
              <Link href="https://rooftop-official.bandcamp.com/" target="_blank">
                <Image src="/assets/logo/bandcamp_black_logo.svg" width={25} height={25} className="w-25px h-25px" alt="bandcamp logo" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
