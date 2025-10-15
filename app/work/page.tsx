"use client";

import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import React, { useState } from "react";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { IconArrowDownRight, IconBrandGithub } from "@tabler/icons-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    num: "01",
    category: "NHX Finance",
    title: "NHX Finance",
    desc: "NHX aims to low entry barriers for retail investors, enabling 24/5 with global tradability, compounded returns, and diversification.",
    img: "/nhx.png",
    href: "https://nhx-frontend.vercel.app/",
    stack: [
      {
        name: "NextJS",
      },
      {
        name: "TailwindCSS",
      },
      {
        name: "Shadcn UI",
      },
      {
        name: "React Query",
      },
      {
        name: "Typescript",
      },
    ],
    github: "https://github.com/nhx-finance",
  },
  {
    num: "02",
    category: "Orcus",
    title: "Orcus",
    desc: "With Orcus you business can accept crypto payments from customers all over the world at insanely low fees and at unimaginable speeds.",
    img: "/orcus.png",
    href: "https://orcus-mu.vercel.app/",
    stack: [
      {
        name: "Docker",
      },
      {
        name: "Go",
      },
      {
        name: "Next.js",
      },
      {
        name: "React Native",
      },
    ],
    github: "https://github.com/divin3circle/orcus",
  },
  {
    num: "03",
    category: "Mobile Development",
    title: "Orcus Mobile",
    desc: "With Orcus mobile app you can pay instantly with crypto on the fastest, most secure network. Your money, your way.",
    img: "/app-orcus.png",
    href: "https://expo.dev/accounts/sylus.abel/projects/orcus-app/builds/530e3726-3788-4c69-a194-fc81da724b6d",
    stack: [
      {
        name: "React Native",
      },
      {
        name: "Expo",
      },
      {
        name: "Typescript",
      },
      {
        name: "Reanimated",
      },
    ],
    github: "https://github.com/divin3circle/orcus-app",
  },
];
function Work() {
  const [currentProject, setCurrentProject] = useState(projects[0]);

  interface SwiperInstance {
    activeIndex: number;
  }

  const handleSlideChange = (swiper: SwiperInstance): void => {
    const currIndex = swiper.activeIndex;
    setCurrentProject(projects[currIndex]);
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: {
          delay: 2.4,
          duration: 0.4,
          ease: "easeIn",
        },
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 md:py-0 overflow-hidden"
    >
      <div className="mx-auto my-0 max-w-[1240px] w-[400px] md:w-full">
        <div className="flex flex-col md:flex-row md:gap-[30px] mx-2 w-auto">
          <div className=" md:w-[50%] md:h-[460px] flex flex-col md:justify-between order-2 md:order-none">
            <div className="flex flex-col gap-[30px] h-[50%]">
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline ">
                {currentProject.num}
              </div>
              <h2 className="text-[32px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500 ">
                {currentProject.category}
              </h2>
              <p className="text-white/60 mx-2 md:mx-0">
                {currentProject.desc}
              </p>
              <ul className="flex gap-2 mx-2 md:mx-0">
                {currentProject.stack.map((stack, index) => (
                  <li key={index} className="text-accent">
                    {stack.name}
                    {index !== currentProject.stack.length - 1 && ","}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-4">
                <Link href={currentProject.href}>
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                        <IconArrowDownRight
                          className="text-white text-3xl group-hover:text-accent group-hover:-rotate-45 transition-all duration-500"
                          size={24}
                        />
                      </TooltipTrigger>
                      <TooltipContent>View Project</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
                <Link href={currentProject.github}>
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                        <IconBrandGithub
                          className="text-white text-3xl group-hover:text-accent group-hover:animate-bounce transition-all duration-500"
                          size={24}
                        />
                      </TooltipTrigger>
                      <TooltipContent>Github Repository</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
              </div>
            </div>
          </div>
          <div className="w-full md:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              onSlideChange={handleSlideChange}
              className="md:h-[520px] mb-12"
            >
              {projects.map((project, index) => (
                <SwiperSlide key={index} className="w-1/2">
                  <div className="h-[460px] relative group flex justify-center items-center cursor-grabbing">
                    <div className="absolute top-0 bottom-0 w-full overflow-hidden h-full bg-black/20 z-10"></div>
                    <div className="relative w-full h-full">
                      <Image
                        src={project.img}
                        alt={project.title}
                        quality={100}
                        priority
                        fill
                        className="object-cover rounded-xl w-[50%]"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              <div className="flex justify-between items-center z-20 mt-4">
                <p className="text-white/60">Swipe to view more</p>
              </div>
            </Swiper>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Work;
