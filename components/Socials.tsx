import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTelegram,
  IconBrandTwitter,
} from "@tabler/icons-react";
import Link from "next/link";
import React from "react";

const socialsLinks = [
  {
    icon: IconBrandGithub,
    path: "https://github.com/divin3circle",
  },
  {
    icon: IconBrandTwitter,
    path: "https://x.com/0xsylusabel",
  },
  {
    icon: IconBrandLinkedin,
    path: "https://www.linkedin.com/in/sylus-abel/",
  },
  {
    icon: IconBrandTelegram,
    path: "https://t.me/sylus_abel",
  },
];

function Socials({
  containerStyles,
  iconStyles,
}: {
  iconStyles?: string;
  containerStyles?: string;
}) {
  return (
    <div className={containerStyles}>
      {socialsLinks.map((social, index) => (
        <Link href={social.path} key={index} className={iconStyles}>
          {React.createElement(social.icon, { size: 24 })}
        </Link>
      ))}
    </div>
  );
}

export default Socials;
