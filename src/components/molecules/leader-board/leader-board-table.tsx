import * as React from "react";
import { LeaderboardItemType, LeaderboardMetric } from "@/types/leader-board";
import { MenuType } from "@/types/leader-board";
import LeaderBoardTop from "@/components/molecules/leader-board/leader-board-top";
import LeaderBoardItem from "@/components/molecules/leader-board/leader-board-item";
import MyLeaderBoardItem from "@/components/molecules/leader-board/owner-leader-board-item";
import { useNavigate } from "react-router-dom";

interface LeaderBoardTableProps {
  data: LeaderboardItemType[];
  myData: LeaderboardItemType;
  selectedMenu: MenuType;
  metric: LeaderboardMetric;
}

export default function LeaderBoardTable({
  data,
  myData,
  selectedMenu,
  metric,
}: LeaderBoardTableProps) {
  const navigate = useNavigate();
  const [imgUrl, setImgUrl] = React.useState("/assets/sales_volume.png");

  const formatValue = (value: number | string): string => {
    const numeric = Number(value) || 0;
    if (selectedMenu === "nft") {
      return numeric.toString();
    }
    return Math.floor(numeric).toString();
  };

  React.useEffect(() => {
    if (selectedMenu === "users") {
      setImgUrl("/assets/sales_volume.png");
    } else if (selectedMenu === "collections") {
      setImgUrl("/assets/sales_quantity.png");
    } else if (selectedMenu === "nft") {
      setImgUrl("/assets/refs_volume.gif");
    }
  }, [selectedMenu]);

  // Need at least 3 items for top positions
  if (!data || data.length < 3) {
    return (
      <div className="w-full mt-[30px] relative">
        <div className="w-full flex">
          <img
            src={imgUrl}
            alt="leader-board-bg"
            className="mt-[30px] absolute left-0 -z-[1] object-top object-none"
          />
        </div>
        <div className="text-center text-gray-500 mt-8">
          {data && data.length === 0 ? "No data available" : "Loading..."}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mt-[30px] relative">
      <div className="w-full flex">
        <img
          src={imgUrl}
          alt="leader-board-bg"
          className="mt-[30px] absolute left-0 -z-[1] object-top object-none"
        />
      </div>
      <LeaderBoardTop
        className="w-full"
        selectedMenu={selectedMenu}
        bgColor="#FFD900"
        image={data[0]?.avatar || ""}
        name={data[0]?.name || ""}
        rank={data[0]?.rank?.toString() || "1"}
        value={formatValue(data[0]?.value || 0)}
        metric={metric}
        onClick={() => data[0]?.address && navigate(`/owner/${data[0].address}`)}
      />
      <div className="flex justify-center gap-[20px] pt-[26px]">
        <LeaderBoardTop
          className="w-full"
          bgColor="#C2C2C2"
          image={data[1]?.avatar || ""}
          name={data[1]?.name || ""}
          rank={data[1]?.rank?.toString() || "2"}
          value={formatValue(data[1]?.value || 0)}
          selectedMenu={selectedMenu}
          metric={metric}
          onClick={() => data[1]?.address && navigate(`/owner/${data[1].address}`)}
        />
        <LeaderBoardTop
          className="w-full"
          bgColor="#DC9E3C"
          image={data[2]?.avatar || ""}
          name={data[2]?.name || ""}
          rank={data[2]?.rank?.toString() || "3"}
          value={formatValue(data[2]?.value || 0)}
          selectedMenu={selectedMenu}
          metric={metric}
          onClick={() => data[2]?.address && navigate(`/owner/${data[2].address}`)}
        />
      </div>
      {myData && (
        <div className="pt-[20px]">
          <MyLeaderBoardItem
            rank={myData.rank}
            name={myData.name}
            value={myData.value}
            address={myData.address}
            avatar={myData.avatar}
            selectedMenu={selectedMenu}
            metric={metric}
          />
        </div>
      )}
      {data.slice(3).map(item => (
        <LeaderBoardItem
          key={item.rank}
          rank={item.rank}
          name={item.name}
          value={item.value}
          address={item.address}
          avatar={item.avatar}
          selectedMenu={selectedMenu}
          metric={metric}
          onClick={() => navigate(`/owner/${item.address}`)}
        />
      ))}
    </div>
  );
}
