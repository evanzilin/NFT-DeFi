import * as React from "react";
import { useState, useEffect } from "react";
import CollapsibleGroup from "@/components/atomics/collapsible-group";
import TabSwitcher from "@/components/atomics/tab-switcher";
import WhitelistEligible from "../white-list/eligible";
import WhitelistManager from "../white-list/whitelist-manager";
import MotionModal from "@/components/atomics/motion-modal";
import WhitelistAddSuccessMessage from "@/components/atomics/whitelist-add-success-message";
import WhitelistRemoveSuccessMessage from "@/components/atomics/whitelist-remove-success-message";
import {  WalletListItem } from "@/services/backend";

interface UseOwnerWhitelistProps {
  isLoading: boolean;
  whitelistItems: WalletListItem[];
  manageWhitelist: (wallets: string[], isAdd: boolean) => void;
  showAddSuccessModal: boolean;
  showRemoveSuccessModal: boolean;
  lastProcessedWallets: string[];
  closeAddSuccessModal: () => void;
  closeRemoveSuccessModal: () => void;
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
  const [requestsSelectedWallets, setRequestsSelectedWallets] = useState<Set<string>>(new Set());
  const [listedSelectedWallets, setListedSelectedWallets] = useState<Set<string>>(new Set());
  const [eligibleItems, setEligibleItems] = useState<WalletListItem[]>([]);

  const { 
    whitelistItems, 
    manageWhitelist, 
    isLoading,
    showAddSuccessModal,
    showRemoveSuccessModal,
    lastProcessedWallets,
    closeAddSuccessModal,
    closeRemoveSuccessModal
  } = ownerWhitelist;
  console.log(whitelistItems, "whitelistItems");

  useEffect(() => {
    // Clean up invalid selections when whitelist data changes
    const requestWallets = whitelistItems
      .filter(item => !item.is_whitelisted)
      .map(item => item.wallet);
    
    const listedWallets = whitelistItems
      .filter(item => item.is_whitelisted)
      .map(item => item.wallet);
    
    setRequestsSelectedWallets(prev => {
      const validSelections = Array.from(prev).filter(wallet => 
        requestWallets.includes(wallet)
      );
      return new Set(validSelections);
    });

    setListedSelectedWallets(prev => {
      const validSelections = Array.from(prev).filter(wallet => 
        listedWallets.includes(wallet)
      );
      return new Set(validSelections);
    });
  }, [whitelistItems]);

  // Auto-switch tabs after successful whitelist operations
  useEffect(() => {
    if (showAddSuccessModal) {
      // After adding wallets (from requests), switch to listed tab
      setActiveTab("listed");
    }
  }, [showAddSuccessModal]);

  useEffect(() => {
    if (showRemoveSuccessModal) {
      // After removing wallets (from listed), switch to requests tab
      setActiveTab("requests");
    }
  }, [showRemoveSuccessModal]);

  const handleEligibleItemsChange = (items: WalletListItem[]) => {
    setEligibleItems(items);
  };

  const handleSyncWithRequests = (eligibleWallets: string[]) => {
    const requestItems = whitelistItems.filter(item => !item.is_whitelisted);
    
    const matchingWallets = requestItems
      .filter(item => eligibleWallets.includes(item.wallet))
      .map(item => item.wallet);
    
    setRequestsSelectedWallets(new Set(matchingWallets));
    setActiveTab("requests");
  };

  return (
    <>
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
            preSelectedWallets={requestsSelectedWallets}
            onSelectionChange={setRequestsSelectedWallets}
          />
        )}

        {activeTab === "listed" && (
          <WhitelistManager
            whiteListItems={whitelistItems.filter((item) => item.is_whitelisted)}
            activeTab={activeTab}
            mode="remove"
            onWhitelistAction={manageWhitelist}
            preSelectedWallets={listedSelectedWallets}
            onSelectionChange={setListedSelectedWallets}
            showTotalCount={true}
          />
        )}
      </CollapsibleGroup>

      <MotionModal isOpen={showAddSuccessModal}>
        <WhitelistAddSuccessMessage
          className="w-full bg-black"
          walletAddress={lastProcessedWallets[0] || ""}
          walletCount={lastProcessedWallets.length}
          onClose={closeAddSuccessModal}
          onClick={closeAddSuccessModal}
        />
      </MotionModal>

      <MotionModal isOpen={showRemoveSuccessModal}>
        <WhitelistRemoveSuccessMessage
          className="w-full bg-black"
          walletAddress={lastProcessedWallets[0] || ""}
          walletCount={lastProcessedWallets.length}
          onClose={closeRemoveSuccessModal}
          onClick={closeRemoveSuccessModal}
        />
      </MotionModal>
    </>
  );
}
