import React, { useState } from "react";
import UserLeaderBoardInfo from "./user-leader-board-info";
import LeaderBoardMenu from "./leader-board-menu";
import { LeaderboardMetric, MenuType } from "@/types/leader-board";
import SearchInput from "@/components/atomics/search-input";
import Button from "@/components/atomics/button";

interface LeaderBoardShareProps {
  className?: string;
  userInfo: any;
  onClickClose: () => void;
}

export default function LeaderBoardShare({
  className,
  userInfo,
  onClickClose,
}: LeaderBoardShareProps) {
  const [selectedMenu, setSelectedMenu] = useState<MenuType>("users");
  const [metric, setMetric] = useState<LeaderboardMetric>("all_stars");

  const handleMenuChange = (menu: MenuType) => {
    setSelectedMenu(menu);
  };

  const handleMetricChange = (metric: LeaderboardMetric) => {
    setMetric(metric);
  };

  return (
    <div className={`bg-black ${className} `}>
      <header className="flex justify-between items-center pl-[20px] pr-[20px] pt-[12px] pb-[12px] bg-[#0099FE] ">
        <div className="text-[33px] text-uppercase">
          <span>share</span>
        </div>
        <div
          className="w-[29px] h-[29px] hover:cursor-pointer"
          onClick={onClickClose}
        >
          <img src="/assets/cancel.svg" alt="cancel" />
        </div>
      </header>

      <div className="flex flex-col px-[54px] py-[10px]">
        <span className="text-[24px] uppercase">user share</span>
      </div>

      <UserLeaderBoardInfo
        className="bg-[#2B2B2B]"
        circleColor="#2B2B2B"
        userInfo={userInfo}
        metric={metric}
      />

      <div className="flex flex-col py-[27px]">
        <LeaderBoardMenu
          selectedMenu={selectedMenu}
          onMenuChange={handleMenuChange}
          metric={metric}
          onMetricChange={handleMetricChange}
        />

        <SearchInput
          className="mx-[30px]"
          placeholder="Search"
          onChange={() => {}}
        />

        <div className="pt-[40px] pb-[30px] px-[30px]">
          <Button
            className="w-full text-[24px] hover:cursor-pointer hover:scale-102 transition-transform duration-300 ease-in-out"
            image="/assets/button.svg"
            text="send to storys"
            onClick={() => {}}
          />
          <div className="pt-[20px] flex items-center justify-between gap-x-[20px]">
            <Button
              className="w-full text-[24px] hover:cursor-pointer hover:scale-102 transition-transform duration-300 ease-in-out"
              image="/assets/button.svg"
              text="share link"
              onClick={() => {}}
            />
            <div
              className="aspect-square h-[64px] hover:cursor-pointer hover:opacity-80"
              onClick={() => {}}
            >
              <img
                src="/assets/leaderboard-sharelink-copy.png"
                alt="share link"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
