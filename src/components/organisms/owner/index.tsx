import * as React from "react";
import OwnerCollection from "./owner-collection";
import OwnerEditView from "./owner-edit-view";
import OwnerNft from "./owner-nft";
import { ownerdata } from "@/data/owner";

export default function Owner () {
  return (
    <>
      <OwnerEditView />
      <OwnerCollection 
        collectionData = {ownerdata.collections}
      />
      <OwnerNft 
        nftData = {ownerdata.nfts}
      />
    </>
  )
}