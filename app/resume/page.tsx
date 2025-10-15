"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";
import { FaReact, FaEthereum, FaNodeJs } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import {
  SiSolidity,
  SiTailwindcss,
  SiExpo,
  SiTypescript,
  SiDocker,
} from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";
import { AboutTypeWriter } from "@/components/AboutTypewritterEffect";
import Link from "next/link";

const about = {
  name: "Sylus Abel",
  description:
    "I'm a software developer experienced in building beautiful and functional user interfaces. I also have experience in smart contract development using Go, Typescript & Solidity. My passion lies in embedded systems an low level programming.",
  info: [
    {
      filedName: "Name",
      value: "Sylus Abel",
      href: "/",
    },
    {
      filedName: "Phone",
      value: "+254 701 838 690",
      href: "tel:+254701838690",
    },
    {
      filedName: "Email",
      value: "sylus.abel@icloud.com",
      href: "mailto:sylus.abel@icloud.com",
    },

    {
      filedName: "Experience",
      value: "3 years",
      href: "/work",
    },
    {
      filedName: "Languages",
      value: "English, Swahili",
      href: "/",
    },
    {
      filedName: "Github",
      value: "divin3circle",
      href: "https://github.com/divin3circle",
    },
    {
      filedName: "Telegram",
      value: "@sylus_abel",
      href: "https://t.me/sylus_abel",
    },
    {
      filedName: "Location",
      value: "Nairobi, Kenya",
      href: "/",
    },
  ],
};

const expData = {
  icon: "/work.png",
  title: "My Experience",
  description:
    "I have 3 years of experience in frontend development, blockchain development, and embedded systems programming.",
  experience: [
    {
      company: "Mentolst",
      position: "Junior Frontend Engineer",
      period: "2023 Aug - 2024 Jan",
    },
    {
      company: "ICP Hub Kenya",
      position: "Dveloper Relations Intern",
      period: "2025 Jan - 2024 May",
    },
    {
      company: "The ChamaDAO",
      position: "Co-founder",
      period: "2025 August - Present",
    },
    {
      company: "Quvault",
      position: "Frontend Engineer",
      period: "2025 Feb - Present",
    },
  ],
};

const educationData = {
  icon: "/education.png",
  title: "My Education",
  description:
    "I'm pursuing a Bachelor's degree in Mechanical Engineering from the University of Dedan Kimathi and multiple Frontend accreditations.",
  education: [
    {
      institution: "Dedan Kimathi University",
      position: "Bachelor's degree in Mechanical Engineering",
      period: "2021 September - Present",
    },
    {
      institution: "Cyfrin Updraft",
      position: "Smart Contract Development with Foundry",
      period: "2024 April - June",
    },
    {
      institution: "Andela",
      position: "React Developer Nanodegree",
      period: "2023 August - October",
    },
    {
      institution: "FreeCodeCamp",
      position: "Javascript Algorithms and Data Structures",
      period: "2023 May - June",
    },
    {
      institution: "ALX",
      position: "Software Engineering",
      period: "2022 November - 2023 March",
    },
  ],
};
const skillSet = {
  icon: "/skills.png",
  title: "Technologies & Skills",
  description:
    "I have experience in a wide range of frontend & blockchain technologies and tools. Here are a few of them.",
  skills: [
    {
      name: "React",
      icon: <FaReact />,
    },
    {
      name: "React Native",
      icon: <TbBrandReactNative />,
    },
    {
      name: "Next.js",
      icon: <RiNextjsFill />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs />,
    },
    {
      name: "Typescript",
      icon: <SiTypescript />,
    },
    {
      name: "Solidity",
      icon: <SiSolidity />,
    },
    {
      name: "Ethereum",
      icon: <FaEthereum />,
    },
    {
      name: "Docker",
      icon: <SiDocker />,
    },
    {
      name: "Expo",
      icon: <SiExpo />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss />,
    },
  ],
};

function Resume() {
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
      className="max-w-[1240px] my-0 mx-auto min-h-[80vh] flex items-center justify-center py-12 md:py-0"
    >
      <div className="w-full mx-auto">
        <Tabs
          defaultValue="experience"
          className="flex flex-col lg:flex-row gap-[60px]"
        >
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto lg:mx-0 gap-6">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
          </TabsList>
          <div className="min-h-[70vh] w-full ">
            <TabsContent
              value="about"
              className="w-full mx-2 text-center md:text-left"
            >
              <div className="flex flex-col gap-[30px]">
                <AboutTypeWriter
                  title="whoami"
                  titleClassName="md:text-4xl text-lg font-bold"
                />
                <p className="text-white/60 max-w-[600px] mx-auto lg:mx-0">
                  {about.description}
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 max-w-[620px] mx-auto lg:mx-0">
                  {about.info.map((item, index) => (
                    <Link
                      href={item.href}
                      key={index}
                      className="flex items-center justify-center md:justify-start gap-4 mx-1"
                    >
                      <span className="text-white/60">{item.filedName}</span>
                      <span className="text-white text-lg">{item.value}</span>
                    </Link>
                  ))}
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="experience" className="w-full mx-2">
              <div className="flex flex-col gap-[30px] text-center md:text-left">
                <AboutTypeWriter
                  title="history"
                  titleClassName="md:text-4xl text-lg font-bold"
                />
                <p className="text-white/60 max-w-[600px] mx-auto md:mx-0">
                  {expData.description}
                </p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
                    {expData.experience.map((exp, index) => (
                      <li
                        key={index}
                        className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center md:items-start gap-1"
                      >
                        <span className="text-accent">{exp.period}</span>
                        <h3 className="text-lg max-w-[260px] min-h-[60px] text-center md:text-left">
                          {exp.position}
                        </h3>
                        <div className="flex items-center gap-2">
                          <div className="w-[6px] h-[7px] bg-accent rounded-full"></div>
                          <p className="text-white/60 text-sm">{exp.company}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
            <TabsContent value="education" className="w-full">
              <div className="flex flex-col gap-[30px] text-center md:text-left">
                <AboutTypeWriter
                  title="cat->education"
                  titleClassName="md:text-4xl text-lg font-bold"
                />
                <p className="text-white/60 max-w-[600px] mx-auto md:mx-0">
                  {educationData.description}
                </p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-[30px] mx-2 lg:mx-0">
                    {educationData.education.map((edu, index) => (
                      <li
                        key={index}
                        className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center md:items-start gap-1"
                      >
                        <span className="text-accent">{edu.period}</span>
                        <h3 className="text-lg max-w-[260px] min-h-[60px] text-center md:text-left">
                          {edu.position}
                        </h3>
                        <div className="flex items-center gap-2">
                          <div className="w-[6px] h-[7px] bg-accent rounded-full"></div>
                          <p className="text-white/60 text-sm">
                            {edu.institution}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
            <TabsContent value="skills" className="w-full">
              <div className="flex flex-col gap-[30px] mx-2 md:mx-0">
                <div className="fle flex-col gap-[30px] text-center md:text-left">
                  {" "}
                  <AboutTypeWriter
                    title="console.log('skills');"
                    titleClassName="md:text-4xl text-lg font-bold"
                  />
                  <p className="text-white/60 max-w-[600px] mx-auto md:mx-0 mt-8">
                    {skillSet.description}
                  </p>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-[30px]">
                  {skillSet.skills.map((skill, index) => (
                    <li key={index}>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="group w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center">
                            <div className="text-6xl group-hover:text-accent">
                              {skill.icon}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <h3 className="text-lg font-bold">{skill.name}</h3>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </motion.div>
  );
}

export default Resume;
