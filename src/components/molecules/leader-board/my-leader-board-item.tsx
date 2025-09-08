import * as React from "react";
import { useState } from "react";
import { MenuType, LeaderboardMetric } from "@/types/leader-board";
import CircleBg from "@/components/atomics/circle-bg";
import Star from "@/components/atomics/star";
import ShareButton from "@/components/atomics/share-button";

interface MyLeaderBoardItemProps {
    rank: number;
    name: string;
    value: number;
    address: string;
    avatar?: string;
    selectedMenu: MenuType;
    metric: LeaderboardMetric;
    onClick?: () => void;
}

export default function MyLeaderBoardItem({ rank, name, value, address, avatar, selectedMenu, metric, onClick }: MyLeaderBoardItemProps) {

    return (
        <div
            key={rank}
            className="flex items-center justify-between w-full"
        >
            <div className="bg-primary-blue px-5 py-2 w-full relative flex items-center justify-between">
                <div className="flex items-center gap-[15px]">
                    <div className="relative w-[66px] h-[66px]">
                        <CircleBg
                            className="absolute z-[2] w-[66px] h-[66px] top-[50%] translate-y-[-50%] translate-x-[-50%] left-[50%] rounded-full"
                            color={"#0099FE"}
                        />
                        <div className="absolute top-[50%] translate-y-[-50%] left-[50%] translate-x-[-50%] w-[60px] h-[62px]">
                            <img
                                src={avatar || '/assets/default-avatar.png'}
                                alt={name}
                                className="rounded-full"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col line-height-1">
                        <span className="text-[20px] text-uppercase">my rank:</span>
                        <span className="text-[20px]">{rank}</span>
                        <span className="text-[16px]">IVEMAKER</span>
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    {metric === 'all_stars' && (
                    <Star className="w-[34px] h-[34px] text-primary-yellow" />)}
                    {metric === 'volume' && (
                        <span className="text-[20px] text-primary-yellow text-uppercase">ton</span>
                    )}
                    {metric === 'level' && (
                       <span className="text-[20px] text-primary-yellow text-uppercase">lvl</span>
                    )}
                    <span className="text-[16px] text-primary-yellow">{7854}</span>
                </div>

            </div>

            <div className="flex items-center p-6 bg-[#006DB5]">
                <ShareButton
                    className="w-[24px] h-[34px] hover:cursor-pointer"
                    color={"#ffffff"}
                    onClick={onClick}
                />
            </div>
           
        </div>
    )
}