import * as React from "react";
import { MenuType, LeaderboardMetric } from "@/types/leader-board";
import UserLeaderBoardInfo from "./user-leader-board-info";
import ShareButton from "@/components/atomics/share-button";
import MotionModal from "@/components/atomics/motion-modal";
import LeaderBoardBoost from "./leader-board-boost";
import LeaderBoardShare from "./leader-board-share";
import { useState } from "react";

interface OwnerLeaderBoardItemProps {
  rank: number;
  name: string;
  value: number;
  address: string;
  avatar?: string;
  selectedMenu: MenuType;
  metric: LeaderboardMetric;
  onClickRankBoost?: () => void;
  onClickRankShare?: () => void;
}

export default function OwnerLeaderBoardItem({
  rank,
  name,
  value,
  address,
  avatar,
  selectedMenu,
  metric,
  onClickRankBoost,
  onClickRankShare,
}: OwnerLeaderBoardItemProps) {

  const [isOpenShare, setIsOpenShare] = useState(false);
  const [isOpenBoost, setIsOpenBoost] = useState(false);

  const handleCloseShare = () => {
    setIsOpenShare(false);
  };

  const handleCloseBoost = () => {
    setIsOpenBoost(false);
  };

  const handleOpenShare = () => {
    setIsOpenShare(true);
  };

  const handleOpenBoost = () => {
    setIsOpenBoost(true);
  };

  return (
    <div key={rank} className="flex items-center justify-between w-full">
      <MotionModal isOpen={isOpenShare}>
        <LeaderBoardShare
          userInfo={{ rank, name, value, address, avatar }}
          onClickClose={handleCloseShare}
        />
      </MotionModal>

      <MotionModal isOpen={isOpenBoost}>
        <LeaderBoardBoost
          userInfo={{ rank, name, value, address, avatar }}
          metric={metric}
          onClickSendStar={() => {}}
          onClickClose={handleCloseBoost}
        />
      </MotionModal>

      <UserLeaderBoardInfo
        userInfo={{ rank, name, value, address, avatar }}
        metric={metric}
        onClickRankBoost={handleOpenBoost}
      />

      <div className="flex items-center p-6 bg-[#006DB5]">
        <ShareButton
          className="w-[24px] h-[34px] hover:cursor-pointer"
          color={"#ffffff"}
          onClick={handleOpenShare}
        />
      </div>
    </div>
  );
}
