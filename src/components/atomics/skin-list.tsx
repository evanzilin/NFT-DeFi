import { CollectionDataCache, ItemFileData, SkinData } from "@/types";
import * as React from "react";
import CollectionSkinCard from "./collection-skin-card";

interface SkinListProps {
  data: SkinData;
  onItemClick: (collection: CollectionDataCache, itemAddress: string) => void;
}

export default function ColectionSelectSkinList({ 
  data,
  onItemClick
}: SkinListProps) {
  const [itemData, setItemData] = React.useState<ItemFileData | null>(null);

  React.useEffect(() => {
    const itemUrl = data.collection_data.item_data_url;
    if (itemUrl) {
      fetch(itemUrl)
        .then(res => res.json())
        .then(res => {
          setItemData(res);
        })
        .catch(console.error);
    }
  }, [data]);

  return (
    <>
      {itemData && itemData.attributes && <div>
        {itemData.attributes.map((item, index) => {
            return(
                <div className="text-[12px]" key={index}>{`${item.trait_type}: ${item.value}`}</div>
            )
        })}
        </div>}
      {data.items ? (
        data.items.map((nft) => (
          <CollectionSkinCard
            className="aspect-square text-[16px] text-[#747474]"
            key={nft.address}
            title={itemData?.name ?? "Unnamed"}
            item={data.collection_data}
            index={nft.index}
            onClick={() => onItemClick(data.collection_data, nft.address)}
          />
        ))
      ) : (
        <CollectionSkinCard
          className="aspect-square text-[16px] text-[#747474]"
          key={data.address}
          title={itemData?.name ?? "Unnamed"}
          item={data.collection_data}
          onClick={() => onItemClick(data.collection_data, data?.item?.address ?? "")}
        />
      )}
    </>
  );
}