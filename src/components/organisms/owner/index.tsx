import * as React from "react";
import OwnerCollection from "./owner-collection";
import OwnerEditView from "./owner-edit-view";
import OwnerNft from "./owner-nft";
import { exampleOwnerData } from "@/data/owner";
import { OwnerData } from "@/types";

export default function Owner ({ ownerData }: { ownerData: OwnerData | null }) {
 console.log(ownerData);
  return (
    <div className="flex flex-col min-h-screen bg-black w-full overflow-x-hidden">
      <OwnerEditView ownerDatas={ownerData} />
      <OwnerCollection 
        collectionData = {ownerData?.collections || []}
      />
      <OwnerNft 
        itemsData = {ownerData?.items || []}
      />
    </div>
  )
}