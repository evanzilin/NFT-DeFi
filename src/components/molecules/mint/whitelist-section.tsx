import * as React from "react";
import { useState, useRef, useEffect } from "react";
import CollapsibleGroup from "@/components/atomics/collapsible-group";
import TabSwitcher from "@/components/atomics/tab-switcher";
import WhitelistEligible from "../white-list/eligible";
import WhitelistManager from "../white-list/whitelist-manager";
import {  WalletListItem } from "@/services/backend";

interface UseOwnerWhitelistProps {
  isLoading: boolean;
  whitelistItems: WalletListItem[];
  manageWhitelist: (wallets: string[], isAdd: boolean) => void;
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
  const [preSelectedWallets, setPreSelectedWallets] = useState<Set<string>>(new Set());
  const [eligibleItems, setEligibleItems] = useState<WalletListItem[]>([]);
  const requestsManagerRef = useRef<{ selectWallets: (wallets: string[]) => void }>();

  const { whitelistItems, manageWhitelist, isLoading } = ownerWhitelist;
  console.log(whitelistItems, "whitelistItems");

  useEffect(() => {
    if (activeTab !== "requests") {
      setPreSelectedWallets(new Set());
    }
  }, [activeTab]);

  const handleEligibleItemsChange = (items: WalletListItem[]) => {
    setEligibleItems(items);
  };

  const handleSyncWithRequests = (eligibleWallets: string[]) => {
    const requestItems = whitelistItems.filter(item => !item.is_whitelisted);
    
    const matchingWallets = requestItems
      .filter(item => eligibleWallets.includes(item.wallet))
      .map(item => item.wallet);
    
    setPreSelectedWallets(new Set(matchingWallets));
    setActiveTab("requests");
  };

  return (
    <CollapsibleGroup
      isEditView={false}
      editTitle={"WHITELIST"}
      viewTitle={"WHITELIST"}
      extendedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
      collapsedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
    >
      <TabSwitcher active={activeTab} onChange={setActiveTab} />

      {activeTab === "eligible" && (
        <WhitelistEligible
          whiteListItems={eligibleItems}
          activeTab={activeTab}
          onSyncWithRequests={handleSyncWithRequests}
          onEligibleItemsChange={handleEligibleItemsChange}
        />
      )}
      {activeTab === "requests" && (
        <WhitelistManager
          whiteListItems={whitelistItems.filter((item) => !item.is_whitelisted)}
          activeTab={activeTab}
          mode="add"
          onWhitelistAction={manageWhitelist}
          preSelectedWallets={preSelectedWallets}
        />
      )}

      {activeTab === "listed" && (
        <WhitelistManager
          whiteListItems={whitelistItems.filter((item) => item.is_whitelisted)}
          activeTab={activeTab}
          mode="remove"
          onWhitelistAction={manageWhitelist}
          showTotalCount={true}
        />
      )}
    </CollapsibleGroup>
  );
}
