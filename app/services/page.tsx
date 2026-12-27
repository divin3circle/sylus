"use client";

import React from "react";
import Link from "next/link";
import { IconArrowDownRight } from "@tabler/icons-react";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Web & Full-Stack Development",
    desc: "I build fast, responsive web applications and backend-integrated products using TypeScript, React, Next.js, Node.js, Express, and REST APIs.",
    href: "/work",
  },
  {
    num: "02",
    title: "Mobile Development",
    desc: "I develop cross-platform and native iOS applications using React Native, Expo, Swift, SwiftUI, UIKit, and SwiftData.",
    href: "/work",
  },
  {
    num: "03",
    title: "Payments & API Integrations",
    desc: "I integrate payment flows including Apple Pay, Google Pay, mobile money (M-Pesa), and stablecoins, and diagnose cross-service integration issues.",
    href: "/work",
  },
  {
    num: "04",
    title: "Testing & Developer Education",
    desc: "I improve reliability with Jest, XCTest, and Swift Testing, and write clear technical documentation, starter templates, and hands-on workshops.",
    href: "/work",
  },
];

function Services() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 md:py-0">
      <div className="mx-auto my-0 max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: {
              delay: 2.4,
              duration: 0.4,
              ease: "easeInOut",
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-[60px] px-2"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="flex-1 flex flex-col justify-center gap-6 group"
            >
              <div className="w-full flex justify-between items-center">
                <div className="text-5xl font-extrabold text-outline text-transparent group-hover:text-outline-effect transition-all duration-500">
                  {service.num}
                </div>
                <Link
                  href={service.href}
                  className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center hover:-rotate-45"
                >
                  <IconArrowDownRight
                    className="text-primary text-3xl"
                    size={24}
                  />
                </Link>
              </div>
              <h2 className="text-[32px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500">
                {service.title}
              </h2>
              <p className="text-white/60 ">{service.desc}</p>
              <div className="border-b border-white/80 w-full"></div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
