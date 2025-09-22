import { useState, useEffect, useCallback } from "react";
import { backend } from "@/services/backend";
import { CollectionDataCache, fetchData as fetchJson } from "@/types/collection";
import { LeaderboardItemType, LeaderboardMetric, MenuType, leaderboardData, myLeaderboardData } from "@/types/leader-board";

interface UseLeaderboardDataProps {
  selectedMenu: MenuType;
  metric: LeaderboardMetric;
  limit?: number;
}

interface UseLeaderboardDataReturn {
  data: LeaderboardItemType[];
  myData: LeaderboardItemType | null;
  isLoading: boolean;
  error: string | null;
  loadMore: () => void;
  hasMore: boolean;
}

export function useLeaderboardData({
  selectedMenu,
  metric,
  limit = 10,
}: UseLeaderboardDataProps): UseLeaderboardDataReturn {
  const [data, setData] = useState<LeaderboardItemType[]>([]);
  const [myData, setMyData] = useState<LeaderboardItemType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (selectedMenu !== "collections") {
      setData(leaderboardData[selectedMenu] || []);
      setMyData(myLeaderboardData[selectedMenu] || null);
      setHasMore(false);
    }
  }, [selectedMenu]);

  const transformCollectionData = useCallback(
    (
      collections: (CollectionDataCache & { _avatar?: string })[]
    ): LeaderboardItemType[] => {
      return collections.map((collection, index) => ({
        rank: offset + index + 1,
        star: Number(collection.stars || 0),
        level: Math.floor(Number(collection.stars || 0) / 10),
        name: collection.address ? collection.address.slice(0, 8) + "..." : "Unknown",
        value:
          metric === "volume"
            ? Number(collection.volume || 0) / 1e9
            : Number(collection.stars || 0),
        address: collection.address || "",
        avatar: collection._avatar || "/assets/avatar.png",
      }));
    },
    [offset, metric]
  );

  const fetchData = useCallback(async () => {
    if (selectedMenu !== "collections") {
      setData(leaderboardData[selectedMenu] || []);
      setMyData(myLeaderboardData[selectedMenu] || null);
      setHasMore(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const orderBy = metric === "volume" ? "volume" : "stars";
      const collections = await backend.getAllLastCollectionsWithOffset(
        offset,
        limit,
        false,
        orderBy
      );

      console.log(collections, 'collections');

      const collectionsWithImages: (CollectionDataCache & { _avatar?: string })[] =
        await Promise.all(
          collections.map(async c => {
            try {
              const meta = c.data_url ? await fetchJson(c.data_url) : null;
              const image = meta?.image || meta?.cover_image || "";
              return { ...c, _avatar: image };
            } catch (e) {
              return { ...c };
            }
          })
        );

      const transformedData = transformCollectionData(
        collectionsWithImages.slice().reverse()
      );
      
      if (offset === 0) {
        setData(transformedData);
        setMyData(transformedData[0] || null);
      } else {
        setData(prev => [...prev, ...transformedData]);
      }

      setHasMore(collections.length === limit);
    } catch (err) {
      console.error("Error fetching leaderboard data:", err);
      setError("Failed to fetch leaderboard data");
      setData(leaderboardData[selectedMenu] || []);
      setMyData(myLeaderboardData[selectedMenu] || null);
    } finally {
      setIsLoading(false);
    }
  }, [selectedMenu, metric, offset, limit, transformCollectionData]);

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      setOffset(prev => prev + limit);
    }
  }, [isLoading, hasMore, limit]);

  useEffect(() => {
    setOffset(0);
    setData([]);
    setMyData(null);
    setHasMore(true);
  }, [selectedMenu, metric]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    myData,
    isLoading,
    error,
    loadMore,
    hasMore,
  };
}
