import { useState, useEffect } from "react";
import { checkIpfsUrl } from "@/components/utils/checkUrl";
import { ItemFileData } from "@/types";

export function useCollectionMetadata(collectionUrl?: string, itemUrl?: string) {
  const [metadata, setMetadata] = useState<any | null>(null);
  const [itemMetadata, setItemMetadata] = useState<ItemFileData | null>(null);
  const [loading, setLoading] = useState({
    background: true,
    image: true,
    nftImage: true,
  });

  useEffect(() => {
    if (!collectionUrl || !itemUrl) return;

    const fetchData = async () => {
      try {
        const [collectionRes, itemRes] = await Promise.all([
          fetch(collectionUrl),
          fetch(itemUrl),
        ]);
        const [collectionData, itemData] = await Promise.all([
          collectionRes.json(),
          itemRes.json(),
        ]);

        setMetadata(collectionData);
        setItemMetadata(itemData);

        const [bgValid, iconValid, nftValid] = await Promise.all([
          checkIpfsUrl(collectionData?.cover_image),
          checkIpfsUrl(collectionData?.image),
          checkIpfsUrl(itemData?.image),
        ]);

        setLoading({
          background: !bgValid,
          image: !iconValid,
          nftImage: !nftValid,
        });
      } catch (e) {
        console.error("Metadata fetch error:", e);
      }
    };

    fetchData();
  }, [collectionUrl, itemUrl]);

  return { metadata, itemMetadata, loading };
}