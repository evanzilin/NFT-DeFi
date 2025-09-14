import * as React from "react";
import { useState } from "react";
import LeaderBoardMenu from "@/components/molecules/leader-board/leader-board-menu";
import LeaderBoardTable from "@/components/molecules/leader-board/leader-board-table";
import { LeaderboardMetric, MenuType,  } from "@/types/leader-board";
import { leaderboardData, myLeaderboardData } from "@/types/leader-board";

export default function LeaderBoard() {
    const [selectedMenu, setSelectedMenu] = useState<MenuType>('users');
    const [metric, setMetric] = useState<LeaderboardMetric>("all_stars");

    const handleMenuChange = (menu: MenuType) => {
        setSelectedMenu(menu);
    };

    const handleMetricChange = (metric: LeaderboardMetric) => {
        setMetric(metric);
    }; 

    return (
        <div>
            <h1 className="text-[44px]">LEADERBOARD</h1>
            <LeaderBoardMenu 
                selectedMenu={selectedMenu} 
                onMenuChange={handleMenuChange}
                metric={metric}
                onMetricChange={handleMetricChange}
            />
            <LeaderBoardTable 
                data={leaderboardData[selectedMenu]} 
                myData={myLeaderboardData[selectedMenu]}
                metric={metric}
                selectedMenu={selectedMenu}
            />
        </div>
    )
}

