import Hero from "@/components/Hero";
import { IntroText } from "@/components/Intro";
import Socials from "@/components/Socials";
import Stats from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { IconDownload } from "@tabler/icons-react";

export default function Home() {
  return (
    <section className="h-full max-w-[1240px] mx-auto my-0">
      <div className="container mx-auto h-full">
        <div className="flex flex-col md:flex-row items-center md:justify-between md:pt-8 md:pb-24">
          <div className="text-center md:text-left select-none order-2 md:order-none">
            <IntroText />
            <h1 className="text-[48px] lg:max-w-[500px] max-w-[400px] mb-6 leading-[1.1] lg:text-[80px] font-semibold">
              {" "}
              Hello, I{"'"}m <span className="text-accent">Sylus Abel</span>
            </h1>
            <p className="lg:max-w-[500px] max-w-[400px] mb-9 text-white/80">
              Software engineer with 5+ years of experience building web,
              mobile, and backend-integrated products — from payment platforms
              and REST APIs to native iOS apps with Swift and SwiftUI.
            </p>
            <div className="flex flex-col items-center md:flex-row gap-8">
              <a href="/Sylus_Abel_Resume.pdf" download>
                <Button
                  className="uppercase flex items-center gap-2"
                  variant="outline"
                >
                  <span>Resume</span>
                  <IconDownload size={20} />
                </Button>
              </a>
              <div className="mb-8 md:mb-0 ">
                <Socials
                  containerStyles="flex gap-6"
                  iconStyles="text-center text-base hover:bg-accent hover:text-primary hover:transition-all duration-500 w-9 h-9 border-accent border-[1px] rounded-full flex items-center justify-center"
                />
              </div>
            </div>
          </div>
          <div className="order-1 md:order-none mb-8 md:mb-0">
            <Hero />
          </div>
        </div>
      </div>
      <Stats />
    </section>
  );
}
