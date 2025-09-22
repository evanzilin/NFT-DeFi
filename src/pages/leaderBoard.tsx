import * as React from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import MainLayout from "@/components/template/dashboard-layout";
import LeaderBoard from "@/components/organisms/leader-board";
import NotFoundPage from "./404";
import { MenuType, LeaderboardMetric } from "@/types/leader-board";

export default function LeaderBoardPage() {
  const { type } = useParams<{ type?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const currentType: MenuType = (type as MenuType) || "users";

  const getDefaultSort = (menuType: MenuType): LeaderboardMetric => {
    switch (menuType) {
      case "users":
        return "all_stars";
      case "collections":
        return "all_stars";
      case "nft":
        return "all_stars";
      default:
        return "all_stars";
    }
  };

  const sortParam = searchParams.get("sort") as LeaderboardMetric;
  const currentSort = sortParam || getDefaultSort(currentType);

  const validTypes: MenuType[] = ["users", "collections", "nft"];
  if (type && !validTypes.includes(type as MenuType)) {
    return <NotFoundPage />;
  }

  const validSorts: Record<MenuType, LeaderboardMetric[]> = {
    users: ["all_stars", "volume", "level"],
    collections: ["all_stars", "volume"],
    nft: [],
  };

  if (sortParam && !validSorts[currentType].includes(sortParam)) {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("sort", getDefaultSort(currentType));
    setSearchParams(newSearchParams, { replace: true });
  }

  const handleMenuChange = (menu: MenuType) => {
    const newPath = menu === "users" ? "/leaderboard" : `/leaderboard/${menu}`;
    navigate(newPath);
  };

  const handleSortChange = (sort: LeaderboardMetric) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("sort", sort);
    setSearchParams(newSearchParams);
  };

  return (
    <MainLayout>
      <LeaderBoard
        selectedMenu={currentType}
        onMenuChange={handleMenuChange}
        metric={currentSort}
        onMetricChange={handleSortChange}
      />
    </MainLayout>
  );
}
