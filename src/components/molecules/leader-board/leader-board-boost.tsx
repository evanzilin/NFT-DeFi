import React, { useState } from "react";
import { LeaderboardMetric } from "@/types/leader-board";
import UserLeaderBoardInfo from "./user-leader-board-info";
import StarProgressBar from "@/components/atomics/star-progress-bar";
import StarSendButton from "@/components/atomics/star-send-button";

interface LeaderBoardBoostProps {
  className?: string;
  userInfo: any;
  metric: LeaderboardMetric;
  onClickSendStar: (rating: number) => void;
  onClickClose: () => void;
}

export default function LeaderBoardBoost({
  className,
  userInfo,
  metric,
  onClickSendStar,
  onClickClose,
}: LeaderBoardBoostProps) {
  const [rating, setRating] = useState(50);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className={`bg-black ${className} `}>
      <header className="flex justify-between items-center pl-[20px] pr-[20px] pt-[12px] pb-[12px] bg-[#0099FE] ">
        <div className="text-[33px] text-uppercase">
          <span>rank boost</span>
        </div>
        <div
          className="w-[29px] h-[29px] hover:cursor-pointer"
          onClick={onClickClose}
        >
          <img src="/assets/cancel.svg" alt="cancel" />
        </div>
      </header>

      <div className="flex flex-col px-[54px] py-[20px]">
        <span className="text-[24px] uppercase">user boost</span>
      </div>

      <UserLeaderBoardInfo
        className="bg-[#2B2B2B]"
        circleColor="#2B2B2B"
        userInfo={userInfo}
        metric={metric}
      />

      <main className=" flex flex-col justify-center items-center pt-[25px] pb-[30px] pl-[54px] pr-[54px] text-[24px]">
        <StarProgressBar progress={rating} setProgress={setRating} />
        <div className="text-[24px] flex text-center font-spline-sans-mono py-[30px]">
          <span>Choose how many Stars you want to give</span>
        </div>

        <StarSendButton
          className="w-full custom-aspect-320-63 text-[24px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
          image="/assets/button.svg"
          text={`SEND`}
          stars={Math.round(rating * 100)}
          onClick={() => onClickSendStar(rating)}
        />
      </main>
    </div>
  );
}
