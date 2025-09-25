import React from "react";
import CircleBg from "@/components/atomics/circle-bg";
import Star from "@/components/atomics/star";
import { LeaderboardMetric } from "@/types/leader-board";

interface UserLeaderBoardInfoProps {
  className?: string;
  userInfo: any;
  metric: LeaderboardMetric;
  onClickRankBoost?: () => void;
  circleColor?: string;
}

export default function UserLeaderBoardInfo({
  className,
  userInfo,
  metric,
  onClickRankBoost,
  circleColor,
}: UserLeaderBoardInfoProps) {
  return (
    <div
      className={`bg-primary-blue px-5 py-2 w-full relative flex items-center justify-between ${className}`}
    >
      <div className="flex items-center gap-[15px]">
        <div className="relative w-[66px] h-[66px]">
          <CircleBg
            className="absolute z-[2] w-[66px] h-[66px] top-[50%] translate-y-[-50%] translate-x-[-50%] left-[50%] rounded-full"
            color={circleColor || "#0099FE"}
          />
          <div className="absolute top-[50%] translate-y-[-50%] left-[50%] translate-x-[-50%] w-[60px] h-[62px]">
            <img
              src={userInfo.avatar || "/assets/default-avatar.png"}
              alt={userInfo.name}
              className="rounded-full"
            />
          </div>
        </div>

        <div className="flex flex-col line-height-1">
          <span className="text-[20px] text-uppercase">my rank:</span>
          <span className="text-[20px]">{userInfo.rank}</span>
          <span className="text-[16px]">IVEMAKER</span>
        </div>
      </div>

      <div className="flex flex-col items-center" onClick={onClickRankBoost}>
        {metric === "all_stars" && (
          <Star className="w-[34px] h-[34px] text-primary-yellow" />
        )}
        {metric === "volume" && (
          <span className="text-[20px] text-primary-yellow text-uppercase">
            ton
          </span>
        )}
        {metric === "level" && (
          <span className="text-[20px] text-primary-yellow text-uppercase">
            lvl
          </span>
        )}
        <span className="text-[16px] text-primary-yellow">{Math.floor(userInfo.value || 0)}</span>
      </div>
    </div>
  );
}
