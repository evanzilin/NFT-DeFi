import * as React from "react";
import { FaTelegramPlane } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosRocket } from "react-icons/io";
import { MdOutlineSpa } from "react-icons/md";

export default function Social({ 
  telegram, 
  twitter, 
  rocket, 
  spa 
}: {
  telegram?: string;
  twitter?: string;
  rocket?: string;
  spa?: string;
}) {
    const socialLinks = [
        { icon: FaTelegramPlane, link: telegram, label: 'Telegram' },
        { icon: FaXTwitter, link: twitter, label: 'Twitter' },
        { icon: IoIosRocket, link: rocket, label: 'Rocket' },
        { icon: MdOutlineSpa, link: spa, label: 'Spa' },
    ];

    return (
        <div className="w-full flex justify-between items-center gap-[10px]">
            {socialLinks
                .filter(({ link }) => link) // Only show icons with links provided
                .map(({ icon: Icon, link, label }) => (
                        <Icon className="w-[29px] h-[24px] text-white" aria-label={label} />
                ))}
             <input  
                className="w-full h-[40px] p-[10px] bg-[#232323] outline-none text-center text-[20px] font-spline-sans-mono placeholder-[#606060]" 
            />
        </div>
    );
}


