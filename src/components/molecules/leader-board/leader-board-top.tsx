import * as React from "react";
import CircleBg from "@/components/atomics/circle-bg";
import { LeaderboardMetric, MenuType } from "@/types/leader-board";
import Star from "@/components/atomics/star";

interface LeaderBoardTopProps {
    className?: string;
    bgColor?: string;
    image: string;
    name: string;
    rank: string;
    value: string;
    selectedMenu: MenuType;
    metric: LeaderboardMetric;
    onClick?: () => void;
}

export default function LeaderBoardTop({ className, bgColor, image, name, rank, value, selectedMenu, metric, onClick }: LeaderBoardTopProps) {
    return (
        <div className={`relative flex flex-col items-center hover:cursor-pointer ${className}`} onClick={onClick}>
            <CircleBg className="absolute top-[-6px] translate-x-[-50%] left-[50%] w-[158px] h-[158px]"
                color={bgColor}
            />
            <img src={image} alt={name} className="w-[146px] h-[147px] rounded-full object-cover" />
            <div className="flex flex-col items-center text-[20px] pt-[10px]">
                <span className="text-[18px]">{name}</span>
                {metric === 'all_stars' && (
                    <div className="flex items-center gap-3 text-primary-yellow">
                        <span className="text-[18px]">{value}</span>
                        <Star className="w-[24px] h-[24px] text-primary-yellow" />
                    </div>
                )}
                {metric === 'volume' && (
                    <div className="flex items-center gap-3 text-primary-blue">
                        <span className="text-[18px]">{value}</span>
                        <span className="text-[20px] text-uppercase">ton</span>
                    </div>
                )}
                {metric === 'level' && (
                    <div className="flex items-center gap-3 text-primary-purple">
                        <span className="text-[18px]">{value}</span>
                        <span className="text-[20px] text-uppercase">lvl</span>
                    </div>
                )}
                <span className="text-[18px]">{rank} PLACE</span>
            </div>
        </div>
    )
}