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
import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import {
  SiTailwindcss,
  SiExpo,
  SiTypescript,
  SiJavascript,
  SiSwift,
  SiPostgresql,
  SiExpress,
  SiGo,
  SiJest,
  SiDocker,
} from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";
import { AboutTypeWriter } from "@/components/AboutTypewritterEffect";
import Link from "next/link";

const about = {
  name: "Sylus Abel",
  description:
    "Software engineer with 5+ years of experience building and improving web, mobile, and backend-integrated products. Experienced in TypeScript/JavaScript, React and React Native, REST APIs, SQL, and Spring Boot, with practical work spanning payment integrations, production issue diagnosis, application performance, automated testing, and cross-functional delivery. Also builds native iOS applications with Swift and SwiftUI. Combines product-minded engineering with technical communication and developer education.",
  info: [
    {
      fieldName: "Name",
      value: "Sylus Abel",
    },
    {
      fieldName: "Phone",
      value: "+254 701 838 690",
      href: "tel:+254701838690",
    },
    {
      fieldName: "Email",
      value: "sylus.abel@icloud.com",
      href: "mailto:sylus.abel@icloud.com",
    },
    {
      fieldName: "Experience",
      value: "5+ years",
      href: "/work",
    },
    {
      fieldName: "Languages",
      value: "English, Swahili",
    },
    {
      fieldName: "GitHub",
      value: "divin3circle",
      href: "https://github.com/divin3circle",
      external: true,
    },
    {
      fieldName: "LinkedIn",
      value: "sylus-abel",
      href: "https://www.linkedin.com/in/sylus-abel/",
      external: true,
    },
    {
      fieldName: "Telegram",
      value: "@sylus_abel",
      href: "https://t.me/sylus_abel",
      external: true,
    },
    {
      fieldName: "Location",
      value: "Nairobi, Kenya",
    },
  ],
};

const expData = {
  icon: "/work.png",
  title: "My Experience",
  description:
    "5+ years of experience building web, mobile, and backend-integrated products across payments, mentoring platforms, and developer education.",
  experience: [
    {
      company: "Stratosphere Network",
      position: "Software Engineer",
      period: "Jan 2025 – Jan 2026",
      location: "Hong Kong, China · Remote",
      highlights: [
        "Delivered product features across React and React Native for a wallet and payments product, collaborating with design and backend engineering in a distributed team.",
        "Redesigned the Sphere Wallet experience for local-currency payments, integrating Apple Pay, Google Pay, and mobile-money providers.",
        "Investigated integration issues across payment providers and backend services, reproducing problems and coordinating fixes across application layers.",
        "Built a tokenization platform interface for Amazon store owners and supported onboarding of 10 merchants.",
        "Contributed to a UI/UX redesign that helped the company secure $5M in funding from Berachain VCs.",
      ],
    },
    {
      company: "Mentorlst (SpaceYaTech)",
      position: "Software Engineering",
      period: "Jun 2024 – Dec 2024",
      location: "Nairobi, Kenya",
      highlights: [
        "Built and maintained features for a peer-to-peer mentoring platform serving 200+ mentors and mentees, including real-time chat and Twilio video-streaming UI for up to 50 concurrent users.",
        "Introduced TanStack Query for asynchronous data fetching, caching, and server-state management, reducing wait times by 50% and unnecessary database calls by 70%.",
        "Improved frontend performance by migrating the SpaceYaTech homepage to React 18, Tailwind CSS, and Framer Motion.",
        "Created a React Native/Expo starter project as an open-source learning resource and wrote reusable technical guidance.",
      ],
    },
    {
      company: "ICP Hub Kenya",
      position: "Developer Relations",
      period: "Dec 2023 – Jun 2024",
      location: "Nairobi, Kenya",
      highlights: [
        "Trained and supported 1,000+ developers across Kenyan universities through technical workshops, mentoring, and practical debugging sessions.",
        "Created starter templates, example projects, and technical documentation for TypeScript and decentralized application workflows.",
        "Helped developers diagnose implementation and tooling issues and communicated technical concepts to audiences with different experience levels.",
      ],
    },
  ],
};

const educationData = {
  icon: "/education.png",
  title: "My Education",
  description:
    "BSc Mechanical Engineering from Dedan Kimathi University of Science & Technology, alongside technical leadership and certifications.",
  education: [
    {
      institution: "Dedan Kimathi University of Science & Technology",
      position: "BSc Mechanical Engineering",
      period: "2021 – 2026",
      location: "Nyeri, Kenya",
      details:
        "Relevant coursework: Object-Oriented Programming, C Programming, Microprocessors, Numerical Methods.",
    },
    {
      institution: "Certification",
      position: "Hashgraph Developer",
      period: "Credential",
    },
    {
      institution: "Certification",
      position: "Building RESTful APIs with Express",
      period: "Credential",
    },
    {
      institution: "Certification",
      position: "JavaScript Data Structures & Algorithms",
      period: "Credential",
    },
    {
      institution: "Certification",
      position: "Andela React Learning Program",
      period: "Credential",
    },
  ],
  leadership: [
    "Web Development Lead, Tech Lead Community",
    "AWS Campus Ambassador",
    "Microsoft Learn Student Ambassador",
  ],
};

const skillSet = {
  icon: "/skills.png",
  title: "Technologies & Skills",
  description:
    "Web, mobile, native iOS, and backend-integrated engineering skills spanning automated testing, debugging, and product delivery.",
  skills: [
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "Swift", icon: <SiSwift /> },
    { name: "React", icon: <FaReact /> },
    { name: "React Native", icon: <TbBrandReactNative /> },
    { name: "Next.js", icon: <RiNextjsFill /> },
    { name: "Expo", icon: <SiExpo /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express", icon: <SiExpress /> },
    { name: "Go", icon: <SiGo /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "Jest", icon: <SiJest /> },
    { name: "Docker", icon: <SiDocker /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Git & GitHub", icon: <FaGitAlt /> },
  ],
  categories: [
    {
      label: "Languages",
      items: "TypeScript, JavaScript, Swift, SQL, Go (developing), C",
    },
    {
      label: "Backend & Data",
      items:
        "Node.js, Express, Gin-Gonic (Golang), REST APIs, PostgreSQL, relational data modeling, API integration",
    },
    {
      label: "Web & Mobile",
      items: "React, React Native, Next.js, Swift, SwiftUI, UIKit, Expo",
    },
    {
      label: "Testing & Reliability",
      items:
        "Jest, unit and integration testing, Swift Testing, XCTest, regression testing, debugging, error handling, performance analysis",
    },
    {
      label: "Engineering Practices",
      items:
        "Git/GitHub, code review workflows, CI/CD concepts, Docker, Azure, technical documentation, Agile collaboration",
    },
    {
      label: "Product Delivery",
      items:
        "Cross-functional work with design and backend teams, production releases, user-focused UX, issue triage",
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
          <div className="min-h-[70vh] w-full">
            <TabsContent
              value="about"
              className="w-full mx-2 text-center md:text-left"
            >
              <div className="flex flex-col gap-[30px]">
                <AboutTypeWriter
                  title="whoami"
                  titleClassName="md:text-4xl text-lg font-bold"
                />
                <p className="text-white/60 max-w-[660px] mx-auto lg:mx-0">
                  {about.description}
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 max-w-[680px] mx-auto lg:mx-0">
                  {about.info.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-center md:justify-start gap-4 mx-1"
                    >
                      <span className="text-white/60">{item.fieldName}</span>
                      {item.href ? (
                        <Link
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={
                            item.external ? "noopener noreferrer" : undefined
                          }
                          className="text-white text-lg hover:text-accent transition-colors"
                        >
                          {item.value}
                        </Link>
                      ) : (
                        <span className="text-white text-lg">{item.value}</span>
                      )}
                    </li>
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
                <p className="text-white/60 max-w-[640px] mx-auto md:mx-0">
                  {expData.description}
                </p>
                <ScrollArea className="h-[460px] pr-4">
                  <ul className="flex flex-col gap-6">
                    {expData.experience.map((exp, index) => (
                      <li
                        key={index}
                        className="bg-[#232329] py-6 px-8 rounded-xl flex flex-col justify-center items-start gap-3 text-left"
                      >
                        <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <span className="text-accent text-sm">
                            {exp.period}
                          </span>
                          <span className="text-white/50 text-xs">
                            {exp.location}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-white">
                          {exp.position}
                        </h3>
                        <div className="flex items-center gap-2">
                          <div className="w-[6px] h-[6px] bg-accent rounded-full"></div>
                          <p className="text-white/70 text-sm">{exp.company}</p>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm text-white/60 leading-relaxed">
                          {exp.highlights.map((bullet, bulletIndex) => (
                            <li key={bulletIndex}>{bullet}</li>
                          ))}
                        </ul>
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
                <p className="text-white/60 max-w-[640px] mx-auto md:mx-0">
                  {educationData.description}
                </p>
                <ScrollArea className="h-[460px] pr-4">
                  <div className="flex flex-col gap-6 mx-2 lg:mx-0">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {educationData.education.map((edu, index) => (
                        <li
                          key={index}
                          className={`bg-[#232329] py-6 px-8 rounded-xl flex flex-col justify-center items-center md:items-start gap-2 ${
                            index === 0 ? "md:col-span-2" : "min-h-[168px]"
                          }`}
                        >
                          <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                            <span className="text-accent text-sm">
                              {edu.period}
                            </span>
                            {edu.location && (
                              <span className="text-white/50 text-xs">
                                {edu.location}
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-semibold text-center md:text-left">
                            {edu.position}
                          </h3>
                          <div className="flex items-center gap-2">
                            <div className="w-[6px] h-[6px] bg-accent rounded-full"></div>
                            <p className="text-white/60 text-sm">
                              {edu.institution}
                            </p>
                          </div>
                          {edu.details && (
                            <p className="text-white/60 text-sm leading-relaxed text-left mt-1">
                              {edu.details}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                    <div className="bg-[#232329] py-6 px-8 rounded-xl text-left">
                      <span className="text-accent text-sm">Leadership</span>
                      <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-white/70">
                        {educationData.leadership.map((role, index) => (
                          <li key={index}>{role}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollArea>
              </div>
            </TabsContent>
            <TabsContent value="skills" className="w-full">
              <div className="flex flex-col gap-[30px] mx-2 md:mx-0">
                <div className="flex flex-col gap-4 text-center md:text-left">
                  <AboutTypeWriter
                    title="console.log('skills');"
                    titleClassName="md:text-4xl text-lg font-bold"
                  />
                  <p className="text-white/60 max-w-[640px] mx-auto md:mx-0">
                    {skillSet.description}
                  </p>
                </div>
                <ScrollArea className="h-[460px] pr-4">
                  <div className="flex flex-col gap-8">
                    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                      {skillSet.skills.map((skill, index) => (
                        <li key={index}>
                          <TooltipProvider delayDuration={100}>
                            <Tooltip>
                              <TooltipTrigger className="group w-full h-[110px] bg-[#232329] rounded-xl flex justify-center items-center">
                                <div className="text-4xl group-hover:text-accent transition-colors">
                                  {skill.icon}
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <h3 className="text-sm font-bold">
                                  {skill.name}
                                </h3>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </li>
                      ))}
                    </ul>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {skillSet.categories.map((category, index) => (
                        <div
                          key={index}
                          className="bg-[#232329] p-5 rounded-xl flex flex-col gap-2 text-left"
                        >
                          <h3 className="text-accent text-sm font-semibold">
                            {category.label}
                          </h3>
                          <p className="text-white/70 text-sm leading-relaxed">
                            {category.items}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollArea>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </motion.div>
  );
}

export default Resume;
