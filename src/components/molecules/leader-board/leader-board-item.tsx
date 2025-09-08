import * as React from "react";
import { useState } from "react";
import { MenuType, LeaderboardMetric } from "@/types/leader-board";
import CircleBg from "@/components/atomics/circle-bg";
import Star from "@/components/atomics/star";

interface LeaderBoardItemProps {
    rank: number;
    name: string;
    value: number;
    address: string;
    avatar?: string;
    selectedMenu: MenuType;
    metric: LeaderboardMetric;
    onClick?: () => void;
}

export default function LeaderBoardItem({ rank, name, value, address, avatar, selectedMenu, metric, onClick }: LeaderBoardItemProps) {
    const [isHovered, setIsHovered] = useState(false);

    const formatValue = (value: number): string => {
        if (selectedMenu === 'nft') {
            return value.toString();
        }
        return value.toFixed(2);
    };

    return (
        <div
            key={rank}
            className="flex items-center justify-between px-[20px] py-[15px] hover:bg-[#2B2B2B] cursor-pointer"
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="flex items-center gap-[15px]">
                <div className="relative">
                    <div className="relative w-[66px] h-[66px] opacity-50">
                        <CircleBg
                            className="absolute z-[2] w-[66px] h-[66px] top-[50%] translate-y-[-50%] translate-x-[-50%] left-[50%] rounded-full"
                            color={isHovered ? "#2B2B2B" : "#000000"}
                        />
                        <div className="absolute top-[50%] translate-y-[-50%] left-[50%] translate-x-[-50%] w-[60px] h-[62px]">
                            <img
                                src={avatar || '/assets/default-avatar.png'}
                                alt={name}
                                className="rounded-full"
                            />
                        </div>
                    </div>

                    <div className="absolute top-[50%] translate-y-[-50%] left-[50%] translate-x-[-50%]">
                        <span className="text-[20px]">{rank}</span>
                    </div>
                </div>

                <div className="flex flex-col">
                    <span className="text-[20px]">{name}</span>
                </div>
            </div>
            <div className={`text-[20px] flex gap-3 items-center ${
                metric === 'all_stars' ? 'text-primary-yellow' : 
                metric === 'level' ? 'text-primary-purple' : 
                metric === 'volume' ? 'text-primary-blue' : ''
            }`}>
                <span>
                    {formatValue(value)}
                </span>
                {metric === 'all_stars' && (
                   <Star className="w-[34px] h-[34px] text-primary-yellow" />
                )}
                {metric === 'volume' && (
                    <span className="text-[20px] text-uppercase">ton</span>
                )}
                {metric === 'level' && (
                    <span className="text-[20px] text-uppercase">lvl</span>
                )}
            </div>
        </div>
    )
}


