import * as React from "react";
import LeaderBoardMenu from "@/components/molecules/leader-board/leader-board-menu";
import LeaderBoardTable from "@/components/molecules/leader-board/leader-board-table";
import { LeaderboardMetric, MenuType } from "@/types/leader-board";
import { leaderboardData, myLeaderboardData } from "@/types/leader-board";

interface LeaderBoardProps {
  selectedMenu: MenuType;
  onMenuChange: (menu: MenuType) => void;
  metric: LeaderboardMetric;
  onMetricChange: (metric: LeaderboardMetric) => void;
}

export default function LeaderBoard({ 
  selectedMenu, 
  onMenuChange, 
  metric, 
  onMetricChange 
}: LeaderBoardProps) {
  return (
    <div>
      <h1 className="text-[44px]">LEADERBOARD</h1>
      <LeaderBoardMenu
        selectedMenu={selectedMenu}
        onMenuChange={onMenuChange}
        metric={metric}
        onMetricChange={onMetricChange}
      />
      <LeaderBoardTable
        data={leaderboardData[selectedMenu]}
        myData={myLeaderboardData[selectedMenu]}
        metric={metric}
        selectedMenu={selectedMenu}
      />
    </div>
  );
}
