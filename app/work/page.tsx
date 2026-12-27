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

interface Project {
  num: string;
  category: string;
  title: string;
  desc: string;
  img?: string;
  href?: string;
  github?: string;
  stack: { name: string }[];
}

const projects: Project[] = [
  {
    num: "01",
    category: "Kenyan Shilling Stablecoin Platform",
    title: "NHX Finance",
    desc: "Built frontend features and integrated REST APIs backed by a Spring Boot service deployed on Azure. The project received a $7,500 Hedera Hashgraph Foundation grant.",
    img: "/nhx.png",
    href: "https://nhx-frontend.vercel.app/",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Spring Boot" },
      { name: "Azure" },
      { name: "PostgreSQL" },
      { name: "Hedera" },
    ],
    github: "https://github.com/nhx-finance",
  },
  {
    num: "02",
    category: "Creator Monetisation Platform",
    title: "Xpesa Creators",
    desc: "Built product functionality for creator payments through mobile money and crypto, integrating backend APIs for stablecoin and M-Pesa payment flows.",
    img: "/xpesa.png",
    href: "https://xpesacreators.xyz",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Supabase" },
      { name: "OpenAI" },
      { name: "Avalanche" },
    ],
  },
  {
    num: "03",
    category: "East Africa Itinerary & Tour Planner",
    title: "Places",
    desc: "Building a native iOS itinerary planner with cloud-based plan generation and editing, alongside offline support on supported devices.",
    img: "/places.png",
    href: "https://places-web.vercel.app/",
    stack: [
      { name: "SwiftUI" },
      { name: "SwiftData" },
      { name: "Supabase" },
      { name: "Apple Foundation Models" },
    ],
  },
  {
    num: "04",
    category: "Crypto Payments Platform",
    title: "Orcus",
    desc: "With Orcus your business can accept crypto payments from customers all over the world at low fees and high speeds.",
    img: "/orcus.png",
    href: "https://orcus-mu.vercel.app/",
    stack: [
      { name: "Docker" },
      { name: "Go" },
      { name: "Next.js" },
      { name: "React Native" },
    ],
    github: "https://github.com/divin3circle/orcus",
  },
  {
    num: "05",
    category: "Mobile Development",
    title: "Orcus Mobile",
    desc: "With Orcus mobile app you can pay instantly with crypto on the fastest, most secure network. Your money, your way.",
    img: "/app-orcus.png",
    href: "https://expo.dev/accounts/sylus.abel/projects/orcus-app/builds/530e3726-3788-4c69-a194-fc81da724b6d",
    stack: [
      { name: "React Native" },
      { name: "Expo" },
      { name: "TypeScript" },
      { name: "Reanimated" },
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
          <div className="md:w-[50%] md:h-[460px] flex flex-col md:justify-between order-2 md:order-none">
            <div className="flex flex-col gap-[24px]">
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                {currentProject.num}
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-[32px] font-bold leading-tight text-white">
                  {currentProject.title}
                </h2>
                <p className="text-sm text-white/50">
                  {currentProject.category}
                </p>
              </div>
              <p className="text-white/60 mx-2 md:mx-0">
                {currentProject.desc}
              </p>
              <ul className="flex flex-wrap gap-2 mx-2 md:mx-0">
                {currentProject.stack.map((stack, index) => (
                  <li key={index} className="text-accent">
                    {stack.name}
                    {index !== currentProject.stack.length - 1 && ","}
                  </li>
                ))}
              </ul>

              {(currentProject.href || currentProject.github) && (
                <div className="flex items-center gap-4">
                  {currentProject.href && (
                    <Link
                      href={currentProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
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
                  )}
                  {currentProject.github && (
                    <Link
                      href={currentProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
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
                  )}
                </div>
              )}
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
                    {project.img ? (
                      <>
                        <div className="absolute top-0 bottom-0 w-full overflow-hidden h-full bg-black/20 z-10 rounded-xl"></div>
                        <div className="relative w-full h-full">
                          <Image
                            src={project.img}
                            alt={project.title}
                            quality={100}
                            priority={index === 0}
                            fill
                            className="object-cover rounded-xl w-[50%]"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full rounded-xl bg-[#232329] border border-white/10 p-10 flex flex-col justify-between">
                        <span className="text-accent text-sm font-medium">
                          Selected Project · {project.num}
                        </span>
                        <div className="flex flex-col gap-3">
                          <h3 className="text-3xl md:text-4xl font-bold text-white">
                            {project.title}
                          </h3>
                          <p className="text-white/60 text-sm">
                            {project.category}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="text-xs px-3 py-1 rounded-full border border-accent/40 text-accent"
                            >
                              {tech.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              ))}
              <div className="flex justify-between items-center z-20 mt-4">
                <p className="text-white/60">Swipe to view more</p>
                <p className="text-white/60 text-sm">
                  {currentProject.num} / 0{projects.length}
                </p>
              </div>
            </Swiper>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Work;
