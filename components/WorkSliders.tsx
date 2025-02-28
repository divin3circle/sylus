"use client";

import { IconArrowRight, IconArrowLeft } from "@tabler/icons-react";
import React from "react";
import { useSwiper } from "swiper/react";

function WorkSliders({
  containerStyles,
  btnStyles,
  iconStyles,
}: {
  containerStyles: string;
  btnStyles: string;
  iconStyles: string;
}) {
  const swiper = useSwiper();

  return (
    <div className={containerStyles}>
      <button onClick={() => swiper.slidePrev()} className={btnStyles}>
        <IconArrowLeft className={iconStyles} />
      </button>
      <button onClick={() => swiper.slideNext()} className={btnStyles}>
        <IconArrowRight className={iconStyles} />
      </button>
    </div>
  );
}

export default WorkSliders;
