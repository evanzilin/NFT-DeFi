import * as React from "react";
import { useState } from "react";
import CollapsibleGroup from "@/components/atomics/collapsible-group";
import TabSwitcher from "@/components/atomics/tab-switcher";
import WhitelistEligible from "../white-list/eligible";
import WhitelistRequest from "../white-list/request";
import WhitelistListed from "../white-list/listed";
import {  WalletListItem } from "@/services/backend";
import { useOwnerWhitelist } from "@/hooks/useOwnerWhitelist";



interface UseOwnerWhitelistProps {
  isLoading: boolean;
  whitelistItems: WalletListItem[];
  addWhitelist: (wallets: string[]) => void;
  removeWhitelist: (wallets: string[]) => void;
}

interface WhitelistSectionProps {
  collection: string;
  ownerWhitelist: UseOwnerWhitelistProps;
}

export default function WhitelistSection({
  collection,
  ownerWhitelist,
}: WhitelistSectionProps) {
  const [activeTab, setActiveTab] = useState<
    "eligible" | "requests" | "listed"
  >("eligible");
  const [search, setSearch] = useState("");

  const { whitelistItems, addWhitelist, removeWhitelist, isLoading } = ownerWhitelist;
  console.log(whitelistItems, "whitelistItems");


  return (
    <CollapsibleGroup
      isEditView={false}
      editTitle={"WHITELIST"}
      viewTitle={"WHITELIST"}
      className={`${
        whitelistItems.length > 0
          ? "pointer-events-auto"
          : "pointer-events-none"
      }`}
      extendedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
      collapsedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
    >
      <TabSwitcher active={activeTab} onChange={setActiveTab} />

      {activeTab === "eligible" && (
        <WhitelistEligible
          whiteListItems={whitelistItems.filter((item) => item.is_whitelisted)}
          activeTab={activeTab}
        />
      )}
      {activeTab === "requests" && (
        <WhitelistRequest
          whiteListItems={whitelistItems.filter((item) => !item.is_whitelisted)}
          activeTab={activeTab}
          addWhitelist={addWhitelist}
        />
      )}

      {activeTab === "listed" && (
        <WhitelistListed
          whiteListItems={whitelistItems.filter((item) => item.is_whitelisted)}
          activeTab={activeTab}
          removeWhitelist={removeWhitelist}
        />
      )}
    </CollapsibleGroup>
  );
}
