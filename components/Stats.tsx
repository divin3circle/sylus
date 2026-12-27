"use client";

import React from "react";
import CountUp from "react-countup";

const stats = [
  {
    value: 5,
    suffix: "+",
    text: "Years of Experience",
  },
  {
    value: 9,
    text: "Projects Completed",
  },
  {
    value: 15,
    suffix: "+",
    text: "Technologies Used",
  },
  {
    value: 4545,
    text: "Github Contributions",
  },
];

function Stats() {
  return (
    <div className="pt-4 pb-12 md:pt-0 md:pb-0">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-6 max-w-[80vw] mx-auto md:max-none ">
          {stats.map((stat, index) => (
            <div
              className="flex-1 flex gap-4 items-center justify-center md:justify-start"
              key={index}
            >
              <CountUp
                end={stat.value}
                suffix={stat.suffix}
                duration={5}
                delay={1}
                className="text-3xl md:text-6xl font-extrabold"
              />
              <p
                className={`${stat.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"
                  } leading-snug text-white/80`}
              >
                {stat.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Stats;
