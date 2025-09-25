import * as React from "react";
import LeaderBoardMenu from "@/components/molecules/leader-board/leader-board-menu";
import LeaderBoardTable from "@/components/molecules/leader-board/leader-board-table";
import { LeaderboardMetric, MenuType } from "@/types/leader-board";
import { leaderboardData, myLeaderboardData } from "@/types/leader-board";
import { useLeaderboardData } from "@/hooks/useLeaderboardData";
import LoadingStatus from "@/components/atomics/loading-status";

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
  onMetricChange,
}: LeaderBoardProps) {
  const { data, myData, isLoading, error } = useLeaderboardData({
    selectedMenu,
    metric,
    limit: 6,
  });

  if (isLoading && (selectedMenu === "collections" || selectedMenu === "users")) {
    return (
      <div>
        <h1 className="text-[44px]">LEADERBOARD</h1>
        <LeaderBoardMenu
          selectedMenu={selectedMenu}
          onMenuChange={onMenuChange}
          metric={metric}
          onMetricChange={onMetricChange}
        />
        <LoadingStatus
          status="loading"
          text={[`Loading ${selectedMenu}...`]}
          className="bg-black"
        />
      </div>
    );
  }

  if (error && (selectedMenu === "collections" || selectedMenu === "users")) {
    return (
      <div>
        <h1 className="text-[44px]">LEADERBOARD</h1>
        <LeaderBoardMenu
          selectedMenu={selectedMenu}
          onMenuChange={onMenuChange}
          metric={metric}
          onMetricChange={onMetricChange}
        />
        <div className="text-red-500 text-center mt-4">
          Error: {error}
        </div>
      </div>
    );
  }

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
        data={data}
        myData={myData || myLeaderboardData[selectedMenu]}
        metric={metric}
        selectedMenu={selectedMenu}
      />
    </div>
  );
}
